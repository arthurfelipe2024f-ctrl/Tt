import * as THREE from 'three';
import { Character } from '../entities/character.js';
import { groundHeight, CITY, WATER_LEVEL, ISLANDS } from '../world/terrain.js';
import { clamp, damp, dampAngle, angleDiff, rand, pick, dist2 } from '../core/utils.js';
import { audio } from '../core/audio.js';

const THUG_OUTFITS = [
  { shirt: 0x2a2a2e, pants: 0x1a1c20, shoes: 0x101214 },
  { shirt: 0x6a2f2a, pants: 0x24242a, shoes: 0x101214 },
  { shirt: 0x2f3a2a, pants: 0x22242a, shoes: 0x101214 },
];

export class Enemy {
  constructor(scene, world, x, z, opts = {}) {
    this.scene = scene;
    this.world = world;
    this.char = new Character({ gender: Math.random() < 0.15 ? 'female' : 'male', ...pick(THUG_OUTFITS), hairStyle: 'short', beard: false });
    this.char.equipWeapon(opts.armed !== false);
    this.char.root.traverse((m) => { if (m.isMesh) m.castShadow = false; });
    scene.add(this.char.root);
    this.x = x; this.z = z;
    this.y = groundHeight(x, z);
    this.heading = rand(0, Math.PI * 2);
    this.health = opts.health ?? 70;
    this.maxHealth = this.health;
    this.speed = 0;
    this.shootCD = rand(0.8, 2.2);
    this.dead = false;
    this.deadTimer = 0;
    this.armed = opts.armed !== false;
    this.name = opts.name || pick(['Capanga', 'Segurança', 'Batedor', 'Motoca']);
    this.hitFlash = 0;
    this.char.root.position.set(x, this.y, z);
  }

  hit(amount, game) {
    if (this.dead) return;
    this.health -= amount;
    this.hitFlash = 0.15;
    audio.sfx('hit');
    game.spawnBlood(this.x, this.y + 1.2, this.z);
    if (this.health <= 0) {
      this.dead = true;
      this.char.update(0.1, { state: 'dead' });
      game.notify(`${this.name} foi neutralizado.`, 'gold');
      game.missions.onKill(this, game);
      setTimeout(() => this.dispose(), 9000);
    }
  }

  update(dt, game) {
    if (this.dead) {
      this.deadTimer += dt;
      this.char.update(dt, { state: 'dead' });
      this.char.root.position.set(this.x, this.y, this.z);
      return;
    }
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    this.shootCD -= dt;
    const player = game.player;
    const pd = dist2(this.x, this.z, player.x, player.z);
    if (pd > 3.4) {
      const target = Math.atan2(player.x - this.x, player.z - this.z);
      this.heading = dampAngle(this.heading, target, 7, dt);
      const sp = this.armed && pd < 18 ? 2.2 : 4.2;
      this.speed = damp(this.speed, sp, 5, dt);
      this.x += Math.sin(this.heading) * this.speed * dt;
      this.z += Math.cos(this.heading) * this.speed * dt;
      const res = this.world.resolveCollision(this.x, this.z, 0.34);
      this.x = res.x; this.z = res.z;
      this.y = groundHeight(this.x, this.z);
      this.char.update(dt, { state: 'run', speedNorm: 0.8, aim: this.armed && pd < 24 });
    } else {
      this.speed = damp(this.speed, 0, 8, dt);
      this.char.update(dt, { state: 'idle', aim: this.armed });
      if (this.shootCD <= 0) {
        this.shootCD = rand(1.1, 2.4);
        if (this.armed) {
          audio.sfx('shot');
          game.spawnTracer(this.x, this.y + 1.25, this.z, player.x, player.y + 1.2, player.z, 0xffb46a);
          if (Math.random() < 0.5) player.takeDamage(rand(4, 10), game, 'tiro de capanga');
        } else {
          audio.sfx('punch');
          player.takeDamage(rand(3, 7), game, 'briga');
        }
      }
    }
    this.char.root.position.set(this.x, this.y, this.z);
    this.char.root.rotation.y = this.heading;
    if (this.hitFlash > 0) {
      this.char.materials.shirt.emissive?.setHex?.(0x552222);
    } else {
      this.char.materials.shirt.emissive?.setHex?.(0x000000);
    }
  }

