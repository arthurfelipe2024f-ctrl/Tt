import * as THREE from 'three';
import { clamp, lerp, angleDiff, dampAngle, rand, pick } from '../core/utils.js';
import { groundHeight, WATER_LEVEL } from '../world/terrain.js';

export const VEHICLE_TYPES = {
  sedan:     { kind: 'car', w: 1.9, l: 4.5, h: 1.45, max: 36, accel: 8.5, brake: 20, turn: 1.15, wr: 0.34, color: 0x5a6b7a, seats: 4 },
  hatch:     { kind: 'car', w: 1.8, l: 3.83, h: 1.5, max: 32, accel: 8, brake: 19, turn: 1.28, wr: 0.32, color: 0xc8b04a, seats: 4 },
  sports:    { kind: 'car', w: 1.96, l: 4.4, h: 1.12, max: 52, accel: 15, brake: 24, turn: 1.3, wr: 0.35, color: 0xc84a3a, seats: 2 },
  tuner:     { kind: 'car', w: 1.9, l: 4.2, h: 1.1, max: 46, accel: 13, brake: 22, turn: 1.35, wr: 0.34, color: 0x3a8ac8, seats: 2 },
  super:     { kind: 'car', w: 2.05, l: 4.7, h: 1.02, max: 62, accel: 19, brake: 27, turn: 1.22, wr: 0.36, color: 0xe8c15a, seats: 2 },
  suv:       { kind: 'car', w: 2.05, l: 4.9, h: 1.8, max: 34, accel: 7.5, brake: 19, turn: 1.02, wr: 0.42, color: 0x3a4a3a, seats: 5 },
  pickup:    { kind: 'car', w: 2.0, l: 5.2, h: 1.7, max: 33, accel: 7.2, brake: 18, turn: 1.0, wr: 0.44, color: 0x8a5a3a, seats: 3 },
  taxi:      { kind: 'car', w: 1.9, l: 4.6, h: 1.5, max: 37, accel: 9, brake: 20, turn: 1.16, wr: 0.34, color: 0xe8c13a, seats: 4 },
  police:    { kind: 'car', w: 2.0, l: 4.7, h: 1.55, max: 44, accel: 13, brake: 23, turn: 1.2, wr: 0.36, color: 0xe8eef2, seats: 4, siren: true },
  ambulance: { kind: 'car', w: 2.1, l: 5.2, h: 2.1, max: 36, accel: 8, brake: 19, turn: 0.95, wr: 0.42, color: 0xf0f2f4, seats: 3 },
  bus:       { kind: 'car', w: 2.5, l: 11.5, h: 3.1, max: 26, accel: 4.5, brake: 14, turn: 0.72, wr: 0.52, color: 0x3a7a8a, seats: 20 },
  truck:     { kind: 'car', w: 2.4, l: 8.2, h: 2.8, max: 27, accel: 4.8, brake: 15, turn: 0.78, wr: 0.5, color: 0x7a3a32, seats: 2 },
  bike:      { kind: 'bike', w: 0.75, l: 2.1, h: 1.35, max: 42, accel: 12, brake: 22, turn: 1.7, wr: 0.33, color: 0x2a2e33, seats: 1 },
  boat:      { kind: 'boat', w: 2.7, l: 7.2, h: 1.9, max: 30, accel: 6.5, brake: 7, turn: 0.8, wr: 0.1, color: 0xe8e4d8, seats: 5 },
  jet:       { kind: 'jet', w: 1.2, l: 3.0, h: 1.2, max: 36, accel: 10, brake: 6, turn: 1.6, wr: 0.1, color: 0xd84a3a, seats: 1 },
  heli:      { kind: 'heli', w: 3.2, l: 8.5, h: 3.0, max: 45, accel: 9, brake: 8, turn: 1.2, wr: 0.2, color: 0x2a3a4a, seats: 4 },
  plane:     { kind: 'plane', w: 9.0, l: 10.0, h: 3.2, max: 70, accel: 8, brake: 6, turn: 0.85, wr: 0.3, color: 0xe8eef2, seats: 4 },
};

function makeMat(color, metal = 0.45, rough = 0.4) {
  return new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough });
}

