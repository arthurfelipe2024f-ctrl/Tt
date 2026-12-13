import * as THREE from 'three';
import { clamp, lerp, smoothstep, fbm, ridged, mulberry32, canvasTexture, makeCanvas } from '../core/utils.js';

export const WORLD_SIZE = 3400;
export const HALF = WORLD_SIZE / 2;
export const WATER_LEVEL = 0.05;
export const CITY = { x0: -1090, x1: -310, z0: -190, z1: 470 };
export const CITY_ROADS_X = [-1050, -950, -850, -750, -650, -550, -450, -350];
export const CITY_ROADS_Z = [-150, -50, 50, 150, 250, 350, 450];
export const PORT = { cx: 850, cz: 300, r: 330 };
export const AIRPORT = { cx: -620, cz: -360, r: 250 };
export const SWAMP = { cx: -950, cz: -480, r: 380 };
export const FARM = { cx: 640, cz: -460, r: 430 };
export const MOUNTAIN = { cx: -120, cz: -900, r: 560 };

export const ISLANDS = [
  { id: 'coral', x: 80, z: 810, r: 140, h: 6, name: 'ILHA CORAL' },
  { id: 'sereia', x: 350, z: 930, r: 165, h: 7, name: 'ILHA SEREIA' },
  { id: 'farol', x: 575, z: 1050, r: 118, h: 5, name: 'ILHA DO FAROL' },
  { id: 'mangue', x: -200, z: 975, r: 100, h: 4.5, name: 'ILHA MANGUE' },
  { id: 'norte', x: 960, z: 770, r: 125, h: 5, name: 'ILHA NORTE' },
];

export const BRIDGES = [
  { x0: 58, x1: 102, z0: 500, z1: 700, y: 5.2, name: 'PONTE CORAL' },
  { x0: 195, x1: 232, z0: 840, z1: 920, y: 4.8, name: 'PONTE SEREIA' },
  { x0: 505, x1: 545, z0: 1020, z1: 1055, y: 4.8, name: 'PONTE DO FAROL' },
];

const PADS = [
  { x: -620, z: -360, r: 215, h: 5.0 },
  { x: 640, z: -460, r: 330, h: 5.2 },
  { x: -120, z: -760, r: 38, h: 96 },
  { x: 750, z: 200, r: 90, h: 2.4 },
  { x: 950, z: 380, r: 130, h: 2.2 },
  { x: 80, z: 810, r: 60, h: 4.2 },
];

function rectMask(x, z, r, feather) {
  const dx = Math.min(x - r.x0, r.x1 - x);
  const dz = Math.min(z - r.z0, r.z1 - z);
  return smoothstep(0, feather, Math.min(dx, dz));
}
function circleMask(x, z, cx, cz, r, feather = 60) {
  const d = Math.hypot(x - cx, z - cz);
  return smoothstep(r, r - feather, d);
}

export function bridgeAt(x, z) {
  for (const b of BRIDGES) if (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1) return b;
  return null;
}

