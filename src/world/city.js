import * as THREE from 'three';
import { CITY, CITY_ROADS_X, CITY_ROADS_Z, groundHeight, regionAt } from './terrain.js';
import { POIS, buildPoi } from './pois.js';
import { addBoxTo, quadGeometry } from './materials.js';
import { mulberry32, pick, rand, randInt, canvasTexture } from '../core/utils.js';

export function cityBlockCenters() {
  const out = [];
  for (let i = 0; i < CITY_ROADS_X.length - 1; i++) {
    for (let j = 0; j < CITY_ROADS_Z.length - 1; j++) {
      out.push({ x: (CITY_ROADS_X[i] + CITY_ROADS_X[i + 1]) / 2, z: (CITY_ROADS_Z[j] + CITY_ROADS_Z[j + 1]) / 2, i, j });
    }
  }
  return out;
}

function paintCityGround() {
  const ox = CITY.x0 - 30, oz = CITY.z0 - 30;
  const w = CITY.x1 - CITY.x0 + 60, d = CITY.z1 - CITY.z0 + 60;
  const cw = 1640, ch = Math.round(1640 * d / w);
  const c = document.createElement('canvas');
  c.width = cw; c.height = ch;
  const ctx = c.getContext('2d');
  const sx = cw / w, sz = ch / d;
  const X = (x) => (x - ox) * sx;
  const Z = (z) => (z - oz) * sz;
  ctx.fillStyle = '#8b877b';
  ctx.fillRect(0, 0, cw, ch);
  // block interiors
  const rng = mulberry32(42);
  const centers = cityBlockCenters();
  for (const b of centers) {
    const x0 = X(b.x - 42), z0 = Z(b.z - 42);
    const bw = 84 * sx, bd = 84 * sz;
    const park = rng() < 0.12;
    ctx.fillStyle = park ? '#5b6b48' : (rng() < 0.3 ? '#9a9487' : '#837f74');
    ctx.fillRect(x0 + 2, z0 + 2, bw - 4, bd - 4);
    if (park) {
      ctx.fillStyle = '#4d5c3d';
      ctx.beginPath();
      ctx.ellipse(x0 + bw * 0.5, z0 + bd * 0.5, bw * 0.3, bd * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // asphalt
  const roadW = 18;
  ctx.fillStyle = '#26282c';
  for (const rx of CITY_ROADS_X) ctx.fillRect(X(rx - roadW / 2), Z(CITY.z0 - 30), roadW * sx, (CITY.z1 - CITY.z0 + 60) * sz);
  for (const rz of CITY_ROADS_Z) ctx.fillRect(X(CITY.x0 - 30), Z(rz - roadW / 2), (CITY.x1 - CITY.x0 + 60) * sx, roadW * sz);
  // lane markings
  ctx.fillStyle = 'rgba(232,228,205,0.75)';
  for (const rx of CITY_ROADS_X) {
    for (let z = CITY.z0; z < CITY.z1; z += 8) {
      ctx.fillRect(X(rx - 0.15), Z(z), 0.3 * sx, 3.6 * sz);
    }
  }
  for (const rz of CITY_ROADS_Z) {
    for (let x = CITY.x0; x < CITY.x1; x += 8) {
      ctx.fillRect(X(x), Z(rz - 0.15), 3.6 * sx, 0.3 * sz);
    }
  }
  // crosswalks
  for (const rx of CITY_ROADS_X) for (const rz of CITY_ROADS_Z) {
    ctx.fillStyle = 'rgba(235,231,212,0.85)';
    for (let k = -3; k <= 3; k++) {
      ctx.fillRect(X(rx + k * 2.2 - 0.5), Z(rz - 10), 0.7 * sx, 20 * sz);
      ctx.fillRect(X(rx - 10), Z(rz + k * 2.2 - 0.5), 20 * sx, 0.7 * sz);
    }
  }
  // beach promenade strip
  ctx.fillStyle = '#c9bda2';
  ctx.fillRect(0, Z(462), cw, 10 * sz);
  ctx.strokeStyle = 'rgba(120,110,92,0.35)';
  for (let x = 0; x < cw; x += 8) {
    ctx.beginPath(); ctx.moveTo(x, Z(462)); ctx.lineTo(x, Z(472)); ctx.stroke();
  }
  // parking lot
  ctx.fillStyle = '#33363a';
  ctx.fillRect(X(-260), Z(408), 62 * sx, 52 * sz);
  ctx.strokeStyle = 'rgba(240,240,230,0.5)';
  ctx.lineWidth = 1;
  for (let k = 0; k < 10; k++) {
    ctx.beginPath(); ctx.moveTo(X(-255 + k * 6), Z(412)); ctx.lineTo(X(-255 + k * 6), Z(454)); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return { tex, ox, oz, w, d };
}

function makeBillboard(text, sub, accent) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#10151d';
  ctx.fillRect(0, 0, 512, 256);
  const grad = ctx.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, accent); grad.addColorStop(1, '#141d2c');
  ctx.fillStyle = grad;
  ctx.globalAlpha = 0.18;
  ctx.fillRect(0, 0, 512, 256);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = accent; ctx.lineWidth = 6; ctx.strokeRect(8, 8, 496, 240);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 76px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(text, 256, 118, 460);
  ctx.fillStyle = accent;
  ctx.font = '600 26px Inter, sans-serif';
  ctx.fillText(sub, 256, 180, 460);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '500 16px Inter, sans-serif';
  ctx.fillText('LEONORA · VIVA A NOITE', 256, 220);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildCity(scene, sink, quality = 'high') {
  const rng = mulberry32(20260613);
  const minQ = quality === 'low' ? 0.5 : quality === 'medium' ? 0.8 : 1;

  // ---------- ground ----------
  const ground = paintCityGround();
  const geo = new THREE.PlaneGeometry(ground.w, ground.d, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({ map: ground.tex, roughness: 0.72, metalness: 0.06, envMapIntensity: 0.4 });
  const groundMesh = new THREE.Mesh(geo, mat);
  groundMesh.position.set((CITY.x0 + CITY.x1) / 2, 2.67, (CITY.z0 + CITY.z1) / 2);
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  const poiByCenter = new Map(POIS.filter((p) => p.x >= CITY.x0 && p.x <= CITY.x1 && p.z >= CITY.z0 && p.z <= CITY.z1).map((p) => [`${p.x},${p.z}`, p]));
  const blocks = cityBlockCenters();
  const parkBlocks = [];
  const rooflines = [];
  const roofPropSpots = [];

  for (const b of blocks) {
    const key = `${b.x},${b.z}`;
    const poi = poiByCenter.get(key);
    if (poi) {
      buildPoi(poi, sink);
      continue;
    }
    const downtown = b.x >= -850 && b.x <= -550 && b.z >= -100 && b.z <= 200;
    const beach = b.z >= 350;
    const favela = b.x <= -950 && b.z >= 150;
    const residential = (b.x <= -850 || b.z <= -50) && !favela;
    if (rng() < 0.1) {
      parkBlocks.push(b);
      // park surface + fountain
      sink.furniture.push(coloredQuadHelper(b.x - 40, 2.7, b.z - 40, 80, 80, 0x54653f));
      addBoxTo(sink.furniture, b.x, 2.7, b.z, 3.2, 0.55, 3.2, 0x9a9488);
      addBoxTo(sink.furniture, b.x, 3.25, b.z, 2.4, 0.08, 2.4, 0x4f9aa8);
      addBoxTo(sink.furniture, b.x, 3.2, b.z, 0.5, 1.4, 0.5, 0x9a9488);
      continue;
    }
    const y = 2.68;
    if (downtown) {
      const w = 42 + rng() * 16, d = 34 + rng() * 14;
      const h = 38 + Math.pow(rng(), 1.6) * 68;
      const style = rng() < 0.58 ? 'glass' : rng() < 0.5 ? 'concrete' : 'hotel';
      sink.addBuilding(b.x, b.z, w, d, h, style, { y, setback: rng() < 0.55 ? 6 + rng() * 14 : 0 });
      rooflines.push([b.x, b.z, w, d, h]);
      roofPropSpots.push([b.x + rand(-w / 3, w / 3), y + h, b.z + rand(-d / 3, d / 3)]);
      // podium
      if (rng() < 0.6) sink.addBuilding(b.x, b.z + 0, w + 12, d + 10, 5 + rng() * 4, rng() < 0.5 ? 'stucco' : 'concrete', { y, noCollide: true, parapet: false });
    } else if (beach) {
      for (let k = 0; k < 2; k++) {
        const w = 30 + rng() * 8, d = 22 + rng() * 6;
        const h = 16 + rng() * 30;
        const off = k === 0 ? -20 : 20;
        sink.addBuilding(b.x + off, b.z, w, d, h, rng() < 0.65 ? 'hotel' : 'stucco', { y, setback: rng() < 0.4 ? 4 : 0 });
        rooflines.push([b.x + off, b.z, w, d, h]);
        roofPropSpots.push([b.x + off, y + h, b.z]);
        // balconies
        for (let fl = 1; fl < Math.min(4, Math.floor(h / 5)); fl++) {
          addBoxTo(sink.furniture, b.x + off, y + fl * 5, b.z + d / 2 + 0.9, w * 0.7, 0.16, 1.6, 0xd8d2c4);
        }
      }
    } else if (favela) {
      for (let k = 0; k < 3; k++) {
        const w = 16 + rng() * 10, d = 14 + rng() * 8;
        const h = 4 + rng() * 7;
        const style = pick(['favela1', 'favela2', 'favela3']);
        const px = b.x + rand(-20, 20), pz = b.z + rand(-20, 20);
        if (Math.hypot(px - b.x, pz - b.z) < 24) sink.addBuilding(px, pz, w, d, h, style, { y, setback: rng() < 0.3 ? 2.4 : 0 });
      }
    } else if (residential) {
      for (let k = 0; k < 2; k++) {
        const w = 22 + rng() * 8, d = 18 + rng() * 6;
        const h = 7 + rng() * 7;
        const off = k === 0 ? -21 : 21;
        sink.addBuilding(b.x + off, b.z, w, d, h, rng() < 0.6 ? 'house' : 'stucco', { y, parapet: false });
        rooflines.push([b.x + off, b.z, w, d, h]);
        // yard
        sink.furniture.push(coloredQuadHelper(b.x + off - w / 2 - 2, 2.69, b.z - d / 2 - 2, w + 4, d + 4, 0x4e623a));
      }
    } else {
      for (let k = 0; k < 2; k++) {
        const w = 26 + rng() * 8, d = 22 + rng() * 6;
        const h = 9 + rng() * 15;
        const off = k === 0 ? -21 : 21;
        const style = rng() < 0.35 ? 'brick' : rng() < 0.5 ? 'concrete' : 'stucco';
        sink.addBuilding(b.x + off, b.z, w, d, h, style, { y, setback: rng() < 0.25 ? 3 : 0 });
        rooflines.push([b.x + off, b.z, w, d, h]);
        roofPropSpots.push([b.x + off, y + h, b.z]);
      }
    }
  }

  // rooftop AC units / water tanks (instanced)
  const acGeo = new THREE.BoxGeometry(2.4, 1.2, 2.0);
  const acMat = new THREE.MeshStandardMaterial({ color: 0x8e9499, roughness: 0.7, metalness: 0.35 });
  const ac = new THREE.InstancedMesh(acGeo, acMat, Math.min(roofPropSpots.length, Math.floor(90 * minQ)));
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < ac.count; i++) {
    const [x, y, z] = roofPropSpots[i];
    m4.makeTranslation(x, y + 0.6, z);
    ac.setMatrixAt(i, m4);
  }
  ac.castShadow = true;
  scene.add(ac);
  const tankGeo = new THREE.CylinderGeometry(1.6, 1.6, 3.2, 10);
  const tankMat = new THREE.MeshStandardMaterial({ color: 0x6b6f68, roughness: 0.9 });
  const tanks = new THREE.InstancedMesh(tankGeo, tankMat, Math.min(30, Math.floor(roofPropSpots.length / 2)));
  for (let i = 0; i < tanks.count; i++) {
    const [x, y, z] = roofPropSpots[(i * 3) % roofPropSpots.length];
    m4.makeTranslation(x + 3, y + 1.6, z - 2);
    tanks.setMatrixAt(i, m4);
  }
  scene.add(tanks);

  // ---------- street lights / props ----------
  const lampSpots = [];
  for (const rx of CITY_ROADS_X) {
    for (let z = CITY.z0 + 10; z < CITY.z1; z += 44) {
      lampSpots.push([rx + 9.5, z]);
      lampSpots.push([rx - 9.5, z + 22]);
    }
  }
  for (const rz of CITY_ROADS_Z) {
    for (let x = CITY.x0 + 12; x < CITY.x1; x += 46) {
      lampSpots.push([x, rz + 9.5]);
      lampSpots.push([x + 23, rz - 9.5]);
    }
  }
  const poleGeo = new THREE.CylinderGeometry(0.13, 0.18, 7.2, 6);
  poleGeo.translate(0, 3.6, 0);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x3d4247, roughness: 0.6, metalness: 0.65 });
  const poleCount = Math.min(lampSpots.length, Math.floor(lampSpots.length * minQ));
  const poles = new THREE.InstancedMesh(poleGeo, poleMat, poleCount);
  const headGeo = new THREE.BoxGeometry(1.3, 0.18, 0.44);
  headGeo.translate(0.55, 7.1, 0);
  const headMat = new THREE.MeshBasicMaterial({ color: 0xffe0a0, toneMapped: false });
  const heads = new THREE.InstancedMesh(headGeo, headMat, poleCount);
  for (let i = 0; i < poleCount; i++) {
    const [x, z] = lampSpots[i];
    m4.makeTranslation(x, 2.68, z);
    poles.setMatrixAt(i, m4);
    heads.setMatrixAt(i, m4);
  }
  poles.castShadow = true;
  scene.add(poles, heads);

  // traffic lights
  const trafficSpots = [];
  for (const rx of CITY_ROADS_X) for (const rz of CITY_ROADS_Z) {
    trafficSpots.push([rx + 8.2, rz + 8.2]);
    trafficSpots.push([rx - 8.2, rz - 8.2]);
  }
  const tPoleGeo = new THREE.CylinderGeometry(0.1, 0.14, 5.4, 5);
  tPoleGeo.translate(0, 2.7, 0);
  const tPoles = new THREE.InstancedMesh(tPoleGeo, poleMat, trafficSpots.length);
  const tHeadGeo = new THREE.BoxGeometry(0.5, 1.4, 0.4);
  tHeadGeo.translate(0, 5.1, 0);
  const tHeads = new THREE.InstancedMesh(tHeadGeo, new THREE.MeshStandardMaterial({ color: 0x1c2024, roughness: 0.6 }), trafficSpots.length);
  for (let i = 0; i < trafficSpots.length; i++) {
    m4.makeTranslation(trafficSpots[i][0], 2.68, trafficSpots[i][1]);
    tPoles.setMatrixAt(i, m4); tHeads.setMatrixAt(i, m4);
  }
  scene.add(tPoles, tHeads);

  // benches & hydrants along sidewalks
  const benchSpots = [];
  for (let i = 0; i < 90; i++) {
    const b = pick(blocks);
    benchSpots.push([b.x + rand(-40, 40), b.z + (rng() < 0.5 ? 38 : -38)]);
  }
  const benchGeo = new THREE.BoxGeometry(2.0, 0.16, 0.65);
  benchGeo.translate(0, 0.45, 0);
  const benches = new THREE.InstancedMesh(benchGeo, new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: 0.9 }), benchSpots.length);
  const benchBackGeo = new THREE.BoxGeometry(2.0, 0.55, 0.1);
  benchBackGeo.translate(0, 0.85, -0.28);
  const benchBacks = new THREE.InstancedMesh(benchBackGeo, new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: 0.9 }), benchSpots.length);
  for (let i = 0; i < benchSpots.length; i++) {
    m4.makeTranslation(benchSpots[i][0], 2.68, benchSpots[i][1]);
    benches.setMatrixAt(i, m4); benchBacks.setMatrixAt(i, m4);
  }
  scene.add(benches, benchBacks);

  // beach umbrellas
  const umbSpots = [];
  for (let i = 0; i < 46; i++) umbSpots.push([-1040 + rng() * 700, 486 + rng() * 26]);
  const umbPole = new THREE.CylinderGeometry(0.06, 0.06, 2.4, 4);
  umbPole.translate(0, 1.2, 0);
  const umbPoles = new THREE.InstancedMesh(umbPole, new THREE.MeshStandardMaterial({ color: 0x8a8270 }), umbSpots.length);
  const umbTop = new THREE.ConeGeometry(2.1, 0.7, 8, 1, true);
  umbTop.translate(0, 2.5, 0);
  const umbTops = new THREE.InstancedMesh(umbTop, new THREE.MeshStandardMaterial({ color: 0xd85a6a, roughness: 0.9, side: THREE.DoubleSide }), umbSpots.length);
  for (let i = 0; i < umbSpots.length; i++) {
    m4.makeTranslation(umbSpots[i][0], groundHeight(umbSpots[i][0], umbSpots[i][1]), umbSpots[i][1]);
    umbPoles.setMatrixAt(i, m4); umbTops.setMatrixAt(i, m4);
    umbTops.setColorAt(i, new THREE.Color(pick([0xd85a6a, 0x5ec7c0, 0xe8c15a, 0x5e8ad8])));
  }
  scene.add(umbPoles, umbTops);

  // beach loungers
  const loungerGeo = new THREE.BoxGeometry(0.8, 0.12, 1.9);
  const loungers = new THREE.InstancedMesh(loungerGeo, new THREE.MeshStandardMaterial({ color: 0xe8e0cc, roughness: 0.8 }), 40);
  for (let i = 0; i < 40; i++) {
    const x = -1040 + rng() * 700, z = 488 + rng() * 22;
    m4.makeTranslation(x, groundHeight(x, z) + 0.3, z);
    loungers.setMatrixAt(i, m4);
  }
  scene.add(loungers);

  // billboards
  const billboards = [
    ['LEONORA', 'O ESTADO DO GOLFO', '#5ee7df', -260, 480, 0.1],
    ['RÁDIO MARÉ', '104.7 FM · A NOITE É NOSSA', '#ff5f8f', -690, -210, 0.25],
    ['CASINO REI', 'SUA SORTE ESPERA', '#ffc861', -500, 460, 0.2],
  ];
  for (const [t, s, ac, x, z, rot] of billboards) {
    const tex = makeBillboard(t, s, ac);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide }));
    const gy = groundHeight(x, z);
    panel.position.set(x, gy + 10, z);
    panel.rotation.y = rot;
    scene.add(panel);
    const postMat = new THREE.MeshStandardMaterial({ color: 0x3a3f45, metalness: 0.6, roughness: 0.5 });
    for (const dx of [-5, 5]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 10, 6), postMat);
      post.position.set(x + Math.cos(rot) * dx, gy + 5, z - Math.sin(rot) * dx);
      scene.add(post);
    }
  }

  // pier
  const pierX = -320, pierZ = 512;
  for (let i = 0; i < 12; i++) {
    addBoxTo(sink.furniture, pierX, 1.0, pierZ + i * 5, 8, 0.25, 4.4, 0x6a5a44);
    for (const dx of [-3.6, 3.6]) addBoxTo(sink.furniture, pierX + dx, 0.2, pierZ + i * 5, 0.35, 1.2, 0.35, 0x4a3f32);
  }

  // lifeguard towers
  for (const [lx, lz] of [[-790, 495], [-540, 500], [-950, 492]]) {
    const gy = groundHeight(lx, lz);
    addBoxTo(sink.furniture, lx, gy + 0.1, lz, 3.2, 0.3, 3.2, 0xd8d0bc);
    for (const dx of [-1.3, 1.3]) for (const dz of [-1.3, 1.3]) addBoxTo(sink.furniture, lx + dx, gy + 0.4, lz + dz, 0.22, 2.4, 0.22, 0xc8c0ac);
    addBoxTo(sink.furniture, lx, gy + 2.8, lz, 3.0, 1.2, 2.6, 0xd85a5a);
    addBoxTo(sink.furniture, lx, gy + 4.0, lz, 3.6, 0.25, 3.2, 0xc8c0ac);
  }

  // ---------- road graph ----------
  const nodes = [];
  const nodeAt = new Map();
  for (let i = 0; i < CITY_ROADS_X.length; i++) {
    for (let j = 0; j < CITY_ROADS_Z.length; j++) {
      const node = { id: nodes.length, x: CITY_ROADS_X[i], z: CITY_ROADS_Z[j], n: [], i, j };
      nodes.push(node);
      nodeAt.set(`${i},${j}`, node);
    }
  }
  for (let i = 0; i < CITY_ROADS_X.length; i++) for (let j = 0; j < CITY_ROADS_Z.length; j++) {
    const node = nodeAt.get(`${i},${j}`);
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const other = nodeAt.get(`${i + di},${j + dj}`);
      if (other) node.n.push({ node: other, dx: other.x - node.x, dz: other.z - node.z });
    }
  }

  // ---------- parked / spawned vehicles ----------
  const vehicleSpawns = [
    { type: 'sports', x: -380, z: 322, rot: Math.PI * 0.5, owned: 'starter' },
    { type: 'sedan', x: -500, z: 325, rot: Math.PI * 0.5 },
    { type: 'super', x: -400, z: 430, rot: Math.PI * 0.5 },
    { type: 'police', x: -800, z: 122, rot: 0, police: true },
    { type: 'police', x: -812, z: 122, rot: 0, police: true },
    { type: 'ambulance', x: -900, z: 122, rot: 0 },
    { type: 'sedan', x: -700, z: 122, rot: Math.PI },
    { type: 'taxi', x: -600, z: 212, rot: Math.PI },
    { type: 'suv', x: -300, z: 320, rot: 0 },
    { type: 'sports', x: -980, z: 12, rot: Math.PI * 0.5 },
    { type: 'tuner', x: -990, z: 12, rot: Math.PI * 0.5 },
    { type: 'bike', x: -520, z: 212, rot: Math.PI * 0.5 },
    { type: 'bus', x: -660, z: -132, rot: 0 },
    { type: 'pickup', x: -300, z: 210, rot: 0 },
    { type: 'sedan', x: -340, z: 380, rot: 0 },
    { type: 'truck', x: -960, z: 380, rot: 0 },
    { type: 'boat', x: -300, z: 570, rot: 0 },
    { type: 'boat', x: 0, z: 600, rot: Math.PI * 0.3 },
    { type: 'jet', x: 170, z: 660, rot: 0 },
    { type: 'plane', x: -640, z: -390, rot: 0.1 },
    { type: 'heli', x: -520, z: -330, rot: 0 },
  ];
  // random street cars
  for (let i = 0; i < 14; i++) {
    const n = pick(nodes);
    const e = pick(n.n);
    if (!e) continue;
    const t = rand(0.25, 0.75);
    const x = n.x + e.dx * t + (e.dz !== 0 ? 4.2 : 0) * (1);
    const z = n.z + e.dz * t + (e.dx !== 0 ? -4.2 : 0) * (1);
    const type = pick(['sedan', 'hatch', 'suv', 'pickup', 'taxi', 'sports', 'bike']);
    vehicleSpawns.push({ type, x, z, rot: Math.atan2(e.dx, e.dz) });
  }

  // fishing / activity points
  const interactables = sink.interactables;
  interactables.push({ kind: 'fishing', label: 'Pescar no píer', x: pierX, z: pierZ + 52, r: 4.5, accent: '#5ee7df' });
  interactables.push({ kind: 'race', label: 'Desafio de rua', x: -250, z: 430, r: 5, accent: '#ffc861' });
  interactables.push({ kind: 'beach', label: 'Aula de surfe', x: -760, z: 500, r: 5, accent: '#5ee7df' });

  return {
    nodes,
    vehicleSpawns,
    spawn: { x: -430, z: 458, rot: Math.PI },
    blocks,
    parkBlocks,
    billboards,
    minimap: { ox: CITY.x0, oz: CITY.z0, w: CITY.x1 - CITY.x0, d: CITY.z1 - CITY.z0 },
    poiByCenter,
  };
}

function coloredQuadHelper(x, y, z, w, d, color) {
  const g = quadGeometry(x, y, z + d, x + w, y, z + d, x + w, y, z, x, y, z, 0, 0, 1, 1);
  g.deleteAttribute('uv');
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < n; i++) { colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}
