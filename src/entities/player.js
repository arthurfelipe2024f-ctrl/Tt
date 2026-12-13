import * as THREE from 'three';
import { Character } from './character.js';
import { clamp, lerp, damp, dampAngle, angleDiff, dist2 } from '../core/utils.js';
import { groundHeight, WATER_LEVEL } from '../world/terrain.js';
import { audio } from '../core/audio.js';

const SHIRTS = [0x2b3b4a, 0x8a3f3a, 0xd8d2c4, 0x3f7a5a, 0x4a6a9a, 0xd85a7a, 0xc8a04a, 0x7a4a8a];

function makeProfile(kind) {
  const female = kind === 'female';
  return {
    id: kind,
    name: female ? 'AYLA MORENO' : 'DIEGO VALENTE',
    short: female ? 'Ayla' : 'Diego',
    gender: female ? 'female' : 'male',
    health: 100,
    stamina: 100,
    hunger: 78,
    thirst: 74,
    energy: 88,
    hygiene: 82,
    fitness: female ? 62 : 55,
    weight: female ? 61 : 84,
    inventory: {
      food: 1, water: 1, medkit: 1, fish: 0,
      pistol: false, ammo: female ? 12 : 24, rod: false,
      taco: 0, coffee: 0, beer: 0, energyDrink: 0,
    },
    clothes: {
      shirt: female ? 0x8a3f3a : 0x2b3b4a,
      pants: female ? 0x2c2c36 : 0x252a30,
      shoes: 0x15181b,
      hair: female ? 'long' : 'short',
      hairColor: female ? 0x241a12 : 0x1c1410,
      beard: !female,
      tattoo: false,
      accent: female ? 0xff5f8f : 0x5ee7df,
    },
  };
}

export class Player {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.profiles = [makeProfile('male'), makeProfile('female')];
    this.active = 0;
    this.characters = [];
    for (const p of this.profiles) {
      const ch = new Character({
        gender: p.gender, shirt: p.clothes.shirt, pants: p.clothes.pants,
        shoes: p.clothes.shoes, hairStyle: p.clothes.hair, hairColor: p.clothes.hairColor,
        beard: p.clothes.beard, accent: p.clothes.accent,
      });
      ch.root.visible = false;
      ch.setTattoo(false);
      scene.add(ch.root);
      this.characters.push(ch);
    }
    this.char = this.characters[0];
    this.char.root.visible = true;
    this.char.equipWeapon(false);