export class Vehicle {
  constructor(scene, type, x, z, rot = 0, opts = {}) {
    this.scene = scene;
    this.type = type;
    this.spec = VEHICLE_TYPES[type] || VEHICLE_TYPES.sedan;
    this.kind = this.spec.kind;
    this.x = x; this.z = z;
    this.rot = rot;
    this.heading = rot;
    this.vx = 0; this.vz = 0;
    this.speed = 0;
    this.steerInput = 0;
    this.damage = 0;
    this.fuel = 0.75 + Math.random() * 0.25;
    this.engineOn = true;
    this.lightsOn = false;
    this.sirenOn = false;
    this.occupied = false;
    this.driver = null;
    this.braking = false;
    this.worldY = groundHeight(x, z);
    this.wheels = [];
    this.frontWheels = [];
    this.bodyMat = makeMat(this.spec.color, this.type === 'super' || this.type === 'sports' ? 0.75 : 0.4, this.type === 'super' ? 0.18 : 0.42);
    this.detailColor = opts.color || this.spec.color;
    this.group = new THREE.Group();
    this.group.position.set(x, this.worldY, z);
    this.group.rotation.y = rot;
    this.group.userData.vehicle = this;
    this.headlights = [];
    scene.add(this.group);
    this.build();
    this.altitude = 0;
    this.lift = 0;
    this.pitch = 0;
    this.roll = 0;
    this.sirenPhase = 0;
    this.ai = null;
    this.name = opts.name || this.type.toUpperCase();
    this.stolen = false;
    this.owned = opts.owned || false;
    this.lastCrash = 0;
  }