export function groundHeight(x, z) {
  const b = bridgeAt(x, z);
  if (b) return b.y;
  const coast = 520 + 28 * Math.sin(x * 0.0031) + 14 * Math.sin(x * 0.0091 + 1.7);
  let h;
  if (z > coast) {
    h = -3.5 - Math.min((z - coast) * 0.05, 26);
  } else {
    const inland = coast - z;
    h = 0.6 + Math.min(inland * 0.03, 3.2) + fbm(x * 0.0052 + 10, z * 0.0052, 4) * 2.4;
  }
  // mountain
  const md = Math.hypot(x - MOUNTAIN.cx, z - MOUNTAIN.cz);
  const ridge = smoothstep(MOUNTAIN.r, 70, md);
  h += ridge * (70 + ridged(x * 0.0055, z * 0.0055, 5) * 120);
  // swamp basin
  const sd = Math.hypot(x - SWAMP.cx, z - SWAMP.cz);
  const swamp = smoothstep(SWAMP.r, 90, sd);
  h = lerp(h, 0.55 + fbm(x * 0.022, z * 0.022, 4) * 1.9, swamp * 0.92);
  // farm flats
  const fm = circleMask(x, z, FARM.cx, FARM.cz, FARM.r, 130);
  h = lerp(h, 5.0 + fbm(x * 0.012, z * 0.012, 3) * 0.9, fm);
  // islands
  for (const is of ISLANDS) {
    const d = Math.hypot(x - is.x, z - is.z);
    if (d < is.r * 1.7) {
      const m = smoothstep(is.r, is.r * 0.25, d);
      h = Math.max(h, lerp(-2, is.h + fbm(x * 0.03, z * 0.03, 3) * 1.6, m));
    }
  }
  // city flat
  const cm = rectMask(x, z, CITY, 34);
  h = lerp(h, 2.6, cm);
  // port flat
  const pm = circleMask(x, z, PORT.cx, PORT.cz, PORT.r, 90);
  h = lerp(h, 2.15, pm);
  // airport / specific pads
  for (const p of PADS) {
    const m = circleMask(x, z, p.x, p.z, p.r, Math.min(60, p.r * 0.6));
    h = lerp(h, p.h, m);
  }
  return h;
}

export function waterDepth(x, z) {
  return WATER_LEVEL - groundHeight(x, z);
}

export function regionAt(x, z) {
  if (x >= CITY.x0 && x <= CITY.x1 && z >= CITY.z0 && z <= CITY.z1) return 'VICE CITY';
  if (Math.hypot(x - PORT.cx, z - PORT.cz) < 300) return 'PORT GELLHORN';
  for (const is of ISLANDS) if (Math.hypot(x - is.x, z - is.z) < is.r * 1.1) return 'LEONIDA KEYS';
  if (z > 620 && x > -350 && x < 1200) return 'LEONIDA KEYS';
  if (Math.hypot(x - FARM.cx, z - FARM.cz) < 430) return 'AMBROSIA';
  if (Math.hypot(x - SWAMP.cx, z - SWAMP.cz) < 400) return 'GRASSRIVERS';
  if (Math.hypot(x - MOUNTAIN.cx, z - MOUNTAIN.cz) < 560) return 'MOUNT KALAGA';
  return 'LEONORA';
}

function terrainColor(h, x, z, out) {
  const n = fbm(x * 0.05, z * 0.05, 3);
  const n2 = fbm(x * 0.012, z * 0.012, 3);
  let r, g, b;
  if (h < WATER_LEVEL + 0.02) {
    const t = clamp((h + 4) / 4.2, 0, 1);
    r = lerp(0.14, 0.52, t); g = lerp(0.22, 0.46, t); b = lerp(0.2, 0.32, t);
  } else if (h < 2.1 && z > 380) {
    // beach sand
    r = 0.83 + n * 0.06; g = 0.74 + n * 0.05; b = 0.55 + n * 0.05;
  } else if (h > 78) {
    r = 0.42 + n * 0.1; g = 0.41 + n * 0.09; b = 0.38 + n * 0.08;
  } else if (h > 34) {
    const t = smoothstep(34, 78, h);
    r = lerp(0.33, 0.44, t) + n * 0.04; g = lerp(0.42, 0.4, t) + n * 0.04; b = lerp(0.26, 0.37, t);
  } else if (Math.hypot(x - SWAMP.cx, z - SWAMP.cz) < SWAMP.r) {
    r = 0.26 + n * 0.06; g = 0.33 + n * 0.06; b = 0.2 + n * 0.04;
  } else if (Math.hypot(x - FARM.cx, z - FARM.cz) < FARM.r) {
    const stripe = (Math.sin(x * 0.16) + 1) * 0.5;
    r = 0.5 + stripe * 0.16 + n * 0.03; g = 0.54 + n2 * 0.06; b = 0.25 + stripe * 0.03;
  } else if (x > CITY.x0 - 50 && x < CITY.x1 + 50 && z > CITY.z0 - 30 && z < CITY.z1 + 30) {
    r = 0.55 + n * 0.03; g = 0.54 + n * 0.03; b = 0.49 + n * 0.03;
  } else {
    const dry = smoothstep(0.46, 0.8, n2);
    r = lerp(0.27, 0.42, dry) + n * 0.05;
    g = lerp(0.42, 0.44, dry) + n * 0.05;
    b = lerp(0.19, 0.21, dry) + n * 0.03;
    if (h > 14) { r += 0.03; g += 0.03; }
  }
  out.setRGB(r, g, b);
}

