import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const QUALITY = {
  low:    { pixel: 1.0,  shadows: false, shadowSize: 512,  bloom: false, fog: 520,  npc: 0.4,  traffic: 0.45, view: 480 },
  medium: { pixel: 1.25, shadows: true,  shadowSize: 1024, bloom: false, fog: 900,  npc: 0.65, traffic: 0.7,  view: 900 },
  high:   { pixel: 1.6,  shadows: true,  shadowSize: 2048, bloom: true,  fog: 1500, npc: 1.0,  traffic: 1.0,  view: 1500 },
  ultra:  { pixel: 2.0,  shadows: true,  shadowSize: 2048, bloom: true,  fog: 2100, npc: 1.25, traffic: 1.2,  view: 2100 },
};

export class Engine {
  constructor(container) {
    this.container = container;
    this.quality = 'high';
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', stencil: false, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY.high.pixel));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.setAttribute('aria-label', 'Mundo aberto Leonora');
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x9fb6c9, 0.0011);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.12, 6000);
    this.camera.position.set(-600, 30, 470);

    this.hemi = new THREE.HemisphereLight(0xbcd8ff, 0x4a4136, 0.85);
    this.scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xffd9a0, 2.2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.near = 0.5;
    this.sun.shadow.camera.far = 420;
    const sc = 150;
    this.sun.shadow.camera.left = -sc; this.sun.shadow.camera.right = sc;
    this.sun.shadow.camera.top = sc; this.sun.shadow.camera.bottom = -sc;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.55;
    this.scene.add(this.sun);
    this.sunTarget = new THREE.Object3D();
    this.scene.add(this.sunTarget);
    this.sun.target = this.sunTarget;

    this.sky = this.buildSky();
    this.scene.add(this.sky);

    this.stars = this.buildStars();
    this.scene.add(this.stars);

    this.buildComposer();
    this.resize();

    this.timeOfDay = 18.4; // 0-24
    this.sunDir = new THREE.Vector3();
    this.cloudiness = 0.35;
    this.rain = 0;
    this.fogColor = new THREE.Color(0x9fb6c9);
    this.updateSky();

    window.addEventListener('resize', () => this.resize());
  }

  buildSky() {
    const geo = new THREE.SphereGeometry(5200, 48, 28);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTop: { value: new THREE.Color(0x2a5c9e) },
        uMid: { value: new THREE.Color(0x9fc6e8) },
        uBottom: { value: new THREE.Color(0xf0c9a0) },
        uSunColor: { value: new THREE.Color(0xffe2b0) },
        uSunDir: { value: new THREE.Vector3(0, 1, 0) },
        uTime: { value: 0 },
        uCloud: { value: 0.35 },
        uNight: { value: 0 },
        uRain: { value: 0 },
      },
      vertexShader: /* glsl */`
        varying vec3 vWorld;
        void main(){
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: /* glsl */`
        varying vec3 vWorld;
        uniform vec3 uTop, uMid, uBottom, uSunColor, uSunDir;
        uniform float uTime, uCloud, uNight, uRain;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p);
          vec2 u = f*f*(3.0-2.0*f);
          return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
        }
        float fbm(vec2 p){
          float v = 0.0, a = 0.5;
          for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.03; a *= 0.5; }
          return v;
        }
        void main(){
          vec3 dir = normalize(vWorld - cameraPosition);
          float h = clamp(dir.y, -1.0, 1.0);
          vec3 col;
          if(h > 0.0){
            col = mix(uBottom, uMid, smoothstep(0.0, 0.28, h));
            col = mix(col, uTop, smoothstep(0.22, 0.85, h));
          } else {
            col = mix(uBottom, uBottom*0.45, smoothstep(0.0, -0.5, h));
          }
          // sun disc + glow
          float sd = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sd, 900.0) * 4.0;
          col += uSunColor * pow(sd, 12.0) * 0.35;
          // clouds projected on dome
          vec2 cp = dir.xz / max(dir.y + 0.16, 0.08) * 1.3;
          float c = fbm(cp * 1.7 + vec2(uTime*0.005, uTime*0.003));
          float c2 = fbm(cp * 4.1 - vec2(uTime*0.01, 0.0));
          float cloud = smoothstep(0.55 - uCloud*0.25, 0.85, c*0.7 + c2*0.4);
          cloud *= smoothstep(-0.02, 0.2, dir.y);
          vec3 cloudCol = mix(vec3(0.86,0.9,0.95), vec3(0.26,0.29,0.36), uNight*0.85);
          cloudCol = mix(cloudCol, uSunColor*1.1, pow(sd, 4.0)*0.55);
          col = mix(col, cloudCol, cloud * (0.35 + uCloud*0.55));
          // rain haze
          col = mix(col, vec3(0.42,0.47,0.52), uRain*0.22);
          // stars handled by separate points
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = -1000;
    return mesh;
  }

  buildStars() {
    const count = 1400;
    const pos = new Float32Array(count * 3);
    const rng = mulberry32(99);
    for (let i = 0; i < count; i++) {
      const th = rng() * Math.PI * 2;
      const ph = Math.acos(0.12 + rng() * 0.85);
      const r = 4600;
      pos[i*3] = Math.cos(th) * Math.sin(ph) * r;
      pos[i*3+1] = Math.cos(ph) * r;
      pos[i*3+2] = Math.sin(th) * Math.sin(ph) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ color: 0xdfefff, size: 3.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
    const pts = new THREE.Points(g, m);
    pts.frustumCulled = false;
    pts.renderOrder = -900;
    return pts;
  }

  buildComposer() {
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.55, 0.7, 0.92);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    if (this.composer) {
      this.composer.setSize(w, h);
      this.composer.setPixelRatio(this.renderer.getPixelRatio());
    }
  }

  setQuality(name) {
    if (!QUALITY[name]) return;
    this.quality = name;
    const q = QUALITY[name];
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pixel));
    this.renderer.shadowMap.enabled = q.shadows;
    if (this.sun.shadow.mapSize.x !== q.shadowSize) {
      this.sun.shadow.mapSize.set(q.shadowSize, q.shadowSize);
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    }
    this.sun.castShadow = q.shadows;
    if (this.scene.fog) this.scene.fog.density = 1 / q.fog;
    this.resize();
  }

  setEnvironment(timeOfDay, cloudiness, rain) {
    this.timeOfDay = timeOfDay;
    this.cloudiness = cloudiness;
    this.rain = rain;
    this.updateSky();
  }

  updateSky() {
    const t = this.timeOfDay;
    // sun angle: sunrise 6, noon 13, sunset 19.4
    const dayT = (t - 6) / 14;
    const ang = Math.PI * (1 - Math.min(Math.max(dayT, 0), 1));
    const sunEl = Math.sin(ang);
    const az = Math.PI * 0.86 + (t / 24) * Math.PI * 0.4;
    this.sunDir.set(Math.cos(az) * Math.cos(ang * 0.9), Math.max(sunEl, -0.4), Math.sin(az) * Math.cos(ang * 0.7)).normalize();
    if (sunEl < -0.08) {
      // moon
      this.sunDir.set(Math.cos(az + Math.PI) * 0.6, 0.55, Math.sin(az + Math.PI) * 0.6).normalize();
    }
    const u = this.sky.material.uniforms;
    u.uSunDir.value.copy(this.sunDir);
    const dawn = smoothstepJS(5.2, 7.5, t) * (1 - smoothstepJS(8.5, 11, t));
    const dusk = smoothstepJS(16.5, 19.4, t) * (1 - smoothstepJS(20.2, 22, t));
    const night = t < 5.5 || t > 20.5 ? 1 : Math.max(smoothstepJS(20, 21.5, t), 1 - smoothstepJS(5.2, 6.6, t));
    const day = 1 - night;
    this.nightAmount = night;
    const top = new THREE.Color(0x1d4d8f).lerp(new THREE.Color(0x0a1024), night);
    const mid = new THREE.Color(0x9dc7e8).lerp(new THREE.Color(0x1a2740), night);
    let bottom = new THREE.Color(0xffd9a8).lerp(new THREE.Color(0x2a3550), night);
    bottom.lerp(new THREE.Color(0xff9a6b), Math.max(dawn, dusk) * 0.7);
    const sunCol = new THREE.Color(0xffe6bd).lerp(new THREE.Color(0xff8a5c), Math.max(dawn, dusk));
    u.uTop.value.copy(top);
    u.uMid.value.copy(mid);
    u.uBottom.value.copy(bottom);
    u.uSunColor.value.copy(night > 0.5 ? new THREE.Color(0x9fb6ff) : sunCol);
    u.uNight.value = night;
    u.uCloud.value = this.cloudiness;
    u.uRain.value = this.rain;

    const fogCol = bottom.clone().lerp(mid, 0.4).lerp(new THREE.Color(0x8d99a5), this.rain * 0.55);
    this.fogColor.copy(fogCol);
    this.scene.fog.color.copy(fogCol);
    this.scene.fog.density = 1 / QUALITY[this.quality].fog * (1 + this.rain * 1.4);
    this.renderer.setClearColor(fogCol);

    this.hemi.intensity = 0.2 + day * 0.85;
    this.hemi.color.copy(new THREE.Color(0xa9c8ea).lerp(new THREE.Color(0x415e8a), night));
    this.hemi.groundColor.copy(new THREE.Color(0x5d4f3e).lerp(new THREE.Color(0x11141c), night));

    const sunInt = Math.max(0, sunEl) ** 0.7 * 2.6;
    const sunColor = new THREE.Color(0xffe0b0).lerp(new THREE.Color(0xffa06a), Math.max(dawn, dusk) * 0.8);
    if (night > 0.55) {
      this.sun.color.set(0x8fa8e8);
      this.sun.intensity = 0.28;
    } else {
      this.sun.color.copy(sunColor);
      this.sun.intensity = Math.max(0.25, sunInt);
    }
    this.stars.material.opacity = Math.max(0, night - 0.35) * 0.9;
    this.renderer.toneMappingExposure = 0.98 + dusk * 0.12 - night * 0.18;
  }

  update(dt, focus) {
    const u = this.sky.material.uniforms;
    u.uTime.value += dt;
    // shadow camera follows focus; keep stable texel-ish by rounding
    if (focus) {
      const fx = Math.round(focus.x / 8) * 8, fz = Math.round(focus.z / 8) * 8;
      this.sunTarget.position.set(fx, focus.y, fz);
      this.sun.position.set(fx + this.sunDir.x * 180, focus.y + Math.max(60, this.sunDir.y * 190 + 60), fz + this.sunDir.z * 180);
    }
    this.stars.position.set(this.camera.position.x, 0, this.camera.position.z);
    this.sky.position.copy(this.camera.position);
  }

  render() {
    if (QUALITY[this.quality].bloom && this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }
}

function smoothstepJS(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
