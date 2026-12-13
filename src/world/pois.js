import * as THREE from 'three';
import { addBoxTo, addCylTo, quadGeometry, mergeColored } from './materials.js';

export const POIS = [
  { id: 'safehouse', name: 'APARTAMENTO 3B', type: 'apartment', x: -400, z: 300, w: 26, d: 18, h: 14, style: 'hotel', accent: '#5ee7df', label: 'Casa de Diego e Ayla' },
  { id: 'market', name: 'MERCADO SOL', type: 'market', x: -500, z: 300, w: 26, d: 18, h: 7.5, style: 'stucco', accent: '#ffc861', label: 'Mercado' },
  { id: 'clothes', name: 'AYLA MODAS', type: 'clothes', x: -600, z: 300, w: 24, d: 18, h: 7.5, style: 'stucco', accent: '#ff5f8f', label: 'Loja de roupas' },
  { id: 'gym', name: 'FERRO & FÚRIA', type: 'gym', x: -700, z: 300, w: 28, d: 20, h: 8.5, style: 'concrete', accent: '#54a8ff', label: 'Academia' },
  { id: 'restaurant', name: 'CASA VELHA', type: 'restaurant', x: -800, z: 300, w: 24, d: 18, h: 8, style: 'brick', accent: '#ff9a5c', label: 'Restaurante' },
  { id: 'barber', name: 'BARBEARIA DOM', type: 'barber', x: -900, z: 300, w: 20, d: 16, h: 7, style: 'brick', accent: '#e8e2d0', label: 'Barbearia' },
  { id: 'hotel', name: 'HOTEL MARÉ ALTA', type: 'hotel', x: -400, z: 400, w: 30, d: 20, h: 24, style: 'hotel', accent: '#ffc861', label: 'Hotel' },
  { id: 'police', name: '12º DISTRITO', type: 'police', x: -800, z: 100, w: 30, d: 20, h: 12, style: 'concrete', accent: '#54a8ff', label: 'Delegacia' },
  { id: 'hospital', name: 'CLÍNICA LEONORA', type: 'hospital', x: -900, z: 100, w: 30, d: 20, h: 12, style: 'concrete', accent: '#dff3f5', label: 'Hospital' },
  { id: 'garage', name: 'OFICINA TURBO NORTE', type: 'garage', x: -1000, z: 0, w: 30, d: 22, h: 8, style: 'warehouse', accent: '#ffc861', label: 'Oficina' },
  { id: 'gunshop', name: 'ARMARIA CALIBRE', type: 'gunshop', x: -700, z: 100, w: 22, d: 16, h: 7, style: 'concrete', accent: '#ff5f8f', label: 'Armaria' },
  { id: 'casino', name: 'CASINO REI DO SUL', type: 'casino', x: -500, z: 100, w: 30, d: 20, h: 10, style: 'old', accent: '#ffc861', label: 'Cassino' },
  { id: 'club', name: 'CLUBE VELVET', type: 'club', x: -600, z: 200, w: 28, d: 20, h: 9, style: 'old', accent: '#ff5f8f', label: 'Boate' },
  { id: 'motel', name: 'MOTEL LUAR', type: 'motel', x: 750, z: 200, w: 26, d: 18, h: 7, style: 'old', accent: '#ff5f8f', label: 'Motel' },
  { id: 'portbar', name: 'BAR DO PORTO', type: 'portbar', x: 950, z: 300, w: 24, d: 18, h: 7, style: 'old', accent: '#ffc861', label: 'Bar' },
  { id: 'marina', name: 'MARINA CORAL', type: 'marina', x: 80, z: 810, w: 24, d: 18, h: 6.5, style: 'stucco', accent: '#5ee7df', label: 'Marina' },
  { id: 'keysrest', name: 'BAR DO CORAL', type: 'keysrest', x: 350, z: 900, w: 22, d: 16, h: 6.5, style: 'stucco', accent: '#ffc861', label: 'Restaurante da ilha' },
  { id: 'warehouse', name: 'ARMAZÉM 9', type: 'warehouse', x: 640, z: -460, w: 34, d: 24, h: 11, style: 'warehouse', accent: '#ff5f8f', label: 'Armazém' },
  { id: 'cabin', name: 'CABANA KALAGA', type: 'cabin', x: -120, z: -760, w: 22, d: 16, h: 6.5, style: 'brick', accent: '#ffc861', label: 'Cabana' },
];

export function poiServiceKind(type) {
  return {
    apartment: 'home', market: 'market', clothes: 'clothes', gym: 'gym', restaurant: 'food',
    barber: 'barber', hotel: 'sleep', police: 'police', hospital: 'hospital', garage: 'garage',
    gunshop: 'gunshop', casino: 'casino', club: 'club', motel: 'sleep', portbar: 'bar', marina: 'marina',
    keysrest: 'food', warehouse: 'warehouse', cabin: 'sleep', hangar: 'hangar',
  }[type] || type;
}

function coloredQuad(list, ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, color) {
  const g = quadGeometry(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, 0, 0, 1, 1);
  g.deleteAttribute('uv');
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < n; i++) { colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  list.push(g);
}

function makeSign(name, accent, w = 512, h = 128) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(8,12,18,0.92)';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.strokeRect(5, 5, w - 10, h - 10);
  ctx.shadowColor = accent; ctx.shadowBlur = 22;
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 44px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, w / 2, h / 2 + 2, w - 50);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false });
  return new THREE.Mesh(new THREE.PlaneGeometry(w / h * 1.9, 1.9), mat);
}

