import * as THREE from 'three';
import { groundHeight, WATER_LEVEL, buildTerrain, buildWater, buildTrees, buildMinimapBase, regionAt, CITY, ISLANDS, PORT, SWAMP, FARM, MOUNTAIN, AIRPORT, HALF, WORLD_SIZE } from './terrain.js';
import { WorldSink } from './sink.js';
import { buildCity, cityBlockCenters } from './city.js';
import { buildRegions } from './regions.js';
import { POIS, buildPoi } from './pois.js';
import { mulberry32, clamp, pick } from '../core/utils.js';

const SERVICE_COLORS = {
  home: '#5ee7df', market: '#ffc861', clothes: '#ff5f8f', gym: '#54a8ff', food: '#ff9a5c',
  barber: '#e8e2d0', sleep: '#8f7cff', police: '#54a8ff', hospital: '#dff3f5', garage: '#ffc861',
  gunshop: '#ff5f8f', casino: '#ffc861', club: '#ff5f8f', bar: '#ffc861', marina: '#5ee7df',
  warehouse: '#ff5f8f', fishing: '#5ee7df', explore: '#8f7cff', race: '#ffc861', beach: '#5ee7df',
};

export class World {
  constructor(scene, engine) {
    this.scene = scene;
    this.engine = engine;
    this.rng = mulberry32(90210);
    this.time = 0;
    this.doorLights = [];
    this.interiorPOI = null;
    this.regionsData = null;
    this.vehicleSpawns = [];
    this.interactables = [];
    this.poiBounds = [];
    this.spawn = { x: -430, z: 458, rot: Math.PI };
    this.mapBase = null;
    this.bigMapDirty = true;
    this.quality = 'high';
  }

  async build(progress = () => {}) {
    const scene = this.scene;
    progress(4, 'Esculpindo Leonora…');
    this.terrain = buildTerrain(scene, this.quality);
    await tick();
    progress(16, 'Enchendo o oceano…');
    this.water = buildWater(scene);
    await tick();
    progress(24, 'Plantando palmeiras…');
    this.trees = buildTrees(scene, this.rng);
    await tick();
    progress(36, 'Erguendo Vice City…');
    const sink = new WorldSink(scene);
    this.sink = sink;
    const city = buildCity(scene, sink, this.quality);
    this.city = city;
    this.spawn = city.spawn;
    await tick();
    progress(52, 'Abrindo interiores…');
    // POIs outside the city grid
    for (const poi of POIS) {
      const inCity = poi.x >= CITY.x0 && poi.x <= CITY.x1 && poi.z >= CITY.z0 && poi.z <= CITY.z1;
      if (!inCity) buildPoi(poi, sink);
    }
    this.poiBounds = POIS.map((p) => ({ id: p.id, x: p.x, z: p.z, w: p.w, d: p.d, name: p.name, type: p.type }));
    await tick();
    progress(62, 'Ligando o porto, o pântano e as ilhas…');
    this.regionsData = buildRegions(scene, sink, this.rng);
    await tick();
    progress(72, 'Assentando ruas e prédios…');
    sink.finalize();
    this.colliders = sink.colliderList;
    this.colliderGrid = sink.colliders;
    this.doorList = sink.doorList;
    this.vehicleSpawns = [...city.vehicleSpawns, ...this.regionsData.vehicleSpawns];
    this.interactables = [...sink.interactables, ...this.regionsData.extraInteractables];
    this.animated = this.regionsData.animated;
    await tick();
    progress(84, 'Pintando o mapa…');
    this.mapBase = buildMinimapBase(1024);
    this.mapPOIs = POIS.map((p) => ({ ...p, kind: p.type }));
    this._bindDoors();
    this._setupInteriorLights();
    await tick();
    progress(92, 'Ajustando a luz do fim de tarde…');
    // tourist boats / extra spawns in water
    this.vehicleSpawns.push(
      { type: 'boat', x: 200, z: 700, rot: 0.4 },
      { type: 'boat', x: 420, z: 800, rot: -0.4 },
      { type: 'boat', x: 1000, z: 640, rot: 0.1 },
      { type: 'jet', x: 300, z: 720, rot: 1.2 },
      { type: 'boat', x: -900, z: -280, rot: 0.8 },
    );
    progress(100, 'Leonora está viva.');
  }

  _bindDoors() {
    for (const d of this.doorList) {
      for (const p of d.panels) p.userData.baseX = p.position.x;
    }
  }

  _setupInteriorLights() {
    this.doorLights = [];
    for (let i = 0; i < 3; i++) {
      const light = new THREE.PointLight(0xffd9a8, 0, 22, 1.6);
      light.castShadow = false;
      this.scene.add(light);
      this.doorLights.push(light);
    }
    this.doorLights[1].color.set(0xbfe7ff);
    this.doorLights[1].intensity = 0;
    this.interiorAmbient = null;
  }