  build() {
    const s = this.spec;
    const g = this.group;
    const bodyMat = this.bodyMat;
    const darkMat = makeMat(0x16191d, 0.5, 0.5);
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x1a2b33, metalness: 0.35, roughness: 0.1, transparent: true, opacity: 0.82, envMapIntensity: 1.4 });
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xfff2c8, toneMapped: false });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff3a3a, toneMapped: false });
    const chrome = makeMat(0x9aa4aa, 0.9, 0.18);
    const w = s.w, l = s.l, h = s.h;

    const addBox = (bw, bh, bd, x, y, z, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
      m.position.set(x, y, z);
      m.castShadow = true; m.receiveShadow = true;
      g.add(m);
      return m;
    };

    if (this.kind === 'car') {
      if (this.type === 'bus') {
        addBox(w, h * 0.86, l, 0, h * 0.55, 0, bodyMat);
        addBox(w * 0.98, h * 0.36, l * 0.94, 0, h * 0.86, 0, glassMat);
        for (let i = 0; i < 5; i++) addBox(w + 0.02, 0.25, 0.1, 0, h * 0.35, -l / 2 + 1.4 + i * 2.2, chrome);
        addBox(w * 0.7, 0.2, 0.15, 0, h * 1.02, -l * 0.42, chrome);
      } else if (this.type === 'truck') {
        addBox(w, h * 0.42, l * 0.32, 0, h * 0.45, l * 0.34, bodyMat);
        addBox(w * 0.9, h * 0.42, l * 0.3, 0, h * 0.85, l * 0.34, glassMat);
        addBox(w * 1.02, h * 0.6, l * 0.6, 0, h * 0.62, -l * 0.17, makeMat(0x8a8f94, 0.3, 0.6));
        addBox(w * 1.02, h * 0.05, l * 0.6, 0, h * 0.94, -l * 0.17, chrome);
      } else {
        const low = this.type === 'sports' || this.type === 'super' || this.type === 'tuner';
        const tall = this.type === 'suv' || this.type === 'ambulance' || this.type === 'pickup';
        const baseY = s.wr + 0.18;
        addBox(w, 0.42, l, 0, baseY + 0.2, 0, bodyMat);
        addBox(w * 0.94, 0.3, l * 0.96, 0, baseY + 0.5, 0, bodyMat);
        if (low) {
          addBox(w * 0.82, 0.36, l * 0.4, 0, baseY + 0.72, -l * 0.08, bodyMat);
          addBox(w * 0.72, 0.28, l * 0.34, 0, baseY + 0.9, -l * 0.1, glassMat);
          addBox(w * 0.9, 0.06, 0.4, 0, baseY + 0.86, -l * 0.47, bodyMat);
          const wing = addBox(w * 0.85, 0.05, 0.35, 0, baseY + 0.98, -l * 0.46, darkMat);
          addBox(0.08, 0.2, 0.2, -w * 0.35, baseY + 0.9, -l * 0.46, darkMat);
          addBox(0.08, 0.2, 0.2, w * 0.35, baseY + 0.9, -l * 0.46, darkMat);
          addBox(w * 0.86, 0.1, l * 0.5, 0, baseY + 0.38, 0, darkMat);
        } else if (tall) {
          addBox(w * 0.92, 0.55, l * 0.62, 0, baseY + 0.7, -l * 0.04, bodyMat);
          addBox(w * 0.84, 0.36, l * 0.56, 0, baseY + 1.02, -l * 0.04, glassMat);
          if (this.type === 'pickup') {
            addBox(w * 0.9, 0.36, l * 0.42, 0, baseY + 0.52, -l * 0.28, darkMat);
          }
          addBox(w * 0.86, 0.08, l * 0.7, 0, baseY + 1.18, -l * 0.04, bodyMat);
        } else {
          addBox(w * 0.86, 0.36, l * 0.5, 0, baseY + 0.72, -l * 0.06, bodyMat);
          addBox(w * 0.78, 0.3, l * 0.44, 0, baseY + 0.9, -l * 0.08, glassMat);
          addBox(w * 0.84, 0.06, l * 0.56, 0, baseY + 1.02, -l * 0.06, bodyMat);
        }
        // bumpers + trim
        addBox(w * 0.98, 0.17, 0.22, 0, baseY + 0.24, l / 2 - 0.07, chrome);
        addBox(w * 0.98, 0.17, 0.22, 0, baseY + 0.24, -l / 2 + 0.07, chrome);
        addBox(w + 0.02, 0.08, l * 0.9, 0, baseY + 0.32, 0, darkMat);
        // headlights
        this.headlights.push(addBox(0.42, 0.14, 0.06, -w * 0.32, baseY + 0.42, l / 2, lightMat));
        this.headlights.push(addBox(0.42, 0.14, 0.06, w * 0.32, baseY + 0.42, l / 2, lightMat));
        addBox(0.36, 0.12, 0.05, -w * 0.34, baseY + 0.42, -l / 2, tailMat);
        addBox(0.36, 0.12, 0.05, w * 0.34, baseY + 0.42, -l / 2, tailMat);
        // mirrors
        addBox(0.16, 0.1, 0.12, -w * 0.58, baseY + 0.78, l * 0.12, darkMat);
        addBox(0.16, 0.1, 0.12, w * 0.58, baseY + 0.78, l * 0.12, darkMat);
        // plate
        addBox(0.42, 0.12, 0.04, 0, baseY + 0.25, -l / 2 - 0.02, makeMat(0xd8d8c8, 0.1, 0.7));
      }
      // police / taxi / ambulance details
      if (this.type === 'police') {
        const barMat = new THREE.MeshBasicMaterial({ color: 0xff3a3a, toneMapped: false });
        this.sirenBar = addBox(1.0, 0.14, 0.3, 0, s.h * 0.98, -0.1, barMat);
        this.sirenBar2 = addBox(0.45, 0.14, 0.3, 0.3, s.h * 0.98, -0.1, new THREE.MeshBasicMaterial({ color: 0x3a6aff, toneMapped: false }));
        addBox(w * 0.6, 0.32, 0.08, 0, 0.8, 0.1, new THREE.MeshStandardMaterial({ color: 0x1a2530 }));
      }
      if (this.type === 'taxi') {
        addBox(0.7, 0.22, 0.3, 0, s.h * 0.95, -0.1, new THREE.MeshBasicMaterial({ color: 0xffd84a, toneMapped: false }));
        addBox(w * 0.7, 0.12, 0.1, 0, 0.75, 0.15, darkMat);
      }
      if (this.type === 'ambulance') {
        addBox(w * 0.9, 0.25, l * 0.5, 0, s.h * 0.92, -l * 0.05, new THREE.MeshBasicMaterial({ color: 0xd83a3a }));
        this.sirenBar = addBox(0.8, 0.13, 0.25, 0, s.h * 1.02, -0.2, new THREE.MeshBasicMaterial({ color: 0xff5a3a, toneMapped: false }));
      }
      // wheels
      const wheelPositions = [
        [-w / 2 + 0.05, l * 0.3], [w / 2 - 0.05, l * 0.3],
        [-w / 2 + 0.05, -l * 0.3], [w / 2 - 0.05, -l * 0.3],
      ];
      if (this.type === 'bus' || this.type === 'truck') {
        wheelPositions[1][1] = l * 0.34; wheelPositions[3][1] = -l * 0.32;
      }
      for (const [wx, wz] of wheelPositions) {
        this.addWheel(wx, wz, s.wr);
      }
      this.cabinOffset = new THREE.Vector3(0, 0.85, -0.1);
    } else if (this.kind === 'bike') {
      const wheelF = this.addWheel(0, l * 0.42, 0.36, true);
      const wheelB = this.addWheel(0, -l * 0.42, 0.36, false);
      addBox(0.16, 0.5, 1.1, 0, 0.55, 0, bodyMat);
      addBox(0.2, 0.22, 0.5, 0, 0.85, 0.05, darkMat);
      addBox(0.5, 0.06, 0.12, 0, 1.0, 0.62, chrome);
      addBox(0.1, 0.6, 0.12, 0, 0.8, 0.58, chrome);
      addBox(0.28, 0.35, 0.06, 0, 0.65, -0.62, bodyMat);
      this.headlights.push(addBox(0.14, 0.1, 0.04, 0, 0.92, 0.72, lightMat));
      this.cabinOffset = new THREE.Vector3(0, 0.95, -0.05);
    } else if (this.kind === 'boat') {
      addBox(w, 0.7, l, 0, 0.35, 0, bodyMat);
      const bow = new THREE.Mesh(new THREE.ConeGeometry(w * 0.5, 2.2, 4), bodyMat);
      bow.rotation.x = Math.PI / 2;
      bow.rotation.y = Math.PI / 4;
      bow.position.set(0, 0.4, l / 2 + 0.6);
      bow.scale.set(1, 1, 0.35);
      g.add(bow);
      addBox(w * 0.78, 0.55, l * 0.42, 0, 1.0, -l * 0.12, bodyMat);
      addBox(w * 0.7, 0.32, l * 0.32, 0, 1.28, -l * 0.14, glassMat);
      addBox(w * 0.9, 0.12, l * 0.7, 0, 0.72, -l * 0.05, darkMat);
      addBox(w * 0.7, 0.4, 0.12, 0, 0.9, l * 0.34, glassMat);
      this.headlights.push(addBox(0.2, 0.12, 0.06, 0, 0.85, l / 2 + 1.2, lightMat));
      this.cabinOffset = new THREE.Vector3(0, 1.1, -l * 0.15);
      this.bobT = rand(0, 10);
    } else if (this.kind === 'jet') {
      addBox(w, 0.4, l, 0, 0.25, 0, bodyMat);
      addBox(w * 0.6, 0.3, l * 0.5, 0, 0.55, -0.2, bodyMat);
      addBox(0.1, 0.5, 0.1, 0, 0.75, 0.6, chrome);
      addBox(0.5, 0.06, 0.1, 0, 1.0, 0.6, chrome);
      this.cabinOffset = new THREE.Vector3(0, 0.7, -0.1);
      this.bobT = rand(0, 10);
    } else if (this.kind === 'heli') {
      addBox(2.2, 1.4, 4.2, 0, 1.0, 0.2, bodyMat);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(1.0, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), glassMat);
      nose.rotation.x = Math.PI / 2;
      nose.position.set(0, 1.1, 2.2);
      g.add(nose);
      addBox(0.5, 0.5, 5.0, 0, 1.2, -3.2, bodyMat);
      addBox(0.2, 1.6, 0.8, 0, 1.8, -5.6, bodyMat);
      this.rotor = new THREE.Group();
      this.rotor.position.set(0, 2.1, 0.1);
      const bladeMat = makeMat(0x2a2e33, 0.4, 0.5);
      for (let i = 0; i < 3; i++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(11, 0.08, 0.38), bladeMat);
        b.rotation.y = (i / 3) * Math.PI * 2;
        this.rotor.add(b);
      }
      g.add(this.rotor);
      this.tailRotor = new THREE.Group();
      this.tailRotor.position.set(0.25, 1.75, -5.6);
      const tb = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 0.2), bladeMat);
      this.tailRotor.add(tb);
      g.add(this.tailRotor);
      for (const dx of [-1.1, 1.1]) addBox(0.15, 0.15, 4.4, dx, 0.25, 0.1, chrome);
      for (const dx of [-1.1, 1.1]) addBox(0.15, 0.7, 0.15, dx, 0.5, 1.4, chrome);
      this.cabinOffset = new THREE.Vector3(0, 1.55, 0.3);
      this.headlights.push(addBox(0.25, 0.2, 0.1, 0, 1.1, 2.9, lightMat));
    } else if (this.kind === 'plane') {
      addBox(1.6, 1.5, 9.0, 0, 1.3, 0, bodyMat);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.8, 2.4, 12), bodyMat);
      nose.rotation.x = Math.PI / 2;
      nose.position.set(0, 1.3, 5.4);
      g.add(nose);
      addBox(14, 0.2, 2.2, 0, 1.4, 0.3, bodyMat);
      addBox(4.0, 0.15, 1.2, 0, 1.5, -3.9, bodyMat);
      addBox(0.2, 2.0, 1.2, 0, 2.2, -4.2, bodyMat);
      addBox(0.3, 1.7, 1.7, 0, 1.7, -4.2, bodyMat);
      addBox(1.4, 0.4, 0.4, 0, 1.2, 2.8, glassMat);
      this.prop = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.2, 0.1), makeMat(0x2a2e33));
      this.prop.position.set(0, 1.3, 6.0);
      g.add(this.prop);
      for (const dx of [-4, 4]) addBox(0.4, 0.6, 1.2, dx, 0.5, 0.2, darkMat);
      this.cabinOffset = new THREE.Vector3(0, 1.9, 1.2);
      this.altitude = 0;
    }

    // headlight spots (only enabled for player)
    for (const side of [-1, 1]) {
      const spot = new THREE.SpotLight(0xfff0c8, 0, 55, 0.42, 0.5, 1.4);
      spot.position.set(side * w * 0.3, 0.8, l / 2);
      spot.target.position.set(side * w * 0.5, 0, l / 2 + 20);
      g.add(spot);
      g.add(spot.target);
      this.headlights.push(spot);
      this.spotlights = this.spotlights || [];
      this.spotlights.push(spot);
    }
    // taillight glow meshes already basic
    this.sirenLight = new THREE.PointLight(0xff2222, 0, 22, 2);
    this.sirenLight.position.set(0, s.h + 0.4, 0);
    g.add(this.sirenLight);
  }

  addWheel(x, z, r, steer = false) {
    const pivot = new THREE.Group();
    pivot.position.set(x, r, z);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.26, 12), makeMat(0x141618, 0.1, 0.85));
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, 0.28, 8), makeMat(0x9aa0a6, 0.8, 0.3));
    rim.rotation.z = Math.PI / 2;
    tire.add(rim);
    pivot.add(tire);
    this.group.add(pivot);
    const w = { pivot, tire, steer, r };
    this.wheels.push(w);
    if (steer) this.frontWheels.push(w);
    return w;
  }

  setOccupied(v) {
    this.occupied = v;
    if (!v) { this.speed = 0; this.vx = this.vz = 0; }
  }

  enter(driver) {
    this.occupied = true;
    this.driver = driver;
    this.engineOn = true;
    this.spotlights?.forEach((s) => { s.intensity = this.lightsOn ? 20 : 0; });
  }

  exit() {
    this.occupied = false;
    this.driver = null;
    this.steerInput = 0;
    this.spotlights?.forEach((s) => { s.intensity = 0; });
  }

  setLights(on) {
    this.lightsOn = on;
    this.spotlights?.forEach((s) => { s.intensity = on ? 26 : 0; });
  }

  setSiren(on) {
    this.sirenOn = on;
    if (this.sirenLight) this.sirenLight.intensity = on ? 8 : 0;
  }

  get speedKmh() { return Math.abs(this.speed) * 3.6; }

  update(dt, controls, world, timeOfDay = 12) {
    const s = this.spec;
    const thr = controls.throttle || 0;
    const steer = controls.steer || 0;
    const hb = !!controls.handbrake;
    this.steerInput = steer;
    const night = timeOfDay < 6.2 || timeOfDay > 19.2;
    if (night && !this.lightsOn && this.occupied) this.setLights(true);
    if (this.type === 'police' && this.occupied) this.setSiren(true);

    if (this.kind === 'heli') return this.updateHeli(dt, controls, world);
    if (this.kind === 'plane') return this.updatePlane(dt, controls, world);

    const forwardX = Math.sin(this.heading), forwardZ = Math.cos(this.heading);
    const rightX = Math.cos(this.heading), rightZ = -Math.sin(this.heading);
    let fwdSpeed = this.vx * forwardX + this.vz * forwardZ;
    let latSpeed = this.vx * rightX + this.vz * rightZ;

    if (this.kind === 'boat' || this.kind === 'jet') {
      const waterOk = groundHeight(this.x, this.z) < WATER_LEVEL - 0.15;
      const max = s.max * (waterOk ? 1 : 0.15);
      if (waterOk) fwdSpeed += thr * s.accel * dt;
      else fwdSpeed -= fwdSpeed * dt * 3;
      fwdSpeed -= fwdSpeed * Math.abs(fwdSpeed) * 0.0016 * dt;
      if (Math.abs(thr) < 0.05) fwdSpeed -= fwdSpeed * 0.35 * dt;
      fwdSpeed = clamp(fwdSpeed, -s.max * 0.35, max);
      if (hb) fwdSpeed -= fwdSpeed * 2 * dt;
      const turn = steer * s.turn * clamp(Math.abs(fwdSpeed) / 7, 0, 1) * dt * Math.sign(fwdSpeed || 1);
      this.heading += turn;
      const drift = hb ? 0.2 : 0.9;
      this.vx = Math.sin(this.heading) * fwdSpeed + rightX * latSpeed * (1 - drift);
      this.vz = Math.cos(this.heading) * fwdSpeed + rightZ * latSpeed * (1 - drift);
      this.x += this.vx * dt;
      this.z += this.vz * dt;
      const gh = groundHeight(this.x, this.z);
      this.worldY = Math.max(WATER_LEVEL + 0.05, gh);
      this.bobT = (this.bobT || 0) + dt;
      const bob = Math.sin(this.bobT * 1.6) * 0.08 + Math.sin(this.bobT * 2.7) * 0.04;
      this.group.position.set(this.x, this.worldY + bob - 0.1, this.z);
      this.group.rotation.z = Math.sin(this.bobT * 1.3) * 0.02 + steer * 0.04;
      this.group.rotation.x = Math.cos(this.bobT * 1.1) * 0.015;
      this.group.rotation.y = this.heading;
      this.speed = fwdSpeed;
      this.damage = Math.min(1, this.damage + Math.abs(fwdSpeed) * dt * 0.0004);
      if (this.spotlights) this.spotlights.forEach((sp) => { sp.intensity = this.lightsOn ? 18 : 0; });
      return;
    }

    let accel = s.accel * (this.damage > 0.7 ? 0.55 : 1) * (this.fuel > 0.02 ? 1 : 0);
    if (thr > 0) fwdSpeed += accel * thr * dt;
    else if (thr < 0) {
      if (fwdSpeed > 0.4) fwdSpeed += s.brake * thr * dt;
      else fwdSpeed += accel * 0.55 * thr * dt;
    }
    this.braking = thr < -0.1 || hb;
    // drag
    fwdSpeed -= fwdSpeed * Math.abs(fwdSpeed) * 0.00055 * dt;
    if (thr === 0) fwdSpeed -= fwdSpeed * 0.7 * dt;
    fwdSpeed = clamp(fwdSpeed, -s.max * 0.32, s.max);
    if (hb) fwdSpeed -= fwdSpeed * 3.2 * dt;
    const grip = hb ? 0.9 : (this.kind === 'bike' ? 6.5 : 5.2);
    latSpeed -= latSpeed * Math.min(1, grip * dt);
    const turnSpeed = steer * s.turn * clamp(Math.abs(fwdSpeed) / 9, 0, 1) * (hb ? 1.5 : 1) * dt * Math.sign(fwdSpeed || 1);
    this.heading += turnSpeed;
    this.rot = this.heading;
    this.vx = Math.sin(this.heading) * fwdSpeed + rightX * latSpeed;
    this.vz = Math.cos(this.heading) * fwdSpeed + rightZ * latSpeed;
    this.x += this.vx * dt;
    this.z += this.vz * dt;
    this.speed = fwdSpeed;
    this.fuel = Math.max(0, this.fuel - Math.abs(thr) * dt * (0.00055 + Math.abs(fwdSpeed) * 0.00004));

    // terrain follow
    const gh = groundHeight(this.x, this.z);
    this.worldY = gh;
    const aheadX = this.x + Math.sin(this.heading) * 1.4;
    const aheadZ = this.z + Math.cos(this.heading) * 1.4;
    const ghA = groundHeight(aheadX, aheadZ);
    const targetPitch = Math.atan2(ghA - gh, 1.4);
    const rightY = groundHeight(this.x + rightX * 1.1, this.z + rightZ * 1.1);
    const leftY = groundHeight(this.x - rightX * 1.1, this.z - rightZ * 1.1);
    const targetRoll = Math.atan2(rightY - leftY, 2.2) - steer * clamp(Math.abs(fwdSpeed) / s.max, 0, 1) * 0.05;
    this.pitch = lerp(this.pitch, -targetPitch, Math.min(1, dt * 8));
    this.roll = lerp(this.roll, -targetRoll, Math.min(1, dt * 8));
    this.group.position.set(this.x, this.worldY + s.wr * 0.15, this.z);
    this.group.rotation.set(this.pitch, this.heading, this.roll);

    // wheels
    for (const wheel of this.wheels) {
      wheel.tire.rotation.x += fwdSpeed * dt / wheel.r;
      if (wheel.steer) wheel.pivot.rotation.y = steer * 0.45;
    }
    // collision
    this.resolveCollisions(world, dt);

    // siren animation
    if (this.sirenBar) {
      this.sirenPhase += dt * 8;
      const on = this.sirenOn;
      this.sirenBar.material.color.setHex(on && Math.sin(this.sirenPhase) > 0 ? 0xff2020 : 0x401010);
      if (this.sirenBar2) this.sirenBar2.material.color.setHex(on && Math.sin(this.sirenPhase) < 0 ? 0x2040ff : 0x101040);
      if (this.sirenLight) {
        this.sirenLight.color.setHex(Math.sin(this.sirenPhase) > 0 ? 0xff2020 : 0x2040ff);
        this.sirenLight.intensity = on ? 6 : 0;
      }
    }
    // engine smoke / damage visual
    if (this.damage > 0.05) {
      const dmgDark = Math.min(0.7, this.damage * 0.9);
      this.bodyMat.color.copy(new THREE.Color(this.detailColor).multiplyScalar(1 - dmgDark * 0.55));
    }
    this.altitude = 0;
  }

  resolveCollisions(world, dt) {
    const radius = Math.max(this.spec.w, this.spec.l * 0.5) * 0.42;
    const res = world.resolveCollision(this.x, this.z, radius);
    if (Math.abs(res.x - this.x) > 0.001 || Math.abs(res.z - this.z) > 0.001) {
      const impact = Math.abs(this.speed);
      this.x = res.x; this.z = res.z;
      this.vx *= 0.3; this.vz *= 0.3;
      this.speed *= 0.35;
      if (impact > 3) {
        const dmg = Math.min(0.35, impact * 0.012);
        this.damage = Math.min(1, this.damage + dmg);
        if (this.driver?.onCrash) this.driver.onCrash(impact);
      }
    }
    const lim = 1620;
    if (this.x > lim) { this.x = lim; this.vx = 0; }
    if (this.x < -lim) { this.x = -lim; this.vx = 0; }
    if (this.z > lim) { this.z = lim; this.vz = 0; }
    if (this.z < -lim) { this.z = -lim; this.vz = 0; }
  }

  updateHeli(dt, controls, world) {
    const s = this.spec;
    const thr = controls.throttle || 0;
    const steer = controls.steer || 0;
    this.rotor.rotation.y += dt * 34;
    this.tailRotor.rotation.z += dt * 40;
    const gh = groundHeight(this.x, this.z);
    const groundY = Math.max(gh, WATER_LEVEL) + 1.4;
    const targetAlt = controls.ascend ? 40 : controls.descend ? 0 : Math.max(this.altitude, 0);
    this.altitude = clamp(this.altitude + (controls.ascend ? 10 : controls.descend ? -10 : 0) * dt, 0, 90);
    this.speed += thr * s.accel * dt;
    this.speed -= this.speed * 0.9 * dt;
    this.speed = clamp(this.speed, -s.max * 0.35, s.max);
    this.heading += steer * s.turn * dt * (this.speed > 3 ? 1 : 0.3);
    this.x += Math.sin(this.heading) * this.speed * dt;
    this.z += Math.cos(this.heading) * this.speed * dt;
    this.group.position.set(this.x, groundY + this.altitude + 1.0, this.z);
    this.group.rotation.y = this.heading;
    this.group.rotation.x = lerp(this.group.rotation.x, -this.speed * 0.0015, dt * 2);
    this.group.rotation.z = lerp(this.group.rotation.z, -steer * 0.12, dt * 2);
    this.speedKmh;
    if (this.occupied && this.spotlights) this.spotlights.forEach((sp) => { sp.intensity = this.lightsOn ? 22 : 0; });
  }

  updatePlane(dt, controls, world) {
    const s = this.spec;
    const steer = controls.steer || 0;
    const thr = controls.throttle || 0;
    const gh = groundHeight(this.x, this.z);
    this.speed += (thr >= 0 ? 7 : -6) * dt;
    this.speed = clamp(this.speed, 0, s.max);
    const airborne = this.speed > 28;
    if (airborne) this.altitude = Math.min(140, this.altitude + (this.speed - 28) * 0.12 * dt);
    else this.altitude = Math.max(0, this.altitude - 15 * dt);
    this.heading += steer * s.turn * dt * clamp(this.speed / 30, 0.2, 1.2);
    this.x += Math.sin(this.heading) * this.speed * dt;
    this.z += Math.cos(this.heading) * this.speed * dt;
    this.prop.rotation.z += dt * 40;
    this.group.position.set(this.x, Math.max(gh, WATER_LEVEL) + 1.0 + this.altitude, this.z);
    this.group.rotation.y = this.heading;
    this.group.rotation.x = lerp(this.group.rotation.x, -this.altitude * 0.002, dt);
    this.group.rotation.z = lerp(this.group.rotation.z, -steer * 0.2, dt);
    this.resolveCollisions(world, dt);
  }

  updateTraffic(dt, world, time, playerPos) {
    if (this.occupied) return;
    const s = this.spec;
    if (!this.ai) return;
    const ai = this.ai;
    const distPlayer = Math.hypot(this.x - playerPos.x, this.z - playerPos.z);
    if (distPlayer > 420) return;
    const target = ai.targetNode;
    if (!target) return;
    const dx = target.x - this.x, dz = target.z - this.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 6 || ai.stuck > 12) {
      this.pickNextNode(world, ai);
    }
    const tx = ai.targetNode.x + Math.cos(ai.heading) * 3.6;
    const tz = ai.targetNode.z - Math.sin(ai.heading) * 3.6;
    const desired = Math.atan2(tx - this.x, tz - this.z);
    this.heading = dampAngle(this.heading, desired, 3.2, dt);
    // stop for red light near intersections
    const lightRed = (ai.targetNode.id % 2 === 1) && ((time * 0.9 + ai.targetNode.id) % 18) < 9;
    const nearNode = dist < 16;
    let targetSpeed = 11;
    if (lightRed && nearNode) targetSpeed = 0;
    if (this.isBlockedAhead(world)) targetSpeed = 0;
    if (ai.turnSlow) targetSpeed = Math.min(targetSpeed, 6);
    this.speed += clamp(targetSpeed - this.speed, -14 * dt, 7 * dt);
    // step
    this.x += Math.sin(this.heading) * this.speed * dt;
    this.z += Math.cos(this.heading) * this.speed * dt;
    const gh = groundHeight(this.x, this.z);
    // boats avoid land
    if (this.kind === 'boat' && gh > WATER_LEVEL - 0.4) {
      this.heading += Math.PI * 0.5 * dt;
      this.speed *= 0.6;
    }
    this.group.position.set(this.x, Math.max(gh, this.kind === 'boat' ? WATER_LEVEL : gh) + 0.05, this.z);
    this.group.rotation.set(0, this.heading, 0);
    for (const wheel of this.wheels) wheel.tire.rotation.x += this.speed * dt / wheel.r;
    ai.stuck = this.speed < 0.5 ? ai.stuck + dt : 0;
    this.ai.distance += this.speed * dt;
    this.speedKmh;
  }

  isBlockedAhead(world) {
    // simple ray probe for buildings
    const ax = this.x + Math.sin(this.heading) * (this.spec.l * 0.5 + 4);
    const az = this.z + Math.cos(this.heading) * (this.spec.l * 0.5 + 4);
    const boxes = world.colliderGrid.query(ax, az, 1.8);
    for (const b of boxes) {
      if (ax > b.minX - 1 && ax < b.maxX + 1 && az > b.minZ - 1 && az < b.maxZ + 1) return true;
    }
    return false;
  }

  pickNextNode(world, ai) {
    const node = ai.targetNode;
    const prev = ai.node;
    ai.node = node;
    ai.stuck = 0;
    ai.turnSlow = false;
    const candidates = node.n.filter((e) => e.node !== prev);
    const arr = candidates.length ? candidates : node.n;
    if (!arr.length) return;
    const e = pick(arr);
    ai.targetNode = e.node;
    ai.heading = Math.atan2(e.node.x - node.x, e.node.z - node.z);
    ai.turnSlow = Math.abs(angleDiff(ai.heading, this.heading)) > 1.2;
  }

  setAI(node, next) {
    this.ai = { node, targetNode: next, heading: Math.atan2(next.x - node.x, next.z - node.z), stuck: 0, distance: 0, turnSlow: false };
    this.heading = this.ai.heading;
  }

  repair() { this.damage = 0; this.fuel = 1; this.bodyMat.color.setHex(this.detailColor); }

  dispose() {
    this.scene.remove(this.group);
    this.group.traverse((o) => {
      if (o.isMesh) { o.geometry?.dispose?.(); }
    });
  }
}

export function spawnVehicles(scene, spawns, quality = 'high') {
  const max = quality === 'low' ? 22 : quality === 'medium' ? 32 : 44;
  const list = [];
  for (const sp of spawns.slice(0, max)) {
    const v = new Vehicle(scene, sp.type, sp.x, sp.z, sp.rot, sp);
    if (sp.police) v.isPolice = true;
    list.push(v);
  }
  return list;
}
