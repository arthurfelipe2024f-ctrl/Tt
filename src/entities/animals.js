import * as THREE from 'three';
import { groundHeight, WATER_LEVEL, SWAMP, FARM, MOUNTAIN, ISLANDS, CITY, regionAt } from '../world/terrain.js';
import { clamp, damp, dampAngle, rand, pick, randInt, dist2 } from '../core/utils.js';

const SPECS = {
  dog:    { size: 0.55, speed: 4.2, color: 0x8a6a4a, water: false, group: 1, habitat: 'city' },
  cat:    { size: 0.4, speed: 3.6, color: 0x5a5048, water: false, group: 1, habitat: 'city' },
  horse:  { size: 1.1, speed: 5.8, color: 0x6b4a32, water: false, group: 2, habitat: 'farm' },
  deer:   { size: 1.0, speed: 6.4, color: 0x8a6a4a, water: false, group: 4, habitat: 'forest' },
  boar:   { size: 0.9, speed: 5.2, color: 0x3a3028, water: false, group: 2, habitat: 'swamp' },
  gator:  { size: 1.0, speed: 2.2, color: 0x3a4a2a, water: true, group: 1, habitat: 'swamp' },
  snake:  { size: 0.5, speed: 2.4, color: 0x6a7a3a, water: false, group: 1, habitat: 'swamp' },
  bird:   { size: 0.35, speed: 8, color: 0xd8d8d0, water: false, group: 5, habitat: 'coast', fly: true },
  fish:   { size: 0.35, speed: 2.5, color: 0x8a9aa0, water: true, group: 6, habitat: 'water' },
  shark:  { size: 1.1, speed: 5.2, color: 0x4a5a62, water: true, group: 1, habitat: 'ocean' },
  dolphin:{ size: 0.9, speed: 6.2, color: 0x7a8a96, water: true, group: 3, habitat: 'ocean' },
  turtle: { size: 0.5, speed: 1.4, color: 0x4a6a4a, water: true, group: 1, habitat: 'coast' },
};

export class Animal {
  constructor(scene, world, type, x, z) {
    this.scene = scene;
    this.world = world;
    this.type = type;
    this.spec = SPECS[type] || SPECS.dog;
    this.scale = this.spec.size;
    this.x = x; this.z = z;
    this.y = this.spec.water ? WATER_LEVEL : groundHeight(x, z);
    this.heading = rand(0, Math.PI * 2);
    this.speed = 0;
    this.state = 'graze';
    this.timer = rand(2, 6);
    this.target = { x, z };
    this.phase = rand(0, 10);
    this.alert = 0;
    this.dead = false;
    this.flying = !!this.spec.fly;
    this.altitude = this.flying ? rand(14, 30) : 0;
    this.build();
  }

  build() {
    const s = this.spec;
    const g = new THREE.Group();
    g.scale.setScalar(this.scale);
    const fur = new THREE.MeshStandardMaterial({ color: s.color, roughness: 0.92, flatShading: true });
    const dark = new THREE.MeshStandardMaterial({ color: 0x1a1a18, roughness: 0.9 });
    const beak = new THREE.MeshStandardMaterial({ color: 0xd8a03a, roughness: 0.7 });
    const eye = new THREE.MeshBasicMaterial({ color: 0x0a0a0a });
    this.body = new THREE.Group();
    g.add(this.body);

    const box = (w, h, d, x, y, z, mat = fur) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      this.body.add(m);
      return m;
    };

