import * as THREE from 'three';
import { Character } from '../entities/character.js';
import { Vehicle } from '../entities/vehicle.js';
import { groundHeight, WATER_LEVEL, CITY } from '../world/terrain.js';
import { clamp, damp, dampAngle, angleDiff, rand, pick, dist2 } from '../core/utils.js';
import { audio } from '../core/audio.js';

const COP_OUTFITS = [
  { shirt: 0x1e2b3a, pants: 0x18202a, shoes: 0x0e1013 },
  { shirt: 0x24384a, pants: 0x1a2430, shoes: 0x0e1013 },
];

export class Cop {
  constructor(scene, world, x, z) {
    this.scene = scene;
    this.world = world;
    this.char = new Character({ gender: Math.random() < 0.2 ? 'female' : 'male', ...pick(COP_OUTFITS), hairStyle: 'short', beard: false });
    this.char.equipWeapon(true);
    this.char.root.traverse((m) => { if (m.isMesh) m.castShadow = false; });
    scene.add(this.char.root);
    this.x = x; this.z = z;
    this.y = groundHeight(x, z);
    this.heading = 0;
    this.speed = 0;
    this.state = 'chase';
    this.shootCD = rand(0.5, 2);
    this.warnCD = 0;
    this.dead = false;
    this.char.root.position.set(x, this.y, z);
    this.health = 100;
  }

  update(dt, game) {
    const player = game.player;
    const pd = dist2(this.x, this.z, player.x, player.z);
    if (this.dead) {
      this.char.update(dt, { state: 'dead' });
      return;
    }
    this.shootCD -= dt;
    this.warnCD -= dt;
    if (pd > 4.2) {
      const target = Math.atan2(player.x - this.x, player.z - this.z);
      this.heading = dampAngle(this.heading, target, 8, dt);
      const sp = pd > 40 ? 5.2 : pd > 10 ? 4.4 : 3.2;
      this.speed = damp(this.speed, sp, 6, dt);
      this.x += Math.sin(this.heading) * this.speed * dt;
      this.z += Math.cos(this.heading) * this.speed * dt;
      const res = this.world.resolveCollision(this.x, this.z, 0.36);
      this.x = res.x; this.z = res.z;
      this.y = groundHeight(this.x, this.z);
      this.char.update(dt, { state: 'run', speedNorm: 0.9, aim: true });
    } else {
      this.speed = damp(this.speed, 0, 8, dt);
      this.heading = dampAngle(this.heading, Math.atan2(player.x - this.x, player.z - this.z), 6, dt);
      this.char.update(dt, { state: 'idle', speedNorm: 0, aim: true });
      if (pd < 2.3) game.police.tryArrest(game, dt);
      if (this.shootCD <= 0 && game.police.wanted >= 3) {
        this.shootCD = rand(1.4, 2.6);
        this.shootAt(game);
      }
    }
    this.char.root.position.set(this.x, this.y, this.z);
    this.char.root.rotation.y = this.heading;
  }

  shootAt(game) {
    const player = game.player;
    audio.sfx('shot');
    game.spawnTracer(this.x, this.y + 1.3, this.z, player.x, player.y + 1.2, player.z, 0xffe08a);
    if (Math.random() < 0.42) player.takeDamage(rand(4, 9), game, 'tiro da polícia');
  }

  dispose() {
    this.scene.remove(this.char.root);
    this.char.dispose?.();
  }
}