  dispose() {
    this.scene.remove(this.char.root);
    this.char.dispose?.();
  }
}

const MISSIONS = [
  {
    id: 'arrival', title: 'CHEGADA', sub: 'UM NOVO COMEÇO',
    intro: ['Ayla: Diego. Você finalmente chegou.', 'Diego: O voo atrasou. E o dinheiro acabou.', 'Ayla: Então vamos arrumar os dois. Tem trabalho na oficina.'],
    steps: [
      { type: 'goto', x: -400, z: 316, r: 6, label: 'Vá até o apartamento 3B' },
      { type: 'talk', name: 'AYLA', lines: ['A cidade mudou desde que você foi embora.', 'Tem gente grande mexendo com o porto. E a gente vai entrar no jogo.', 'Primeiro, um serviço simples. O Turco tem um carro esperando na oficina.'], next: true },
      { type: 'goto', x: -1000, z: 12, r: 7, label: 'Vá até a Oficina Turbo Norte' },
      { type: 'talk', name: 'TURCO', lines: ['Esse tuner azul é seu por uma noite.', 'Leva ele pro porto e volta inteiro. Nada de polícia.', 'Uma batida e o negócio acaba.'], next: true },
    ],
    reward: 350,
  },
  {
    id: 'firstjob', title: 'O PRIMEIRO SERVIÇO', sub: 'CARRO POR ENCOMENDA',
    intro: ['Ayla: Nada de adrenalina, Diego. Só dirigir.'],
    steps: [
      { type: 'deliver', vehicle: 'tuner', x: -300, z: 570, r: 10, label: 'Entregue o tuner no cais do porto' },
      { type: 'talk', name: 'TURCO', lines: ['Perfeito. O cliente vai gostar.', 'Fica esperto: a cidade tá cheia de olhos. Aqui está sua parte.'], next: true },
    ],
    reward: 1200,
  },
  {
    id: 'debt', title: 'DÍVIDA ANTIGA', sub: 'PORT GELLHORN',
    intro: ['Ayla: O Turco quer que você cobre uma dívida em Port Gellhorn.', 'Diego: Cobrança? Eu não sou capanga.', 'Ayla: Hoje você é.'],
    steps: [
      { type: 'goto', x: 950, z: 316, r: 8, label: 'Vá ao Bar do Porto' },
      { type: 'talk', name: 'BARMAN', lines: ['O pessoal que te deve tá nos fundos.', 'Eles não vão entregar o dinheiro de bom grado.', 'Toma cuidado: são três.'], next: true },
      { type: 'eliminate', count: 3, x: 970, z: 285, r: 16, label: 'Neutralize os três capangas' },
      { type: 'goto', x: 950, z: 310, r: 7, label: 'Volte ao bar e pegue a carteira' },
      { type: 'interact', label: 'Pegar a carteira', x: 950, z: 306, r: 4 },
    ],
    reward: 1800, wanted: 1,
  },
  {
    id: 'keysrun', title: 'ROTA DO CORAL', sub: 'LEONIDA KEYS',
    intro: ['Ayla: Um cliente nas Keys pagou adiantado por um barco.', 'Diego: E o barco é de quem?', 'Ayla: Agora é nosso.'],
    steps: [
      { type: 'goto', x: 80, z: 828, r: 8, label: 'Vá à Marina Coral' },
      { type: 'talk', name: 'MARINA', lines: ['O barco tá atracado no píer oeste da cidade.', 'Segue a costa e não entra na área da guarda.', 'O cliente espera na Ilha Sereia.'], next: true },
      { type: 'deliver', vehicle: 'boat', x: 350, z: 970, r: 18, label: 'Leve o barco até a Ilha Sereia' },
      { type: 'talk', name: 'CLIENTE', lines: ['Bonito barco. Rápido também?', 'Aqui está o combinado. E um extra pra você esquecer meu nome.'], next: true },
    ],
    reward: 2200, boat: true,
  },
  {
    id: 'swamp', title: 'O PACOTE DO PÂNTANO', sub: 'GRASSRIVERS',
    intro: ['Ayla: Apareceu um pacote no pântano. Não pergunte de quem.', 'Diego: Eu sempre pergunto.', 'Ayla: É por isso que você se mete em problema.'],
    steps: [
      { type: 'goto', x: -1030, z: -520, r: 12, label: 'Entre no pântano de Grassrivers' },
      { type: 'interact', label: 'Abrir a caixa enferrujada', x: -1030, z: -520, r: 6 },
      { type: 'escape', stars: 2, label: 'Fuja da área e despiste a polícia' },
      { type: 'goto', x: -400, z: 316, r: 7, label: 'Volte ao apartamento 3B' },
      { type: 'talk', name: 'AYLA', lines: ['Você tá com cara de quem viu jacaré de perto.', 'O pacote vale mais que o combinado. Bom trabalho.'], next: true },
    ],
    reward: 2800, wanted: 1,
  },
  {
    id: 'casino', title: 'NOITE DE SORTE', sub: 'VICE CITY',
    intro: ['Ayla: Tem uma mesa no Casino Rei do Sul esperando por nós.', 'Diego: Eu não sei jogar.', 'Ayla: Você não precisa saber. Só não fazer cara de quem perdeu.'],
    steps: [
      { type: 'goto', x: -500, z: 118, r: 8, label: 'Vá ao Casino Rei do Sul' },
      { type: 'interact', label: 'Jogar na mesa (aposta $500)', x: -500, z: 112, r: 5, action: 'gamble' },
      { type: 'talk', name: 'CRUPIÊ', lines: ['A casa sempre ganha... quase sempre.', 'Boa noite, senhor. Leve o prêmio e não volte bêbado.'], next: true },
    ],
    reward: 1600,
  },
  {
    id: 'kalaga', title: 'O SEGREDO DE KALAGA', sub: 'MOUNT KALAGA',
    intro: ['Ayla: Uma caixa de metal foi enterrada perto da caverna.', 'Diego: E quem te contou isso?', 'Ayla: Um homem que não vai contar de novo.'],
    steps: [
      { type: 'goto', x: 40, z: -1012, r: 12, label: 'Vá até a caverna de Mount Kalaga' },
      { type: 'interact', label: 'Entrar na caverna', x: 40, z: -1018, r: 6 },
      { type: 'talk', name: 'DIEGO', lines: ['Pinturas antigas... e uma caixa de metal.', 'Tem dinheiro aqui. Muito mais do que a Ayla imaginava.', 'Melhor não contar tudo.'], next: true },
      { type: 'goto', x: -120, z: -744, r: 8, label: 'Volte à Cabana Kalaga' },
    ],
    reward: 3200,
  },
  {
    id: 'portheist', title: 'O PORTO É NOSSO', sub: 'ASSALTO NO CAIS',
    intro: ['Ayla: Hoje a gente deixa de ser entregador.', 'Diego: E vira o quê?', 'Ayla: Dono. Por uma noite.'],
    steps: [
      { type: 'goto', x: 640, z: -436, r: 8, label: 'Vá ao Armazém 9 em Ambrosia' },
      { type: 'talk', name: 'AYLA', lines: ['Os seguranças do porto têm um caminhão carregado.', 'A gente leva o caminhão e some antes do amanhecer.', 'Eu vou na frente. Você cobre.'], next: true },
      { type: 'eliminate', count: 4, x: 950, z: 300, r: 20, label: 'Neutralize a segurança do porto' },
      { type: 'deliver', vehicle: 'truck', x: 640, z: -460, r: 14, label: 'Leve o caminhão de volta ao armazém' },
      { type: 'escape', stars: 4, label: 'Fuja da polícia com o caminhão' },
      { type: 'goto', x: -400, z: 316, r: 7, label: 'Volte ao apartamento 3B' },
    ],
    reward: 5200, wanted: 2,
  },
  {
    id: 'ambrosia', title: 'DOCE COMO CANA', sub: 'AMBROSIA',
    intro: ['Ayla: O dinheiro do porto sumiu do banco.', 'Diego: Sumiu como?', 'Ayla: Alguém na usina sabe. E alguém vai responder.'],
    steps: [
      { type: 'goto', x: 520, z: -520, r: 10, label: 'Vá até a Usina de Ambrosia' },
      { type: 'talk', name: 'GERENTE', lines: ['Eu não sei de nada. Juro.', 'Tá bom! O dinheiro foi pro cassino. O Rei do Sul lava tudo.', 'Por favor, não me machuca.'], next: true },
      { type: 'goto', x: -500, z: 118, r: 9, label: 'Volte ao Casino Rei do Sul' },
      { type: 'eliminate', count: 3, x: -500, z: 100, r: 16, label: 'Enfrente a segurança do cassino' },
      { type: 'interact', label: 'Abrir o cofre do cassino', x: -520, z: 96, r: 4 },
      { type: 'escape', stars: 3, label: 'Saia de Vice City sem ser pego' },
    ],
    reward: 6200, wanted: 2,
  },
  {
    id: 'finale', title: 'ÚLTIMA APOSTA', sub: 'O FIM DA LINHA',
    intro: ['Ayla: Eles vão vir atrás de nós. Todos.', 'Diego: Então a gente termina isso onde começou.', 'Ayla: Na praia. Ao amanhecer.'],
    steps: [
      { type: 'goto', x: -640, z: 486, r: 10, label: 'Vá à praia de Vice City' },
      { type: 'talk', name: 'AYLA', lines: ['O Rei do Sul mandou todo mundo.', 'Se a gente cair aqui, cai junto.', 'Por Leonora.'], next: true },
      { type: 'eliminate', count: 6, x: -640, z: 470, r: 24, label: 'Resista à última onda de capangas' },
      { type: 'escape', stars: 5, label: 'Despiste a resposta máxima da polícia' },
      { type: 'goto', x: -400, z: 316, r: 8, label: 'Volte para casa. Vivo.' },
      { type: 'talk', name: 'AYLA', lines: ['Você conseguiu. Nós conseguimos.', 'A cidade vai lembrar dessa noite.', 'Mas amanhã... amanhã a gente decide o que fazer com o resto da vida.'], ending: true },
    ],
    reward: 12000, wanted: 3,
  },
];