    if (this.type === 'dog' || this.type === 'cat' || this.type === 'horse' || this.type === 'deer' || this.type === 'boar') {
      const long = this.type === 'horse' ? 2.2 : this.type === 'deer' ? 1.8 : this.type === 'boar' ? 1.4 : 1.0;
      const legH = this.type === 'horse' ? 1.1 : this.type === 'deer' ? 0.95 : this.type === 'boar' ? 0.42 : 0.45;
      box(0.8, 0.7, long, 0, legH + 0.35, 0, fur);
      const head = box(0.55, 0.5, 0.7, 0, legH + 0.8, long / 2 + 0.1, fur);
      box(0.2, 0.18, 0.3, 0, legH + 0.75, long / 2 + 0.5, dark);
      for (const sx of [-1, 1]) {
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.07, 5, 4), eye);
        e.position.set(sx * 0.2, legH + 0.88, long / 2 + 0.38);
        this.body.add(e);
        if (this.type === 'deer') {
          const antler = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.7, 4), dark);
          antler.position.set(sx * 0.18, legH + 1.3, long / 2 + 0.05);
          antler.rotation.z = sx * -0.3;
          this.body.add(antler);
        }
      }
      // legs
      this.legs = [];
      const lz = long * 0.34;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, legH, 5), fur);
        leg.position.set(sx * 0.3, legH / 2, sz * lz);
        this.body.add(leg);
        this.legs.push(leg);
      }
      // tail
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.02, 0.7, 4), fur);
      tail.position.set(0, legH + 0.7, -long / 2 - 0.1);
      tail.rotation.x = -0.6;
      this.body.add(tail);
      this.tail = tail;
      if (this.type === 'boar') {
        for (const sx of [-1, 1]) {
          const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.32, 4), new THREE.MeshStandardMaterial({ color: 0xe8e0c8 }));
          tusk.position.set(sx * 0.18, legH + 0.62, long / 2 + 0.45);
          tusk.rotation.x = 0.4;
          this.body.add(tusk);
        }
      }
    } else if (this.type === 'gator') {
      box(0.9, 0.32, 2.4, 0, 0.16, 0, fur);
      box(0.7, 0.3, 1.5, 0, 0.2, 1.9, fur);
      box(0.45, 0.22, 0.8, 0, 0.18, 2.9, fur);
      for (let i = 0; i < 6; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 4), dark);
        spike.position.set(0, 0.36, -0.9 + i * 0.36);
        this.body.add(spike);
      }
      for (let i = 0; i < 5; i++) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.45), fur);
        leg.position.set(i % 2 ? 0.5 : -0.5, 0.08, -0.9 + i * 0.5);
        this.body.add(leg);
      }
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 1.6), fur);
      tail.position.set(0, 0.2, -1.9);
      this.body.add(tail);
      this.tail = tail;
      this.legs = [];
    } else if (this.type === 'snake') {
      this.segments = [];
      for (let i = 0; i < 7; i++) {
        const seg = new THREE.Mesh(new THREE.SphereGeometry(0.16 - i * 0.012, 6, 4), fur);
        seg.position.set(0, 0.1, i * 0.24 - 0.7);
        this.body.add(seg);
        this.segments.push(seg);
      }
      this.legs = [];
    } else if (this.type === 'bird') {
      box(0.3, 0.28, 0.5, 0, 0, 0, fur);
      const head = box(0.2, 0.2, 0.22, 0, 0.16, 0.32, fur);
      box(0.1, 0.06, 0.18, 0, 0.14, 0.5, beak);
      this.wings = [];
      for (const sx of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.3), fur);
        wing.position.set(sx * 0.4, 0.06, 0);
        this.body.add(wing);
        this.wings.push(wing);
      }
      this.legs = [];
    } else {
      // fish / shark / dolphin / turtle
      const long = this.type === 'shark' ? 2.4 : this.type === 'dolphin' ? 1.9 : this.type === 'turtle' ? 0.5 : 0.7;
      const bodyGeo = this.type === 'turtle'
        ? new THREE.SphereGeometry(0.5, 8, 6)
        : new THREE.CapsuleGeometry(0.28, long, 5, 8);
      const body = new THREE.Mesh(bodyGeo, this.type === 'turtle' ? new THREE.MeshStandardMaterial({ color: 0x4a5a32, roughness: 1, flatShading: true }) : fur);
      body.rotation.x = Math.PI / 2;
      this.body.add(body);
      if (this.type === 'shark' || this.type === 'dolphin') {
        const fin = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.6, 4), fur);
        fin.position.set(0, 0.42, 0);
        fin.rotation.z = 0;
        this.body.add(fin);
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.6, 4), fur);
        tail.position.set(0, 0, -long * 0.62);
        tail.rotation.x = -Math.PI / 2;
        this.body.add(tail);
      }
      if (this.type === 'turtle') {
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 5), new THREE.MeshStandardMaterial({ color: 0x6a7a4a }));
        head.position.set(0, 0, 0.42);
        this.body.add(head);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          const fl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.18), new THREE.MeshStandardMaterial({ color: 0x6a7a4a }));
          fl.position.set(sx * 0.42, -0.05, sz * 0.25);
          fl.rotation.z = sx * 0.3;
          this.body.add(fl);
        }
      }
      this.legs = [];
    }

    g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    this.group = g;
    g.position.set(this.x, this.y, this.z);
    this.scene.add(g);
  }

  update(dt, game) {
    this.timer -= dt;
    this.phase += dt;
    const player = game.player;
    const pd = dist2(this.x, this.z, player.x, player.z);
    if (this.timer <= 0) {
      this.timer = rand(1.5, 5);
      this.state = Math.random() < 0.6 ? 'move' : 'idle';
      const a = rand(0, Math.PI * 2);
      const d = rand(6, 26);
      this.target = { x: this.x + Math.cos(a) * d, z: this.z + Math.sin(a) * d };
    }
    // flee from close player
    if (pd < (this.type === 'gator' || this.type === 'shark' ? 6 : 8) && this.state !== 'flee') {
      if (this.type === 'gator' || this.type === 'shark') {
        this.state = 'flee';
        this.timer = 3;
        this.target = { x: this.x + (this.x - player.x), z: this.z + (this.z - player.z) };
      } else {
        this.state = 'flee';
        this.timer = 3;
        this.target = { x: player.x + (this.x - player.x) * 2.2, z: player.z + (this.z - player.z) * 2.2 };
      }
    }
    let speed = 0;
    if (this.state === 'move' || this.state === 'flee') {
      const dx = this.target.x - this.x, dz = this.target.z - this.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.8) {
        this.heading = dampAngle(this.heading, Math.atan2(dx, dz), 5, dt);
        speed = this.spec.speed * (this.state === 'flee' ? 1.5 : 0.42);
      }
    }
    this.speed = damp(this.speed, speed, 4, dt);
    this.x += Math.sin(this.heading) * this.speed * dt;
    this.z += Math.cos(this.heading) * this.speed * dt;
    this.x = clamp(this.x, -1600, 1600);
    this.z = clamp(this.z, -1600, 1600);
    let y;
    if (this.flying) {
      this.altitude = clamp(this.altitude + Math.sin(this.phase * 0.6) * dt * 3, 12, 40);
      y = Math.max(groundHeight(this.x, this.z), 0) + this.altitude;
    } else if (this.spec.water) {
      y = WATER_LEVEL - (this.type === 'turtle' ? 0.15 : 0.35) + Math.sin(this.phase * 2) * 0.05;
    } else {
      y = groundHeight(this.x, this.z);
    }
    this.y = y;
    this.group.position.set(this.x, y, this.z);
    this.group.rotation.y = this.heading;
    if (this.wings) {
      const flap = Math.sin(this.phase * 14) * 0.5;
      this.wings[0].rotation.z = flap;
      this.wings[1].rotation.z = -flap;
    }
    if (this.legs && this.legs.length) {
      for (let i = 0; i < this.legs.length; i++) {
        this.legs[i].rotation.x = Math.sin(this.phase * 8 + i * Math.PI / 2) * Math.min(0.7, this.speed * 0.18);
      }
    }
    if (this.tail) this.tail.rotation.y = Math.sin(this.phase * 2.4) * 0.3;
    if (this.segments) {
      for (let i = 1; i < this.segments.length; i++) {
        this.segments[i].position.x = Math.sin(this.phase * 3 + i * 0.7) * 0.14;
      }
    }
    if (this.type === 'fish' || this.type === 'shark' || this.type === 'dolphin') {
      this.group.rotation.z = Math.sin(this.phase * 1.8) * 0.06;
    }
    this.dead = false;
  }

  dispose() {
    this.scene.remove(this.group);
    this.group.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
  }
}