export function buildTerrain(scene, quality = 'high') {
  const seg = quality === 'low' ? 150 : quality === 'medium' ? 220 : 300;
  const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const h = groundHeight(x, z);
    pos.setY(i, h);
    terrainColor(h, x, z, c);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0.02 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  scene.add(mesh);
  return mesh;
}

function makeWaterNormal() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const hgt = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size;
    hgt[y * size + x] = fbm(u * 9, v * 9, 4) * 0.7 + fbm(u * 23 + 4, v * 23, 3) * 0.3;
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const xl = hgt[y * size + ((x - 1 + size) % size)];
    const xr = hgt[y * size + ((x + 1) % size)];
    const yd = hgt[((y - 1 + size) % size) * size + x];
    const yu = hgt[((y + 1) % size) * size + x];
    let nx = (xl - xr) * 2.2, ny = (yd - yu) * 2.2, nz = 1;
    const len = Math.hypot(nx, ny, nz);
    nx /= len; ny /= len; nz /= len;
    const o = (y * size + x) * 4;
    img.data[o] = (nx * 0.5 + 0.5) * 255;
    img.data[o + 1] = (ny * 0.5 + 0.5) * 255;
    img.data[o + 2] = (nz * 0.5 + 0.5) * 255;
    img.data[o + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(260, 260);
  return tex;
}

export function buildWater(scene) {
  const nm = makeWaterNormal();
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x0e4756,
    roughness: 0.09,
    metalness: 0.05,
    normalMap: nm,
    normalScale: new THREE.Vector2(0.55, 0.55),
    transparent: true,
    opacity: 0.94,
    clearcoat: 0.8,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.1,
  });
  const geo = new THREE.PlaneGeometry(WORLD_SIZE * 1.6, WORLD_SIZE * 1.6, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = WATER_LEVEL;
  mesh.receiveShadow = true;
  mesh.renderOrder = 1;
  scene.add(mesh);
  return { mesh, material: mat, normalMap: nm, update(dt) { nm.offset.x += dt * 0.0055; nm.offset.y += dt * 0.0032; } };
}

