import * as THREE from 'three';
import { Character, outfitFor } from './character.js';
import { groundHeight, WATER_LEVEL, CITY, CITY_ROADS_X, CITY_ROADS_Z, regionAt } from '../world/terrain.js';
import { clamp, damp, dampAngle, angleDiff, rand, pick, randInt, dist2 } from '../core/utils.js';
import { audio } from '../core/audio.js';

const FIRST_M = ['Carlos', 'Rafael', 'Miguel', 'Eduardo', 'Bruno', 'Thiago', 'André', 'Lucas', 'Marcos', 'Paulo', 'Jorge', 'Vitor', 'Ivan', 'Hugo'];
const FIRST_F = ['Marina', 'Camila', 'Bianca', 'Renata', 'Sofia', 'Larissa', 'Clara', 'Bruna', 'Aline', 'Isabela', 'Nadia', 'Paula', 'Júlia', 'Elisa'];
const LAST = ['Souza', 'Almeida', 'Rocha', 'Pereira', 'Mendes', 'Costa', 'Nogueira', 'Barros', 'Farias', 'Ramos', 'Duarte', 'Lima', 'Teixeira', 'Cardoso'];
const JOBS = ['garçom', 'mecânico', 'vendedor', 'motorista', 'segurança', 'enfermeiro', 'professor', 'cozinheiro', 'taxista', 'estivador', 'barbeiro', 'gerente', 'pescador', 'músico'];
const PERSONALITIES = ['simpático', 'desconfiado', 'apressado', 'calmo', 'nervoso', 'brincalhão', 'reservado', 'fofoqueiro'];
const MOODS = ['bem', 'cansado', 'irritado', 'animado', 'preocupado'];

const WEATHER_LINES = {
  clear: ['Esse sol de Leonora não perdoa.', 'Dia bonito, né? Aproveita a praia.', 'Calor de rachar. Eu já tô derretendo.'],
  cloudy: ['Acho que vai chover hoje.', 'Céu fechado... tomara que segure.', 'Nublado assim é até melhor pra trabalhar.'],
  rain: ['Essa chuva não para nunca.', 'Peguei o guarda-chuva errado, claro.', 'Rua molhada, cuidado ao dirigir.'],
  storm: ['Trovão desse jeito me deixa nervoso.', 'Melhor não sair na rua agora.', 'A cidade fica louca numa tempestade.'],
  fog: ['Neblina fechada no porto hoje.', 'Não dá pra ver nada na estrada.', 'Cuidado, tem neblina em Kalaga.'],
};

const REGION_LINES = {
  'VICE CITY': ['Vice City nunca dorme. Só troca de freguês.', 'O centro tá cheio de turista hoje.', 'Fica esperto na praia de noite.'],
  'LEONIDA KEYS': ['As Keys são outro mundo, né?', 'Aqui o tempo passa devagar.', 'Já pescou na Ilha Coral?'],
  'GRASSRIVERS': ['Esse pântano tem mais jacaré que gente.', 'Não entra no mato sem lanterna.', 'Grassrivers é bonito de longe.'],
  'PORT GELLHORN': ['O porto tá morto desde a última greve.', 'Port Gellhorn tem história. E ferrugem.', 'Se for pro cais, olha onde pisa.'],
  'AMBROSIA': ['A usina ainda dá emprego pra metade da cidade.', 'Cheiro de cana de manhã... bom demais.', 'Cuidado com os caminhões na rodovia.'],
  'MOUNT KALAGA': ['Kalaga é lindo, mas não se perde lá.', 'Já viu a cachoeira? Vale a caminhada.', 'De noite faz frio na serra.'],
  'LEONORA': ['Bem-vindo a Leonora.', 'Terra de ninguém e de todo mundo.'],
};

const CRIME_LINES = [
  'A polícia tá atrás de você, né?',
  'Ouvi sirene a noite toda.',
  'Daqui a pouco aparece a cavalaria.',
];

const HELP_LINES = [
  'Obrigado pela ajuda! Nunca vou esquecer.',
  'Você é gente boa. Se precisar de algo, me procura.',
  'Ainda bem que você apareceu.',
];

const SCARED_LINES = [
  'Some daqui!',
  'Não quero problema, por favor!',
  'Socorro! Alguém!',
];

