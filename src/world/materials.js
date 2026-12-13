import * as THREE from 'three';
import { makeCanvas, mulberry32 } from '../core/utils.js';

const STYLES = {
  glass:     { wall: '#243b4d', glass: '#7fb6cf', frame: '#101b24', lit: 0.3,  tileW: 4.4, tileH: 4.0, rough: 0.32, metal: 0.55, glassTop: '#b9e0ef' },
  concrete:  { wall: '#a9a294', glass: '#2d4652', frame: '#57534a', lit: 0.22, tileW: 4.0, tileH: 3.6, rough: 0.85, metal: 0.05 },
  stucco:    { wall: '#d8ccb4', glass: '#2f4a55', frame: '#8a7f6b', lit: 0.2,  tileW: 4.2, tileH: 3.7, rough: 0.9, metal: 0.02 },
  brick:     { wall: '#8a5340', glass: '#2b3f4a', frame: '#5d372b', lit: 0.18, tileW: 4.0, tileH: 3.5, rough: 0.95, metal: 0.02 },
  house:     { wall: '#e7dfcd', glass: '#40616d', frame: '#b7ad99', lit: 0.14, tileW: 4.6, tileH: 3.8, rough: 0.9, metal: 0.02 },
  hotel:     { wall: '#e9e2d2', glass: '#5b8394', frame: '#c2b69f', lit: 0.28, tileW: 4.4, tileH: 3.6, rough: 0.8, metal: 0.05 },
  old:       { wall: '#7e7666', glass: '#31444b', frame: '#4f4a3f', lit: 0.16, tileW: 4.0, tileH: 3.5, rough: 0.95, metal: 0.03 },
  warehouse: { wall: '#8b9196', glass: '#3e5159', frame: '#5b6165', lit: 0.12, tileW: 5.0, tileH: 4.2, rough: 0.9, metal: 0.25 },
  favela1:   { wall: '#c07b66', glass: '#355058', frame: '#7d4a3b', lit: 0.2,  tileW: 4.2, tileH: 3.4, rough: 0.95, metal: 0.01 },
  favela2:   { wall: '#6f9a90', glass: '#33525b', frame: '#48685f', lit: 0.2,  tileW: 4.2, tileH: 3.4, rough: 0.95, metal: 0.01 },
  favela3:   { wall: '#c8b06d', glass: '#3d5258', frame: '#8a7746', lit: 0.2,  tileW: 4.2, tileH: 3.4, rough: 0.95, metal: 0.01 },
};