export function buildMinimapBase(size = 512) {
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const col = new THREE.Color();
  const step = WORLD_SIZE / size;
  for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
    const x = -HALF + px * step, z = -HALF + py * step;
    const h = groundHeight(x, z);
    terrainColor(h, x, z, col);
    let r = col.r * 255, g = col.g * 255, b = col.b * 255;
    if (h < WATER_LEVEL) {
      r = 18 + (h + 3) * 5; g = 54 + (h + 3) * 8; b = 76 + (h + 3) * 10;
    }
    const o = (py * size + px) * 4;
    img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b; img.data[o + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function buildTrees(scene, rng) {
  const group = new THREE.Group();
  // ---------- palms ----------
  const palmSpots = [];
  for (let x = -1050; x < -250; x += 16) {
    palmSpots.push([x + rng() * 8, 476 + rng() * 42]);
  }
  for (let i = 0; i < 70; i++) palmSpots.push([-1050 + rng() * 740, -150 + rng() * 600]);
  for (const is of ISLANDS) {
    const n = Math.floor(is.r / 3.4);
    for (let i = 0; i < n; i++) {
      const a = rng() * Math.PI * 2, d = rng() * is.r * 0.85;
      palmSpots.push([is.x + Math.cos(a) * d, is.z + Math.sin(a) * d]);
    }
  }
  for (let i = 0; i < 40; i++) palmSpots.push([700 + rng() * 330, 160 + rng() * 280]);
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.4, 9, 6, 1);
  trunkGeo.translate(0, 4.5, 0);
  const crownParts = [];
  for (let i = 0; i < 9; i++) {
    const leaf = new THREE.PlaneGeometry(5.4, 1.35, 1, 1);
    leaf.translate(2.6, 0, 0);
    leaf.rotateZ(-0.32 - (i % 3) * 0.15);
    leaf.rotateY((i / 9) * Math.PI * 2);
    leaf.rotateX(0.15);
    crownParts.push(leaf);
  }
  const crownGeo = mergeSimple(crownParts);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b5138, roughness: 0.95 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3f6b32, roughness: 0.85, side: THREE.DoubleSide });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, palmSpots.length);
  const crowns = new THREE.InstancedMesh(crownGeo, leafMat, palmSpots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const col = new THREE.Color();
  let n = 0;
  for (const [x, z] of palmSpots) {
    const h = groundHeight(x, z);
    if (h < 0.4 || h > 7) continue;
    const sc = 0.75 + rng() * 0.6;
    p.set(x, h, z);
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * Math.PI * 2);
    s.set(sc, sc * (0.85 + rng() * 0.35), sc);
    m.compose(p, q, s);
    trunks.setMatrixAt(n, m);
    crowns.setMatrixAt(n, m);
    col.setHSL(0.27 + rng() * 0.06, 0.35 + rng() * 0.15, 0.28 + rng() * 0.08);
    crowns.setColorAt(n, col);
    n++;
  }
  trunks.count = n; crowns.count = n;
  trunks.castShadow = crowns.castShadow = true;
  group.add(trunks, crowns);

  // ---------- pines ----------
  const pineSpots = [];
  for (let i = 0; i < 1300; i++) {
    const a = rng() * Math.PI * 2, d = Math.pow(rng(), 0.6) * MOUNTAIN.r;
    const x = MOUNTAIN.cx + Math.cos(a) * d, z = MOUNTAIN.cz + Math.sin(a) * d;
    const h = groundHeight(x, z);
    if (h > 12 && h < 150) pineSpots.push([x, z, h]);
  }
  for (let i = 0; i < 260; i++) {
    const x = -1000 + rng() * 500, z = -700 + rng() * 400;
    const h = groundHeight(x, z);
    if (h > 3 && h < 40) pineSpots.push([x, z, h]);
  }
  const ptGeo = new THREE.CylinderGeometry(0.25, 0.45, 5, 5);
  ptGeo.translate(0, 2.5, 0);
  const pfParts = [];
  for (let i = 0; i < 3; i++) {
    const cone = new THREE.ConeGeometry(3.4 - i * 0.85, 5.2 - i * 1.05, 7);
    cone.translate(0, 5.2 + i * 2.6, 0);
    pfParts.push(cone);
  }
  const pfGeo = mergeSimple(pfParts);
  const pineTrunks = new THREE.InstancedMesh(ptGeo, new THREE.MeshStandardMaterial({ color: 0x4c3d2c, roughness: 1 }), pineSpots.length);
  const pineLeaves = new THREE.InstancedMesh(pfGeo, new THREE.MeshStandardMaterial({ color: 0x2c4a2b, roughness: 0.9 }), pineSpots.length);
  let pn = 0;
  for (const [x, z, h] of pineSpots) {
    const sc = 0.7 + rng() * 0.9;
    p.set(x, h, z);
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * 6.28);
    s.set(sc, sc, sc);
    m.compose(p, q, s);
    pineTrunks.setMatrixAt(pn, m);
    pineLeaves.setMatrixAt(pn, m);
    col.setHSL(0.3, 0.25 + rng() * 0.15, 0.17 + rng() * 0.06);
    pineLeaves.setColorAt(pn, col);
    pn++;
  }
  pineTrunks.count = pineLeaves.count = pn;
  pineTrunks.castShadow = pineLeaves.castShadow = true;
  group.add(pineTrunks, pineLeaves);

  // ---------- swamp trees ----------
  const swampSpots = [];
  for (let i = 0; i < 500; i++) {
    const a = rng() * Math.PI * 2, d = Math.pow(rng(), 0.8) * SWAMP.r;
    const x = SWAMP.cx + Math.cos(a) * d, z = SWAMP.cz + Math.sin(a) * d;
    const h = groundHeight(x, z);
    if (h > 0.1 && h < 6) swampSpots.push([x, z, h]);
  }
  const stGeo = new THREE.CylinderGeometry(0.3, 0.55, 4.5, 5);
  stGeo.translate(0, 2.2, 0);
  const stLeaf = new THREE.SphereGeometry(3.2, 7, 5);
  stLeaf.scale(1, 0.62, 1);
  stLeaf.translate(0, 6, 0);
  const swampTrunks = new THREE.InstancedMesh(stGeo, new THREE.MeshStandardMaterial({ color: 0x3a3328, roughness: 1 }), swampSpots.length);
  const swampLeaves = new THREE.InstancedMesh(stLeaf, new THREE.MeshStandardMaterial({ color: 0x2e4426, roughness: 0.95, flatShading: true }), swampSpots.length);
  let sn = 0;
  for (const [x, z, h] of swampSpots) {
    const sc = 0.8 + rng() * 0.8;
    p.set(x, h, z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * 6.28); s.set(sc, sc * (0.8 + rng() * 0.5), sc);
    m.compose(p, q, s);
    swampTrunks.setMatrixAt(sn, m); swampLeaves.setMatrixAt(sn, m);
    sn++;
  }
  swampTrunks.count = swampLeaves.count = sn;
  group.add(swampTrunks, swampLeaves);

  // ---------- bushes ----------
  const bushGeo = new THREE.SphereGeometry(1.1, 6, 4);
  bushGeo.scale(1, 0.7, 1);
  const bushSpots = [];
  for (let i = 0; i < 650; i++) {
    const x = -1500 + rng() * 3000, z = -1500 + rng() * 2000;
    const h = groundHeight(x, z);
    if (h > 0.5 && h < 45) bushSpots.push([x, z, h]);
  }
  const bushes = new THREE.InstancedMesh(bushGeo, new THREE.MeshStandardMaterial({ color: 0x3f5b2c, roughness: 1, flatShading: true }), bushSpots.length);
  let bn = 0;
  for (const [x, z, h] of bushSpots) {
    const sc = 0.6 + rng() * 1.5;
    p.set(x, h + 0.3, z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * 6.28); s.set(sc, sc, sc);
    m.compose(p, q, s);
    bushes.setMatrixAt(bn++, m);
  }
  bushes.count = bn;
  group.add(bushes);
  scene.add(group);
  return group;
}

export function mergeSimple(geos) {
  // small local merge without BufferGeometryUtils dependency for simple non-indexed attribute sets
  const merged = new THREE.BufferGeometry();
  let total = 0;
  const nonIndexed = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  for (const g of nonIndexed) total += g.attributes.position.count;
  const pos = new Float32Array(total * 3);
  const norm = new Float32Array(total * 3);
  const uv = new Float32Array(total * 2);
  let off = 0;
  for (const g of nonIndexed) {
    pos.set(g.attributes.position.array, off * 3);
    if (g.attributes.normal) norm.set(g.attributes.normal.array, off * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, off * 2);
    off += g.attributes.position.count;
  }
  merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  merged.computeBoundingSphere();
  return merged;
}