export class NPC {
  constructor(scene, world, opts = {}) {
    this.scene = scene;
    this.world = world;
    this.female = Math.random() < 0.5;
    const first = this.female ? pick(FIRST_F) : pick(FIRST_M);
    this.name = `${first} ${pick(LAST)}`;
    this.age = randInt(19, 71);
    this.job = pick(JOBS);
    this.personality = pick(PERSONALITIES);
    this.mood = pick(MOODS);
    this.home = opts.home || null;
    this.char = new Character({
      gender: this.female ? 'female' : 'male',
      shirt: outfitFor('', randInt(0, 7)).shirt,
      pants: outfitFor('', randInt(0, 7)).pants,
      shoes: 0x1a1c20,
      hairStyle: this.female ? pick(['long', 'bun']) : pick(['short', 'short', 'bald']),
      harness: undefined,
    });
    const o = outfitFor('', randInt(0, 7));
    this.char.setOutfit(o);
    this.char.equipWeapon(false);
    this.char.setTattoo(Math.random() < 0.16);
    this.char.root.traverse((m) => { if (m.isMesh) m.castShadow = false; });
    this.scene.add(this.char.root);

    this.radius = 0.4;
    this.state = 'walk';
    this.stateTimer = rand(2, 7);
    this.heading = rand(0, Math.PI * 2);
    this.speed = 0;
    this.walkSpeed = rand(1.1, 1.75);
    this.memory = new Map();
    this.knownPlayer = false;
    this.relationship = opts.relationship ?? randInt(-10, 15);
    this.met = false;
    this.talking = false;
    this.fleeing = 0;
    this.homePoint = opts.homePoint || { x: -700 + rand(-300, 300), z: 50 + rand(-150, 350) };
    this.workPoint = opts.workPoint || { x: -750 + rand(-250, 250), z: 100 + rand(-250, 350) };
    this.routine = randInt(0, 3);
    this.dialogueCD = 0;
    this.emotion = 0;
    this.bodyTilt = 0;
    this.personalSpace = rand(0.8, 1.5);
    this.phoneUp = false;
    this.phoneTimer = 0;
    this.lod = 1;

    const sx = opts.x ?? (CITY.x0 + 40 + rand(0, 620));
    const sz = opts.z ?? (CITY.z0 + 40 + rand(0, 580));
    this.x = sx; this.z = sz;
    this.y = groundHeight(sx, sz);
    this.char.root.position.set(sx, this.y, sz);
    this.pickTarget();
  }

  get region() { return regionAt(this.x, this.z); }

  pickTarget() {
    const r = Math.random();
    const player = this.world.playerPos;
    if (r < 0.5) {
      // wander along a street toward a waypoint
      const road = Math.random() < 0.5;
      if (road) {
        const rx = pick(CITY_ROADS_X) + pick([-9, 9]);
        const rz = clamp(this.z + rand(-90, 90), CITY.z0 + 4, CITY.z1 - 4);
        this.target = { x: rx, z: rz };
      } else {
        const rz = pick(CITY_ROADS_Z) + pick([-9, 9]);
        const rx = clamp(this.x + rand(-90, 90), CITY.x0 + 4, CITY.x1 - 4);
        this.target = { x: rx, z: rz };
      }
    } else if (r < 0.72) {
      this.target = { x: this.homePoint.x + rand(-6, 6), z: this.homePoint.z + rand(-6, 6) };
    } else if (r < 0.88) {
      this.target = { x: this.workPoint.x + rand(-8, 8), z: this.workPoint.z + rand(-8, 8) };
    } else {
      const b = pick(this.world.city?.blocks || [{ x: -600, z: 200 }]);
      this.target = { x: b.x + rand(-30, 30), z: b.z + rand(-30, 30) };
    }
    this.target = this.target || { x: this.x + 10, z: this.z };
  }

  remember(key, value = true) { this.memory.set(key, value); }

  recall(key) { return this.memory.get(key); }

