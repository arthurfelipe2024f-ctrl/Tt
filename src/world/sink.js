import * as THREE from 'three';
import { SpatialGrid } from '../core/utils.js';
import { createFacadeStyles, FACADE_TILES, ROOF_MAT, PLASTER_MAT, quadGeometry, mergePlain, mergeColored } from './materials.js';
import { groundHeight } from './terrain.js';

export class WorldSink {
  constructor(scene) {
    this.scene = scene;
    this.facades = createFacadeStyles();
    this.facadeGeos = {};
    for (const k of Object.keys(this.facades)) this.facadeGeos[k] = [];
    this.roofGeos = [];
    this.furniture = [];
    this.glow = [];
    this.colliders = new SpatialGrid(48);
    this.colliderList = [];
    this.interactables = [];
    this.doorList = [];
    this.vehicleSpawns = [];
    this.meshes = [];
    this.extra = [];
    this.groundY = groundHeight;
  }
  addFacade(style, geo) {
    (this.facadeGeos[style] || this.facadeGeos.stucco).push(geo);
  }
  addCollider(box) {
    this.colliderList.push(box);
    this.colliders.insert(box);
  }
  addMesh(mesh) { this.scene.add(mesh); this.meshes.push(mesh); return mesh; }

  addBuilding(cx, cz, w, d, h, style, opts = {}) {
    const y = opts.y ?? groundHeight(cx, cz);
    const tile = FACADE_TILES[style] || [4, 3.6];
    const xl = cx - w / 2, xr = cx + w / 2, zf = cz + d / 2, zb = cz - d / 2;
    const vv = h / tile[1];
    const add = (geo) => this.addFacade(style, geo);
    add(quadGeometry(xl, y, zf, xr, y, zf, xr, y + h, zf, xl, y + h, zf, 0, 0, w / tile[0], vv));
    add(quadGeometry(xr, y, zb, xl, y, zb, xl, y + h, zb, xr, y + h, zb, 0, 0, w / tile[0], vv));
    add(quadGeometry(xr, y, zf, xr, y, zb, xr, y + h, zb, xr, y + h, zf, 0, 0, d / tile[0], vv));
    add(quadGeometry(xl, y, zb, xl, y, zf, xl, y + h, zf, xl, y + h, zb, 0, 0, d / tile[0], vv));
    this.roofGeos.push(quadGeometry(xl, y + h, zf, xr, y + h, zf, xr, y + h, zb, xl, y + h, zb, 0, 0, 1, 1));
    if (!opts.noCollide) this.addCollider({ minX: xl, maxX: xr, minZ: zb, maxZ: zf, top: y + h, building: true });
    // rooftop parapet
    if (opts.parapet !== false) {
      const ph = opts.parapetHeight ?? 0.7;
      this.roofGeos.push(quadGeometry(xl, y + h, zf, xr, y + h, zf, xr, y + h + ph, zf, xl, y + h + ph, zf, 0, 0, 1, 0.04));
      this.roofGeos.push(quadGeometry(xr, y + h, zb, xl, y + h, zb, xl, y + h + ph, zb, xr, y + h + ph, zb, 0, 0, 1, 0.04));
    }
    if (opts.setback) {
      const sw = w * 0.6, sd = d * 0.6, sh = opts.setback;
      this.addBuilding(cx, cz, sw, sd, sh, style, { y: y + h, noCollide: true, parapet: false, setback: 0 });
      this.roofGeos.push(quadGeometry(xl, y + h, zf, xr, y + h, zf, xr, y + h, zb, xl, y + h, zb, 0, 0, 1, 1));
      // undo duplicate top: acceptable visual
    }
    return { y, h };
  }

  addExtraBox(x, y, z, w, h, d, color, opts = {}) {
    const geo = new THREE.BoxGeometry(w, h, d);
    geo.translate(x, y + h / 2, z);
    const mat = new THREE.MeshStandardMaterial({ color, roughness: opts.rough ?? 0.8, metalness: opts.metal ?? 0.1 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = opts.shadow !== false;
    mesh.receiveShadow = true;
    this.addMesh(mesh);
    if (opts.collide) this.addCollider({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, top: y + h });
    return mesh;
  }

  finalize() {
    for (const [style, geos] of Object.entries(this.facadeGeos)) {
      if (!geos.length) continue;
      const merged = mergePlain(geos);
      const mesh = new THREE.Mesh(merged, this.facades[style].material);
      mesh.castShadow = style !== 'glass';
      mesh.receiveShadow = true;
      mesh.name = `facades-${style}`;
      this.scene.add(mesh);
    }
    if (this.roofGeos.length) {
      const mesh = new THREE.Mesh(mergePlain(this.roofGeos), ROOF_MAT);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      mesh.name = 'roofs';
      this.scene.add(mesh);
    }
    if (this.furniture.length) {
      const mesh = new THREE.Mesh(mergeColored(this.furniture), PLASTER_MAT);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      mesh.name = 'interiors';
      this.scene.add(mesh);
    }
    if (this.glow.length) {
      const mat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
      const mesh = new THREE.Mesh(mergeColored(this.glow), mat);
      mesh.name = 'glow';
      this.scene.add(mesh);
    }
  }
}