  update(dt, playerPos) {
    this.time += dt;
    this.water.update(dt);
    // animated props
    for (const a of this.animated) {
      if (a.type === 'ferris') a.obj.rotation.z += dt * a.speed;
      else if (a.type === 'crane') a.obj.rotation.y = Math.sin(this.time * 0.2) * 0.25;
      else if (a.type === 'beam') a.obj.rotation.y += dt * a.speed;
    }
    // doors
    for (const d of this.doorList) {
      const dist = Math.hypot(playerPos.x - d.x, playerPos.z - d.z);
      d.target = dist < 6 ? 1 : 0;
      d.open += (d.target - d.open) * Math.min(1, dt * 5);
      for (const p of d.panels) {
        const dir = Math.sign(p.userData.baseX) || 1;
        p.position.x = p.userData.baseX + dir * d.open * 1.55;
      }
    }
    // interior light pool
    let inside = null;
    for (const b of this.poiBounds) {
      if (Math.abs(playerPos.x - b.x) < b.w / 2 + 0.5 && Math.abs(playerPos.z - b.z) < b.d / 2 + 0.5) { inside = b; break; }
    }
    this.interiorPOI = inside;
    if (inside) {
      const gy = groundHeight(inside.x, inside.z) + 4.2;
      const t = this.doorLights;
      t[0].position.set(inside.x - 4, gy, inside.z - 2);
      t[1].position.set(inside.x + 5, gy, inside.z + 3);
      t[2].position.set(inside.x, gy, inside.z + 1);
      t.forEach((l, i) => { l.intensity += ((i === 2 ? 6 : 8) - l.intensity) * Math.min(1, dt * 4); });
    } else {
      for (const l of this.doorLights) l.intensity += (0 - l.intensity) * Math.min(1, dt * 4);
    }
  }

  setQuality(q) {
    this.quality = q;
    if (this.trees) {
      const mult = q === 'low' ? 0.45 : q === 'medium' ? 0.7 : 1;
      for (const child of this.trees.children) {
        if (child.isInstancedMesh) child.count = Math.max(0, Math.floor((child.userData.fullCount ?? child.count) * mult));
        child.userData.fullCount = child.userData.fullCount ?? child.count;
      }
    }
  }

  nearestInteractable(x, z, maxDist = 4.5) {
    let best = null, bestD = maxDist;
    for (const it of this.interactables) {
      const d = Math.hypot(x - it.x, z - it.z);
      if (d < Math.max(it.r || 4, 0) && d < bestD) { best = it; bestD = d; }
    }
    return best;
  }

  regionAt(x, z) { return regionAt(x, z); }

  collidersNear(x, z, radius = 3) {
    return this.colliderGrid.query(x, z, radius);
  }

  resolveCollision(x, z, radius) {
    const boxes = this.colliderGrid.query(x, z, radius, this._colBuf || (this._colBuf = []));
    let px = x, pz = z;
    for (const b of boxes) {
      if (radius <= 0) break;
      const cx = clamp(px, b.minX, b.maxX);
      const cz = clamp(pz, b.minZ, b.maxZ);
      let dx = px - cx, dz = pz - cz;
      let d = Math.hypot(dx, dz);
      if (d >= radius) continue;
      if (d < 0.0001) {
        const left = px - b.minX, right = b.maxX - px, top = pz - b.minZ, bottom = b.maxZ - pz;
        const m = Math.min(left, right, top, bottom);
        if (m === left) px = b.minX - radius;
        else if (m === right) px = b.maxX + radius;
        else if (m === top) pz = b.minZ - radius;
        else pz = b.maxZ + radius;
        continue;
      }
      const push = (radius - d) / d;
      px += dx * push; pz += dz * push;
    }
    return { x: px, z: pz };
  }

  isWater(x, z) {
    return groundHeight(x, z) < WATER_LEVEL - 0.05;
  }