  greet(game, player) {
    if (this.dialogueCD > 0 || game.talking) return;
    this.dialogueCD = 8;
    const region = this.region;
    let line;
    const wanted = game.police?.wanted || 0;
    if (wanted >= 3) line = pick(CRIME_LINES);
    else if (this.memory.get('attacked')) line = 'Você de novo?! Fica longe de mim.';
    else if (this.memory.get('helped')) line = pick(HELP_LINES);
    else if (this.relationship > 20) line = `Ei, ${player.profile.short}! Tudo bem?`;
    else {
      const weather = game.weather?.type || 'clear';
      const pool = [...(WEATHER_LINES[weather] || WEATHER_LINES.clear), ...(REGION_LINES[region] || REGION_LINES.LEONORA)];
      line = pick(pool);
    }
    this.met = true;
    this.knownPlayer = true;
    game.startDialogue(this, line);
    this.remember('lastTalk', game.day * 24 + game.timeOfDay);
  }

  reactToAttack(game, player) {
    this.remember('attacked', true);
    this.relationship = clamp(this.relationship - 40, -100, 100);
    this.fleeing = 12;
    this.state = 'flee';
    this.emotion = 1;
    game.notify(`${this.name} está apavorado(a).`, 'bad');
    // witnesses remember
    for (const npc of game.npcs.list) {
      if (npc !== this && dist2(npc.x, npc.z, this.x, this.z) < 22) {
        npc.remember('witnessedAttack', true);
        npc.relationship = clamp(npc.relationship - 18, -100, 100);
        npc.fleeing = Math.max(npc.fleeing, 6);
      }
    }
  }

  onHelped(game) {
    this.relationship = clamp(this.relationship + 30, -100, 100);
    this.remember('helped', true);
    this.memory.set('helpedDay', game.day);
  }

  dialogueOptions(game, player) {
    const opts = [];
    opts.push({ text: 'Como vai a vida?', action: 'smalltalk' });
    if (this.relationship > 10) opts.push({ text: 'Precisa de ajuda?', action: 'help' });
    if (this.relationship < -10) opts.push({ text: 'Desculpa pelo que aconteceu.', action: 'apologize' });
    opts.push({ text: 'O que está acontecendo na cidade?', action: 'news' });
    if (!this.memory.get('askedJob')) opts.push({ text: 'Onde você trabalha?', action: 'job' });
    opts.push({ text: 'Até mais.', action: 'bye' });
    return opts;
  }

  respond(game, player, action) {
    const region = this.region;
    const weather = game.weather?.type || 'clear';
    const crime = game.police?.wanted || 0;
    switch (action) {
      case 'smalltalk': {
        const lines = [
          `Sou ${this.name}, trabalho como ${this.job}. ${this.personality === 'apressado' ? 'Tô meio sem tempo, desculpa.' : 'A vida em Leonora é assim: um dia de cada vez.'}`,
          `Tô ${this.mood}. ${pick(WEATHER_LINES[weather] || WEATHER_LINES.clear)}`,
          this.relationship > 15 ? `Você é gente boa, ${player.profile.short}. Sempre bom te ver.` : `${pick(REGION_LINES[region] || REGION_LINES.LEONORA)}`,
        ];
        return pick(lines);
      }
      case 'help':
        this.remember('offeredHelp', true);
        return pick([
          'Na verdade... se você puder me acompanhar até em casa, eu pago uma cerveja.',
          'Meu carro tá na oficina. Se me der uma carona, eu agradeço.',
          'Nada, não. Mas obrigado por perguntar. Isso já ajuda.',
        ]);
      case 'apologize':
        this.relationship = clamp(this.relationship + 12, -100, 100);
        return this.relationship > 0 ? 'Tá... eu aceito. Mas não faça de novo.' : 'Vou pensar. Ainda tô chateado(a).';
      case 'news':
        return pick([
          crime > 0 ? 'Só se fala da confusão de hoje. A polícia tá por toda parte.' : 'Dizem que as facções tão brigando pelo porto.',
          'A rádio falou de um assalto no centro. Ninguém viu nada, claro.',
          `A usina de Ambrosia vai demitir de novo. ${region === 'AMBROSIA' ? 'Aqui todo mundo tá preocupado.' : 'Uma pena.'}`,
          'O time da cidade perdeu de novo. A cidade inteira tá de mau humor.',
        ]);
      case 'job':
        this.remember('askedJob', true);
        this.remember('job', this.job);
        return `Eu trabalho como ${this.job}. ${this.job === 'mecânico' ? 'Se precisar, a oficina do porto é boa.' : 'Paga pouco, mas dá pra viver.'}`;
      case 'bye':
        this.relationship = clamp(this.relationship + 1, -100, 100);
        return pick(['Até mais. Se cuida.', 'Falou. Boa sorte por aí.', 'Tchau, e cuidado com a rua.']);
      default:
        return 'Hã?';
    }
  }

