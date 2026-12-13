import * as THREE from 'three';
import { Engine, QUALITY } from './core/engine.js';
import { Input } from './core/input.js';
import { audio } from './core/audio.js';
import { World } from './world/world.js';
import { Player } from './entities/player.js';
import { Vehicle, spawnVehicles } from './entities/vehicle.js';
import { NPCManager } from './entities/npc.js';
import { AnimalManager } from './entities/animals.js';
import { PoliceSystem } from './systems/police.js';
import { MissionSystem } from './systems/missions.js';
import { UI } from './ui/ui.js';
import { groundHeight, WATER_LEVEL, CITY } from './world/terrain.js';
import { clamp, damp, rand, pick, dist2, formatMoney, timeString } from './core/utils.js';

const SAVE_KEY = 'leonora-save-v1';
const WEATHER_TYPES = ['clear', 'clear', 'cloudy', 'cloudy', 'rain', 'storm', 'fog'];

const WEATHER_TARGETS = {
  clear:  { cloud: 0.18, rain: 0, fog: 1 },
  cloudy: { cloud: 0.62, rain: 0, fog: 0.9 },
  rain:   { cloud: 0.86, rain: 0.55, fog: 0.72 },
  storm:  { cloud: 0.96, rain: 1, fog: 0.55 },
  fog:    { cloud: 0.5, rain: 0.05, fog: 0.34 },
};

const CLOTH_SETS = [
  { name: 'Visual Cinza Chumbo', shirt: 0x3b4552, pants: 0x252a32, shoes: 0x14181c, accent: 0x5ee7df },
  { name: 'Camisa Coral', shirt: 0xb34a44, pants: 0x2c2c36, shoes: 0xd8d4c8, accent: 0xffc861 },
  { name: 'Verde Palmeira', shirt: 0x3f7a5a, pants: 0x30362c, shoes: 0x22261f, accent: 0xd8e8b0 },
  { name: 'Rosa Vice', shirt: 0xd85a8a, pants: 0x2a2432, shoes: 0xf0e8d8, accent: 0x5ee7df },
  { name: 'Areia e Azul', shirt: 0xe0d6c0, pants: 0x36506a, shoes: 0x3a3026, accent: 0x54a8ff },
  { name: 'Roxo Meia-Noite', shirt: 0x6a4a9a, pants: 0x1e1e28, shoes: 0x121216, accent: 0xff5f8f },
];

class Game {
  constructor() {
    this.started = false;
    this.paused = false;
    this.talking = false;
    this.quality = detectQuality();
    this.money = 2450;
    this.bank = 1200;
    this.day = 1;
    this.timeOfDay = 18.4;
    this.elapsed = 0;
    this.envTimer = 0;
    this.menuAngle = 0;
    this.messages = [];
    this.social = [];
    this.photos = [];
    this.explored = new Set();
    this.vehicles = [];
    this.trafficVehicles = [];
    this.tracers = [];
    this.blood = [];
    this.race = null;
    this.awaitingArrest = false;
    this.respawning = false;
    this.ended = false;
    this.currentPrompt = null;
    this.weather = {
      type: 'clear',
      cloud: 0.28,
      rain: 0,
      fog: 1,
      target: { ...WEATHER_TARGETS.clear },
      timer: 110 + Math.random() * 80,
    };

    this.engine = new Engine(document.getElementById('scene-container'));
    this.engine.setQuality(this.quality);
    this.ui = new UI(this);
    this.input = new Input(this.engine.renderer.domElement);
    this.input.sensitivity = 1;
    this.world = new World(this.engine.scene, this.engine);
    this.world.quality = this.quality;

    this.seedMessages();
    this.seedSocial();
    this.bindInput();
    this.bindMobile();
    this.boot();
  }

  async boot() {
    const isMobile = this.quality !== 'high' && this.quality !== 'ultra';
    this.ui.setLoading(2, 'Ligando os motores…');
    await this.world.build((pct, note) => this.ui.setLoading(pct, note));
    this.ui.setLoading(94, 'Acordando Leonora…');

    this.player = new Player(this.engine.scene, this.world);
    this.npcs = new NPCManager(this.engine.scene, this.world);
    this.animals = new AnimalManager(this.engine.scene, this.world);
    this.police = new PoliceSystem(this.engine.scene, this.world);
    this.missions = new MissionSystem(this.engine.scene, this.world);

    this.npcs.setQuality(this.quality);
    this.animals.setQuality(this.quality);
    this.npcs.populate(this.player, isMobile ? 10 : 20);
    this.animals.populate(this.player, isMobile ? 12 : 22);

    this.resetVehicles();
    this.assignTraffic();
    this.applyQualityButtons();
    this.ui.setLoading(100, 'Leonora está viva.');
    await new Promise((r) => setTimeout(r, 420));
    this.ui.hideLoading();
    this.ui.showMenu(true);
    this.ui.setMenuContinue(!!localStorage.getItem(SAVE_KEY));
    this.last = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  // ------------------------------------------------ input
  bindInput() {
    const i = this.input;
    i.on('pause', () => this.togglePause());
    i.on('phone', () => this.togglePhone());
    i.on('map', () => this.toggleMap());
    i.on('switch', () => this.switchCharacter());
    i.on('interact', () => this.onInteract());
    i.on('enter', () => this.enterVehicle());
    i.on('attackDown', () => this.attack());
    i.on('attack', () => this.attack());
    i.on('reload', () => this.player?.reload(this));
    i.on('camera', () => this.cycleCamera());
    i.on('horn', () => this.horn());
    i.on('lights', () => this.toggleLights());
    i.on('weapon', () => this.toggleWeapon());
    i.on('confirm', () => { if (this.awaitingArrest) this.finishArrest(); });
    i.on('cameraWheel', (d) => {
      if (!this.player) return;
      this.player.camPitch = clamp(this.player.camPitch + Math.sign(d) * 0.06, -0.02, 1.1);
    });
  }

  bindMobile() {
    const coarse = window.matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window);
    if (!coarse) return;
    this.isTouch = true;
    this.ui.el.touch.classList.remove('hidden');
    this.input.bindActionButtons();
    const pb = document.getElementById('phone-btn');
    if (pb) pb.addEventListener('click', () => this.togglePhone());
  }

  applyQualityButtons() {
    document.querySelectorAll('#quality-seg button').forEach((b) => {
      b.classList.toggle('on', b.dataset.q === this.quality);
    });
  }

  // ------------------------------------------------ lifecycle
  startNewGame() {
    if (!this.player) return;
    audio.init();
    audio.setVolume(Number(document.querySelector('#vol-range')?.value ?? 65) / 100);
    audio.toggleMusic(true);
    this.started = true;
    this.paused = false;
    this.talking = false;
    this.ended = false;
    this.money = 2450;
    this.bank = 1200;
    this.day = 1;
    this.timeOfDay = 18.4;
    this.explored.clear();
    this.race = null;
    this.photos = [];
    this.seedMessages();
    this.seedSocial();
    this.player.resetProfiles();
    this.player.active = 0;
    this.player.applyProfiles();
    this.player.hasWeaponEquipped = false;
    this.player.dead = false;
    this.player.vehicle = null;
    this.player.x = this.world.spawn.x;
    this.player.z = this.world.spawn.z;
    this.player.y = groundHeight(this.player.x, this.player.z);
    this.player.heading = this.world.spawn.rot;
    this.player._camInit = false;
    this.player._lookInit = false;
    this.player.camYaw = this.player.heading + Math.PI;
    this.player.camPitch = 0.24;
    this.player.char.root.position.set(this.player.x, this.player.y, this.player.z);
    this.player.char.root.rotation.set(0, this.player.heading, 0);

    this.police.wanted = 0;
    this.police.heat = 0;
    this.police.clearWanted();
    this.police.clearPatrols();
    this.missions.index = 0;
    this.missions.state = 'idle';
    this.missions.active = null;
    this.missions.ended = false;
    this.missions.marker.visible = false;

    this.npcs.dismiss();
    this.npcs.populate(this.player, this.quality === 'low' ? 10 : 20);
    this.animals.dismiss();
    this.animals.populate(this.player, this.quality === 'low' ? 12 : 22);
    this.resetVehicles();
    this.assignTraffic();

    this.ui.closePhone?.();
    this.ui.el.pause.classList.add('hidden');
    this.ui.el.settings.classList.add('hidden');
    this.ui.el.mapModal.classList.add('hidden');
    this.ui.showMenu(false);
    this.ui.showHUD(true);
    this.ui.setPrompt(null);
    this.input.enabled = true;
    this.input.clearKeys();
    this.input.requestLock();
    this.envTimer = 0;
    this.notify('Bem-vindo a Leonora. Explore, dirija e sobreviva.', 'gold');
    this.notify('Tab abre o celular · M abre o mapa · F entra em veículos', '');
    setTimeout(() => {
      if (this.started && !this.paused && !this.talking && this.missions.state !== 'active') this.missions.startNext(this);
    }, 1100);
  }