export class PoliceSystem {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.wanted = 0;
    this.heat = 0;
    this.cops = [];
    this.cars = [];
    this.patrols = [];
    this.witnesses = 0;
    this.lastCrimePos = { x: 0, z: 0 };
    this.searchTimer = 0;
    this.arrestTimer = 0;
    this.spawnTimer = 0;
    this.crimeCooldown = 0;
    this.spotTimer = 0;
    this.unitCap = 2;
    this.sirenLevel = 0;
    this.searchArea = null;
    this.onArrestCooldown = 0;
  }

  clearWanted() {
    this.wanted = 0;
    this.heat = 0;
    this.searchTimer = 0;
    this.searchArea = null;
    this.cops.forEach((c) => c.dispose());
    this.cops.length = 0;
    for (const car of this.cars) car.vehicle.dispose();
    this.cars.length = 0;
    audio.setSiren(0);
  }

  crime(severity = 1, pos = null) {
    if (this.onArrestCooldown > 0) return;
    const prev = this.wanted;
    this.wanted = clamp(this.wanted + severity, 0, 6);
    this.heat = Math.min(100, this.heat + severity * 22);
    this.crimeCooldown = 0.6;
    if (pos) { this.lastCrimePos.x = pos.x; this.lastCrimePos.z = pos.z; }
    this.searchTimer = 0;
    this.unitCap = Math.min(12, 1 + this.wanted * 2);
    if (this.wanted > prev) {
      audio.setSiren(this.wanted >= 2 ? 1 : 0.4);
      if (this.wanted >= 4) audio.sfx('alarm');
    }
  }

  reportWitness(pos) {
    this.witnesses++;
    if (this.wanted < 1) this.crime(1, pos);
  }

  update(dt, game) {
    this.crimeCooldown = Math.max(0, this.crimeCooldown - dt);
    this.onArrestCooldown = Math.max(0, this.onArrestCooldown - dt);
    const player = game.player;

    if (this.wanted === 0) {
      this.updatePatrols(dt, game);
      audio.setSiren(0);
      // wanted decays slowly if heat
      this.heat = Math.max(0, this.heat - dt * 0.8);
      return;
    }

    this.searchTimer += dt;
    this.spawnTimer -= dt;
    const activeCops = this.cops.filter((c) => !c.dead).length + this.cars.length * 2;
    if (this.spawnTimer <= 0 && activeCops < this.unitCap) {
      this.spawnTimer = Math.max(1.6, 5 - this.wanted * 0.5);
      this.spawnUnit(game);
    }

    // update cops
    for (const cop of this.cops) cop.update(dt, game);
    // remove dead/distant
    for (let i = this.cops.length - 1; i >= 0; i--) {
      const c = this.cops[i];
      if (c.dead || dist2(c.x, c.z, player.x, player.z) > 340) {
        c.dispose();
        this.cops.splice(i, 1);
      }
    }

    // update police cars
    for (let i = this.cars.length - 1; i >= 0; i--) {
      const item = this.cars[i];
      const v = item.vehicle;
      const d = dist2(v.x, v.z, player.x, player.z);
      if (d > 420) {
        v.dispose();
        this.cars.splice(i, 1);
        continue;
      }
      this.updatePursuitCar(dt, v, player, game);
    }

    // siren based on nearest cop/car
    let nearest = 999;
    for (const c of this.cops) nearest = Math.min(nearest, dist2(c.x, c.z, player.x, player.z));
    for (const c of this.cars) nearest = Math.min(nearest, dist2(c.vehicle.x, c.vehicle.z, player.x, player.z));
    audio.setSiren(this.wanted > 0 ? clamp(1 - nearest / 220, 0.15, 1) : 0);

    // arrest check handled in Cop.update when very close; also cars
    for (const item of this.cars) {
      if (dist2(item.vehicle.x, item.vehicle.z, player.x, player.z) < 3.0 && Math.abs(item.vehicle.speed) < 5) {
        this.tryArrest(game, dt);
      }
    }

    // wanted decay: escape search
    let anyNear = false;
    for (const c of this.cops) if (dist2(c.x, c.z, player.x, player.z) < 70) { anyNear = true; break; }
    for (const c of this.cars) if (dist2(c.vehicle.x, c.vehicle.z, player.x, player.z) < 70) { anyNear = true; break; }
    if (!anyNear) {
      this.searchTimer += dt * 1.4;
      if (this.searchTimer > 14) {
        this.wanted = Math.max(0, this.wanted - 1);
        this.searchTimer = 6;
        game.notify(this.wanted > 0 ? 'A polícia perdeu seu rastro por enquanto.' : 'Você despistou a polícia.', 'gold');
        if (this.wanted === 0) this.clearWanted();
      }
    }
    this.arrestTimer = Math.max(0, this.arrestTimer - dt * 2);
  }

  tryArrest(game, dt) {
    if (this.wanted === 0) return;
    this.arrestTimer += dt;
    if (this.arrestTimer > 0.55) {
      this.arrestTimer = 0;
      game.onArrest();
    }
  }

  spawnUnit(game) {
    const player = game.player;
    const a = rand(0, Math.PI * 2);
    const d = rand(90, 170);
    let x = player.x + Math.cos(a) * d;
    let z = player.z + Math.sin(a) * d;
    x = clamp(x, -1500, 1500); z = clamp(z, -1500, 1500);
    if (groundHeight(x, z) < WATER_LEVEL + 0.3) return;
    if (this.wanted >= 3 && Math.random() < 0.55 && this.cars.length < 3) {
      const v = new Vehicle(this.scene, 'police', x, z, rand(0, 6.28));
      v.isPolice = true;
      v.setSiren(true);
      this.cars.push({ vehicle: v, shootCD: rand(0.5, 1.5) });
    } else {
      // spawn 1-2 foot cops
      const n = this.wanted >= 4 ? 2 : 1;
      for (let i = 0; i < n && this.cops.length < 8; i++) {
        const cop = new Cop(this.scene, this.world, x + i * 2, z);
        this.cops.push(cop);
      }
    }
  }

  updatePursuitCar(dt, v, player, game) {
    const item = this.cars.find((c) => c.vehicle === v);
    const targetX = player.x, targetZ = player.z;
    const dx = targetX - v.x, dz = targetZ - v.z;
    const dist = Math.hypot(dx, dz);
    const desired = Math.atan2(dx, dz);
    const diff = angleDiff(v.heading, desired);
    const steer = clamp(diff * 1.6, -1, 1);
    v.heading = dampAngle(v.heading, desired, 4.5, dt);
    let throttle = 1;
    if (dist < 16) throttle = 0.25;
    if (Math.abs(diff) > 1.4) throttle = 0.45;
    if (v.damage > 0.8) throttle = 0.5;
    v.update(dt, { throttle, steer, handbrake: false }, this.world, game.timeOfDay);
    v.setSiren(true);
    // ram / shoot
    if (dist < 26) {
      item.shootCD -= dt;
      if (item.shootCD <= 0 && this.wanted >= 3 && dist < 20) {
        item.shootCD = rand(2.4, 4.2);
        audio.sfx('shot');
        game.spawnTracer(v.x, 1.2, v.z, player.x, player.y + 1.2, player.z, 0xffe08a);
        if (Math.random() < 0.3) player.takeDamage(rand(3, 7), game, 'tiro da polícia');
      }
    }
  }

  spawnPatrol(game) {
    const nodes = this.world.city?.nodes;
    if (!nodes || !nodes.length) return;
    const n = pick(nodes);
    const e = pick(n.n);
    if (!e) return;
    const v = new Vehicle(this.scene, 'police', n.x, n.z, Math.atan2(e.dx, e.dz));
    v.setAI(n, e.node);
    this.patrols.push(v);
  }

  updatePatrols(dt, game) {
    if (this.patrols.length < 2) this.spawnPatrol(game);
    for (let i = this.patrols.length - 1; i >= 0; i--) {
      const v = this.patrols[i];
      const d = dist2(v.x, v.z, game.player.x, game.player.z);
      if (d > 460) { v.dispose(); this.patrols.splice(i, 1); continue; }
      v.updateTraffic(dt, this.world, game.timeOfDay, game.player);
      v.setSiren(false);
    }
  }

  clearPatrols() {
    for (const v of this.patrols) v.dispose();
    this.patrols.length = 0;
  }

  dispose() {
    this.clearWanted();
    this.clearPatrols();
  }
}