  update(dt, game) {
    this.dialogueCD = Math.max(0, this.dialogueCD - dt);
    this.stateTimer -= dt;
    this.phoneTimer -= dt;
    if (this.talking) {
      this.speed = damp(this.speed, 0, 8, dt);
      this.char.update(dt, { state: 'idle', speedNorm: 0, headYaw: 0 });
      this.char.root.position.set(this.x, this.y, this.z);
      this.char.root.rotation.y = this.heading;
      return;
    }
    if (this.phoneTimer <= 0) {
      this.phoneUp = Math.random() < 0.12;
      this.phoneTimer = rand(4, 12);
    }
    const player = game.player;
    const pd = dist2(this.x, this.z, player.x, player.z);

    if (this.fleeing > 0) {
      this.fleeing -= dt;
      const dx = this.x - player.x, dz = this.z - player.z;
      const len = Math.hypot(dx, dz) || 1;
      this.target = { x: this.x + dx / len * 30, z: this.z + dz / len * 30 };
      this.state = 'flee';
    } else if (player.vehicle && pd < 10 && Math.abs(player.vehicle.speed) > 12) {
      // dodge vehicles
      const v = player.vehicle;
      const vx = v.x - this.x, vz = v.z - this.z;
      const len = Math.hypot(vx, vz) || 1;
      this.target = { x: this.x - vx / len * 6, z: this.z - vz / len * 6 };
      this.state = 'dodge';
      this.fleeing = 0.8;
    } else if (this.stateTimer <= 0) {
      this.stateTimer = rand(3, 9);
      this.state = this.state === 'idle' ? 'walk' : (Math.random() < 0.22 ? 'idle' : 'walk');
      if (this.state === 'walk') this.pickTarget();
    }

    if (this.state === 'walk' || this.state === 'flee' || this.state === 'dodge') {
      const dx = this.target.x - this.x, dz = this.target.z - this.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.8) { this.state = 'idle'; this.stateTimer = rand(1, 4); }
      else {
        const targetHeading = Math.atan2(dx, dz);
        this.heading = dampAngle(this.heading, targetHeading, 7, dt);
        const sp = (this.state === 'flee' ? 4.5 : this.state === 'dodge' ? 3.4 : this.walkSpeed) * (this.phoneUp ? 0.6 : 1);
        this.speed = damp(this.speed, sp, 6, dt);
      }
    } else {
      this.speed = damp(this.speed, 0, 8, dt);
    }

    // avoid water except islands/pier
    const gh = groundHeight(this.x + Math.sin(this.heading) * 0.8, this.z + Math.cos(this.heading) * 0.8);
    if (gh < WATER_LEVEL + 0.2 && this.state !== 'flee') {
      this.target = { x: this.x - Math.sin(this.heading) * 12, z: this.z - Math.cos(this.heading) * 12 };
      this.heading += Math.PI * 0.5;
    }

    if (this.speed > 0.05) {
      this.x += Math.sin(this.heading) * this.speed * dt;
      this.z += Math.cos(this.heading) * this.speed * dt;
      const res = this.world.resolveCollision(this.x, this.z, 0.34);
      if (Math.abs(res.x - this.x) > 0.001 || Math.abs(res.z - this.z) > 0.001) {
        this.x = res.x; this.z = res.z;
        this.heading += 1.2;
        this.speed *= 0.5;
        if (this.state !== 'flee') { this.stateTimer = 0; this.pickTarget(); }
      }
    }
    this.y = groundHeight(this.x, this.z);
    if (this.y < WATER_LEVEL - 0.2) { this.y = WATER_LEVEL - 0.2; }
    // boundaries
    this.x = clamp(this.x, -1600, 1600);
    this.z = clamp(this.z, -1600, 1600);

    const state = this.state === 'idle' ? 'idle' : (this.speed > 3.2 ? 'run' : 'walk');
    this.char.update(dt, {
      state,
      speedNorm: this.speed / 4.5,
      aim: false,
      headYaw: this.phoneUp ? -0.4 : (pd < 6 ? clamp(angleDiff(this.heading, Math.atan2(player.x - this.x, player.z - this.z)), -0.7, 0.7) : 0),
    });
    this.char.root.position.set(this.x, this.y, this.z);
    this.char.root.rotation.y = this.heading;
    // phone pose
    if (this.phoneUp) {
      this.char.armR.shoulder.rotation.x = -1.75;
      this.char.armR.elbow.rotation.x = -1.15;
      this.char.headPivot.rotation.x = 0.25;
    }