  continueGame() {
    if (!this.player) return;
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) { this.notify('Nenhum progresso salvo.', 'bad'); return; }
    let data;
    try { data = JSON.parse(raw); } catch { this.notify('O arquivo de save está corrompido.', 'bad'); return; }
    audio.init();
    audio.setVolume(Number(document.querySelector('#vol-range')?.value ?? 65) / 100);
    audio.toggleMusic(true);
    this.started = true;
    this.paused = false;
    this.talking = false;
    this.money = data.money ?? 2450;
    this.bank = data.bank ?? 0;
    this.day = data.day ?? 1;
    this.timeOfDay = data.timeOfDay ?? 18.4;
    this.explored = new Set(data.explored || []);
    this.messages = data.messages || this.messages;
    if (data.profiles) {
      for (let k = 0; k < 2; k++) {
        if (!data.profiles[k]) continue;
        Object.assign(this.player.profiles[k], data.profiles[k]);
        this.player.profiles[k].inventory = { ...this.player.profiles[k].inventory, ...(data.profiles[k].inventory || {}) };
        this.player.profiles[k].clothes = { ...this.player.profiles[k].clothes, ...(data.profiles[k].clothes || {}) };
      }
    }
    this.player.active = data.activeProfile ?? 0;
    this.player.dead = false;
    this.player.vehicle = null;
    this.player.applyProfiles();
    const pos = data.position || this.world.spawn;
    this.player.x = pos.x;
    this.player.z = pos.z;
    this.player.y = groundHeight(pos.x, pos.z);
    this.player.heading = pos.heading ?? 0;
    this.player.camYaw = this.player.heading + Math.PI;
    this.player._camInit = false;
    this.player._lookInit = false;
    this.player.char.root.position.set(this.player.x, this.player.y, this.player.z);
    this.player.char.root.rotation.set(0, this.player.heading, 0);
    if (data.quality && QUALITY[data.quality]) this.setQuality(data.quality, true);
    this.police.wanted = 0;
    this.police.clearWanted();
    this.police.clearPatrols();
    this.missions.index = clamp(data.missionsIndex ?? 0, 0, this.missions.missions.length);
    this.missions.state = 'idle';
    this.missions.active = null;
    this.missions.marker.visible = false;
    this.ui.showMenu(false);
    this.ui.showHUD(true);
    this.input.enabled = true;
    this.input.clearKeys();
    this.input.requestLock();
    this.envTimer = 0;
    this.notify(`Progresso carregado. ${timeString(this.timeOfDay)} em Leonora.`, 'gold');
  }

  save(quiet = false) {
    if (!this.player) return;
    const data = {
      version: 1,
      money: this.money,
      bank: this.bank,
      day: this.day,
      timeOfDay: this.timeOfDay,
      quality: this.quality,
      missionsIndex: this.missions.index,
      activeProfile: this.player.active,
      profiles: this.player.profiles,
      explored: [...this.explored],
      messages: this.messages.slice(-24),
      position: { x: this.player.x, z: this.player.z, heading: this.player.heading },
      savedAt: Date.now(),
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      this.ui.setMenuContinue(true);
      if (!quiet) {
        this.notify('Progresso salvo.', 'gold');
        audio.sfx('success');
      }
    } catch {
      this.notify('Não foi possível salvar (armazenamento cheio).', 'bad');
    }
  }

  quitToMenu() {
    this.started = false;
    this.paused = false;
    this.talking = false;
    this.input.enabled = false;
    this.input.exitLock();
    audio.stopEngine();
    audio.setSiren(0);
    this.ui.showHUD(false);
    this.ui.el.pause.classList.add('hidden');
    this.ui.el.settings.classList.add('hidden');
    this.ui.el.mapModal.classList.add('hidden');
    this.ui.closePhone?.();
    this.ui.showMenu(true);
    this.ui.setMenuContinue(!!localStorage.getItem(SAVE_KEY));
  }

  resume() {
    this.paused = false;
    this.ui.el.pause.classList.add('hidden');
    this.ui.el.settings.classList.add('hidden');
    if (!this.ui.dialogueOpen) this.input.enabled = true;
    this.input.requestLock();
  }

  closeSettings() {
    this.ui.el.settings.classList.add('hidden');
    if (this.started) this.resume();
  }

  togglePause() {
    if (!this.started) return;
    if (!this.ui.el.settings.classList.contains('hidden')) { this.closeSettings(); return; }
    if (!this.ui.el.mapModal.classList.contains('hidden')) { this.ui.closeMap(); return; }
    if (this.ui.phoneOpen) { this.ui.closePhone(); return; }
    if (this.paused) { this.resume(); return; }
    this.ui.el.pause.classList.remove('hidden');
    this.ui.pauseGame(true);
    this.input.exitLock();
  }

  togglePhone() {
    if (!this.started) return;
    if (this.ui.phoneOpen) this.ui.closePhone();
    else {
      this.ui.el.pause.classList.add('hidden');
      this.ui.openPhone();
    }
  }

  toggleMap() {
    if (!this.started) return;
    if (this.ui.el.mapModal.classList.contains('hidden')) this.ui.openMap();
    else this.ui.closeMap();
  }

  setQuality(q, quiet = false) {
    if (!QUALITY[q]) return;
    this.quality = q;
    this.engine.setQuality(q);
    this.world.setQuality(q);
    this.npcs?.setQuality(q);
    this.animals?.setQuality(q);
    this.assignTraffic();
    this.applyQualityButtons();
    if (!quiet) this.notify(`Qualidade gráfica: ${q.toUpperCase()}`, 'gold');
  }

  toggleShadows(on) {
    this.engine.renderer.shadowMap.enabled = on;
    this.engine.sun.castShadow = on && QUALITY[this.quality].shadows;
    if (!on) this.engine.scene.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    this.notify(on ? 'Sombras ativadas.' : 'Sombras desativadas.', 'gold');
  }

  // ------------------------------------------------ loop
  loop(now) {
    requestAnimationFrame((t) => this.loop(t));
    const dt = Math.min(0.05, Math.max(0.0001, (now - this.last) / 1000));
    this.last = now;
    this.elapsed += dt;

    if (this.started && !this.paused) this.update(dt);
    if (this.started && this.player) this.ui.update(dt, this);
    if (!this.started) this.menuCamera(dt);

    this.envTimer -= dt;
    if (this.envTimer <= 0) {
      this.envTimer = 0.22;
      this.engine.setEnvironment(this.timeOfDay, this.weather.cloud, this.weather.rain, this.weather.fog);
    }
    const focus = this.started && this.player
      ? { x: this.player.x, y: this.player.y, z: this.player.z }
      : { x: -680, y: 4, z: 160 };
    this.engine.update(dt, focus);
    this.engine.render();
  }

  menuCamera(dt) {
    this.menuAngle += dt * 0.045;
    const cam = this.engine.camera;
    const cx = -640, cz = 168;
    cam.position.set(cx + Math.cos(this.menuAngle) * 360, 86 + Math.sin(this.menuAngle * 0.6) * 18, cz + Math.sin(this.menuAngle) * 360);
    cam.lookAt(cx, 18, cz);
  }

  update(dt) {
    const player = this.player;

    this.timeOfDay += dt * (24 / 2100);
    if (this.timeOfDay >= 24) { this.timeOfDay -= 24; this.day++; }
    this.updateWeather(dt);
    this.updateRace(dt);

    player.update(dt, this.input, this);
    this.world.update(dt, player);
    this.missions.update(dt, this);
    this.police.update(dt, this);
    this.npcs.update(dt, this);
    this.animals.update(dt, this);
    this.updateTraffic(dt);
    this.updateEffects(dt);
    this.updateInteractions();

    if (!player.vehicle && this.input.keys.has('jump') && !player.airborne && !player.swimming) {
      // handled by player; noop hook for future interactions
    }

    const nearOcean = groundHeight(player.x + 26, player.z) < WATER_LEVEL ||
      groundHeight(player.x - 26, player.z) < WATER_LEVEL ||
      groundHeight(player.x, player.z + 26) < WATER_LEVEL ||
      groundHeight(player.x, player.z - 26) < WATER_LEVEL;
    audio.update(dt, { rain: this.weather.rain, nearOcean, night: this.engine.nightAmount || 0 });
  }

  // ------------------------------------------------ world systems
  updateWeather(dt) {
    const w = this.weather;
    w.timer -= dt;
    if (w.timer <= 0) {
      w.timer = 95 + Math.random() * 130;
      const next = pick(WEATHER_TYPES);
      if (next !== w.type) {
        w.type = next;
        w.target = { ...WEATHER_TARGETS[next] };
        if (next === 'storm') {
          this.notify('Tempestade se aproximando de Leonora.', 'bad');
          audio.sfx('alarm');
        } else if (next === 'rain') this.notify('Começou a chover.', '');
        else if (next === 'fog') this.notify('Neblina fechada sobre o estado.', '');
      }
    }
    w.cloud = damp(w.cloud, w.target.cloud, 0.22, dt);
    w.rain = damp(w.rain, w.target.rain, 0.18, dt);
    w.fog = damp(w.fog, w.target.fog, 0.15, dt);
  }

  updateTraffic(dt) {
    const player = this.player;
    for (const v of this.trafficVehicles) {
      if (!v || v.disposed) continue;
      if (v === player.vehicle) continue;
      if (v.occupied) continue;
      if (!v.ai) continue;
      const d = dist2(v.x, v.z, player.x, player.z);
      v.group.visible = d < 430;
      if (d < 430) v.updateTraffic(dt, this.world, this.timeOfDay, player);
    }
    this.trafficVehicles = this.trafficVehicles.filter((v) => {
      if (!v || v.disposed) return false;
      if (dist2(v.x, v.z, player.x, player.z) > 760) {
        v.dispose();
        const idx = this.vehicles.indexOf(v);
        if (idx >= 0) this.vehicles.splice(idx, 1);
        return false;
      }
      return true;
    });
  }

  updateEffects(dt) {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const t = this.tracers[i];
      t.life -= dt;
      if (t.life <= 0) {
        this.engine.scene.remove(t.line);
        t.line.geometry.dispose();
        t.line.material.dispose();
        this.tracers.splice(i, 1);
      } else {
        t.line.material.opacity = Math.max(0, t.life / t.maxLife) * 0.9;
      }
    }
    for (let i = this.blood.length - 1; i >= 0; i--) {
      const b = this.blood[i];
      b.life -= dt;
      b.vel.y -= 12 * dt;
      b.mesh.position.x += b.vel.x * dt;
      b.mesh.position.y += b.vel.y * dt;
      b.mesh.position.z += b.vel.z * dt;
      if (b.mesh.position.y < groundHeight(b.mesh.position.x, b.mesh.position.z) + 0.04) {
        b.mesh.position.y = groundHeight(b.mesh.position.x, b.mesh.position.z) + 0.04;
        b.vel.set(0, 0, 0);
      }
      b.mesh.scale.setScalar(Math.max(0.05, b.life / b.maxLife));
      if (b.life <= 0) {
        this.engine.scene.remove(b.mesh);
        b.mesh.geometry.dispose();
        b.mesh.material.dispose();
        this.blood.splice(i, 1);
      }
    }
  }

  updateInteractions() {
    const player = this.player;
    if (this.talking || this.paused) { this.currentPrompt = null; return; }
    let prompt = null;
    if (player.vehicle) {
      prompt = { text: `Sair do ${player.vehicle.name || player.vehicle.type}`, key: 'F' };
    } else {
      const s = this.missions.state === 'active' ? this.missions.active?.steps[this.missions.step] : null;
      if (s?.type === 'interact' && s.x != null && dist2(player.x, player.z, s.x, s.z) < (s.r || 5)) {
        prompt = { text: s.label || 'Interagir', key: 'E' };
      } else {
        const next = this.missions.missions[this.missions.index];
        if (this.missions.state !== 'active' && next && !this.missions.ended && next.steps[0]?.x != null &&
          dist2(player.x, player.z, next.steps[0].x, next.steps[0].z) < 6) {
          prompt = { text: `Iniciar missão: ${next.title}`, key: 'E' };
        } else {
          const it = this.world.nearestInteractable(player.x, player.z, 5);
          if (it) prompt = { text: it.label, key: 'E' };
          else {
            let bestV = null, bd = 5.2;
            for (const v of this.vehicles) {
              if (v.disposed) continue;
              const d = dist2(v.x, v.z, player.x, player.z);
              if (d < bd) { bd = d; bestV = v; }
            }
            if (bestV) prompt = { text: `Entrar no ${bestV.name || bestV.type}`, key: 'F' };
            else {
              const npc = this.npcs.nearest(player.x, player.z, 2.9);
              if (npc) prompt = { text: `Conversar com ${npc.name.split(' ')[0]}`, key: 'E' };
            }
          }
        }
      }
    }
    this.currentPrompt = prompt;
  }

  // ------------------------------------------------ actions
  onInteract() {
    if (!this.started || this.paused || this.talking) return;
    const player = this.player;
    if (player.vehicle) { this.enterVehicle(); return; }

    if (this.missions.onInteract(this)) return;

    const next = this.missions.missions[this.missions.index];
    if (this.missions.state !== 'active' && next && !this.missions.ended && next.steps[0]?.x != null &&
      dist2(player.x, player.z, next.steps[0].x, next.steps[0].z) < 6) {
      this.missions.startNext(this);
      return;
    }

    const it = this.world.nearestInteractable(player.x, player.z, 5);
    if (it) { this.useService(it); return; }

    const npc = this.npcs.nearest(player.x, player.z, 3);
    if (npc) {
      npc.dialogueCD = 10;
      this.startDialogue(npc, this.npcOpeningLine(npc), false);
    }
  }

  enterVehicle() {
    if (!this.started || this.paused || this.talking) return;
    if (this.player.vehicle) {
      this.player.exitVehicle();
      this.input.setDriving(false);
      audio.stopEngine();
      return;
    }
    if (this.player.tryEnterVehicle(this.world, this)) {
      this.input.setDriving(true);
      audio.startEngine();
      this.notify(`${this.player.vehicle.name || this.player.vehicle.type} em movimento.`, '');
    }
  }

  switchCharacter() {
    if (!this.started || this.paused || this.talking) return;
    if (!this.player.switchCharacter(this)) {
      if (this.player.vehicle) this.notify('Saia do veículo para trocar de personagem.', 'bad');
      return;
    }
    this.notify(`Agora você é ${this.player.profile.short}.`, 'gold');
  }

  attack() {
    if (!this.started || this.paused || this.talking) return;
    const p = this.player;
    if (p.vehicle) { this.horn(); return; }
    if (!p.profile.inventory.pistol) {
      p.punch(this);
      return;
    }
    if (p.hasWeaponEquipped || p.aiming) p.shoot(this);
    else if (p.attackCooldown <= 0) p.punch(this);
  }

  toggleWeapon() {
    if (!this.player) return;
    if (!this.player.profile.inventory.pistol) { this.notify('Você não tem uma arma. Visite a Armariária Calibre.', 'bad'); return; }
    const on = this.player.toggleWeapon();
    this.notify(on ? 'Arma equipada.' : 'Arma guardada.', 'gold');
  }

  cycleCamera() {
    if (!this.player) return;
    const order = ['chase', 'close', 'orbit'];
    const i = order.indexOf(this.player.inVehicleCamera);
    this.player.inVehicleCamera = order[(i + 1) % order.length];
    if (!this.player.vehicle) {
      this.player.camPitch = this.player.camPitch > 0.7 ? 0.24 : this.player.camPitch + 0.22;
    }
    this.notify(`Câmera: ${this.player.inVehicleCamera.toUpperCase()}`, '');
  }

  horn() {
    if (!this.player.vehicle) return;
    audio.sfx('horn');
    for (const npc of this.npcs.list) {
      if (dist2(npc.x, npc.z, this.player.x, this.player.z) < 22) {
        npc.fleeing = Math.max(npc.fleeing, 1.2);
        npc.state = 'dodge';
        npc.target = { x: npc.x + (npc.x - this.player.x), z: npc.z + (npc.z - this.player.z) };
      }
    }
  }

  toggleLights() {
    const v = this.player.vehicle;
    if (!v) return;
    v.setLights(!v.lightsOn);
    this.notify(v.lightsOn ? 'Faróis ligados.' : 'Faróis desligados.', '');
  }

  // ------------------------------------------------ combat hooks
  onPunch(player) {
    const fx = Math.sin(player.heading), fz = Math.cos(player.heading);
    let hitSomething = false;
    if (this.missions.state === 'active') {
      for (const e of this.missions.enemies) {
        if (e.dead) continue;
        const dx = e.x - player.x, dz = e.z - player.z;
        const d = Math.hypot(dx, dz);
        if (d < 2.8 && (dx * fx + dz * fz) / Math.max(0.001, d) > -0.2) {
          e.hit(20 + player.profile.fitness * 0.16, this);
          hitSomething = true;
        }
      }
    }
    for (const npc of this.npcs.list) {
      const dx = npc.x - player.x, dz = npc.z - player.z;
      const d = Math.hypot(dx, dz);
      if (d < 2.7 && (dx * fx + dz * fz) / Math.max(0.001, d) > 0) {
        npc.reactToAttack(this, player);
        this.police.reportWitness({ x: player.x, z: player.z });
        player.shake = 0.08;
        hitSomething = true;
        break;
      }
    }
    for (const v of this.vehicles) {
      if (dist2(v.x, v.z, player.x, player.z) < 3.2) {
        v.damage = Math.min(1, v.damage + 0.02);
        hitSomething = true;
        break;
      }
    }
    if (hitSomething) player.char.punch();
  }

  onShoot(player) {
    const dir = new THREE.Vector3(-Math.sin(player.camYaw), 0, -Math.cos(player.camYaw)).normalize();
    const origin = new THREE.Vector3(player.x, player.y + 1.28, player.z);
    let target = null, bestD = 1e9;
    if (this.missions.state === 'active') {
      for (const e of this.missions.enemies) {
        if (e.dead) continue;
        const dx = e.x - origin.x, dz = e.z - origin.z;
        const d = Math.hypot(dx, dz);
        const dot = (dx * dir.x + dz * dir.z) / Math.max(0.001, d);
        if (d < 64 && dot > 0.965 && d < bestD) { target = e; bestD = d; }
      }
    }
    for (const n of this.npcs.list) {
      const dx = n.x - origin.x, dz = n.z - origin.z;
      const d = Math.hypot(dx, dz);
      const dot = (dx * dir.x + dz * dir.z) / Math.max(0.001, d);
      if (d < 42 && dot > 0.985 && d < bestD) { target = n; bestD = d; }
    }
    const end = target
      ? new THREE.Vector3(target.x, target.y + 1.1, target.z)
      : new THREE.Vector3(origin.x + dir.x * 60, origin.y, origin.z + dir.z * 60);
    this.spawnTracer(origin.x, origin.y, origin.z, end.x, end.y, end.z, 0xffd27a);
    if (target) {
      if (target.hit) target.hit(34 + player.profile.fitness * 0.1, this);
      else {
        target.reactToAttack(this, player);
        this.police.reportWitness({ x: player.x, z: player.z });
      }
      this.spawnBlood(end.x, end.y, end.z);
    } else {
      this.spawnBlood(end.x, Math.max(groundHeight(end.x, end.z) + 0.1, end.y - 0.8), end.z, 4);
    }
    // shooting in public draws attention
    if (this.police.wanted === 0 && Math.random() < 0.55) {
      this.police.reportWitness({ x: player.x, z: player.z });
    }
  }

  spawnTracer(x1, y1, z1, x2, y2, z2, color = 0xffe08a) {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x1, y1, z1),
      new THREE.Vector3(x2, y2, z2),
    ]);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const line = new THREE.Line(geo, mat);
    line.frustumCulled = false;
    this.engine.scene.add(line);
    this.tracers.push({ line, life: 0.11, maxLife: 0.11 });
  }

  spawnBlood(x, y, z, count = 7) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(rand(0.03, 0.08), 5, 4),
        new THREE.MeshBasicMaterial({ color: pick([0x8a1616, 0xb82020, 0x5e0e0e]), transparent: true, opacity: 0.9, toneMapped: false })
      );
      m.position.set(x, y, z);
      this.engine.scene.add(m);
      this.blood.push({
        mesh: m,
        vel: new THREE.Vector3(rand(-2.4, 2.4), rand(1.5, 4.5), rand(-2.4, 2.4)),
        life: rand(0.5, 1.1),
        maxLife: 1.1,
      });
    }
  }

  onPlayerDown(reason = '') {
    if (this.respawning) return;
    this.respawning = true;
    const lost = Math.min(this.money, Math.round(this.money * 0.1 + 150));
    this.money = Math.max(0, this.money - lost);
    this.police.clearWanted();
    this.input.enabled = false;
    if (this.player.vehicle) this.player.exitVehicle();
    this.input.setDriving(false);
    audio.stopEngine();
    this.notify(reason ? `Você apagou: ${reason}.` : 'Você apagou.', 'bad');
    setTimeout(() => {
      this.player.respawn(this.world.spawn.x, this.world.spawn.z);
      this.player.profile.health = 45;
      this.player.dead = false;
      this.player._camInit = false;
      this.advanceTime(5);
      this.input.enabled = !this.paused;
      this.respawning = false;
      this.notify(`Você acordou na clínica. Perdeu ${formatMoney(lost)}.`, 'bad');
    }, 1400);
  }

  onArrest() {
    if (this.awaitingArrest) return;
    this.awaitingArrest = true;
    const stars = Math.max(1, this.police.wanted);
    const fine = Math.min(this.money, 280 + stars * 240);
    this.money = Math.max(0, this.money - fine);
    if (this.player.vehicle) this.player.exitVehicle();
    this.input.setDriving(false);
    audio.stopEngine();
    this.police.clearWanted();
    this.police.onArrestCooldown = 8;
    this.ui.showArrest(`A polícia fechou o cerco com ${stars} estrela(s) de procurado.`, fine);
    this.ui.pauseGame(true);
    this.input.exitLock();
  }

  finishArrest() {
    if (!this.awaitingArrest) return;
    this.awaitingArrest = false;
    this.ui.hideArrest();
    this.player.respawn(-790, 140);
    this.player.profile.health = Math.max(38, this.player.profile.health);
    this.player.dead = false;
    this.player._camInit = false;
    this.advanceTime(3);
    this.resume();
    this.notify('Você pagou a fiança e saiu da delegacia.', 'bad');
  }

  onCampaignEnd() {
    if (this.ended) return;
    this.ended = true;
    this.missions.ended = true;
    setTimeout(() => {
      this.ui.showEnding();
      this.save(true);
    }, 1800);
  }

  onMissionCompleted(m) {
    if (!m) return;
    this.addMessage('AYLA', `Missão "${m.title}" concluída. A cidade está começando a falar de nós.`);
    if (this.player.profile.inventory.pistol === false && this.missions.index >= 3) {
      this.player.profile.inventory.pistol = true;
      this.player.profile.inventory.ammo = Math.max(12, this.player.profile.inventory.ammo);
      this.player.equipWeapon(true);
      this.notify('Ayla deixou uma pistola na sua mochila. Tecla T para equipar.', 'gold');
    }
    this.save(true);
  }

  onMissionFailed() {
    this.notify('Missão reiniciada. Volte ao marcador quando quiser tentar de novo.', 'bad');
  }

  stolenVehicle(v) {
    v.stolen = true;
    this.notify('Veículo levado. Espero que ninguém tenha visto.', 'bad');
    if (Math.random() < 0.28) this.police.reportWitness({ x: this.player.x, z: this.player.z });
  }

  spawnVehicleNear(type, x, z) {
    if (groundHeight(x, z) < WATER_LEVEL + 0.1) {
      x = this.player.x + rand(-8, 8);
      z = this.player.z + rand(-8, 8);
    }
    const v = new Vehicle(this.engine.scene, type, x, z, rand(0, Math.PI * 2));
    v.owned = true;
    v.name = type.toUpperCase();
    this.vehicles.push(v);
    return v;
  }

  addMoney(v) {
    this.money = Math.max(0, this.money + v);
    if (v > 0) audio.sfx('cash');
  }

  statsChanged() {}

  notify(text, kind = '') { this.ui.notify(text, kind); }
  showMissionBanner(title, sub) { this.ui.showMissionBanner(title, sub); }

  addMessage(from, text) {
    this.messages.unshift({ from, text, unread: true, at: Date.now() });
    if (this.messages.length > 30) this.messages.length = 30;
  }

  randomAylaLine() {
    return pick([
      'Tem um serviço novo esperando. Passa no apartamento quando puder.',
      'A cidade tá nervosa hoje. Mantém a cabeça baixa.',
      'Ouvi dizer que o porto está pagando bem por entregas rápidas.',
      'Não esquece de comer e beber água, Diego. Herói faminto morre cedo.',
      'Se a polícia te parar, não inventa. Só acelera.',
    ]);
  }

  startDialogue(npc, text, auto = false) {
    if (this.talking || this.paused) return;
    this.talking = true;
    this.input.enabled = false;
    this.input.exitLock();

    const open = (message, first) => {
      const choices = [];
      if (first) {
        for (const o of npc.dialogueOptions(this, this.player)) {
          choices.push({
            text: o.text,
            cb: () => {
              const reply = npc.respond(this, this.player, o.action);
              if (o.action === 'bye') {
                this.ui.showDialogue(npc.name, reply, [{ text: 'Encerrar conversa', cb: () => this.endDialogue() }], npc.name[0]);
              } else {
                open(reply, false);
              }
            },
          });
        }
      } else {
        choices.push({ text: 'Mais alguma coisa?', cb: () => open(npc.respond(this, this.player, 'smalltalk'), false) });
        choices.push({ text: 'Até mais.', cb: () => this.endDialogue() });
      }
      this.ui.showDialogue(npc.name, message, choices, npc.name[0]);
    };

    if (auto) {
      this.ui.showDialogue(npc.name, text, [
        { text: 'Conversar', cb: () => open(text, true) },
        { text: 'Seguir em frente', cb: () => this.endDialogue() },
      ], npc.name[0]);
    } else {
      open(text, true);
    }
  }

  npcOpeningLine(npc) {
    if (this.police.wanted >= 2) return 'Você tá com a polícia atrás. Não fala comigo, por favor.';
    if (npc.relationship > 20) return `Ei, ${this.player.profile.short}. De novo por aqui?`;
    return pick([
      'Boa noite. Tudo tranquilo?',
      'Precisa de alguma coisa?',
      'Essa cidade não dorme, né?',
      'Cuidado com quem você anda por aqui.',
    ]);
  }

  endDialogue() {
    this.talking = false;
    this.ui.hideDialogue();
    if (!this.paused) this.input.enabled = true;
  }

  queueDialogue(name, lines, onDone = null, auto = true) {
    if (!lines) return;
    let normalized;
    if (typeof lines === 'string') normalized = [{ name: name || '', text: lines, duration: 4200 }];
    else if (Array.isArray(lines)) {
      normalized = lines.map((l) => {
        if (typeof l === 'string') return { name: name || '', text: l, duration: 4200 };
        return { name: l.name ?? name ?? '', text: l.text ?? '', duration: l.duration ?? 4200 };
      });
    } else normalized = [{ name: name || '', text: String(lines), duration: 4200 }];
    this.talking = true;
    this.input.enabled = false;
    this.input.exitLock();
    this.ui.queueScripted(normalized, () => {
      this.talking = false;
      if (!this.paused) this.input.enabled = true;
      onDone?.();
    }, auto);
  }

  // ------------------------------------------------ services
  useService(it) {
    const kind = it.kind;
    const player = this.player;
    const p = player.profile;
    switch (kind) {
      case 'home':
      case 'sleep': {
        this.ui.openService('CASA SEGURA', 'Recupere as energias e salve o jogo', [
          {
            name: 'Dormir até as 07:00', desc: 'Restaura vida, energia e resistência.',
            action: 'Dormir',
            onSelect: () => {
              player.rest(9);
              this.advanceToMorning();
              this.ui.closeService();
              this.notify('Você dormiu. A cidade acordou com você.', 'gold');
            },
          },
          {
            name: 'Salvar progresso', desc: 'Grava dinheiro, missões, roupas e localização.',
            action: 'Salvar', onSelect: () => this.save(),
          },
          {
            name: 'Depositar toda a carteira no banco', desc: 'Protege seu dinheiro.',
            action: 'Depositar',
            onSelect: () => {
              if (this.money <= 0) { this.notify('Sua carteira está vazia.', 'bad'); return; }
              this.bank += this.money;
              this.notify(`${formatMoney(this.money)} depositados.`, 'gold');
              this.money = 0;
            },
          },
          {
            name: 'Trocar protagonista', desc: `Agora: ${p.short}.`,
            action: 'Trocar',
            onSelect: () => {
              if (this.player.switchCharacter(this)) this.notify(`Agora você é ${this.player.profile.short}.`, 'gold');
              else this.notify('Não é possível trocar agora.', 'bad');
            },
          },
        ], this);
        break;
      }
      case 'market': {
        this.ui.openService('MERCADO SOL', 'Mantimentos para a rua', [
          this.buyItem('Sanduíche', 25, () => { player.addNutrient(26, 2, 10); this.notify('Você comeu um sanduíche.', 'gold'); }, 'Fome +26'),
          this.buyItem('Água gelada', 12, () => { player.addNutrient(1, 30, 4); this.notify('Sede +30', 'gold'); }, 'Sede +30'),
          this.buyItem('Refrigerante energético', 32, () => { player.addNutrient(4, 12, 28); this.notify('Energia +28', 'gold'); }, 'Energia +28'),
          this.buyItem('Kit médico', 80, () => { player.heal(45); this.notify('Vida +45', 'gold'); }, 'Vida +45'),
          this.buyItem('Cantil para viagem', 45, () => { p.inventory.water += 1; this.notify('Cantil guardado.', 'gold'); }, 'Item de inventário'),
        ], this);
        break;
      }
      case 'food': {
        this.ui.openService(it.label || 'RESTAURANTE', 'Comida quente e conversa fiada', [
          this.buyItem('Prato do dia', 34, () => { player.addNutrient(42, 10, 16); this.notify('Refeição completa. Fome +42.', 'gold'); }, 'Fome +42'),
          this.buyItem('Café forte', 9, () => { player.addNutrient(2, 6, 18); this.notify('Energia +18.', 'gold'); }, 'Energia +18'),
          this.buyItem('Sobremesa da casa', 18, () => { player.addNutrient(14, 2, 6); this.notify('Doce demais. Valeu a pena.', 'gold'); }, 'Fome +14'),
        ], this);
        break;
      }
      case 'clothes': {
        const items = CLOTH_SETS.map((set) => ({
          name: set.name,
          desc: 'Muda a aparência do protagonista atual.',
          price: 180,
          onSelect: () => {
            if (this.money < 180) return;
            this.money -= 180;
            p.clothes.shirt = set.shirt;
            p.clothes.pants = set.pants;
            p.clothes.shoes = set.shoes;
            p.clothes.accent = set.accent;
            player.applyProfiles();
            this.notify(`Novo visual: ${set.name}.`, 'gold');
            audio.sfx('pickup');
          },
        }));
        items.push({
          name: p.clothes.tattoo ? 'Remover tatuagem' : 'Fazer tatuagem',
          desc: 'Um detalhe a mais no braço.',
          price: 260,
          onSelect: () => {
            if (this.money < 260) return;
            this.money -= 260;
            p.clothes.tattoo = !p.clothes.tattoo;
            player.applyProfiles();
            this.notify(p.clothes.tattoo ? 'Tatuagem feita.' : 'Tatuagem removida.', 'gold');
          },
        });
        this.ui.openService('AYLA MODAS', 'Estilo para sobreviver na cidade', items, this);
        break;
      }
      case 'barber': {
        this.ui.openService('BARBEARIA DOM', 'Corte, barba e fofoca', [
          this.buyItem('Corte de cabelo', 60, () => {
            p.clothes.hairColor = pick([0x1c1410, 0x2a1c12, 0x4a2e1a, 0x0e0e10]);
            player.applyProfiles();
            this.notify('Corte novo, mesma vida.', 'gold');
          }, 'Muda a cor do cabelo'),
          this.buyItem('Barba ou maquiagem', 40, () => {
            if (p.gender === 'male') p.clothes.beard = !p.clothes.beard;
            else p.clothes.accent = pick(CLOTH_SETS).accent;
            player.applyProfiles();
            this.notify('Visual atualizado.', 'gold');
          }, 'Muda o rosto'),
        ], this);
        break;
      }
      case 'gym': {
        this.ui.openService('FERRO & FÚRIA', 'Suor hoje, resistência amanhã', [
          this.buyItem('Treino completo', 40, () => {
            p.fitness = clamp(p.fitness + 2, 0, 100);
            p.stamina = clamp(p.stamina + 25, 0, 100);
            p.energy = clamp(p.energy - 12, 0, 100);
            player.heal(6);
            this.advanceTime(1);
            this.notify('Treino concluído. Condicionamento +2.', 'gold');
          }, 'Fitness +2, resistência +25'),
          this.buyItem('Aula de boxe', 70, () => {
            p.fitness = clamp(p.fitness + 3, 0, 100);
            player.heal(10);
            this.advanceTime(1);
            this.notify('Você aprendeu a bater mais forte.', 'gold');
          }, 'Fitness +3'),
        ], this);
        break;
      }
      case 'hospital': {
        this.ui.openService('CLÍNICA LEONORA', 'Sem perguntas, sem polícia', [
          this.buyItem('Tratamento completo', 150, () => {
            player.heal(100);
            p.stamina = 100;
            this.advanceTime(2);
            this.notify('Você está inteiro de novo.', 'gold');
            this.ui.closeService();
          }, 'Restaura toda a vida'),
          this.buyItem('Analgésico', 35, () => { player.heal(25); this.notify('Vida +25.', 'gold'); }, 'Vida +25'),
        ], this);
        break;
      }
      case 'police': {
        const wanted = this.police.wanted;
        this.ui.openService('12º DISTRITO', 'A lei de Leonora', [
          {
            name: 'Pagar fiança', desc: wanted > 0 ? `Encerra ${wanted} estrela(s) de procurado.` : 'Você não é procurado.',
            price: wanted > 0 ? 360 * wanted : 0,
            disabled: wanted === 0,
            onSelect: () => {
              const cost = 360 * wanted;
              if (this.money < cost) { this.notify('Dinheiro insuficiente para a fiança.', 'bad'); return; }
              this.money -= cost;
              this.police.clearWanted();
              this.notify('Fiança paga. Ficha limpa por enquanto.', 'gold');
              this.ui.closeService();
            },
          },
          {
            name: 'Consultar antecedentes', desc: `Procurado: ${wanted} estrela(s) · Calor: ${Math.round(this.police.heat)}%`,
            action: 'Consultar', onSelect: () => this.notify(`Procurado: ${wanted} estrela(s).`, wanted ? 'bad' : 'gold'),
          },
        ], this);
        break;
      }
      case 'garage': {
        const v = player.vehicle || this.vehicles.find((x) => dist2(x.x, x.z, player.x, player.z) < 9);
        this.ui.openService('OFICINA TURBO NORTE', 'Conserto, combustível e velocidade', [
          {
            name: 'Reparar e abastecer', desc: v ? `${v.name || v.type} · dano ${Math.round(v.damage * 100)}%` : 'Nenhum veículo por perto.',
            price: 120, disabled: !v,
            onSelect: () => {
              if (!v) return;
              v.repair();
              this.notify('Veículo reparado e tanque cheio.', 'gold');
            },
          },
          {
            name: 'Comprar tuner de rua', desc: 'Um carro rápido e discreto.',
            price: 900,
            onSelect: () => {
              if (this.money < 900) return;
              this.money -= 900;
              this.spawnVehicleNear('tuner', player.x + 12, player.z + 10);
              this.notify('O tuner está lá fora. Sem arranhões.', 'gold');
            },
          },
          {
            name: 'Comprar moto', desc: 'Ágil no trânsito, frágil na batida.',
            price: 600,
            onSelect: () => {
              if (this.money < 600) return;
              this.money -= 600;
              this.spawnVehicleNear('bike', player.x + 8, player.z + 8);
              this.notify('Moto entregue na porta.', 'gold');
            },
          },
        ], this);
        break;
      }
      case 'gunshop': {
        this.ui.openService('ARMARIA CALIBRE', 'Proteção pessoal, sem recibo', [
          {
            name: p.inventory.pistol ? 'Pistola já adquirida' : 'Comprar pistola 9mm',
            desc: 'Marca registrada em outro nome.',
            price: p.inventory.pistol ? 0 : 650,
            disabled: p.inventory.pistol,
            onSelect: () => {
              p.inventory.pistol = true;
              p.inventory.ammo = Math.max(p.inventory.ammo, 18);
              player.equipWeapon(true);
              this.notify('Pistola equipada. Tecla T para guardar ou sacar.', 'gold');
            },
          },
          this.buyItem('Munição (18)', 120, () => {
            p.inventory.ammo = Math.min(48, p.inventory.ammo + 18);
            this.notify('Munição comprada.', 'gold');
          }, 'Munição +18'),
          this.buyItem('Colete improvisado', 280, () => {
            p.health = 100;
            this.notify('O colete ajudou. Vida restaurada.', 'gold');
          }, 'Vida cheia'),
        ], this);
        break;
      }
      case 'casino': {
        this.ui.openService('CASINO REI DO SUL', 'A casa sempre ganha... quase sempre', [
          {
            name: 'Apostar $500 na mesa', desc: 'Chance de levar $1.200 a $2.400.',
            price: 500, disabled: this.money < 500,
            onSelect: () => {
              this.money -= 500;
              this.ui.closeService();
              setTimeout(() => {
                if (Math.random() < 0.46) {
                  const win = 1200 + Math.floor(Math.random() * 1200);
                  this.money += win;
                  this.notify(`Você ganhou ${formatMoney(win)}!`, 'gold');
                  audio.sfx('success');
                  this.police.heat = Math.min(100, this.police.heat + 6);
                } else {
                  this.notify('A banca levou sua aposta. Azar no jogo, sorte na rua.', 'bad');
                }
              }, 900);
            },
          },
          {
            name: 'Só observar a mesa', desc: 'Ouvir conversas e procurar alvos.',
            action: 'Observar',
            onSelect: () => this.notify('Você ouve alguém falando de um carregamento no porto.', ''),
          },
        ], this);
        break;
      }
      case 'club': {
        this.ui.openService('CLUBE VELVET', 'Luz baixa, música alta', [
          this.buyItem('Entrada + bebida', 60, () => {
            player.addNutrient(4, 8, 20);
            player.danceTimer = 7;
            this.notify('Você dançou até esquecer os problemas.', 'gold');
          }, 'Energia +20, dança'),
          this.buyItem('Rodada para a casa', 180, () => {
            p.fitness = clamp(p.fitness + 1, 0, 100);
            this.notify('Todo mundo gostou de você. Por enquanto.', 'gold');
            for (const n of this.npcs.list.slice(0, 5)) n.relationship = clamp(n.relationship + 6, -100, 100);
          }, 'NPCs +relação'),
        ], this);
        break;
      }
      case 'bar': {
        this.ui.openService(it.label || 'BAR DO PORTO', 'Bebida gelada e informação quente', [
          this.buyItem('Cerveja', 14, () => { player.addNutrient(3, 6, 12); this.notify('Cerveja gelada. Sede +6.', 'gold'); }, 'Energia +12'),
          this.buyItem('Dose de uísque', 30, () => { player.addNutrient(0, 2, 18); p.health = clamp(p.health - 2, 1, 100); this.notify('Coragem líquida.', 'gold'); }, 'Energia +18'),
          this.buyItem('Ouvir a conversa do balcão', 20, () => {
            this.notify(pick([
              'Dizem que o Armazém 9 recebe caminhão toda madrugada.',
              'O Rei do Sul comprou metade do cais. Ninguém sabe com quê.',
              'Tem um pacote enterrado perto da caverna de Kalaga.',
            ]), '');
            this.addMessage('FONTE ANÔNIMA', 'Informação comprada no balcão do bar.');
          }, 'Nova pista'),
        ], this);
        break;
      }
      case 'marina': {
        this.ui.openService('MARINA CORAL', 'O mar é a estrada mais rápida', [
          {
            name: 'Alugar lancha', desc: 'Uma lancha esperando no píer.',
            price: 320,
            onSelect: () => {
              if (this.money < 320) return;
              this.money -= 320;
              const spot = this.findWaterNear(80, 850);
              this.spawnVehicleNear('boat', spot.x, spot.z);
              this.notify('Lancha atracada no píer leste.', 'gold');
              this.ui.closeService();
            },
          },
          {
            name: 'Alugar jet ski', desc: 'Rápido, radical e molhado.',
            price: 180,
            onSelect: () => {
              if (this.money < 180) return;
              this.money -= 180;
              const spot = this.findWaterNear(80, 850);
              this.spawnVehicleNear('jet', spot.x, spot.z);
              this.notify('Jet ski pronto na água.', 'gold');
              this.ui.closeService();
            },
          },
        ], this);
        break;
      }
      case 'warehouse': {
        this.ui.openService('ARMAZÉM 9', 'O coração logístico do porto', [
          {
            name: 'Procurar carga esquecida', desc: 'Talvez sobre algo útil.',
            action: 'Procurar',
            onSelect: () => {
              if (Math.random() < 0.5) {
                const cash = 180 + Math.floor(Math.random() * 420);
                this.money += cash;
                this.notify(`Você achou ${formatMoney(cash)} entre as caixas.`, 'gold');
                audio.sfx('cash');
              } else {
                this.notify('Nada além de ferrugem e papelão molhado.', '');
              }
            },
          },
          {
            name: 'Subornar o vigia', desc: 'Menos olhos na próxima entrega.',
            price: 250,
            onSelect: () => {
              this.police.heat = Math.max(0, this.police.heat - 25);
              this.notify('O vigia vai olhar para o outro lado.', 'gold');
            },
          },
        ], this);
        break;
      }
      case 'fishing': {
        if (!p.inventory.rod) {
          this.ui.openService('PESCA', 'Você precisa de uma vara', [
            this.buyItem('Comprar vara de pesca', 120, () => {
              p.inventory.rod = true;
              this.notify('Vara comprada. Volte e tente a sorte.', 'gold');
            }, 'Desbloqueia a pesca'),
          ], this);
        } else {
          this.ui.openService('PESCA', 'Paciência, sol e sorte', [
            {
              name: 'Lançar a linha', desc: `Peixes na mochila: ${p.inventory.fish}.`,
              action: 'Pescar',
              onSelect: () => {
                this.advanceTime(0.5);
                const roll = Math.random();
                if (roll < 0.55) {
                  const size = 1 + Math.floor(Math.random() * 3);
                  p.inventory.fish += size;
                  const cash = 70 * size + Math.floor(Math.random() * 60);
                  this.money += cash;
                  this.notify(`Você pescou ${size} peixe(s) e vendeu por ${formatMoney(cash)}.`, 'gold');
                  audio.sfx('pickup');
                } else if (roll < 0.68) {
                  this.notify('Você fisgou uma bota velha. Clássico.', '');
                } else {
                  this.notify('Nada mordeu. O mar está de mau humor.', '');
                }
              },
            },
            {
              name: 'Vender estoque de peixes', desc: `${p.inventory.fish} peixe(s) na mochila.`,
              action: 'Vender', disabled: p.inventory.fish <= 0,
              onSelect: () => {
                const cash = p.inventory.fish * 90;
                this.money += cash;
                this.notify(`${p.inventory.fish} peixe(s) vendidos por ${formatMoney(cash)}.`, 'gold');
                p.inventory.fish = 0;
              },
            },
          ], this);
        }
        break;
      }
      case 'explore': {
        const key = `${kind}:${it.x}:${it.z}`;
        if (this.explored.has(key)) {
          this.notify('Você já explorou este lugar.', '');
          return;
        }
        this.explored.add(key);
        const reward = it.reward || 250;
        this.money += reward;
        this.advanceTime(0.6);
        this.notify(it.story || 'Você explorou o local e encontrou algo útil.', 'gold');
        this.notify(`Recompensa: ${formatMoney(reward)}`, 'gold');
        audio.sfx('success');
        this.save(true);
        break;
      }
      case 'race': {
        this.startStreetRace();
        break;
      }
      case 'beach': {
        this.ui.openService('PRAIA DE VICE CITY', 'Aula de surfe com o instrutor local', [
          this.buyItem('Aula de surfe', 50, () => {
            p.stamina = 100;
            p.fitness = clamp(p.fitness + 2, 0, 100);
            player.addNutrient(0, 4, -8);
            this.advanceTime(1.5);
            this.notify('Você pegou uma onda e sobreviveu. Resistência cheia.', 'gold');
          }, 'Resistência cheia, fitness +2'),
        ], this);
        break;
      }
      case 'hangar': {
        this.ui.openService('HANGAR', 'Asas para quem tem pressa', [
          {
            name: 'Alugar avião', desc: 'Deixe no aeroporto quando terminar.',
            price: 800,
            onSelect: () => {
              if (this.money < 800) return;
              this.money -= 800;
              this.spawnVehicleNear('plane', -640, -390);
              this.notify('Avião liberado na pista.', 'gold');
              this.ui.closeService();
            },
          },
        ], this);
        break;
      }
      default:
        this.notify(`${it.label || 'Local'}: serviço disponível em breve.`, '');
        break;
    }
  }

  buyItem(name, price, cb, desc = '') {
    return {
      name, desc, price,
      onSelect: () => {
        if (this.money < price) { this.notify('Dinheiro insuficiente.', 'bad'); return; }
        this.money -= price;
        cb();
        audio.sfx('pickup');
      },
    };
  }

  findWaterNear(x, z) {
    for (let r = 0; r < 300; r += 12) {
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
        const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
        if (groundHeight(px, pz) < WATER_LEVEL - 0.5) return { x: px, z: pz };
      }
    }
    return { x, z };
  }

  // ------------------------------------------------ street race
  startStreetRace() {
    if (this.race) { this.notify('Você já está em uma corrida.', 'bad'); return; }
    const nodes = this.world.city?.nodes || [];
    if (!nodes.length) return;
    const points = [];
    const used = new Set();
    while (points.length < 5 && used.size < nodes.length) {
      const n = pick(nodes);
      if (used.has(n.id)) continue;
      used.add(n.id);
      points.push({ x: n.x, z: n.z });
    }
    const rings = points.map((p) => {
      const mesh = new THREE.Mesh(
        new THREE.RingGeometry(3.4, 4.5, 26),
        new THREE.MeshBasicMaterial({ color: 0xffc861, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(p.x, groundHeight(p.x, p.z) + 0.35, p.z);
      this.engine.scene.add(mesh);
      return mesh;
    });
    this.race = { points, rings, index: 0, time: 0, limit: 110 };
    this.notify('CORRIDA DE RUA: 5 checkpoints em 110 segundos. Vai!', 'gold');
    this.ui.showMissionBanner('CORRIDA DE RUA', 'Passe por todos os checkpoints');
    audio.sfx('ui');
  }

  updateRace(dt) {
    if (!this.race) return;
    const race = this.race;
    race.time += dt;
    const p = this.player;
    const cp = race.points[race.index];
    if (!cp) { this.endStreetRace(true); return; }
    const ring = race.rings[race.index];
    if (ring) {
      ring.rotation.z += dt * 1.4;
      ring.material.opacity = 0.55 + Math.sin(race.time * 4) * 0.18;
    }
    if (dist2(p.x, p.z, cp.x, cp.z) < 7) {
      audio.sfx('pickup');
      race.index++;
      if (race.index >= race.points.length) this.endStreetRace(true);
      else this.notify(`Checkpoint ${race.index}/${race.points.length}`, 'gold');
    } else if (race.time > race.limit) {
      this.endStreetRace(false);
    }
  }

  endStreetRace(won) {
    if (!this.race) return;
    for (const r of this.race.rings) {
      this.engine.scene.remove(r);
      r.geometry.dispose();
      r.material.dispose();
    }
    if (won) {
      const prize = 1500;
      this.money += prize;
      this.notify(`Corrida vencida! Prêmio: ${formatMoney(prize)}`, 'gold');
      this.ui.showMissionBanner('CORRIDA VENCIDA', `+ ${formatMoney(prize)}`);
      audio.sfx('success');
    } else {
      this.notify('Tempo esgotado. A rua cobra caro.', 'bad');
    }
    this.race = null;
  }

  // ------------------------------------------------ time helpers
  advanceTime(hours) {
    this.timeOfDay += hours;
    while (this.timeOfDay >= 24) { this.timeOfDay -= 24; this.day++; }
  }

  advanceToMorning() {
    if (this.timeOfDay >= 7) this.day++;
    this.timeOfDay = 7;
  }

  // ------------------------------------------------ traffic
  resetVehicles() {
    for (const v of this.vehicles) v.dispose();
    this.vehicles.length = 0;
    this.trafficVehicles.length = 0;
    const list = spawnVehicles(this.engine.scene, this.world.vehicleSpawns, this.quality);
    this.vehicles.push(...list);
  }

  assignTraffic() {
    const target = this.quality === 'low' ? 6 : this.quality === 'medium' ? 10 : this.quality === 'ultra' ? 22 : 16;
    const nodes = this.world.city?.nodes || [];
    if (!nodes.length) return;
    let count = 0;
    const allowed = ['sedan', 'hatch', 'taxi', 'suv', 'pickup', 'bike'];
    for (const v of this.vehicles) {
      if (count >= target) break;
      if (v.ai || v.owned || v.isPolice) continue;
      if (!allowed.includes(v.type)) continue;
      if (v.x < CITY.x0 - 60 || v.x > CITY.x1 + 60 || v.z < CITY.z0 - 60 || v.z > CITY.z1 + 60) continue;
      let best = null, bd = 1e9;
      for (const n of nodes) {
        const d = dist2(v.x, v.z, n.x, n.z);
        if (d < bd) { bd = d; best = n; }
      }
      if (!best) continue;
      const next = pick(best.n)?.node || pick(nodes);
      v.setAI(best, next);
      this.trafficVehicles.push(v);
      count++;
    }
    // keep a few roaming cars in the list even after entering one
    this.trafficTarget = target;
  }

  // ------------------------------------------------ seed data
  seedMessages() {
    this.messages = [
      { from: 'AYLA', text: 'Chegou bem? O apartamento 3B está aberto. Tem um carro esperando na oficina.', unread: true, at: Date.now() - 60000 },
      { from: 'BANCO LEONORA', text: 'Bem-vindo ao Banco Leonora. Seu saldo inicial é de $1.200.', unread: false, at: Date.now() - 120000 },
      { from: 'DESCONHECIDO', text: 'Se você está lendo isso, já sabe demais. Boa sorte na cidade.', unread: true, at: Date.now() - 180000 },
    ];
  }

  seedSocial() {
    this.social = [
      { user: 'vicecity.daily', tag: '#ViceCity', text: 'Pôr do sol na praia de Leonora. A cidade nunca pareceu tão calma.' },
      { user: 'porto.gellhorn', tag: '#Porto', text: 'Greve no cais pelo terceiro dia. Ninguém sabe quem está pagando.' },
      { user: 'kalaga.trails', tag: '#MountKalaga', text: 'Trilha da cachoeira liberada. Levem água e não se percam.' },
      { user: 'ambrosia.usina', tag: '#Ambrosia', text: 'Turno da noite cancelado de novo. Metade da cidade sem salário.' },
      { user: 'leo.motors', tag: '#Turbo', text: 'Tuner azul visto perto da Oficina Turbo Norte. Motor cantando.' },
    ];
  }
}

function detectQuality() {
  const coarse = window.matchMedia?.('(pointer: coarse)')?.matches || ('ontouchstart' in window);
  const mem = navigator.deviceMemory || 8;
  const cores = navigator.hardwareConcurrency || 8;
  if (coarse || mem <= 4) return 'low';
  if (cores <= 4) return 'medium';
  return 'high';
}

window.addEventListener('DOMContentLoaded', () => {
  try {
    window.__leonora = new Game();
  } catch (err) {
    console.error(err);
    const note = document.getElementById('load-note');
    if (note) note.textContent = 'Falha ao iniciar: ' + (err?.message || err);
  }
});