let sharedWaterSeen = false;

export class AnimalManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.list = [];
    this.max = 34;
    this.spawnTimer = 0;
  }

  setQuality(q) {
    this.max = q === 'low' ? 12 : q === 'medium' ? 20 : q === 'ultra' ? 44 : 34;
  }

  populate(player, count = 24) {
    for (let i = 0; i < count; i++) this.spawn(player);
  }

  habitatPoint(player) {
    const regions = ['swamp', 'forest', 'farm', 'coast', 'water', 'city'];
    const r = pick(regions);
    let x, z;
    if (r === 'swamp') {
      const a = rand(0, Math.PI * 2), d = rand(0, SWAMP.r);
      x = SWAMP.cx + Math.cos(a) * d; z = SWAMP.cz + Math.sin(a) * d;
    } else if (r === 'forest') {
      const a = rand(0, Math.PI * 2), d = rand(80, MOUNTAIN.r);
      x = MOUNTAIN.cx + Math.cos(a) * d; z = MOUNTAIN.cz + Math.sin(a) * d;
    } else if (r === 'farm') {
      x = FARM.cx + rand(-FARM.r, FARM.r); z = FARM.cz + rand(-FARM.r, FARM.r);
    } else if (r === 'coast') {
      x = -1040 + rand(0, 740); z = 470 + rand(0, 50);
    } else if (r === 'water') {
      const is = pick(ISLANDS);
      x = is.x + rand(-120, 120); z = is.z + rand(-120, 120);
    } else {
      x = CITY.x0 + rand(0, 700); z = CITY.z0 + rand(0, 560);
    }
    return { x, z, r };
  }

  spawn(player) {
    if (this.list.length >= this.max) return;
    const p = this.habitatPoint(player);
    let type;
    if (p.r === 'swamp') {
      type = pick(['gator', 'gator', 'snake', 'boar', 'bird', 'fish']);
      if (groundHeight(p.x, p.z) < WATER_LEVEL) {
        if (type !== 'fish') type = 'gator';
      } else if (type === 'gator') type = 'boar';
    } else if (p.r === 'forest') {
      type = pick(['deer', 'deer', 'boar', 'bird', 'snake']);
    } else if (p.r === 'farm') {
      type = pick(['horse', 'horse', 'dog', 'bird', 'deer']);
    } else if (p.r === 'coast') {
      type = pick(['bird', 'bird', 'turtle', 'dog', 'cat']);
      if (groundHeight(p.x, p.z) < WATER_LEVEL) type = pick(['turtle', 'fish', 'dolphin']);
    } else if (p.r === 'water') {
      type = pick(['fish', 'fish', 'dolphin', 'shark', 'turtle', 'bird']);
    } else {
      type = pick(['dog', 'dog', 'cat', 'cat', 'bird']);
    }
    if (type === 'bird') {
      p.x = clamp(p.x, -1400, 1400); p.z = clamp(p.z, -1400, 1400);
    }
    const animal = new Animal(this.scene, this.world, type, p.x, p.z);
    this.list.push(animal);
  }

  update(dt, game) {
    const player = game.player;
    this.spawnTimer -= dt;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const a = this.list[i];
      const d = dist2(a.x, a.z, player.x, player.z);
      if (d > 320) { a.dispose(); this.list.splice(i, 1); continue; }
      a.group.visible = d < 200;
      if (d < 170) a.update(dt, game);
    }
    if (this.spawnTimer <= 0 && this.list.length < this.max) {
      this.spawnTimer = 0.6;
      this.spawn(player);
    }
  }

  nearest(x, z, maxDist = 3) {
    let best = null, bd = maxDist;
    for (const a of this.list) {
      const d = dist2(a.x, a.z, x, z);
      if (d < bd && !a.flying) { best = a; bd = d; }
    }
    return best;
  }

  dismiss() {
    for (const a of this.list) a.dispose();
    this.list.length = 0;
  }
}
