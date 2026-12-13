import * as THREE from 'three';
import { groundHeight, WATER_LEVEL, ISLANDS, BRIDGES, PORT, SWAMP, FARM, MOUNTAIN, AIRPORT } from './terrain.js';
import { addBoxTo, addCylTo, quadGeometry, mergePlain } from './materials.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function asphaltTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2c2e33';
  ctx.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 900; i++) {
    const v = 30 + Math.random() * 28;
    ctx.fillStyle = `rgb(${v},${v},${v + 2})`;
    ctx.fillRect(Math.random() * 128, Math.random() * 256, 2, 2);
  }
  ctx.fillStyle = 'rgba(235,228,200,0.75)';
  for (let y = 10; y < 256; y += 54) ctx.fillRect(61, y, 4, 24);
  ctx.fillStyle = 'rgba(235,228,200,0.35)';
  ctx.fillRect(4, 0, 3, 256);
  ctx.fillRect(121, 0, 3, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function fieldTexture(accent) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 16) {
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, i, 256, 5);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fillRect(0, i + 6, 256, 2);
  }
  for (let i = 0; i < 300; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function buildRoadRibbons(ribbons) {
  const geos = [];
  for (const ribbon of ribbons) {
    const pts = [];
    const curve = new THREE.CatmullRomCurve3(ribbon.points.map(([x, z]) => new THREE.Vector3(x, 0, z)));
    const N = Math.max(20, ribbon.points.length * 14);
    for (let i = 0; i <= N; i++) {
      const p = curve.getPoint(i / N);
      pts.push([p.x, p.z]);
    }
    const half = ribbon.width / 2;
    let dist = 0;
    let prev = pts[0];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, z1] = pts[i], [x2, z2] = pts[i + 1];
      const dx = x2 - x1, dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 0.001) continue;
      dist += len;
      const nx = -dz / len, nz = dx / len;
      const ax = x1 + nx * half, az = z1 + nz * half;
      const bx = x1 - nx * half, bz = z1 - nz * half;
      const cx = x2 - nx * half, cz = z2 - nz * half;
      const dx2 = x2 + nx * half, dz2 = z2 + nz * half;
      const ay = groundHeight(ax, az) + 0.14, by = groundHeight(bx, bz) + 0.14;
      const cy = groundHeight(cx, cz) + 0.14, dy = groundHeight(dx2, dz2) + 0.14;
      const v0 = (dist - len) / 9, v1 = dist / 9;
      const g = quadGeometry(ax, ay, az, bx, by, bz, cx, cy, cz, dx2, dy, dz2, 0, v0, 1, v1);
      geos.push(g);
    }
    prev = pts[pts.length - 1];
  }
  if (!geos.length) return null;
  return mergePlain(geos);
}