    // proximity greeting
    if (pd < 3.4 && !player.vehicle && this.dialogueCD <= 0 && Math.random() < dt * 0.5) {
      this.dialogueCD = 18;
      this.met = true;
      game.startDialogue(this, pick([
        'Oi. Tudo bem?',
        'Boa noite. Cuidado na rua.',
        'Você é novo por aqui?',
        'Bonito carro o seu... se for seu.',
        `Ei, ${player.profile.short === 'Diego' ? 'amigo' : 'moça'}.`,
      ]), true);
    }
  }

  setLOD(level) {
    if (level === this.lod) return;
    this.lod = level;
    this.char.root.visible = level > 0;
    if (level === 1) {
      this.char.head.visible = false;
    } else if (level >= 2) {
      this.char.head.visible = true;
    }
  }

  dispose() {
    this.scene.remove(this.char.root);
    this.char.dispose?.();
  }
}

export class NPCManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.list = [];
    this.max = 26;
    this.spawnTimer = 0;
    this.nextId = 0;
    this.homeSpots = [];
    for (let i = 0; i < 40; i++) {
      this.homeSpots.push({ x: CITY.x0 + 60 + rand(0, 640), z: CITY.z0 + 40 + rand(0, 480) });
    }
  }

  setQuality(q) {
    this.max = q === 'low' ? 10 : q === 'medium' ? 16 : q === 'ultra' ? 34 : 26;
  }

  populate(player, count = this.max) {
    for (let i = 0; i < count; i++) this.spawn(player, true);
  }

  spawn(player, near = false) {
    if (this.list.length >= this.max) return null;
    let x, z;
    if (near) {
      const a = rand(0, Math.PI * 2);
      const d = rand(30, 130);
      x = player.x + Math.cos(a) * d;
      z = player.z + Math.sin(a) * d;
    } else {
      const a = rand(0, Math.PI * 2);
      const d = rand(140, 210);
      x = player.x + Math.cos(a) * d;
      z = player.z + Math.sin(a) * d;
    }
    x = clamp(x, -1550, 1550); z = clamp(z, -1550, 1550);
    if (groundHeight(x, z) < WATER_LEVEL + 0.1) return null;
    // avoid spawning inside buildings
    const boxes = this.world.collidersNear(x, z, 1.5);
    for (const b of boxes) if (x > b.minX && x < b.maxX && z > b.minZ && z < b.maxZ) return null;
    const home = pick(this.homeSpots);
    const npc = new NPC(this.scene, this.world, {
      x, z,
      home,
      homePoint: { x: home.x, z: home.z },
      workPoint: { x: pick(CITY_ROADS_X) + 20, z: pick(CITY_ROADS_Z) + 10 },
      relationship: randInt(-5, 12),
    });
    this.list.push(npc);
    return npc;
  }

  update(dt, game) {
    const player = game.player;
    this.spawnTimer -= dt;
    // recycle far NPCs
    for (let i = this.list.length - 1; i >= 0; i--) {
      const npc = this.list[i];
      const d = dist2(npc.x, npc.z, player.x, player.z);
      if (d > 260 && !npc.talking) {
        npc.dispose();
        this.list.splice(i, 1);
        continue;
      }
      // LOD
      if (d > 110) npc.setLOD(0);
      else if (d > 55) npc.setLOD(1);
      else npc.setLOD(2);
      if (d < 90) npc.update(dt, game);
    }
    if (this.spawnTimer <= 0 && this.list.length < this.max) {
      this.spawnTimer = 0.35;
      this.spawn(player, false);
    }
  }

  nearest(x, z, maxDist = 3) {
    let best = null, bd = maxDist;
    for (const n of this.list) {
      const d = dist2(n.x, n.z, x, z);
      if (d < bd) { best = n; bd = d; }
    }
    return best;
  }

  findByName(name) {
    return this.list.find((n) => n.name === name) || null;
  }

  dismiss() {
    for (const n of this.list) n.dispose();
    this.list.length = 0;
  }
}