function facadeTextures(style, seed) {
  const S = 256, W = 4, H = 4;
  const rng = mulberry32(seed);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  ctx.fillStyle = style.wall;
  ctx.fillRect(0, 0, S, S);
  // subtle grime / panel variance
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(0,0,0,${rng() * 0.045})`;
    ctx.fillRect(rng() * S, rng() * S, 2 + rng() * 40, 1 + rng() * 8);
  }
  const em = makeCanvas(S, S), ectx = em.getContext('2d');
  ectx.fillStyle = '#000'; ectx.fillRect(0, 0, S, S);
  const cw = S / W, ch = S / H;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const mx = x * cw, my = y * ch;
    const wx = mx + cw * 0.2, wy = my + ch * 0.16;
    const ww = cw * 0.6, wh = ch * 0.56;
    // frame
    ctx.fillStyle = style.frame;
    ctx.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
    // glass gradient
    const g = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
    g.addColorStop(0, style.glassTop || style.glass);
    g.addColorStop(0.55, style.glass);
    g.addColorStop(1, '#16232b');
    ctx.fillStyle = g;
    ctx.fillRect(wx, wy, ww, wh);
    // mullion
    ctx.fillStyle = style.frame;
    ctx.fillRect(wx + ww * 0.5 - 1, wy, 2, wh);
    ctx.fillRect(wx, wy + wh * 0.48, ww, 2);
    // reflection streak
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.moveTo(wx + 4, wy + wh);
    ctx.lineTo(wx + ww * 0.55, wy);
    ctx.lineTo(wx + ww * 0.8, wy);
    ctx.lineTo(wx + ww * 0.22, wy + wh);
    ctx.fill();
    // lit windows
    if (rng() < style.lit) {
      const warm = rng() > 0.3;
      const lc = warm ? `rgba(255,${190 + rng() * 40},${110 + rng() * 60},${0.55 + rng() * 0.45})` : `rgba(170,215,255,${0.45 + rng() * 0.4})`;
      ectx.fillStyle = lc;
      ectx.fillRect(wx, wy, ww, wh);
      ctx.fillStyle = warm ? 'rgba(255,205,130,0.35)' : 'rgba(160,210,255,0.25)';
      ctx.fillRect(wx, wy, ww, wh);
    }
  }
  // ledge shadow
  for (let y = 0; y < H; y++) {
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, y * ch + ch - 5, S, 4);
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  const emissiveMap = new THREE.CanvasTexture(em);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
  return { map, emissiveMap };
}

export function createFacadeStyles() {
  const out = {};
  let i = 0;
  for (const [name, style] of Object.entries(STYLES)) {
    const { map, emissiveMap } = facadeTextures(style, 100 + i * 37);
    const material = new THREE.MeshStandardMaterial({
      map,
      emissiveMap,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 0.12,
      roughness: style.rough,
      metalness: style.metal,
      envMapIntensity: name === 'glass' ? 1.2 : 0.4,
    });
    out[name] = { material, style };
    i++;
  }
  return out;
}

export const ROOF_MAT = new THREE.MeshStandardMaterial({ color: 0x55585c, roughness: 0.95, metalness: 0.05 });
export const PLASTER_MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.02, side: THREE.DoubleSide });
export const EXTRA_MAT = new THREE.MeshStandardMaterial({ color: 0x353a40, roughness: 0.8, metalness: 0.4 });

export const FACADE_TILES = {
  glass: [4.4, 4.0], concrete: [4.0, 3.6], stucco: [4.2, 3.7], brick: [4.0, 3.5],
  house: [4.6, 3.8], hotel: [4.4, 3.6], old: [4.0, 3.5], warehouse: [5.0, 4.2],
  favela1: [4.2, 3.4], favela2: [4.2, 3.4], favela3: [4.2, 3.4],
};

export function quadGeometry(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, u1, v1, u2, v2) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array([
    ax, ay, az, bx, by, bz, cx, cy, cz,
    ax, ay, az, cx, cy, cz, dx, dy, dz,
  ]);
  const ux = bx - ax, uy = by - ay, uz = bz - az;
  const vx = dx - ax, vy = dy - ay, vz = dz - az;
  let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz) || 1;
  nx /= len; ny /= len; nz /= len;
  const normals = new Float32Array(18);
  for (let i = 0; i < 6; i++) { normals[i * 3] = nx; normals[i * 3 + 1] = ny; normals[i * 3 + 2] = nz; }
  const uv = new Float32Array([u1, v1, u2, v1, u2, v2, u1, v1, u2, v2, u1, v2]);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

export function addBoxTo(list, x, y, z, w, h, d, color, noBottom = false) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(x, y + h / 2, z);
  const ng = g.toNonIndexed();
  ng.deleteAttribute('uv');
  const n = ng.attributes.position.count;
  const colors = new Float32Array(n * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < n; i++) { colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b; }
  ng.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  list.push(ng);
}

export function addCylTo(list, x, y, z, r, h, color, seg = 10) {
  const g = new THREE.CylinderGeometry(r, r, h, seg);
  g.translate(x, y + h / 2, z);
  const ng = g.toNonIndexed();
  ng.deleteAttribute('uv');
  const n = ng.attributes.position.count;
  const colors = new Float32Array(n * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < n; i++) { colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b; }
  ng.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  list.push(ng);
}

export function mergeColored(geos) {
  const total = geos.reduce((s, g) => s + g.attributes.position.count, 0);
  const pos = new Float32Array(total * 3);
  const norm = new Float32Array(total * 3);
  const cols = new Float32Array(total * 3);
  let off = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, off * 3);
    norm.set(g.attributes.normal.array, off * 3);
    cols.set(g.attributes.color.array, off * 3);
    off += g.attributes.position.count;
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  merged.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  merged.computeBoundingSphere();
  return merged;
}

export function mergePlain(geos) {
  const total = geos.reduce((s, g) => s + g.attributes.position.count, 0);
  const pos = new Float32Array(total * 3);
  const norm = new Float32Array(total * 3);
  const uv = new Float32Array(total * 2);
  let off = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, off * 3);
    norm.set(g.attributes.normal.array, off * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, off * 2);
    off += g.attributes.position.count;
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  merged.computeBoundingSphere();
  return merged;
}