export function buildRegions(scene, sink, rng) {
  const animated = [];
  const extraInteractables = [];
  const vehicleSpawns = [];
  const asphalt = asphaltTexture();

  // ---------- road network ----------
  const ribbons = [
    { points: [[-360, 165], [-250, 230], [-60, 300], [180, 350], [420, 340], [650, 300], [730, 260]], width: 15 },
    { points: [[-420, -150], [-300, -280], [-100, -360], [140, -400], [380, -460], [520, -460]], width: 15 },
    { points: [[600, -430], [420, -600], [200, -700], [10, -760]], width: 12 },
    { points: [[-320, 450], [-120, 470], [80, 495]], width: 14 },
    { points: [[-600, -150], [-615, -270], [-620, -320]], width: 13 },
    { points: [[-880, -330], [-760, -520], [-500, -690], [-220, -740]], width: 11 },
    { points: [[-980, 0], [-900, 150], [-860, 350], [-840, -120]], width: 10 },
  ];
  const roadGeo = buildRoadRibbons(ribbons);
  if (roadGeo) {
    const roadMat = new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.82, metalness: 0.05 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.receiveShadow = true;
    road.name = 'highways';
    scene.add(road);
  }
  const highwayPts = ribbons.map((r) => r.points);

  // ---------- bridges ----------
  for (const b of BRIDGES) {
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    const w = b.x1 - b.x0, d = b.z1 - b.z0;
    sink.addExtraBox(cx, b.y - 0.5, cz, w, 0.5, d, 0x4a4d52, { rough: 0.9, collide: false });
    for (const side of [-1, 1]) {
      sink.addExtraBox(cx + side * (w / 2 - 0.1), b.y + 0.3, cz, 0.16, 1.0, d, 0x9a978e, { rough: 0.7 });
    }
    // piers
    for (let z = b.z0 + 6; z < b.z1; z += 22) {
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, b.y - WATER_LEVEL + 2, 7), new THREE.MeshStandardMaterial({ color: 0x6b6f6a, roughness: 0.95 }));
        post.position.set(cx + side * (w / 2 - 1.0), (b.y + WATER_LEVEL) / 2, z);
        scene.add(post);
      }
    }
  }

  // ---------- PORT GELLHORN ----------
  const portGroundGeo = new THREE.PlaneGeometry(520, 420);
  portGroundGeo.rotateX(-Math.PI / 2);
  const pcanvas = document.createElement('canvas');
  pcanvas.width = 512; pcanvas.height = 420;
  const pctx = pcanvas.getContext('2d');
  pctx.fillStyle = '#59574f'; pctx.fillRect(0, 0, 512, 420);
  pctx.fillStyle = '#34353a';
  for (let i = 0; i < 4; i++) pctx.fillRect(0, 60 + i * 96, 512, 20);
  for (let i = 0; i < 5; i++) pctx.fillRect(40 + i * 100, 0, 20, 420);
  pctx.fillStyle = 'rgba(240,235,210,0.4)';
  for (let i = 0; i < 5; i++) for (let y = 20; y < 420; y += 26) pctx.fillRect(48 + i * 100, y, 4, 12);
  const ptex = new THREE.CanvasTexture(pcanvas);
  ptex.colorSpace = THREE.SRGBColorSpace;
  const pmat = new THREE.MeshStandardMaterial({ map: ptex, roughness: 0.86 });
  const pground = new THREE.Mesh(portGroundGeo, pmat);
  pground.position.set(PORT.cx, 2.17, PORT.cz);
  pground.receiveShadow = true;
  scene.add(pground);

  const portRng = mulberry32(55);
  for (let i = 0; i < 16; i++) {
    const x = PORT.cx - 210 + portRng() * 420, z = PORT.cz - 150 + portRng() * 300;
    if (Math.hypot(x - 750, z - 200) < 30 || Math.hypot(x - 950, z - 300) < 30) continue;
    const w = 18 + portRng() * 24, d = 16 + portRng() * 22, h = 5 + portRng() * 16;
    sink.addBuilding(x, z, w, d, h, portRng() < 0.5 ? 'old' : portRng() < 0.5 ? 'warehouse' : 'brick', { y: 2.18, parapet: portRng() < 0.4 });
  }

  // containers
  const cGeo = new THREE.BoxGeometry(6.2, 2.6, 2.5);
  const cMat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.35 });
  const containers = new THREE.InstancedMesh(cGeo, cMat, 80);
  const cm = new THREE.Matrix4();
  const colors = [0xb54a3a, 0x3a6f9e, 0x4a8a5a, 0xc79b3a, 0x8a6a9a];
  for (let i = 0; i < 80; i++) {
    const row = Math.floor(i / 10), col = i % 10;
    const x = 1010 + col * 7.2, z = 410 + row * 3.2;
    const y = groundHeight(x, z) + 1.5 + (row % 2) * 0.4;
    cm.makeTranslation(x, y, z);
    containers.setMatrixAt(i, cm);
    containers.setColorAt(i, new THREE.Color(colors[(i * 3) % colors.length]));
  }
  containers.castShadow = containers.receiveShadow = true;
  scene.add(containers);

  // cranes
  for (const [cx, cz] of [[1030, 480], [1090, 440]]) {
    const g = new THREE.Group();
    const steel = new THREE.MeshStandardMaterial({ color: 0xc9563a, roughness: 0.6, metalness: 0.4 });
    const legGeo = new THREE.BoxGeometry(0.6, 26, 0.6);
    for (const dx of [-4, 4]) for (const dz of [-4, 4]) {
      const leg = new THREE.Mesh(legGeo, steel);
      leg.position.set(dx, 13, dz);
      g.add(leg);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(30, 1.1, 1.2), steel);
    beam.position.set(6, 26, 0);
    g.add(beam);
    const cable = new THREE.Mesh(new THREE.BoxGeometry(0.1, 12, 0.1), new THREE.MeshStandardMaterial({ color: 0x222222 }));
    cable.position.set(17, 19, 0);
    g.add(cable);
    const box = new THREE.Mesh(new THREE.BoxGeometry(3, 1.4, 2), new THREE.MeshStandardMaterial({ color: 0x2a6a8a }));
    box.position.set(17, 12.5, 0);
    g.add(box);
    g.position.set(cx, 2.2, cz);
    scene.add(g);
    animated.push({ obj: g, type: 'crane', speed: 0.04 });
  }

  // cargo ship
  {
    const ship = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(22, 7, 58), new THREE.MeshStandardMaterial({ color: 0x1f2a33, roughness: 0.7, metalness: 0.4 }));
    hull.position.y = 3;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(21, 0.5, 57), new THREE.MeshStandardMaterial({ color: 0x7a3a2a }));
    deck.position.y = 6.7;
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(12, 9, 8), new THREE.MeshStandardMaterial({ color: 0xd8d5c8 }));
    bridge.position.set(0, 11, 22);
    ship.add(hull, deck, bridge);
    for (let i = 0; i < 12; i++) {
      const cc = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.4, 2.3), new THREE.MeshStandardMaterial({ color: colors[i % 5], roughness: 0.7 }));
      cc.position.set((i % 4 - 1.5) * 5.8, 8.3, -18 + Math.floor(i / 4) * 6);
      ship.add(cc);
    }
    ship.position.set(1130, WATER_LEVEL - 0.5, 620);
    ship.rotation.y = 0.15;
    scene.add(ship);
  }

  // carnival ferris wheel
  {
    const wheel = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(16, 0.35, 8, 40), new THREE.MeshStandardMaterial({ color: 0xd8d8d0, metalness: 0.5, roughness: 0.4 }));
    wheel.add(ring);
    const rim2 = ring.clone(); rim2.position.z = 1.2; wheel.add(rim2);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.2, 16, 0.2), new THREE.MeshStandardMaterial({ color: 0xa8a8a0, metalness: 0.5 }));
      spoke.position.set(Math.cos(a) * 8, Math.sin(a) * 8, 0.6);
      spoke.rotation.z = a - Math.PI / 2;
      wheel.add(spoke);
      const gond = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 1.8), new THREE.MeshStandardMaterial({ color: [0xd85a6a, 0x5ea8d8, 0xe8c15a, 0x5ec78a][i % 4], roughness: 0.6 }));
      gond.position.set(Math.cos(a) * 16.4, Math.sin(a) * 16.4, 0.6);
      wheel.add(gond);
    }
    const supportMat = new THREE.MeshStandardMaterial({ color: 0x8a8a80, metalness: 0.6, roughness: 0.4 });
    for (const dx of [-9, 9]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 34, 0.5), supportMat);
      leg.position.set(dx, 0, 0);
      leg.rotation.z = dx > 0 ? -0.23 : 0.23;
      wheel.add(leg);
    }
    const stand = new THREE.Group();
    stand.add(wheel);
    wheel.position.y = 20;
    stand.position.set(995, 2.2, 430);
    stand.rotation.y = -0.5;
    scene.add(stand);
    animated.push({ obj: wheel, type: 'ferris', speed: 0.045 });
    // faded carnival entrance
    sink.addExtraBox(995, 2.2, 396, 18, 7, 1.5, 0xc9863a, { rough: 0.9 });
    sink.addExtraBox(986, 2.2, 396, 1.2, 9.5, 1.2, 0x8a5a2a, { rough: 0.9 });
    sink.addExtraBox(1004, 2.2, 396, 1.2, 9.5, 1.2, 0x8a5a2a, { rough: 0.9 });
  }

  // ---------- KEYS ----------
  const keysHouseSpots = [];
  for (const is of ISLANDS) {
    const n = is.id === 'farol' ? 2 : 6;
    for (let i = 0; i < n; i++) {
      const a = rng() * Math.PI * 2, d = (0.25 + rng() * 0.5) * is.r;
      const x = is.x + Math.cos(a) * d, z = is.z + Math.sin(a) * d;
      if (Math.hypot(x - 80, z - 810) < 34 || Math.hypot(x - 350, z - 900) < 30) continue;
      if (Math.hypot(x - 575, z - 1030) < 40) continue;
      keysHouseSpots.push([x, z]);
    }
  }
  for (const [x, z] of keysHouseSpots) {
    const y = groundHeight(x, z);
    sink.addBuilding(x, z, 13 + rng() * 8, 11 + rng() * 6, 4.5 + rng() * 2.5, rng() < 0.6 ? 'house' : 'favela2', { y, parapet: false });
    // porch
    addBoxTo(sink.furniture, x, y + 0.1, z + 8, 6, 0.25, 3, 0xb8a88c);
  }
  // docks
  for (const is of ISLANDS) {
    const angle = rng() * Math.PI * 2;
    const x = is.x + Math.cos(angle) * (is.r * 0.85), z = is.z + Math.sin(angle) * (is.r * 0.85);
    for (let i = 0; i < 7; i++) {
      addBoxTo(sink.furniture, x + Math.cos(angle) * i * 4, WATER_LEVEL + 0.6, z + Math.sin(angle) * i * 4, 4, 0.2, 4, 0x6a5a44);
    }
  }
  // lighthouse
  {
    const x = 575, z = 1032;
    const y = groundHeight(x, z);
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.4, 24, 12), new THREE.MeshStandardMaterial({ color: 0xe8e2d0, roughness: 0.85 }));
    tower.position.set(x, y + 12, z);
    tower.castShadow = true;
    scene.add(tower);
    for (let i = 0; i < 4; i++) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(2.5 - i * 0.08, 2.64 - i * 0.08, 2.2, 12), new THREE.MeshStandardMaterial({ color: 0xc0503a, roughness: 0.85 }));
      band.position.set(x, y + 4 + i * 5.6, z);
      scene.add(band);
    }
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 2.4, 10), new THREE.MeshBasicMaterial({ color: 0xffe9a8, toneMapped: false }));
    lamp.position.set(x, y + 25, z);
    scene.add(lamp);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.8, 2.4, 10), new THREE.MeshStandardMaterial({ color: 0x3a3f45 }));
    roof.position.set(x, y + 27.4, z);
    scene.add(roof);
    const beamPivot = new THREE.Group();
    beamPivot.position.set(x, y + 25, z);
    const beamGeo = new THREE.ConeGeometry(4, 40, 12, 1, true);
    beamGeo.rotateZ(-Math.PI / 2);
    beamGeo.translate(20, 0, 0);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xfff0b8, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    for (let i = 0; i < 2; i++) {
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.rotation.y = i * Math.PI;
      beamPivot.add(beam);
    }
    scene.add(beamPivot);
    animated.push({ obj: beamPivot, type: 'beam', speed: 0.35 });
    extraInteractables.push({ kind: 'explore', label: 'Subir no farol', x, z: z + 8, r: 5, accent: '#ffc861', reward: 450, story: 'Do alto do farol, o mar de Leonora parece não ter fim.' });
  }

  // ---------- SWAMP ----------
  const shackSpots = [];
  for (let i = 0; i < 22; i++) {
    const a = rng() * Math.PI * 2, d = Math.pow(rng(), 0.7) * SWAMP.r * 0.9;
    const x = SWAMP.cx + Math.cos(a) * d, z = SWAMP.cz + Math.sin(a) * d;
    if (groundHeight(x, z) > 1.0 && groundHeight(x, z) < 5) shackSpots.push([x, z]);
  }
  for (const [x, z] of shackSpots.slice(0, 12)) {
    const y = groundHeight(x, z);
    sink.addBuilding(x, z, 10 + rng() * 5, 9 + rng() * 4, 3.4 + rng() * 1.8, rng() < 0.7 ? 'favela2' : 'brick', { y: y + 0.8, parapet: false });
    for (const dx of [-4, 4]) for (const dz of [-3, 3]) addBoxTo(sink.furniture, x + dx, y, z + dz, 0.3, 1.4, 0.3, 0x5a4a3a);
  }
  extraInteractables.push({ kind: 'fishing', label: 'Pescar no pântano', x: -900, z: -360, r: 5, accent: '#5ee7df' });
  extraInteractables.push({ kind: 'explore', label: 'Explorar o pântano', x: -1030, z: -520, r: 6, accent: '#5ee7df', reward: 320, story: 'Entre os ciprestes, você encontra um barco afundado com um baú enferrujado.' });

  // ---------- AMBROSIA ----------
  {
    // sugar mill
    sink.addBuilding(520, -540, 54, 34, 16, 'warehouse', { y: groundHeight(520, -540), parapet: true });
    addCylTo(sink.furniture, 560, groundHeight(560, -540), -550, 2.2, 34, 0x8a7a66, 10);
    addCylTo(sink.furniture, 560, groundHeight(560, -540) + 34, -550, 2.4, 3, 0x5a5044, 10);
    for (let i = 0; i < 4; i++) addCylTo(sink.furniture, 440 + i * 12, groundHeight(440 + i * 12, -470), -470, 4.2, 18, 0xb8b0a0, 12);
    // fields
    const fields = [
      [720, -380, 90, 60, '#8a9a4a'], [790, -470, 70, 90, '#6e8a3a'], [560, -360, 80, 70, '#9a9a52'],
      [450, -420, 60, 90, '#7a8a40'], [700, -600, 100, 80, '#8a7a3a'], [520, -660, 90, 70, '#6e8a3a'],
    ];
    for (const [x, z, w, d, col] of fields) {
      const tex = fieldTexture(col);
      const g = new THREE.PlaneGeometry(w, d);
      g.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
      mesh.position.set(x, groundHeight(x, z) + 0.35, z);
      mesh.receiveShadow = true;
      scene.add(mesh);
    }
    // barn
    sink.addBuilding(760, -640, 26, 20, 8, 'brick', { y: groundHeight(760, -640), parapet: false });
    // train rails
    for (let i = 0; i < 40; i++) {
      const x = 380 + i * 12, z = -700;
      addBoxTo(sink.furniture, x, groundHeight(x, z) + 0.1, z, 11, 0.16, 2.2, 0x4a4238);
      addBoxTo(sink.furniture, x, groundHeight(x, z) + 0.22, z - 0.7, 11, 0.08, 0.1, 0x6a6a6a);
      addBoxTo(sink.furniture, x, groundHeight(x, z) + 0.22, z + 0.7, 11, 0.08, 0.1, 0x6a6a6a);
    }
    // locomotive
    sink.addExtraBox(650, groundHeight(650, -700) + 0.4, -700, 14, 3.4, 3.0, 0x8a2f28, { rough: 0.7, metal: 0.3 });
    sink.addExtraBox(660, groundHeight(660, -700) + 0.4, -700, 3.5, 2.2, 2.8, 0x2a2f33, { rough: 0.6 });
    extraInteractables.push({ kind: 'explore', label: 'Explorar a usina', x: 560, z: -520, r: 6, accent: '#ffc861', reward: 380, story: 'A usina abandonada ainda cheira a açúcar queimado. Nos fundos, uma porta lacrada.' });
  }

  // ---------- MOUNT KALAGA ----------
  {
    // observation tower
    const x = -30, z = -850;
    const y = groundHeight(x, z);
    for (const dx of [-3, 3]) for (const dz of [-3, 3]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 26, 6), new THREE.MeshStandardMaterial({ color: 0x6a5a44, roughness: 0.95 }));
      leg.position.set(x + dx, y + 13, z + dz);
      leg.castShadow = true;
      scene.add(leg);
    }
    sink.addExtraBox(x, y + 26, z, 9, 0.5, 9, 0x8a7a62, { rough: 0.9 });
    for (const dx of [-4, 4]) sink.addExtraBox(x + dx, y + 26.5, z, 0.18, 1.1, 9, 0x6a5a44);
    for (const dz of [-4, 4]) sink.addExtraBox(x, y + 26.5, z + dz, 9, 1.1, 0.18, 0x6a5a44);
    // ladder steps
    for (let i = 0; i < 13; i++) addBoxTo(sink.furniture, x - 3.6, y + i * 2, z, 1.6, 0.14, 0.6, 0x7a6a52);
    extraInteractables.push({ kind: 'explore', label: 'Mirante da torre', x, z: z + 6, r: 5, accent: '#5ee7df', reward: 520, story: 'Do mirante, Leonora inteira se abre abaixo: cidade, pântano, plantações e mar.' });

    // cavern
    const cx = 40, cz = -1030, cy = groundHeight(cx, cz);
    const archGeo = new THREE.TorusGeometry(6, 2.2, 6, 12, Math.PI);
    const arch = new THREE.Mesh(archGeo, new THREE.MeshStandardMaterial({ color: 0x4a4640, roughness: 1 }));
    arch.position.set(cx, cy + 1, cz);
    arch.rotation.x = Math.PI;
    scene.add(arch);
    const dark = new THREE.Mesh(new THREE.CircleGeometry(5.6, 16), new THREE.MeshBasicMaterial({ color: 0x030405 }));
    dark.position.set(cx, cy + 4.4, cz - 0.4);
    scene.add(dark);
    extraInteractables.push({ kind: 'explore', label: 'Entrar na caverna', x: cx, z: cz + 7, r: 5, accent: '#8f7cff', reward: 600, story: 'A caverna úmida guarda pinturas antigas e uma caixa de metal com dinheiro.' });

    // waterfall
    const wx = -280, wz = -730;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(9, 36), new THREE.MeshBasicMaterial({ color: 0xbfe8ef, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
    plane.position.set(wx, groundHeight(wx, wz) + 16, wz);
    plane.rotation.x = -0.18;
    scene.add(plane);
    extraInteractables.push({ kind: 'explore', label: 'Cachoeira de Kalaga', x: wx, z: wz + 12, r: 6, accent: '#5ee7df', reward: 300, story: 'A água gelada cai da rocha. Atrás da cortina, uma pequena gruta.' });

    // ranger hut
    sink.addBuilding(-260, -700, 16, 12, 5, 'house', { y: groundHeight(-260, -700), parapet: false });
  }

  // ---------- AIRPORT ----------
  {
    const cx = AIRPORT.cx, cz = AIRPORT.cz;
    const runwayCanvas = document.createElement('canvas');
    runwayCanvas.width = 1024; runwayCanvas.height = 256;
    const rctx = runwayCanvas.getContext('2d');
    rctx.fillStyle = '#2c2e32'; rctx.fillRect(0, 0, 1024, 256);
    rctx.fillStyle = 'rgba(235,232,210,0.8)';
    for (let x = 40; x < 1024; x += 64) { rctx.fillRect(x, 122, 32, 5); }
    rctx.fillRect(40, 30, 240, 8); rctx.fillRect(40, 218, 240, 8);
    for (let i = 0; i < 10; i++) { rctx.fillRect(760 + i * 20, 40 + i * 18, 8, 3); }
    const rtex = new THREE.CanvasTexture(runwayCanvas);
    rtex.colorSpace = THREE.SRGBColorSpace;
    const rg = new THREE.PlaneGeometry(330, 52);
    rg.rotateX(-Math.PI / 2);
    const runway = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: rtex, roughness: 0.8 }));
    runway.position.set(cx, 5.12, cz);
    runway.receiveShadow = true;
    scene.add(runway);
    // hangar + terminal + tower
    sink.addBuilding(cx - 120, cz - 60, 60, 40, 15, 'warehouse', { y: 5.0 });
    sink.addBuilding(cx + 30, cz - 80, 80, 26, 12, 'concrete', { y: 5.0 });
    sink.addExtraBox(cx + 100, 5.0, cz - 70, 10, 26, 10, 0xd8d2c4, { rough: 0.8 });
    sink.addExtraBox(cx + 100, 31, cz - 70, 14, 4, 14, 0x4a6f86, { rough: 0.6 });
    for (let i = 0; i < 18; i++) {
      addBoxTo(sink.furniture, cx - 150 + i * 18, 5.05, cz + 30, 0.4, 0.3, 0.4, 0x5ee7df);
    }
    // fence
    for (let i = 0; i < 22; i++) sink.addExtraBox(cx - 160 + i * 16, 5.0, cz + 46, 0.2, 3.2, 0.2, 0x8a8f8a, { rough: 0.9 });
  }

  return { animated, extraInteractables, vehicleSpawns, highwayPts };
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

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