  // ---------------- map rendering ----------------
  drawMap(ctx, size, player, mission, big = false) {
    const base = this.mapBase;
    const world = WORLD_SIZE;
    ctx.save();
    if (!big) {
      // player-centered local map
      const scale = 0.19; // pixels per world unit for base canvas
      const viewWorld = size / (1024 / world) / scale;
      const sx = (player.x + HALF) / world * 1024;
      const sy = (player.z + HALF) / world * 1024;
      const halfPx = (size / 2) / (size / 220) * (220 * 0.9) / 2;
      const src = Math.min(1024, Math.max(120, (260 / world) * 1024));
      ctx.fillStyle = '#0b141d';
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(base, sx - src / 2, sy - src / 2, src, src, 0, 0, size, size);
      // overlay city blocks & roads at this scale
      const pxPerWorld = size / (src / 1024 * world);
      this._drawRoadOverlay(ctx, player.x, player.z, pxPerWorld, size, player.x, player.z);
      // mission marker
      const mx = (mission.x - player.x) * pxPerWorld + size / 2;
      const my = (mission.z - player.z) * pxPerWorld + size / 2;
      if (mx > -20 && mx < size + 20 && my > -20 && my < size + 20) {
        ctx.fillStyle = '#f5c542';
        ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(245,197,66,0.5)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(mx, my, 9 + Math.sin(this.time * 4) * 2, 0, Math.PI * 2); ctx.stroke();
      }
      // POIs
      for (const p of this.mapPOIs) {
        const dx = (p.x - player.x) * pxPerWorld + size / 2;
        const dy = (p.z - player.z) * pxPerWorld + size / 2;
        if (dx < 0 || dx > size || dy < 0 || dy > size) continue;
        ctx.fillStyle = SERVICE_COLORS[p.type] || '#9ab';
        ctx.beginPath(); ctx.arc(dx, dy, 2.3, 0, Math.PI * 2); ctx.fill();
      }
      // player arrow
      ctx.translate(size / 2, size / 2);
      ctx.rotate(player.heading || 0);
      ctx.fillStyle = '#5ee7df';
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(5.5, 6); ctx.lineTo(0, 3); ctx.lineTo(-5.5, 6); ctx.closePath(); ctx.fill();
      ctx.restore();
      return;
    }
    // big map
    ctx.fillStyle = '#0b141d';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(base, 0, 0, 1024, 1024, 0, 0, size, size);
    const k = size / world;
    ctx.globalAlpha = 0.85;
    for (const rx of CITY.roadsX || []) {}
    // roads (city grid)
    ctx.fillStyle = 'rgba(230,230,220,0.28)';
    const xs = [-1050, -950, -850, -750, -650, -550, -450, -350];
    const zs = [-150, -50, 50, 150, 250, 350, 450];
    for (const rx of xs) ctx.fillRect((rx + HALF) * k, (CITY.z0 + HALF) * k, 2, (CITY.z1 - CITY.z0) * k);
    for (const rz of zs) ctx.fillRect((CITY.x0 + HALF) * k, (rz + HALF) * k, (CITY.x1 - CITY.x0) * k, 2);
    // port grid
    ctx.fillRect((700 + HALF) * k, (150 + HALF) * k, 300 * k, 2.5);
    ctx.fillRect((700 + HALF) * k, (150 + HALF) * k, 2.5, 200 * k);
    // region labels
    ctx.globalAlpha = 1;
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.textAlign = 'center';
    const labels = [['VICE CITY', -680, 140], ['LEONIDA KEYS', 300, 900], ['GRASSRIVERS', -950, -480], ['PORT GELLHORN', 850, 300], ['AMBROSIA', 640, -460], ['MOUNT KALAGA', -120, -900]];
    for (const [name, x, z] of labels) ctx.fillText(name, (x + HALF) * k, (z + HALF) * k);
    // POIs
    for (const p of this.mapPOIs) {
      const x = (p.x + HALF) * k, y = (p.z + HALF) * k;
      ctx.fillStyle = SERVICE_COLORS[p.type] || '#9ab';
      ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1; ctx.stroke();
      if (big) {
        ctx.fillStyle = 'rgba(230,245,248,0.75)';
        ctx.font = '9px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(p.name, x + 7, y + 3);
      }
    }
    // mission
    if (mission && mission.x != null) {
      const x = (mission.x + HALF) * k, y = (mission.z + HALF) * k;
      ctx.fillStyle = '#f5c542';
      ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, 13 + Math.sin(this.time * 4) * 3, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#f5c542'; ctx.font = '700 10px Inter'; ctx.textAlign = 'center';
      ctx.fillText('MISSÃO', x, y - 18);
    }
    // player
    const px = (player.x + HALF) * k, py = (player.z + HALF) * k;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(player.heading || 0);
    ctx.fillStyle = '#5ee7df';
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(6, 7); ctx.lineTo(0, 3.5); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  _drawRoadOverlay(ctx, cx, cz, pxPerWorld, size, ...rest) {
    if (pxPerWorld < 0.05) return;
    const xs = [-1050, -950, -850, -750, -650, -550, -450, -350];
    const zs = [-150, -50, 50, 150, 250, 350, 450];
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#d8d5c8';
    const ox = cx - (size / pxPerWorld) / 2, oz = cz - (size / pxPerWorld) / 2;
    for (const rx of xs) {
      const w = size / pxPerWorld * 0.05;
      ctx.fillRect((rx - ox) * pxPerWorld, (CITY.z0 - oz) * pxPerWorld, Math.max(1, w * pxPerWorld * 0.3), (CITY.z1 - CITY.z0) * pxPerWorld);
    }
    for (const rz of zs) {
      ctx.fillRect((CITY.x0 - ox) * pxPerWorld, (rz - oz) * pxPerWorld, (CITY.x1 - CITY.x0) * pxPerWorld, Math.max(1, 2));
    }
    ctx.restore();
  }
}

function tick() { return new Promise((r) => setTimeout(r, 0)); }