    const sp = world.spawn;
    this.x = sp.x; this.z = sp.z;
    this.y = groundHeight(sp.x, sp.z);
    this.vy = 0;
    this.heading = sp.rot;
    this.moveHeading = sp.rot;
    this.speed = 0;
    this.airborne = false;
    this.swimming = false;
    this.crouching = false;
    this.running = false;
    this.sprinting = false;
    this.moving = false;
    this.vehicle = null;
    this.camYaw = this.heading - Math.PI;
    this.camPitch = 0.24;
    this.camDist = 5.4;
    this.camDistTarget = 5.4;
    this.cameraMode = 0;
    this.aiming = false;
    this.attackCooldown = 0;
    this.shootCooldown = 0;
    this.reloadTimer = 0;
    this.staminaDrain = 0;
    this.inVehicleCamera = 'chase';
    this.camLookTimer = 0;
    this.shake = 0;
    this.dead = false;
    this.footTimer = 0;
    this.lastVehicle = null;
    this.switching = 0;
    this.punchHit = false;
    this.camPos = new THREE.Vector3();
    this.camTargetPos = new THREE.Vector3();
    this.hitFlash = 0;
    this.hasWeaponEquipped = false;
    this.danceTimer = 0;
  }

  resetProfiles() {
    const fresh = [makeProfile('male'), makeProfile('female')];
    for (let i = 0; i < 2; i++) {
      const p = this.profiles[i];
      const f = fresh[i];
      p.health = f.health; p.stamina = f.stamina; p.hunger = f.hunger; p.thirst = f.thirst;
      p.energy = f.energy; p.hygiene = f.hygiene; p.fitness = f.fitness; p.weight = f.weight;
      p.inventory = f.inventory;
      p.clothes = f.clothes;
      const ch = this.characters[i];
      ch.setOutfit({ shirt: f.clothes.shirt, pants: f.clothes.pants, shoes: f.clothes.shoes, accent: f.clothes.accent, hairColor: f.clothes.hairColor, beard: f.clothes.beard });
      ch.setTattoo(false);
    }
    this.hasWeaponEquipped = false;
    this.characters.forEach((c) => c.equipWeapon(false));
  }

  applyProfiles() {
    for (let i = 0; i < 2; i++) {
      const p = this.profiles[i];
      const ch = this.characters[i];
      ch.setOutfit({ shirt: p.clothes.shirt, pants: p.clothes.pants, shoes: p.clothes.shoes, accent: p.clothes.accent, hairColor: p.clothes.hairColor, beard: p.clothes.beard });
      ch.setTattoo(!!p.clothes.tattoo);
    }
    this.char = this.characters[this.active];
    this.characters.forEach((c, i) => { c.root.visible = i === this.active; });
  }

  get profile() { return this.profiles[this.active]; }
  get identity() { return this.profile; }
  get isDriving() { return !!this.vehicle; }

  getStats() { return this.profile; }

  addNutrient(food = 0, water = 0, energy = 0) {
    const p = this.profile;
    p.hunger = clamp(p.hunger + food, 0, 100);
    p.thirst = clamp(p.thirst + water, 0, 100);
    p.energy = clamp(p.energy + energy, 0, 100);
  }

  toggleWeapon() {
    const p = this.profile;
    if (!p.inventory.pistol) return false;
    this.hasWeaponEquipped = !this.hasWeaponEquipped;
    this.char.equipWeapon(this.hasWeaponEquipped);
    return this.hasWeaponEquipped;
  }

  equipWeapon(v) {
    this.hasWeaponEquipped = v && this.profile.inventory.pistol;
    this.char.equipWeapon(this.hasWeaponEquipped);
  }

  switchCharacter(game) {
    if (this.vehicle) return false;
    const prev = this.char;
    prev.root.visible = false;
    this.active = (this.active + 1) % 2;
    this.char = this.characters[this.active];
    const p = this.profile;
    this.char.setOutfit({
      shirt: p.clothes.shirt, pants: p.clothes.pants, shoes: p.clothes.shoes,
      accent: p.clothes.accent, hairColor: p.clothes.hairColor,
    });
    this.char.equipWeapon(this.hasWeaponEquipped && p.inventory.pistol);
    this.hasWeaponEquipped = this.hasWeaponEquipped && p.inventory.pistol;
    this.char.setTattoo(p.clothes.tattoo);
    this.char.root.position.set(this.x, this.y, this.z);
    this.char.root.rotation.y = this.heading;
    this.char.root.visible = true;
    audio.sfx('switch');
    this.switching = 1;
    return true;
  }

  takeDamage(amount, game, reason = '') {
    const p = this.profile;
    p.health = clamp(p.health - amount, 0, 100);
    this.hitFlash = 0.35;
    this.shake = Math.min(0.5, this.shake + 0.18);
    audio.sfx('hit');
    if (p.health <= 0 && !this.dead) {
      this.dead = true;
      setTimeout(() => game.onPlayerDown(reason), 900);
    }
  }

  heal(amount) { this.profile.health = clamp(this.profile.health + amount, 0, 100); }

  onCrash(impact) {
    this.shake = Math.min(0.6, this.shake + impact * 0.012);
    this.takeDamage(Math.min(14, impact * 0.14), this.gameRef, 'acidente');
  }

  setVehicle(v) {
    this.vehicle = v;
    if (v) {
      v.enter(this);
      this.camYaw = v.heading + Math.PI;
      this.camPitch = 0.2;
      this.camDistTarget = Math.max(6.5, v.spec.l * 1.4);
      if (v.kind === 'bike') {
        this.char.root.visible = true;
        v.group.add(this.char.root);
        this.char.root.position.copy(v.cabinOffset);
        this.char.root.rotation.set(0, 0, 0);
      } else {
        this.char.root.visible = false;
      }
      if (v.kind === 'heli' || v.kind === 'plane') { this.camDistTarget = 14; this.camPitch = 0.3; }
      this.hasWeaponEquipped = false;
      this.char.equipWeapon(false);
    } else {
      this.char.root.visible = true;
      this.scene.add(this.char.root);
      this.char.root.rotation.set(0, this.heading, 0);
    }
  }

  exitVehicle() {
    const v = this.vehicle;
    if (!v) return;
    this.vehicle = null;
    this.lastVehicle = v;
    v.exit();
    const side = v.heading + Math.PI / 2;
    let nx = v.x + Math.sin(side) * (v.spec.w / 2 + 1.2);
    let nz = v.z + Math.cos(side) * (v.spec.w / 2 + 1.2);
    const res = this.world.resolveCollision(nx, nz, 0.5);
    this.x = res.x; this.z = res.z;
    this.y = groundHeight(this.x, this.z);
    if (this.y < WATER_LEVEL) this.y = this.y;
    this.heading = v.heading;
    this.char.root.visible = true;
    this.scene.add(this.char.root);
    this.char.root.rotation.set(0, this.heading, 0);
    this.camDistTarget = 5.4;
    this.camPitch = 0.24;
    this.camYaw = this.heading + Math.PI;
  }

  tryEnterVehicle(world, game) {
    if (this.vehicle) return this.exitVehicle();
    let best = null, bestD = 5.2;
    for (const v of game.vehicles) {
      const d = Math.hypot(v.x - this.x, v.z - this.z);
      if (d < bestD) { best = v; bestD = d; }
    }
    if (!best) return false;
    if (best.ai) { best.ai = null; }
    if (!best.owned && !best.occupied) {
      game.stolenVehicle(best);
    }
    this.setVehicle(best);
    audio.sfx('engineStart');
    return true;
  }

  update(dt, input, game) {
    this.gameRef = game;
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.shootCooldown = Math.max(0, this.shootCooldown - dt);
    this.reloadTimer = Math.max(0, this.reloadTimer - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    this.shake = Math.max(0, this.shake - dt * 1.6);
    this.switching = Math.max(0, this.switching - dt * 0.8);

    const look = input.consumeLook();
    if (look.x || look.y) {
      this.camYaw -= look.x;
      this.camPitch = clamp(this.camPitch + look.y * 0.85, -0.05, 1.15);
      this.camLookTimer = 2.2;
    }
    this.camLookTimer = Math.max(0, this.camLookTimer - dt);

    this.staminaDrain = Math.max(0, this.staminaDrain - dt);
    const p = this.profile;
    // slow needs decay
    p.hunger = clamp(p.hunger - dt * 0.055, 0, 100);
    p.thirst = clamp(p.thirst - dt * 0.075, 0, 100);
    p.energy = clamp(p.energy - dt * 0.028, 0, 100);
    if (p.hunger < 10 || p.thirst < 8) p.health = clamp(p.health - dt * 0.4, 0, 100);
    if (this.dead) return;

    this.camDist = damp(this.camDist, this.camDistTarget, 4, dt);

    if (this.vehicle) this.updateVehicle(dt, input, game);
    else this.updateOnFoot(dt, input, game);

    this.updateAnimation(dt, game);
    this.updateCamera(dt, input, game);
    game.statsChanged?.();
  }

  updateOnFoot(dt, input, game) {
    const p = this.profile;
    const mv = input.moveVector();
    const camForward = new THREE.Vector2(-Math.sin(this.camYaw), -Math.cos(this.camYaw));
    const camRight = new THREE.Vector2(-camForward.y, camForward.x);
    let dx = camForward.x * mv.z + camRight.x * mv.x;
    let dz = camForward.y * mv.z + camRight.y * mv.x;
    const mag = Math.hypot(dx, dz);
    if (mag > 0.001) { dx /= mag; dz /= mag; }

    this.aiming = input.aimHeld && this.hasWeaponEquipped;
    this.crouching = input.keys.has('crouch') && mag < 0.1 && !this.aiming;
    const canSprint = (p.stamina > 6) && !this.aiming;
    this.sprinting = input.run && mag > 0.1 && canSprint && !this.crouching;
    this.running = (this.sprinting || (input.run && mag > 0.1)) && canSprint;
    if (this.sprinting) {
      p.stamina = clamp(p.stamina - dt * 13, 0, 100);
      this.staminaDrain = 0.4;
    } else if (this.staminaDrain <= 0) {
      p.stamina = clamp(p.stamina + dt * (this.moving ? 5 : 12), 0, 100);
    }
    let targetSpeed = 0;
    if (mag > 0.08) {
      targetSpeed = this.crouching ? 1.3 : this.aiming ? 1.7 : this.sprinting ? 7.6 : input.run ? 5.1 : 2.35;
      if (p.energy < 12 || p.hunger < 6) targetSpeed *= 0.6;
    }
    const water = this.world.isWater(this.x + dx * 1.2, this.z + dz * 1.2);
    this.swimming = water && groundHeight(this.x, this.z) < WATER_LEVEL - 0.6;
    if (this.swimming) targetSpeed = Math.min(targetSpeed, 2.1);
    const accel = this.swimming ? 3 : 11;
    this.speed = damp(this.speed, targetSpeed, accel, dt);
    if (mag > 0.08) {
      const targetHeading = Math.atan2(dx, dz);
      this.moveHeading = targetHeading;
      this.heading = dampAngle(this.heading, targetHeading, this.swimming ? 4 : 13, dt);
    }
    this.moving = this.speed > 0.25;
    const mdx = Math.sin(this.heading) * this.speed * dt;
    const mdz = Math.cos(this.heading) * this.speed * dt;
    const beforeX = this.x, beforeZ = this.z;
    this.x += mdx; this.z += mdz;
    const res = this.world.resolveCollision(this.x, this.z, 0.38);
    this.x = res.x; this.z = res.z;
    const moved = Math.hypot(this.x - beforeX, this.z - beforeZ);
    if (moved < 0.001 && this.speed > 1) this.speed *= 0.6;

    const gh = groundHeight(this.x, this.z);
    if (this.swimming) {
      this.y = WATER_LEVEL - 0.55 + Math.sin(performance.now() * 0.002) * 0.03;
      this.vy = 0;
      this.airborne = false;
    } else {
      if (!this.airborne) {
        this.y = gh;
      }
      if (input.keys.has('jump') && !this.airborne && !this.crouching && p.stamina > 5) {
        this.vy = 6.2;
        this.airborne = true;
        p.stamina = clamp(p.stamina - 7, 0, 100);
        audio.sfx('jump');
      }
      if (this.airborne) {
        this.vy -= 19 * dt;
        this.y += this.vy * dt;
        if (this.y <= gh) {
          this.y = gh;
          this.airborne = false;
          if (this.vy < -5) { audio.sfx('land'); this.shake = Math.min(0.25, -this.vy * 0.02); }
          this.vy = 0;
        }
      }
    }
    // footsteps
    if (this.moving && !this.swimming && !this.airborne) {
      this.footTimer += dt * (this.sprinting ? 2.4 : input.run ? 1.7 : 1.1);
      if (this.footTimer > 0.36) {
        this.footTimer = 0;
        audio.footstep(this.sprinting || input.run);
      }
    }

    if (input.keys.has('jump') && this.swimming) this.y += 0.15;

    // attack
    if (this.attackCooldown <= 0) {
      if (this.aiming || this.hasWeaponEquipped) {
        // handled by game attack events
      }
    }
  }

  updateVehicle(dt, input, game) {
    const v = this.vehicle;
    const throttle = input.throttle();
    const steer = input.steer();
    const controls = {
      throttle, steer,
      handbrake: input.handbrake,
      ascend: input.keys.has('jump'),
      descend: input.keys.has('crouch'),
    };
    v.update(dt, controls, this.world, game.timeOfDay);
    this.x = v.x; this.z = v.z;
    this.y = v.group.position.y;
    this.heading = v.heading;
    if (v.kind === 'bike') {
      this.heading = v.heading;
    }
    if (v.speedKmh > 60 && Math.random() < dt * 2) this.shake = Math.min(0.12, this.shake + 0.012);
    audio.setEngine(clamp(Math.abs(v.speed) / v.spec.max, 0, 1), throttle);
    if (this.camLookTimer <= 0.2 && v.kind !== 'boat') {
      const targetYaw = v.kind === 'heli' || v.kind === 'plane' ? v.heading + Math.PI : v.heading + Math.PI;
      this.camYaw = dampAngle(this.camYaw, targetYaw, 1.8, dt);
    }
    if (v.damage > 0.85 && Math.random() < dt * 0.5) {
      v.damage = Math.min(1, v.damage + 0.002);
    }
    if (v.fuel <= 0.01 && Math.abs(v.speed) > 2) {
      game.notify('Sem combustível!', 'bad');
      v.speed *= 0.95;
    }
  }

  updateAnimation(dt, game) {
    const ch = this.char;
    let state = 'idle';
    let speedNorm = 0;
    if (this.vehicle) {
      state = 'drive';
      speedNorm = 0;
    } else if (this.dead) state = 'dead';
    else if (this.swimming) { state = 'swim'; speedNorm = this.speed / 2; }
    else if (this.crouching) state = 'crouch';
    else if (this.danceTimer > 0) { state = 'dance'; this.danceTimer -= dt; }
    else if (this.moving) { state = this.speed > 4.6 ? 'run' : 'walk'; speedNorm = this.speed / 7.6; }
    if (this.aiming) state = this.moving ? 'walk' : 'idle';
    ch.update(dt, { state, speedNorm, aim: this.aiming });
    ch.updatePunch(dt);
    if (!this.vehicle) {
      ch.root.position.set(this.x, this.y, this.z);
      ch.root.rotation.y = this.heading;
    } else if (this.vehicle.kind === 'bike') {
      ch.update(dt, { state: 'drive', aim: false });
    }
    // aiming arm points roughly forward relative to camera
    if (this.aiming && !this.vehicle) {
      const rel = angleDiff(this.heading, this.camYaw + Math.PI);
      ch.headPivot.rotation.y = clamp(rel, -0.8, 0.8);
    }
  }

  updateCamera(dt, input, game) {
    const cam = game.engine.camera;
    let dist = this.camDistTarget;
    let height = 1.55;
    const aiming = this.aiming && !this.vehicle;
    if (this.vehicle) {
      const v = this.vehicle;
      dist = this.camDist;
      height = v.kind === 'heli' ? 2.2 : v.kind === 'plane' ? 2.6 : v.kind === 'boat' ? 2.0 : 1.35;
      const mode = this.inVehicleCamera;
      if (mode === 'close') {
        // hood cam
        const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
        const pos = new THREE.Vector3(v.x + fx * 0.6, v.group.position.y + height + 0.5, v.z + fz * 0.6);
        cam.position.lerp(pos, Math.min(1, dt * 14));
        const look = new THREE.Vector3(v.x + fx * 25, v.group.position.y + height + 0.1, v.z + fz * 25);
        cam.lookAt(look);
        return;
      }
      if (mode === 'orbit') {
        const t = performance.now() * 0.00018;
        const pos = new THREE.Vector3(v.x + Math.sin(t) * (dist + 4), v.group.position.y + 3.2, v.z + Math.cos(t) * (dist + 4));
        cam.position.lerp(pos, Math.min(1, dt * 4));
        cam.lookAt(v.x, v.group.position.y + 1.2, v.z);
        return;
      }
      if (v.kind === 'heli' || v.kind === 'plane') {
        dist = Math.max(dist, 16);
        height = 2.6;
      }
    } else if (aiming) {
      dist = 2.8;
    }
    this.camDistTarget = this.vehicle ? clamp(Math.max(6.5, this.vehicle.spec.l * 1.35), 6.5, 18) : (aiming ? 3.0 : 5.4);
    const pitch = this.camPitch + (aiming ? 0.05 : 0);
    const cosP = Math.cos(pitch);
    const offX = Math.sin(this.camYaw) * cosP * dist;
    const offZ = Math.cos(this.camYaw) * cosP * dist;
    const offY = Math.sin(pitch) * dist;
    let tx = this.x, tz = this.z, ty = this.y + height;
    if (this.vehicle) { ty = this.vehicle.group.position.y + height; tx = this.vehicle.x; tz = this.vehicle.z; }
    if (aiming) {
      const right = new THREE.Vector2(-Math.cos(this.camYaw), Math.sin(this.camYaw));
      tx += right.x * 0.55; tz += right.y * 0.55;
    }
    const desired = new THREE.Vector3(tx + offX, ty + offY, tz + offZ);
    const gh = groundHeight(desired.x, desired.z) + 0.55;
    if (desired.y < gh) desired.y = gh;
    if (this.shake > 0) {
      desired.x += (Math.random() - 0.5) * this.shake;
      desired.y += (Math.random() - 0.5) * this.shake;
      desired.z += (Math.random() - 0.5) * this.shake;
    }
    if (!this._camInit) { cam.position.copy(desired); this._camInit = true; }
    cam.position.lerp(desired, Math.min(1, dt * (this.vehicle ? 9 : 12)));
    const lookAhead = this.vehicle ? 1.5 : 0;
    const lookTarget = new THREE.Vector3(tx + Math.sin(this.heading) * lookAhead, ty + (aiming ? 0.05 : 0.12), tz + Math.cos(this.heading) * lookAhead);
    // smooth look target
    if (!this._lookInit) { this._look = lookTarget.clone(); this._lookInit = true; }
    this._look.lerp(lookTarget, Math.min(1, dt * 9));
    cam.lookAt(this._look);
    // camera collision with buildings (approximate)
    const boxes = this.world.colliderGrid.query(cam.position.x, cam.position.z, 1.2);
    for (const b of boxes) {
      if (cam.position.x > b.minX - 0.4 && cam.position.x < b.maxX + 0.4 && cam.position.z > b.minZ - 0.4 && cam.position.z < b.maxZ + 0.4 && cam.position.y < (b.top || 999)) {
        const midX = (b.minX + b.maxX) / 2, midZ = (b.minZ + b.maxZ) / 2;
        const dx = cam.position.x - midX, dz = cam.position.z - midZ;
        const len = Math.hypot(dx, dz) || 1;
        cam.position.x = midX + dx / len * (Math.max(b.maxX - b.minX, b.maxZ - b.minZ) / 2 + 1.5);
        cam.position.z = midZ + dz / len * (Math.max(b.maxX - b.minX, b.maxZ - b.minZ) / 2 + 1.5);
        break;
      }
    }
  }

  punch(game) {
    if (this.attackCooldown > 0 || this.vehicle) return;
    this.attackCooldown = 0.42;
    this.char.punch();
    this.punchHit = false;
    audio.sfx('punch');
    game.onPunch(this);
  }

  shoot(game) {
    if (this.vehicle) return;
    const p = this.profile;
    if (!p.inventory.pistol) return;
    if (this.reloadTimer > 0) return;
    if (p.inventory.ammo <= 0) {
      if (this.shootCooldown <= 0) { audio.sfx('error'); game.notify('Sem munição. Recarregue (X).', 'bad'); this.shootCooldown = 0.6; }
      return;
    }
    if (this.shootCooldown > 0) return;
    this.shootCooldown = 0.24;
    this.attackCooldown = 0.28;
    p.inventory.ammo--;
    this.shake = Math.min(0.3, this.shake + 0.08);
    audio.sfx('shot');
    game.onShoot(this);
  }

  reload(game) {
    const p = this.profile;
    if (this.reloadTimer > 0) return;
    if (p.inventory.ammo >= 24) { game.notify('Carregador cheio.'); return; }
    this.reloadTimer = 1.4;
    audio.sfx('reload');
    setTimeout(() => { p.inventory.ammo = Math.min(24, p.inventory.ammo + 12); game.notify('Recarregado.'); game.statsChanged?.(); }, 1400);
  }

  rest(hours) {
    const p = this.profile;
    p.energy = 100;
    p.stamina = 100;
    p.health = clamp(p.health + hours * 9, 0, 100);
    p.hygiene = clamp(p.hygiene - hours * 0.2, 0, 100);
  }

  get speedKmh() { return this.vehicle ? this.vehicle.speedKmh : this.speed * 3.6; }

  respawn(x, z) {
    this.x = x; this.z = z;
    this.y = groundHeight(x, z);
    this.vy = 0; this.airborne = false; this.dead = false;
    this.profile.health = Math.max(35, this.profile.health);
    this.vehicle = null;
    this.char.root.visible = true;
    this.scene.add(this.char.root);
    this.char.root.rotation.set(0, this.heading, 0);
  }
}