export class MissionSystem {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.missions = MISSIONS;
    this.index = 0;
    this.active = null;
    this.step = 0;
    this.stepTimer = 0;
    this.state = 'idle';
    this.marker = null;
    this.enemies = [];
    this.checkpoints = [];
    this.checkpointIndex = 0;
    this.missionVehicle = null;
    this.veh = null;
    this.kills = 0;
    this.startedWanted = 0;
    this.startPayout = 0;
    this.ended = false;
    this.markerPulse = 0;
    this.onDone = null;
    this.talked = false;
    this.buildMarker();
  }

  buildMarker() {
    const g = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.7, 40, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xf5c542, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })
    );
    beam.position.y = 20;
    g.add(beam);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 2.3, 32),
      new THREE.MeshBasicMaterial({ color: 0xf5c542, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.2;
    g.add(ring);
    const inner = new THREE.Mesh(
      new THREE.RingGeometry(0.4, 0.9, 24),
      new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })
    );
    inner.rotation.x = -Math.PI / 2;
    inner.position.y = 0.22;
    g.add(inner);
    this.markerRing = ring;
    this.markerInner = inner;
    this.markerBeam = beam;
    g.visible = false;
    this.scene.add(g);
    this.marker = g;
  }

  get current() { return this.missions[this.index] || null; }
  get hasMission() { return this.state === 'active'; }

  get objective() {
    if (!this.active || this.state !== 'active') return null;
    const s = this.active.steps[this.step];
    if (!s) return null;
    return {
      label: s.label || 'Objetivo',
      x: s.x, z: s.z,
      dist: s.x != null ? undefined : 0,
      type: s.type,
      mission: this.active.title,
    };
  }

  getMarked() {
    if (!this.active || this.state !== 'active') return null;
    const s = this.active.steps[this.step];
    if (!s) return null;
    return { x: s.x ?? this.marker.position.x, z: s.z ?? this.marker.position.z };
  }

  startMission(game, idx = this.index) {
    if (this.state === 'active') return false;
    this.index = clamp(idx, 0, this.missions.length - 1);
    this.active = this.missions[this.index];
    this.step = 0;
    this.kills = 0;
    this.state = 'active';
    this.ended = false;
    game.showMissionBanner(this.active.title, this.active.sub);
    game.notify(`Nova missão: ${this.active.title}`, 'gold');
    if (this.active.intro) {
      const lines = this.active.intro.map((line) => {
        const [name, text] = line.includes(':') ? [line.split(':')[0], line.slice(line.indexOf(':') + 1).trim()] : ['', line];
        return { name, text, duration: 4200 };
      });
      game.queueDialogue(null, lines);
    }
    if (this.active.wanted) game.police.crime(this.active.wanted, game.player);
    this.beginStep(game);
    return true;
  }

  beginStep(game) {
    const s = this.active.steps[this.step];
    if (!s) return this.complete(game);
    this.stepTimer = 0;
    this.talked = false;
    this.marker.visible = s.x != null;
    if (s.x != null) {
      const y = groundHeight(s.x, s.z);
      this.marker.position.set(s.x, y, s.z);
    }
    this.enemies.forEach((e) => e.dispose());
    this.enemies.length = 0;
    this.checkpoints.forEach((c) => this.scene.remove(c.mesh));
    this.checkpoints.length = 0;
    this.checkpointIndex = 0;

    if (s.type === 'eliminate') {
      for (let i = 0; i < s.count; i++) {
        const a = rand(0, Math.PI * 2), d = rand(4, s.r || 14);
        const ex = s.x + Math.cos(a) * d, ez = s.z + Math.sin(a) * d;
        const e = new Enemy(this.scene, this.world, ex, ez, { health: 60 + this.index * 6, armed: this.index >= 2 });
        this.enemies.push(e);
      }
      this.kills = 0;
      game.notify(`${s.count} inimigos na área.`, 'bad');
    }
    if (s.type === 'deliver') {
      // ensure a vehicle of required type is nearby; if player not in one, mark nearest
      const player = game.player;
      this.missionVehicle = s.vehicle;
      const matches = game.vehicles.filter((v) => v.type === s.vehicle || (s.vehicle === 'boat' && v.kind === 'boat'));
      const nearMatch = matches.some((v) => dist2(v.x, v.z, player.x, player.z) < 90);
      if (!nearMatch && s.vehicle && !['boat', 'jet'].includes(s.vehicle)) {
        game.spawnVehicleNear(s.vehicle, player.x + 12, player.z + 8);
      }
    }
    if (s.type === 'interact' && s.action === 'gamble') {
      // nothing; interaction handles it
    }
    if (s.type === 'escape') {
      this.startedWanted = game.police.wanted;
    }
    if (s.type === 'talk') {
      this.sayNext = true;
      game.queueDialogue(s.name, s.lines, () => this.onDialogueComplete(game), false);
      this.stepTimer = -1;
    }
  }

  // called by game when the scripted dialogue reaches the end
  onDialogueComplete(game) {
    const s = this.active?.steps[this.step];
    if (!s) return;
    if (s.type === 'talk' && !this.talked) {
      this.talked = true;
      if (s.ending) {
        this.ending = true;
        game.onCampaignEnd(this.active);
      }
      this.advance(game);
    }
  }

  advance(game) {
    if (this.state !== 'active') return;
    this.step++;
    if (this.step >= this.active.steps.length) this.complete(game);
    else {
      const s = this.active.steps[this.step];
      if (s.label) game.notify(s.label, 'gold');
      this.beginStep(game);
    }
  }

  complete(game) {
    const m = this.active;
    this.state = 'done';
    this.marker.visible = false;
    this.enemies.forEach((e) => e.dispose());
    this.enemies.length = 0;
    this.checkpoints.forEach((c) => this.scene.remove(c.mesh));
    this.checkpoints.length = 0;
    const reward = m.reward || 1000;
    game.addMoney(reward, `missão ${m.title}`);
    game.showMissionBanner('MISSÃO CONCLUÍDA', m.title);
    game.notify(`Recompensa: $${reward.toLocaleString('pt-BR')}`, 'gold');
    audio.sfx('success');
    game.player.profile.fitness = clamp(game.player.profile.fitness + 1, 0, 100);
    this.index++;
    this.active = null;
    this.missionVehicle = null;
    if (this.index >= this.missions.length) this.index = this.missions.length;
    game.onMissionCompleted?.(m);
  }

  fail(game, reason = 'Missão falhou') {
    if (this.state !== 'active') return;
    this.state = 'idle';
    this.marker.visible = false;
    game.notify(reason, 'bad');
    this.enemies.forEach((e) => e.dispose());
    this.enemies.length = 0;
    this.active = null;
    game.onMissionFailed?.();
  }

  onKill(enemy, game) {
    if (this.state !== 'active') return;
    const s = this.active.steps[this.step];
    if (s?.type === 'eliminate') {
      this.kills++;
      const remaining = this.enemies.filter((e) => !e.dead).length;
      if (remaining === 0) {
        game.notify('Área limpa.', 'gold');
        this.advance(game);
      } else {
        game.notify(`Restam ${remaining} inimigos.`, 'bad');
      }
    }
  }

  onInteract(game) {
    if (this.state !== 'active') return false;
    const s = this.active.steps[this.step];
    if (!s) return false;
    const player = game.player;
    if (s.type === 'interact') {
      const d = dist2(player.x, player.z, s.x, s.z);
      if (d < (s.r || 5)) {
        if (s.action === 'gamble') {
          if (game.money < 500) { game.notify('Você precisa de $500 para apostar.', 'bad'); return true; }
          game.addMoney(-500, 'aposta');
          const win = 1200 + Math.floor(Math.random() * 900);
          setTimeout(() => {
            game.addMoney(win, 'prêmio do cassino');
            game.notify(`Você ganhou $${win.toLocaleString('pt-BR')}!`, 'gold');
            game.notify('O crupiê está observando você.', 'bad');
          }, 900);
        }
        this.advance(game);
        return true;
      }
    }
    return false;
  }

  update(dt, game) {
    this.markerPulse += dt;
    if (this.marker.visible) {
      const s = Math.sin(this.markerPulse * 3);
      this.markerRing.scale.setScalar(1 + s * 0.08);
      this.markerRing.material.opacity = 0.55 + s * 0.2;
      this.markerInner.rotation.z += dt * 0.7;
      this.markerBeam.material.opacity = 0.12 + s * 0.05;
    }
    if (this.state !== 'active') {
      // idle marker for the next mission start
      const next = this.missions[this.index];
      if (next && !this.ended) {
        const first = next.steps[0];
        if (first?.x != null) {
          this.marker.visible = true;
          this.marker.position.set(first.x, groundHeight(first.x, first.z), first.z);
        }
      }
      return;
    }
    for (const e of this.enemies) e.update(dt, game);
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      if (this.enemies[i].dead && this.enemies[i].deadTimer > 9) {
        this.enemies[i].dispose();
        this.enemies.splice(i, 1);
      }
    }
    const s = this.active.steps[this.step];
    if (!s) return;
    const player = game.player;
    this.stepTimer += dt;

    switch (s.type) {
      case 'goto': {
        if (dist2(player.x, player.z, s.x, s.z) < (s.r || 6)) {
          audio.sfx('ui');
          this.advance(game);
        }
        break;
      }
      case 'talk': {
        // advanced by dialogue engine
        break;
      }
      case 'eliminate': {
        // advanced onKill
        break;
      }
      case 'interact': {
        this.marker.visible = true;
        break;
      }
      case 'deliver': {
        const v = player.vehicle;
        const near = v && dist2(v.x, v.z, s.x, s.z) < (s.r || 10);
        if (v && !near && s.x != null) {
          this.marker.visible = true;
        }
        if (near && (!s.vehicle || v.type === s.vehicle || (s.vehicle === 'boat' && v.kind === 'boat') || (s.vehicle === 'truck' && v.type === 'truck'))) {
          this.advance(game);
        }
        break;
      }
      case 'escape': {
        const wanted = game.police.wanted;
        if (this.startedWanted === 0 && wanted === 0 && this.stepTimer > 2) {
          // ensure some heat on this step
          game.police.crime(s.stars || 2, player);
          this.startedWanted = s.stars || 2;
        }
        if (wanted === 0 && this.stepTimer > 3) {
          game.notify('Você despistou a polícia.', 'gold');
          this.advance(game);
        }
        break;
      }
      case 'race': {
        if (s.checkpoints) {
          if (!this.checkpoints.length) {
            for (const cp of s.checkpoints) {
              const mesh = new THREE.Mesh(
                new THREE.RingGeometry(3, 4.2, 24),
                new THREE.MeshBasicMaterial({ color: 0xf5c542, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })
              );
              mesh.rotation.x = -Math.PI / 2;
              mesh.position.set(cp.x, groundHeight(cp.x, cp.z) + 0.3, cp.z);
              this.scene.add(mesh);
              this.checkpoints.push({ mesh, x: cp.x, z: cp.z });
            }
          }
          const cp = this.checkpoints[this.checkpointIndex];
          if (cp && dist2(player.x, player.z, cp.x, cp.z) < 6) {
            this.checkpointIndex++;
            if (this.checkpointIndex >= this.checkpoints.length) this.advance(game);
            else { this.marker.position.set(cp.x, groundHeight(cp.x, cp.z), cp.z); }
          }
        }
        break;
      }
      default: break;
    }
    // marker placement for moving steps
    if (['goto', 'deliver', 'interact', 'escape'].includes(s.type) && s.x != null) {
      this.marker.visible = true;
      this.marker.position.set(s.x, groundHeight(s.x, s.z), s.z);
    } else if (s.type === 'eliminate') {
      const alive = this.enemies.filter((e) => !e.dead);
      if (alive.length) {
        this.marker.visible = true;
        this.marker.position.set(alive[0].x, 0, alive[0].z);
      } else this.marker.visible = false;
    } else if (s.type === 'race' && this.checkpoints[this.checkpointIndex]) {
      const cp = this.checkpoints[this.checkpointIndex];
      this.marker.visible = true;
      this.marker.position.set(cp.x, groundHeight(cp.x, cp.z), cp.z);
    }
  }

  startNext(game) {
    if (this.index >= this.missions.length) {
      game.notify('Campanha concluída. Continue explorando Leonora!', 'gold');
      return false;
    }
    return this.startMission(game, this.index);
  }

  dispose() {
    this.scene.remove(this.marker);
    this.enemies.forEach((e) => e.dispose());
    this.checkpoints.forEach((c) => this.scene.remove(c.mesh));
  }
}