export function buildPoi(poi, sink) {
  const { scene, facades, roofGeos, furniture, glow, interactables, doorList } = sink;
  const g = sink.groundY(poi.x, poi.z);
  const { x: px, z: pz, w, d, h } = poi;
  const tile = [4.2, 3.6];
  const facade = facades[poi.style] || facades.stucco;

  const wallH = h;
  const doorW = 4.2, doorH = 3.4;
  const zf = pz + d / 2;
  const zb = pz - d / 2;
  const xl = px - w / 2, xr = px + w / 2;
  const addF = (style, geo) => sink.addFacade(style, geo);

  // ---- exterior shell (single sided planes) ----
  const vv = wallH / tile[1];
  const uW = w / tile[0];
  // front (split around door)
  const uDoorL = (w / 2 - doorW / 2) / tile[0];
  addF(poi.style, quadGeometry(xl, g, zf, px - doorW / 2, g, zf, px - doorW / 2, g + wallH, zf, xl, g + wallH, zf, 0, 0, uDoorL, vv));
  addF(poi.style, quadGeometry(px + doorW / 2, g, zf, xr, g, zf, xr, g + wallH, zf, px + doorW / 2, g + wallH, zf, 0, 0, uDoorL, vv));
  addF(poi.style, quadGeometry(px - doorW / 2, g + doorH, zf, px + doorW / 2, g + doorH, zf, px + doorW / 2, g + wallH, zf, px - doorW / 2, g + wallH, zf, 0, doorH / tile[1], doorW / tile[0], vv));
  // back
  addF(poi.style, quadGeometry(xr, g, zb, xl, g, zb, xl, g + wallH, zb, xr, g + wallH, zb, 0, 0, uW, vv));
  const uD = d / tile[0], vv2 = wallH / tile[1];
  // right (+x) from front to back
  addF(poi.style, quadGeometry(xr, g, zf, xr, g, zb, xr, g + wallH, zb, xr, g + wallH, zf, 0, 0, uD, vv2));
  // left (-x) from back to front
  addF(poi.style, quadGeometry(xl, g, zb, xl, g, zf, xl, g + wallH, zf, xl, g + wallH, zb, 0, 0, uD, vv2));

  // roof
  roofGeos.push(quadGeometry(xl - 0.4, g + wallH, zf + 0.4, xr + 0.4, g + wallH, zf + 0.4, xr + 0.4, g + wallH, zb - 0.4, xl - 0.4, g + wallH, zb - 0.4, 0, 0, 1, 1));
  // parapet
  addCylTo(furniture, px, g + wallH, pz, 0.01, 0.01, 0x333333); // keeps colored merge non-empty

  // ---- interior room ----
  const floorY = g + 0.18;
  const ceil = floorY + 4.5;
  const innerX = w / 2 - 0.7, innerZ = d / 2 - 0.7;
  const ix0 = px - innerX, ix1 = px + innerX, iz0 = pz - innerZ, iz1 = pz + innerZ;
  // floor
  coloredQuad(furniture, ix0, floorY, iz0, ix1, floorY, iz0, ix1, floorY, iz1, ix0, floorY, iz1, poi.type === 'club' ? 0x1b1a26 : poi.type === 'gym' ? 0x575b60 : 0xb9a98e);
  // floor accent strips
  if (poi.type === 'club' || poi.type === 'casino') {
    for (let i = -2; i <= 2; i++) addBoxTo(glow, px + i * 2.6, floorY + 0.01, pz + 1.2, 0.35, 0.05, innerZ * 1.5, i % 2 ? 0xff3f8f : 0x5ee7df);
  }
  // interior walls
  coloredQuad(furniture, ix0, floorY, iz0, ix1, floorY, iz0, ix1, ceil, iz0, ix0, ceil, iz0, 0xe6ddcb);
  coloredQuad(furniture, ix1, floorY, iz0, ix1, floorY, iz1, ix1, ceil, iz1, ix1, ceil, iz0, 0xded4c2);
  coloredQuad(furniture, ix1, floorY, iz1, ix0, floorY, iz1, ix0, ceil, iz1, ix1, ceil, iz1, 0xe6ddcb);
  coloredQuad(furniture, ix0, floorY, iz1, ix0, floorY, iz0, ix0, ceil, iz0, ix0, ceil, iz1, 0xd8cfbd);
  // front interior segments + header
  coloredQuad(furniture, ix0, floorY, iz1, px - doorW / 2, floorY, iz1, px - doorW / 2, ceil, iz1, ix0, ceil, iz1, 0xe6ddcb);
  coloredQuad(furniture, px + doorW / 2, floorY, iz1, ix1, floorY, iz1, ix1, ceil, iz1, px + doorW / 2, ceil, iz1, 0xe6ddcb);
  coloredQuad(furniture, px - doorW / 2, floorY + doorH, iz1, px + doorW / 2, floorY + doorH, iz1, px + doorW / 2, ceil, iz1, px - doorW / 2, ceil, iz1, 0xe6ddcb);
  // ceiling
  coloredQuad(furniture, ix0, ceil, iz1, ix1, ceil, iz1, ix1, ceil, iz0, ix0, ceil, iz0, 0xf0ece2);
  // baseboard
  addBoxTo(furniture, px, floorY, iz0 + 0.1, innerX * 2, 0.16, 0.1, 0x6b6152);
  addBoxTo(furniture, px, floorY, iz1 - 0.1, innerX * 2, 0.16, 0.1, 0x6b6152);

  // ceiling light panels
  for (let lx = -1; lx <= 1; lx++) {
    addBoxTo(glow, px + lx * innerX * 0.5, ceil - 0.06, pz, 2.2, 0.05, 1.0, 0xfff0d2);
  }

  // collision walls
  const t = 0.5;
  const cb = (x0, x1, z0, z1, top = wallH) => sink.addCollider({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, top: g + top, poi: poi.id });
  cb(xl - t, px - doorW / 2, zf - t, zf + t);
  cb(px + doorW / 2, xr + t, zf - t, zf + t);
  cb(xl - t, xr + t, zb - t, zb + t);
  cb(xl - t, xl + t, zb, zf);
  cb(xr - t, xr + t, zb, zf);

  // ---- furniture (local coords, floorY base) ----
  const F = floorY;
  const box = (lx, y, lz, bw, bh, bd, color, collide = false) => {
    addBoxTo(furniture, px + lx, F + y, pz + lz, bw, bh, bd, color);
    if (collide) cb(px + lx - bw / 2, px + lx + bw / 2, pz + lz - bd / 2, pz + lz + bd / 2, 4.4);
  };
  const cyl = (lx, y, lz, r, ch, color) => addCylTo(furniture, px + lx, F + y, pz + lz, r, ch, color);
  const glowBox = (lx, y, lz, bw, bh, bd, color) => addBoxTo(glow, px + lx, F + y, pz + lz, bw, bh, bd, color);

  // common back-wall art
  box(0, 2.2, -innerZ + 0.14, 3.2, 1.2, 0.08, 0x2c333a);
  box(0, 2.25, -innerZ + 0.2, 2.8, 0.85, 0.05, 0x6f8a94);

  const TYPE = poi.type;
  if (TYPE === 'apartment') {
    box(-6.5, 0, -5.5, 8, 0.55, 2.2, 0x9b8f7a);
    box(-6.5, 0.55, -5.5, 7.6, 0.35, 2.0, 0xd9d2c2);
    box(-6.5, 0.9, -5.7, 3.4, 0.25, 0.7, 0xeeeae0);
    box(-3.6, 0.2, -6.8, 4.2, 2.0, 2.6, 0x5b4636);
    box(-3.6, 2.2, -6.8, 4.4, 0.2, 2.8, 0x3a2e24);
    box(5.0, 0, -5.8, 5.0, 0.65, 2.2, 0x3f4856);
    box(5.0, 0.65, -5.8, 4.6, 0.7, 1.9, 0x596676);
    box(5.0, 0.2, -7.6, 2.6, 0.8, 0.4, 0x1a2028);
    glowBox(5.0, 1.0, -7.45, 2.3, 0.9, 0.06, 0x92c9dd);
    box(5.8, 0.1, 0.2, 3.4, 0.55, 2.0, 0x6d5848); // coffee table
    box(-7.5, 0.2, 5.2, 2.2, 2.2, 2.2, 0x58402f); // wardrobe
    box(7.2, 0.2, -1.2, 2.2, 2.0, 2.2, 0x58402f);
    box(1.2, 2.1, 5.3, 2.0, 0.8, 1.0, 0xb9b3a4);
    box(7.4, 0.1, 5.2, 2.6, 0.9, 1.3, 0x909a9e);
    box(7.4, 1.0, 5.2, 2.4, 0.05, 1.2, 0x3c464a);
    box(0.2, 0.02, 2.2, 6.5, 0.03, 4.0, 0x6b4f46);
    box(0.2, 0.03, 2.2, 6.1, 0.03, 3.6, 0x8a6a5c);
    glowBox(-6.2, 3.9, 1.0, 3.0, 0.06, 0.3, 0xffe3b0);
  } else if (TYPE === 'market') {
    for (let r = 0; r < 3; r++) {
      box(-6.5 + r * 4.2, 0, -4.5, 2.6, 2.0, 6.5, 0x8a9096, true);
      for (let s = 0; s < 4; s++) {
        const colors = [0xd65a4a, 0xe8b53f, 0x5fa87a, 0x4f86b8, 0xc78a4a];
        box(-6.5 + r * 4.2, 0.7 + s * 0.42, -4.5, 2.5, 0.3, 6.2, 0x6a7076);
        for (let k = 0; k < 9; k++) box(-6.5 + r * 4.2, 1.0 + s * 0.42, -7.2 + k * 0.66, 0.4, 0.26, 0.4, colors[(s + k + r) % 5]);
      }
    }
    box(7.5, 0, 1.5, 1.2, 1.05, 6.0, 0xb9a17c, true);
    box(7.5, 1.05, 1.5, 1.5, 0.12, 6.2, 0x2d3338);
    box(7.5, 1.17, 2.6, 0.5, 0.3, 0.4, 0x22282c);
    glowBox(7.5, 1.25, 3.4, 0.5, 0.18, 0.35, 0x8ef0d4);
    box(-8.5, 0, 6.0, 4.5, 2.3, 1.3, 0x87939b, true);
    glowBox(-8.5, 0.4, 6.05, 4.1, 1.8, 0.12, 0xa9dcf0);
    box(0.5, 0.02, 1.8, 8.0, 0.03, 5.0, 0xc9c1ae);
  } else if (TYPE === 'clothes') {
    for (let r = 0; r < 3; r++) {
      box(-7.0 + r * 4.6, 0, -4.0, 3.0, 1.9, 0.35, 0x7a5c47);
      for (let k = 0; k < 5; k++) {
        box(-8.1 + r * 4.6 + k * 0.6, 0.7, -4.0, 0.45, 1.1, 0.6, [0xd95a7a, 0x6ab6d8, 0xe4cf8a, 0x9b7ad6, 0x58a87a][(k + r) % 5]);
      }
    }
    box(6.8, 0, -1.0, 1.2, 0.15, 7.5, 0xc9c2b2);
    box(6.8, 0, 1.2, 1.2, 1.05, 1.4, 0xb9a17c, true);
    box(6.8, 1.05, 1.2, 1.5, 0.1, 1.6, 0x2d3338);
    box(-7.5, 0, 5.4, 2.2, 2.1, 0.25, 0x2b3238);
    glowBox(-7.5, 1.0, 5.5, 2.0, 0.45, 0.05, 0xffe6b8);
    for (let i = 0; i < 2; i++) {
      cyl(-2.5 + i * 5, 0, 4.4, 0.4, 1.2, 0xd7c7a8);
      box(-2.5 + i * 5, 1.2, 4.4, 1.1, 0.9, 0.5, i % 2 ? 0xd95a7a : 0x6ab6d8);
      cyl(-2.5 + i * 5, 2.1, 4.4, 0.28, 0.35, 0xd7c7a8);
    }
    box(0, 0.02, 1.4, 9, 0.03, 5.2, 0x8d8474);
  } else if (TYPE === 'gym') {
    for (let r = 0; r < 2; r++) {
      box(-7.5 + r * 5.5, 0, -4.6, 3.2, 0.5, 1.2, 0x30363c, true);
      box(-7.5 + r * 5.5, 0.5, -5.2, 0.5, 1.2, 0.25, 0x4a525a);
      box(-7.5 + r * 5.5, 0.5, -4.0, 0.5, 1.2, 0.25, 0x4a525a);
      box(-7.5 + r * 5.5, 1.5, -4.6, 1.0, 0.35, 0.4, 0x1e2328);
    }
    box(4.2, 0, -5.0, 2.2, 0.55, 1.8, 0x272c31, true);
    box(4.2, 0.55, -5.8, 0.45, 0.9, 0.3, 0x555e66);
    box(4.2, 0.55, -4.2, 0.45, 0.9, 0.3, 0x555e66);
    box(4.2, 1.4, -5.0, 0.7, 0.4, 1.6, 0x161a1e);
    box(-1.5, 0, 2.5, 5.0, 0.1, 5.0, 0x2f3a40);
    for (let i = 0; i < 4; i++) {
      cyl(-8.0 + i * 1.2, 0, 5.6, 0.6, 0.9, 0x1c2024);
      box(-8.0 + i * 1.2, 0.35, 5.6, 1.3, 0.3, 0.3, 0x6a737a);
    }
    box(7.6, 0, 3.0, 0.3, 2.6, 7.0, 0x2f363c);
    glowBox(7.3, 1.4, 3.0, 0.05, 1.8, 6.4, 0x9dd2e0);
    box(0, 0.02, -1.5, 12, 0.03, 7, 0x464e54);
  } else if (TYPE === 'restaurant') {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
      box(-6.5 + r * 4.2, 0.05, -2.0 + c * 4.6, 2.4, 0.75, 1.4, 0x6e4e38, true);
      box(-6.5 + r * 4.2, 0.8, -2.0 + c * 4.6, 2.2, 0.06, 1.2, 0xd8c9a8);
      box(-7.6 + r * 4.2, 0, -2.0 + c * 4.6, 0.5, 0.45, 0.5, 0x3e2d22);
      box(-5.4 + r * 4.2, 0, -2.0 + c * 4.6, 0.5, 0.45, 0.5, 0x3e2d22);
    }
    box(0, 0, 6.2, 11.0, 1.05, 1.6, 0x5a3d2c, true);
    box(0, 1.05, 6.2, 11.4, 0.11, 1.8, 0xd8c9a8);
    for (let i = 0; i < 5; i++) cyl(-4.0 + i * 2.0, 0, 7.9, 0.3, 0.05, 0x2a2a2a);
    box(-8.7, 0, 2.8, 3.0, 1.0, 1.0, 0x4a4038, true);
    box(-8.7, 1.0, 2.8, 2.6, 0.1, 0.8, 0x222222);
    glowBox(-8.7, 1.1, 2.8, 0.3, 0.25, 0.2, 0xff8a4a);
    for (let i = 0; i < 3; i++) glowBox(-5.5 + i * 5.5, 3.6, 0.5, 1.2, 0.08, 0.3, 0xffd9a0);
    box(0, 0.02, 1.5, 13, 0.03, 8, 0x6e5a48);
  } else if (TYPE === 'barber') {
    for (let i = 0; i < 2; i++) {
      box(-5.0 + i * 5.0, 0, 2.5, 1.1, 1.0, 1.1, 0x22272c, true);
      box(-5.0 + i * 5.0, 1.0, 2.5, 1.0, 0.9, 0.9, 0x3b4249);
      box(-5.0 + i * 5.0, 1.9, 2.5, 0.8, 0.2, 0.8, 0x1a1e22);
      box(-5.0 + i * 5.0, 0.55, 3.2, 0.9, 0.12, 0.8, 0x555f66);
      box(-5.0 + i * 5.0, 1.4, -2.2, 1.4, 1.5, 0.2, 0x2b3238);
      glowBox(-5.0 + i * 5.0, 1.55, -2.1, 1.2, 1.2, 0.05, 0xbfe3ee);
    }
    box(-8.0, 0, 5.2, 3.2, 1.0, 1.2, 0x6a4a36, true);
    box(7.8, 0, -1.5, 1.2, 2.1, 4.0, 0x7a5a44);
    box(0, 0.02, 0.8, 11, 0.03, 7, 0x8b8377);
  } else if (TYPE === 'hotel') {
    box(0, 0, 5.4, 8.0, 1.1, 1.6, 0x4d3628, true);
    box(0, 1.1, 5.4, 8.3, 0.1, 1.8, 0x2c2c2c);
    box(3.0, 1.3, 5.2, 0.7, 0.4, 0.5, 0xe8e2d0);
    glowBox(3.0, 1.55, 5.1, 0.5, 0.06, 0.3, 0x5ee7df);
    for (let i = 0; i < 2; i++) {
      box(-6.5 + i * 5.0, 0, -3.0, 3.6, 0.5, 1.7, 0x59636e, true);
      box(-6.5 + i * 5.0, 0.5, -3.4, 3.2, 0.6, 1.2, 0x76828e);
      box(-6.5 + i * 5.0, 0.5, -2.0, 3.2, 0.6, 0.7, 0x76828e);
    }
    for (let i = 0; i < 3; i++) cyl(7.8 - i * 1.5, 0, -6.2, 0.45, 1.6, 0x4d6a4c);
    box(7.8, 0, 0.0, 0.3, 2.4, 3.2, 0x2c333a);
    glowBox(7.65, 1.0, 0, 0.05, 2.0, 0.12, 0xffd28a);
    box(-3.0, 2.4, -6.0, 4.0, 1.4, 0.1, 0x2c333a);
    box(-3.0, 2.6, -5.9, 3.6, 1.0, 0.05, 0x7c8fa0);
    box(0, 0.02, 1.0, 13, 0.03, 8, 0xa89a84);
  } else if (TYPE === 'police') {
    box(6.0, 0, 5.4, 6.0, 1.3, 1.5, 0x2b3e4e, true);
    for (let i = 0; i < 3; i++) {
      box(-7.0 + i * 4.5, 0, -2.0, 2.6, 0.75, 1.2, 0x5c4a38, true);
      box(-7.0 + i * 4.5, 0.75, -2.0, 2.4, 0.1, 1.0, 0x2a2a2a);
      box(-7.0 + i * 4.5, 0.3, 0.0, 0.5, 0.7, 0.5, 0x2e3a44);
    }
    for (let i = 0; i < 4; i++) addBoxTo(furniture, px - 8.0 + i * 1.2, F, pz - 7.3, 0.12, 3.2, 0.12, 0x3b444c);
    box(-5.0, 0, 5.8, 3.0, 2.2, 0.15, 0x2f3a44);
    box(-5.0, 0.5, 5.7, 2.6, 1.4, 0.06, 0x8b6a4a);
    glowBox(8.4, 2.2, -5.0, 0.2, 0.6, 2.4, 0x4fa8ff);
    box(9.0, 0, -4.0, 1.6, 1.2, 4.0, 0x27313a, true);
  } else if (TYPE === 'hospital') {
    box(0, 0, 5.4, 7.0, 1.15, 1.6, 0xd8dde0, true);
    box(0, 1.15, 5.4, 7.2, 0.1, 1.8, 0x8fa4ae);
    for (let i = 0; i < 3; i++) {
      box(-7.0 + i * 6.0, 0, -3.4, 3.2, 0.6, 1.4, 0xcfd8dc, true);
      box(-7.0 + i * 6.0, 0.6, -3.4, 3.0, 0.3, 1.2, 0xf2f6f7);
      box(-7.0 + i * 6.0, 0.9, -3.9, 2.6, 0.1, 0.6, 0xeef5f6);
      box(-7.0 + i * 6.0, 0, -3.9, 0.15, 2.2, 0.15, 0x7d8f99);
      glowBox(-7.0 + i * 6.0, 0.45, -2.7, 1.6, 0.12, 0.35, 0xdff3f5);
    }
    for (let i = 0; i < 2; i++) {
      box(7.7, 0, -6.4 + i * 5.4, 1.2, 2.2, 3.0, 0xe4ebee, true);
      glowBox(7.1, 1.2, -6.4 + i * 5.4, 0.06, 1.6, 2.6, 0xcde8ee);
    }
    box(-8.5, 0, 1.0, 1.0, 2.4, 2.4, 0x3f6f7d);
    glowBox(-8.2, 1.0, 1.0, 0.1, 0.3, 0.6, 0xe9f8fa);
  } else if (TYPE === 'garage') {
    box(0, 0.2, 0.5, 7.0, 0.35, 4.6, 0x4b5157, true);
    box(0, 0.55, 0.5, 6.8, 0.2, 4.4, 0x646b72);
    for (let i = 0; i < 2; i++) { // car on the lift
      box(-1.5, 1.3, 0.6, 4.4, 0.75, 1.9, i ? 0x9a3d34 : 0x2f4a68);
      box(-1.5, 2.05, 0.6, 2.4, 0.55, 1.7, 0x2a2f35);
      box(-1.5, 1.0, 0.6, 4.6, 0.25, 2.05, 0x1c2024);
    }
    for (let i = 0; i < 3; i++) cyl(-8.4 + i * 1.4, 0, -6.0, 0.65, 0.35, 0x1b1e21);
    for (let i = 0; i < 5; i++) box(4.5 + (i % 2) * 3.2, 0, -6.5 + Math.floor(i / 2) * 1.3, 2.2, 0.35, 1.0, 0x2a3035);
    box(7.6, 0, 2.0, 1.2, 1.0, 6.0, 0x5a4a3c, true);
    box(7.6, 1.0, 2.0, 1.2, 0.1, 6.2, 0x2a2a2a);
    for (let i = 0; i < 4; i++) box(-8.5 + i * 1.3, 0, 6.2, 0.6, 1.4, 0.6, [0x3b6ea5, 0x9a5b3d, 0x3d7a4a, 0x8a7d3a][i]);
    glowBox(0, 4.2, 0, 9.0, 0.08, 2.5, 0xe8f2f5);
    box(0, 0.02, 0.5, 13, 0.03, 9, 0x5c6066);
  } else if (TYPE === 'gunshop') {
    box(0, 0, 5.6, 9.0, 1.2, 1.8, 0x2f3338, true);
    glowBox(0, 1.25, 5.55, 8.6, 0.1, 1.6, 0x8fdcff);
    for (let i = 0; i < 3; i++) {
      box(-6.5 + i * 5.0, 0, -5.8, 3.2, 2.2, 0.9, 0x2a2f35, true);
      for (let k = 0; k < 3; k++) box(-6.5 + i * 5.0, 2.3 + k * 0.3, -5.8, 2.6, 0.2, 0.5, 0x1b1f24);
    }
    for (let i = 0; i < 3; i++) {
      box(-7.0 + i * 5.5, 0, 2.6, 2.2, 1.0, 1.2, 0x3a3f45, true);
      glowBox(-7.0 + i * 5.5, 1.05, 2.6, 2.0, 0.08, 1.0, 0xa8e2ff);
      box(-7.0 + i * 5.5, 0.15, 2.6, 1.6, 0.5, 0.8, 0x1e2227);
    }
    box(8.6, 0, -1.0, 0.2, 2.4, 5.0, 0x3a3f45);
    for (let i = 0; i < 3; i++) box(8.45, 0.8 + i * 0.7, -1.0, 0.08, 0.5, 0.7, 0xff5f5f);
    box(0, 0.02, 0.8, 11, 0.03, 7, 0x4c5157);
  } else if (TYPE === 'casino') {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
      box(-8.5 + r * 2.4, 0, -4.8 + c * 2.2, 1.5, 1.6, 0.8, 0x25252e, true);
      glowBox(-8.5 + r * 2.4, 1.4, -4.8 + c * 2.2, 1.3, 0.15, 0.6, [0xff5f8f, 0x5ee7df, 0xffc861][(r + c) % 3]);
    }
    for (let i = 0; i < 2; i++) {
      cyl(3.0 + i * 4.2, 0, -2.0, 1.7, 0.85, 0x1f4a3a);
      glowBox(3.0 + i * 4.2, 0.86, -2.0, 3.2, 0.06, 3.2, 0x2e7a5c);
    }
    box(0, 0, 5.8, 9.0, 1.15, 1.6, 0x3a2c22, true);
    glowBox(0, 1.2, 5.75, 8.6, 0.08, 1.4, 0xffc861);
    for (let i = 0; i < 4; i++) glowBox(-7 + i * 4.6, 3.9, 2.0, 0.25, 0.08, 8.0, i % 2 ? 0xff5f8f : 0xffc861);
    box(0, 0.02, 0.5, 14, 0.03, 9, 0x2a1520);
  } else if (TYPE === 'club') {
    box(0, 0.02, 0.5, 10.0, 0.04, 7.0, 0x14121c);
    for (let i = 0; i < 5; i++) glowBox(-4 + i * 2, 0.06, 0.5, 1.2, 0.03, 1.2, i % 2 ? 0x8a3cff : 0x1fb8c9);
    box(0, 0, -6.6, 6.0, 1.1, 1.4, 0x181820, true);
    box(0, 1.1, -7.0, 5.4, 2.0, 0.4, 0x242432);
    glowBox(0, 1.3, -6.8, 4.8, 0.8, 0.1, 0xff3f8f);
    for (let i = 0; i < 2; i++) box(-7.5 + i * 15, 1.6, -4.0, 1.4, 2.0, 1.0, 0x101018);
    box(8.5, 0, 2.0, 2.2, 1.1, 5.0, 0x2a1f2e, true);
    glowBox(8.2, 1.2, 2.0, 0.2, 0.6, 4.6, 0x5ee7df);
    for (let i = 0; i < 3; i++) {
      box(-7.0 + i * 5.0, 0, 5.2, 3.0, 0.5, 1.6, 0x3c2440, true);
      box(-7.0 + i * 5.0, 0.5, 5.6, 3.0, 0.7, 0.6, 0x4a2c50);
    }
    for (let i = 0; i < 4; i++) glowBox(-6 + i * 4, 3.9, 3.0, 0.3, 0.06, 5.0, 0xff5f8f);
  } else if (TYPE === 'motel') {
    box(0, 0, 5.6, 6.0, 1.1, 1.4, 0x6a4c38, true);
    box(-6.0, 0, -2.0, 4.5, 0.6, 2.2, 0x8a7a68, true);
    box(-6.0, 0.6, -2.0, 4.2, 0.3, 2.0, 0xd8d0c0);
    box(5.0, 0, -4.5, 3.0, 0.5, 2.0, 0x5a5a62);
    box(5.0, 0.5, -4.5, 2.8, 0.7, 1.8, 0x6e6e78);
    box(7.0, 0, 3.0, 2.0, 2.2, 1.5, 0x4a3a2c);
    glowBox(-6.0, 3.0, -6.8, 2.4, 0.08, 0.4, 0xffc861);
  } else if (TYPE === 'portbar' || TYPE === 'keysrest') {
    box(0, 0, 6.0, 10.0, 1.1, 1.5, 0x4a3628, true);
    box(0, 1.1, 6.0, 10.3, 0.1, 1.7, 0x8a6a4a);
    for (let i = 0; i < 4; i++) cyl(-6.0 + i * 2.2, 0, 8.0, 0.3, 0.05, 0x222222);
    for (let i = 0; i < 3; i++) {
      box(-6.5 + i * 4.5, 0, -2.0, 2.4, 0.75, 1.2, 0x5a4030, true);
      box(-6.5 + i * 4.5, 0.3, 0.0, 0.5, 0.7, 0.5, 0x2c2420);
      box(-5.4 + i * 4.5, 0.3, 0.0, 0.5, 0.7, 0.5, 0x2c2420);
    }
    box(8.2, 0, -1.0, 1.4, 1.0, 3.4, 0x3a3028);
    glowBox(8.2, 1.0, -1.0, 1.2, 0.8, 3.0, 0xff8a4a);
    for (let i = 0; i < 2; i++) box(-8.2, 0.5 + i * 2.0, 3.5, 1.2, 0.15, 2.4, 0x6a4a32);
  } else if (TYPE === 'marina') {
    box(0, 0, 5.6, 8.0, 1.1, 1.5, 0x5a4a38, true);
    for (let i = 0; i < 3; i++) {
      box(-7.5 + i * 4.4, 0, -5.0, 2.6, 2.0, 1.0, 0x4a5a62, true);
      for (let k = 0; k < 3; k++) box(-7.5 + i * 4.4, 0.4 + k * 0.55, -5.0, 2.2, 0.18, 0.9, [0xd88a4a, 0x5e9ed8, 0x7ad89a][k]);
    }
    for (let i = 0; i < 3; i++) {
      box(-6.0 + i * 5.0, 0, 2.4, 1.5, 1.4, 1.4, 0xe07a3a, true);
      cyl(-6.0 + i * 5.0, 1.4, 2.4, 0.5, 0.15, 0x222222);
    }
    box(8.2, 0, -1.0, 1.2, 1.0, 4.0, 0x6a5a44);
    for (let i = 0; i < 4; i++) cyl(-8.0 + i * 1.0, 2.0, -6.0, 0.4, 0.2, 0x3a5a6a);
  } else if (TYPE === 'warehouse') {
    for (let i = 0; i < 6; i++) {
      box(-9.0 + (i % 3) * 5.5, 0, -5.0 + Math.floor(i / 3) * 4.0, 3.2, 1.5 + (i % 2) * 0.7, 2.0, 0x6b5a3c, true);
      box(-9.0 + (i % 3) * 5.5, 0.1, -5.0 + Math.floor(i / 3) * 4.0, 3.3, 0.25, 2.1, 0x4a3f2c);
    }
    for (let i = 0; i < 3; i++) {
      box(6.0 + i * 2.0, 0, -6.0, 1.4, 3.2, 1.0, 0x3a3f45, true);
      for (let k = 0; k < 3; k++) box(6.0 + i * 2.0, 0.6 + k * 1.0, -6.0, 1.2, 0.12, 0.9, 0x8a8f95);
    }
    box(6.5, 0, 3.0, 2.6, 1.6, 4.0, 0xa08a3a);
    box(6.5, 0.5, 3.0, 2.0, 1.0, 2.0, 0x3a3520);
    glowBox(0, 5.0, 0, 12.0, 0.06, 3.0, 0xdfe8ee);
    box(0, 0.02, 0.5, 18, 0.03, 10, 0x5a5e62);
  } else if (TYPE === 'cabin') {
    box(-6.0, 0, -5.0, 4.5, 0.6, 2.4, 0x6a4a32, true);
    box(-6.0, 0.6, -5.0, 4.2, 0.4, 2.2, 0xd8c8a8);
    box(-6.0, 1.0, -5.2, 3.0, 0.3, 0.6, 0xe8ddc0);
    box(5.0, 0, -5.5, 3.6, 0.65, 2.0, 0x4a5360);
    box(5.0, 0.65, -5.5, 3.2, 0.65, 1.8, 0x5a6570);
    box(7.8, 0, 2.0, 2.4, 1.0, 2.0, 0x5a4432);
    box(7.8, 1.0, 2.0, 2.0, 0.1, 1.6, 0x2a2218);
    glowBox(7.8, 1.15, 2.0, 0.4, 0.4, 0.3, 0xff8a3a);
    box(-7.6, 0, 4.5, 2.2, 0.9, 2.8, 0x4a3c2c, true);
    box(-7.6, 0.9, 4.5, 2.0, 0.1, 2.4, 0x2a2420);
    for (let i = 0; i < 3; i++) cyl(-2 + i * 2.5, 2.6, -7.0, 0.3, 0.4, 0x2a2018);
    box(0, 0.02, 0.5, 11, 0.03, 8, 0x6a5a44);
  } else if (TYPE === 'garage' || TYPE === 'hangar') {
    // (handled above) fallback
  } else {
    box(0, 0, 4.8, 6.0, 1.0, 1.4, 0x6a5a48, true);
    box(0, 1.0, 4.8, 6.4, 0.1, 1.6, 0x2a2a2a);
  }
  if (TYPE === 'hangar') {
    box(-1.0, 1.2, 0.0, 7.0, 0.5, 2.0, 0xd8dde0);
    box(1.2, 1.7, 0.0, 1.4, 0.9, 1.4, 0x8fa4ae);
    box(-1.2, 1.9, 0.0, 3.2, 0.15, 8.0, 0xf0f4f6);
    box(-1.2, 2.05, 0.0, 0.8, 0.45, 2.4, 0xe8eef0);
    for (let i = 0; i < 3; i++) box(-9 + i * 6, 0, -7, 2.4, 1.2, 1.2, 0x5a6066);
  }

  // decorative plants for most
  if (['market', 'clothes', 'hotel', 'hospital', 'barber', 'marina', 'apartment'].includes(TYPE)) {
    for (let i = 0; i < 2; i++) {
      cyl(-9.0 + i * 18, 0, 7.0, 0.4, 0.5, 0x7a5a3a);
      cyl(-9.0 + i * 18, 0.5, 7.0, 0.12, 1.4, 0x4a6a3a);
      for (let k = 0; k < 5; k++) box(-9.0 + i * 18, 1.4 + k * 0.18, 7.0, 0.8 - k * 0.1, 0.12, 0.5, 0x4f7a44);
    }
  }

  // service interaction point
  const kind = poiServiceKind(TYPE);
  const ix = px + (TYPE === 'garage' || TYPE === 'warehouse' ? -7.0 : 5.5);
  const iz = pz + (TYPE === 'garage' ? 4.0 : TYPE === 'warehouse' ? 6.0 : 3.8);
  interactables.push({ kind, label: poi.label, x: ix, z: iz, r: 4.2, poiId: poi.id, accent: poi.accent });

  // ---- exterior adornments ----
  // awning
  addBoxTo(furniture, px, g + 3.5, zf + 0.8, 6.4, 0.18, 1.8, 0x2a2f36);
  // sign
  const sign = makeSign(poi.name, poi.accent);
  sign.position.set(px, g + Math.min(h - 1.2, 5.6), zf + 0.12);
  scene.add(sign);
  // sign back glow plate
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.1), new THREE.MeshBasicMaterial({ color: poi.accent, transparent: true, opacity: 0.12, toneMapped: false }));
  plate.position.set(px, g + Math.min(h - 1.2, 5.6), zf + 0.08);
  scene.add(plate);

  // ---- sliding glass doors ----
  const doorMat = new THREE.MeshPhysicalMaterial({ color: 0x9fd8e0, transparent: true, opacity: 0.38, roughness: 0.1, metalness: 0.2, envMapIntensity: 1.2, side: THREE.DoubleSide });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: 0.5, metalness: 0.7 });
  const doorGroup = new THREE.Group();
  const panelW = doorW / 2 - 0.12;
  for (let side = 0; side < 2; side++) {
    const pg = new THREE.Group();
    const panel = new THREE.Mesh(new THREE.BoxGeometry(panelW, doorH - 0.15, 0.08), doorMat);
    panel.position.y = (doorH - 0.15) / 2;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(panelW + 0.1, 0.1, 0.12), frameMat);
    frame.position.y = 0.05;
    const frame2 = frame.clone(); frame2.position.y = doorH - 0.2;
    pg.add(panel, frame, frame2);
    pg.position.x = (side === 0 ? -1 : 1) * (doorW / 4 - 0.06);
    doorGroup.add(pg);
  }
  const topFrame = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.3, 0.2, 0.2), frameMat);
  topFrame.position.y = doorH;
  doorGroup.add(topFrame);
  doorGroup.position.set(px, floorY, zf);
  scene.add(doorGroup);
  doorList.push({ x: px, z: zf, group: doorGroup, open: 0, target: 0, panels: doorGroup.children.filter((c) => c.isGroup) });

  // doorway floor mat
  addBoxTo(furniture, px, g + 0.02, zf, doorW, 0.03, 1.4, 0x3a3a3a);

  // storefront side windows (glow)
  if (TYPE !== 'apartment' && TYPE !== 'warehouse') {
    addBoxTo(glow, xl + 0.05, g + 0.6, pz + d * 0.22, 0.06, 2.2, 4.2, 0xffe2b0);
    addBoxTo(glow, xr - 0.05, g + 0.6, pz + d * 0.22, 0.06, 2.2, 4.2, 0xffe2b0);
  }

  // colliders for POI register
  sink.addCollider({ minX: xl - 0.4, maxX: xr + 0.4, minZ: zb - 0.4, maxZ: zb + 0.4, top: g + wallH });
  sink.addCollider({ minX: xl - 0.4, maxX: xl + 0.4, minZ: zb, maxZ: zf, top: g + wallH });
  sink.addCollider({ minX: xr - 0.4, maxX: xr + 0.4, minZ: zb, maxZ: zf, top: g + wallH });
}
