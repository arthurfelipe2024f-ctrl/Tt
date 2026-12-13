import { timeString, DAY_NAMES, formatMoney, clamp } from '../core/utils.js';
import { audio } from '../core/audio.js';

const $ = (id) => document.getElementById(id);

export class UI {
  constructor(game) {
    this.game = game;
    this.el = {
      loading: $('loading'), loadFill: $('load-fill'), loadNote: $('load-note'),
      menu: $('menu'), hud: $('hud'), minimap: $('minimap'), bigmap: $('bigmap'),
      region: $('region-tag'), clock: $('clock-time'), day: $('clock-day'), money: $('money'), bank: $('bank-line'),
      wanted: $('wanted'), objective: $('objective'), objText: document.querySelector('#objective .obj-text'),
      objDist: document.querySelector('#objective .obj-dist'),
      banner: $('mission-banner'), mbTitle: document.querySelector('.mb-title'), mbSub: document.querySelector('.mb-sub'),
      prompt: $('prompt'), promptTxt: document.querySelector('#prompt .txt'), notif: $('notif-stack'),
      vehicleHud: $('vehicle-hud'), speed: $('speed-num'), gear: $('gear-text'), fuel: $('fuel-fill'), vehName: $('veh-name'),
      dialogue: $('dialogue'), dlgName: $('dlg-name'), dlgText: $('dlg-text'), dlgChoices: $('dlg-choices'), dlgPortrait: $('dlg-portrait'),
      phone: $('phone'), phoneHome: $('phone-home'), phoneContent: $('phone-content'), phoneClock: $('phone-clock'),
      pwTime: $('pw-time'), mapModal: $('map-modal'), pause: $('pausemenu'), settings: $('settings-modal'), credits: $('credits-modal'),
      arrest: $('arrest'), arrestSub: $('arrest-sub'), arrestFine: $('arrest-fine'), touch: $('touch-ui'),
      crosshair: $('crosshair'), letterbox: $('letterbox'), hint: $('hint'),
      bars: {
        health: $('bar-health'), stamina: $('bar-stamina'), hunger: $('bar-hunger'), thirst: $('bar-thirst'),
      },
      menuVersion: $('menu-version'),
    };
    this.minimapCtx = this.el.minimap.getContext('2d');
    this.bigmapCtx = this.el.bigmap.getContext('2d');
    this.t = 0;
    this.mapTimer = 0;
    this.bannerTimer = 0;
    this.scriptQueue = [];
    this.scriptTimer = 0;
    this.scriptOnDone = null;
    this.scriptsActive = false;
    this.dialogueOpen = false;
    this.phoneOpen = false;
    this.lastNotif = new Map();
    this.wantedEls = [];
    for (let i = 0; i < 6; i++) {
      const s = document.createElement('span');
      s.className = 'star';
      s.textContent = '★';
      this.el.wanted.appendChild(s);
      this.wantedEls.push(s);
    }
    this.setupInput();
    this._buildServiceModal();
    this.fpsSamples = [];
    this.fps = 60;
  }

  setupInput() {
    const click = (id, fn) => { const b = $(id); if (b) b.addEventListener('click', () => { audio.sfx('ui'); fn(); }); };
    click('btn-play', () => this.game.startNewGame());
    click('btn-continue', () => this.game.continueGame());
    click('btn-settings', () => this.openSettings());
    click('btn-credits', () => this.el.credits.classList.remove('hidden'));
    click('credits-close', () => this.el.credits.classList.add('hidden'));
    click('btn-resume', () => this.game.resume());
    click('btn-save', () => this.game.save());
    click('btn-pause-settings', () => this.openSettings());
    click('btn-quit', () => this.game.quitToMenu());
    click('settings-close', () => this.game.closeSettings());
    click('map-close', () => { this.el.mapModal.classList.add('hidden'); this.game.resume(); });
    click('phone-close-btn', () => this.closePhone());

    document.querySelectorAll('#quality-seg button').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('#quality-seg button').forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
        this.game.setQuality(b.dataset.q);
      });
    });
    const vol = $('vol-range');
    if (vol) vol.addEventListener('input', () => { audio.setVolume(vol.value / 100); });
    const sens = $('sens-range');
    if (sens) sens.addEventListener('input', () => { this.game.input.sensitivity = sens.value / 100; });
    const hints = $('hints-toggle');
    if (hints) hints.addEventListener('click', () => {
      const on = !hints.classList.contains('on');
      hints.classList.toggle('on', on);
      hints.textContent = on ? 'SIM' : 'NÃO';
      this.el.hint.style.display = on ? '' : 'none';
    });
    const shadows = $('shadows-toggle');
    if (shadows) shadows.addEventListener('click', () => {
      const on = !shadows.classList.contains('on');
      shadows.classList.toggle('on', on);
      shadows.textContent = on ? 'SIM' : 'NÃO';
      this.game.toggleShadows(on);
    });

    // phone apps
    document.querySelectorAll('.app').forEach((btn) => {
      btn.addEventListener('click', () => this.openApp(btn.dataset.app));
    });

    // keyboard dialogue advance
    window.addEventListener('keydown', (e) => {
      if (this.dialogueOpen && (e.code === 'Enter' || e.code === 'Space')) {
        if (this.scriptsActive) { e.preventDefault(); this.advanceScript(); }
      }
    });
  }

  _buildServiceModal() {
    const d = document.createElement('div');
    d.id = 'service-modal';
    d.className = 'overlay hidden';
    d.innerHTML = `<div class="service-card"><div class="map-head"><b id="svc-title">SERVIÇO</b><span id="svc-sub"></span><button id="svc-close" class="x">✕</button></div><div id="svc-body"></div><div class="svc-money" id="svc-money">$ 0</div></div>`;
    document.body.appendChild(d);
    const style = document.createElement('style');
    style.textContent = `#service-modal{background:rgba(3,6,12,.78);z-index:61}
    .service-card{width:min(520px,92vw);max-height:88vh;overflow:auto;background:var(--panel-2);border:1px solid rgba(94,231,223,.2);border-radius:10px;padding:18px}
    .svc-item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 12px;border-bottom:1px solid rgba(255,255,255,.06);font-size:12.5px;color:#d5e6ea}
    .svc-item small{display:block;color:#7f97a2;font-size:10.5px;margin-top:2px}
    .svc-item button{background:rgba(94,231,223,.14);border:1px solid rgba(94,231,223,.4);color:#bff7f2;padding:7px 12px;border-radius:4px;font-size:11px}
    .svc-item button:disabled{opacity:.35}
    .svc-item button:hover:not(:disabled){background:rgba(94,231,223,.28)}
    .svc-money{margin-top:12px;text-align:right;color:#b9ffcf;font-weight:700;font-size:14px}`;
    document.head.appendChild(style);
    $('svc-close').addEventListener('click', () => this.closeService());
  }

  openService(title, sub, items, game) {
    this.serviceGame = game;
    $('svc-title').textContent = title;
    $('svc-sub').textContent = sub || '';
    const body = $('svc-body');
    body.innerHTML = '';
    const render = () => {
      body.innerHTML = '';
      $('svc-money').textContent = `Dinheiro: ${formatMoney(this.game.money)} · Banco: ${formatMoney(this.game.bank)}`;
      for (const item of items) {
        const row = document.createElement('div');
        row.className = 'svc-item';
        const left = document.createElement('div');
        left.innerHTML = `${item.name}${item.desc ? `<small>${item.desc}</small>` : ''}`;
        const btn = document.createElement('button');
        btn.textContent = item.price != null ? formatMoney(item.price) : (item.action || 'Usar');
        btn.disabled = item.disabled || (item.price != null && this.game.money < item.price);
        btn.addEventListener('click', () => {
          audio.sfx('ui');
          item.onSelect?.();
          render();
        });
        row.append(left, btn);
        body.appendChild(row);
      }
    };
    this.serviceRefresh = render;
    render();
    this.el.service = $('service-modal');
    this.el.service.classList.remove('hidden');
    this.pauseGame(true);
  }

  closeService() {
    this.el.service?.classList.add('hidden');
    this.pauseGame(false);
  }

  pauseGame(v) {
    this.game.paused = v;
    this.game.input.enabled = !v;
    if (v) this.game.input.exitLock();
  }

  setPrompt(text, key = 'E') {
    if (!text) { this.el.prompt.classList.add('hidden'); return; }
    this.el.prompt.classList.remove('hidden');
    this.el.prompt.querySelector('.key').textContent = key;
    this.el.promptTxt.textContent = text;
  }

  notify(text, kind = '') {
    const now = performance.now();
    const last = this.lastNotif.get(text) || 0;
    if (now - last < 1200) return;
    this.lastNotif.set(text, now);
    const d = document.createElement('div');
    d.className = 'notif ' + kind;
    d.textContent = text;
    this.el.notif.appendChild(d);
    while (this.el.notif.children.length > 5) this.el.notif.firstChild.remove();
    setTimeout(() => { d.style.opacity = '0'; d.style.transition = 'opacity .4s'; setTimeout(() => d.remove(), 420); }, 4200);
  }

  showMissionBanner(title, sub) {
    this.el.banner.classList.remove('hidden');
    this.el.mbTitle.textContent = title;
    this.el.mbSub.textContent = sub || '';
    this.bannerTimer = 3.6;
    clearTimeout(this._bannerT);
    this._bannerT = setTimeout(() => this.el.banner.classList.add('hidden'), 3600);
  }

  showHUD(v) {
    this.el.hud.classList.toggle('hidden', !v);
  }

  showMenu(v) {
    this.el.menu.classList.toggle('hidden', !v);
  }

  setMenuContinue(enabled) {
    const b = $('btn-continue');
    if (b) b.disabled = !enabled;
  }

  update(dt, game) {
    this.t += dt;
    this.mapTimer -= dt;
    this.bannerTimer = Math.max(0, this.bannerTimer - dt);
    this.updateScript(dt);
    const player = game.player;
    if (!player) return;
    const p = player.profile;

    this.el.bars.health.style.transform = `scaleX(${p.health / 100})`;
    this.el.bars.stamina.style.transform = `scaleX(${p.stamina / 100})`;
    this.el.bars.hunger.style.transform = `scaleX(${p.hunger / 100})`;
    this.el.bars.thirst.style.transform = `scaleX(${p.thirst / 100})`;

    const t = game.timeOfDay;
    const timeTxt = timeString(t);
    this.el.clock.textContent = timeTxt;
    this.el.day.textContent = DAY_NAMES[game.day % 7];
    this.el.pwTime.textContent = timeTxt;
    this.el.phoneClock.textContent = timeTxt;
    this.el.money.textContent = formatMoney(game.money);
    this.el.bank.textContent = `Banco: ${formatMoney(game.bank)}`;
    this.el.region.textContent = game.world.regionAt(player.x, player.z);

    for (let i = 0; i < 6; i++) {
      this.wantedEls[i].classList.toggle('on', i < game.police.wanted);
      this.wantedEls[i].classList.toggle('flash', i < game.police.wanted && i === game.police.wanted - 1 && game.police.wanted >= 4);
    }
    this.el.wanted.classList.toggle('hidden', game.police.wanted === 0);

    const obj = game.missions.objective;
    if (obj) {
      this.el.objective.classList.remove('hidden');
      this.el.objText.textContent = obj.label;
      const d = Math.round(Math.hypot(obj.x - player.x, obj.z - player.z));
      this.el.objDist.textContent = `${obj.mission} · ${d} m`;
    } else {
      const next = game.missions.missions[game.missions.index];
      if (next && game.missions.state !== 'active' && !game.missions.ended) {
        this.el.objective.classList.remove('hidden');
        this.el.objText.textContent = `Próxima missão: ${next.title}`;
        this.el.objDist.textContent = 'Pressione E no marcador para começar';
      } else this.el.objective.classList.add('hidden');
    }

    const veh = player.vehicle;
    this.el.vehicleHud.classList.toggle('hidden', !veh);
    if (veh) {
      this.el.speed.textContent = Math.round(Math.abs(veh.speed) * 3.6);
      this.el.gear.textContent = veh.speed > 0.5 ? 'D' : veh.speed < -0.5 ? 'R' : 'N';
      this.el.fuel.style.width = `${Math.max(0, veh.fuel) * 100}%`;
      this.el.vehName.textContent = veh.name || veh.type.toUpperCase();
    }
    this.el.crosshair.classList.toggle('hidden', !(player.aiming || (player.hasWeaponEquipped && !veh)));

    if (this.mapTimer <= 0) {
      this.mapTimer = 0.12;
      const m = game.missions.getMarked() || { x: player.x + 1000, z: player.z + 1000 };
      game.world.drawMap(this.minimapCtx, 220, { x: player.x, z: player.z, heading: player.heading }, m, false);
      if (!this.el.mapModal.classList.contains('hidden')) {
        game.world.drawMap(this.bigmapCtx, 900, { x: player.x, z: player.z, heading: player.heading }, m, true);
      }
    }

    // interaction prompt
    if (game.currentPrompt) this.setPrompt(game.currentPrompt.text, game.currentPrompt.key || 'E');
    else this.setPrompt(null);
  }

  openMap() {
    this.el.mapModal.classList.remove('hidden');
    const player = this.game.player;
    const m = this.game.missions.getMarked() || { x: player.x, z: player.z };
    this.game.world.drawMap(this.bigmapCtx, 900, { x: player.x, z: player.z, heading: player.heading }, m, true);
    this.pauseGame(true);
  }

  closeMap() {
    if (this.el.mapModal.classList.contains('hidden')) return;
    this.el.mapModal.classList.add('hidden');
    this.pauseGame(false);
  }

  // ---------------- dialogue ----------------
  showDialogue(name, text, choices = [], portrait) {
    this.dialogueOpen = true;
    document.body.classList.add('dialogue-open');
    this.el.dialogue.classList.remove('hidden');
    this.el.dlgName.textContent = name || '—';
    this.el.dlgText.textContent = text;
    this.el.dlgPortrait.textContent = portrait || (name ? name[0] : '?');
    this.el.dlgChoices.innerHTML = '';
    for (const c of choices) {
      const b = document.createElement('button');
      b.textContent = c.text;
      b.addEventListener('click', () => {
        audio.sfx('ui');
        if (c.cb) c.cb();
        else this.hideDialogue();
      });
      this.el.dlgChoices.appendChild(b);
    }
    if (this.scriptQueue.length && this.scriptsActive) {
      const t = document.createElement('button');
      t.textContent = '▸ continuar';
      t.addEventListener('click', () => this.advanceScript());
      this.el.dlgChoices.appendChild(t);
    }
  }

  hideDialogue() {
    this.dialogueOpen = false;
    document.body.classList.remove('dialogue-open');
    this.el.dialogue.classList.add('hidden');
  }

  queueScripted(lines, onDone, auto = true) {
    this.scriptQueue = lines.map((l) => typeof l === 'string' ? { name: '', text: l, duration: 3800 } : l);
    this.scriptOnDone = onDone;
    this.scriptsActive = true;
    this.scriptAuto = auto;
    this.scriptTimer = 0;
    this._nextScript();
  }

  _nextScript() {
    if (!this.scriptQueue.length) {
      this.scriptsActive = false;
      this.hideDialogue();
      const cb = this.scriptOnDone;
      this.scriptOnDone = null;
      cb?.();
      return;
    }
    const line = this.scriptQueue.shift();
    this.scriptTimer = this.scriptAuto ? (line.duration || 3800) / 1000 : 9999;
    this.el.dialogue.classList.remove('hidden');
    this.dialogueOpen = true;
    document.body.classList.add('dialogue-open');
    this.el.dlgName.textContent = line.name || '—';
    this.el.dlgText.textContent = line.text;
    this.el.dlgPortrait.textContent = (line.name || '?')[0];
    this.el.dlgChoices.innerHTML = '';
    const b = document.createElement('button');
    b.textContent = 'continuar ▸';
    b.addEventListener('click', () => this.advanceScript());
    this.el.dlgChoices.appendChild(b);
  }

  advanceScript() {
    if (!this.scriptsActive) return;
    this._nextScript();
  }

  updateScript(dt) {
    if (!this.scriptsActive) return;
    if (this.el.dialogue.classList.contains('hidden')) return;
    if (!this.scriptAuto) return;
    this.scriptTimer -= dt;
    if (this.scriptTimer <= 0) this.advanceScript();
  }

  // ---------------- phone ----------------
  togglePhone() {
    if (this.phoneOpen) this.closePhone();
    else this.openPhone();
  }

  openPhone() {
    this.phoneOpen = true;
    this.el.phone.classList.remove('hidden');
    this.el.phoneHome.classList.remove('hidden');
    this.el.phoneContent.classList.add('hidden');
    this.pauseGame(true);
    this.game.input.exitLock();
    audio.sfx('ui');
  }

  closePhone() {
    this.phoneOpen = false;
    this.el.phone.classList.add('hidden');
    this.el.phoneContent.classList.add('hidden');
    this.el.phoneHome.classList.remove('hidden');
    this.pauseGame(false);
  }

  openApp(app) {
    const content = this.el.phoneContent;
    this.el.phoneHome.classList.add('hidden');
    content.classList.remove('hidden');
    content.innerHTML = '';
    const head = (title) => {
      const h = document.createElement('div');
      h.className = 'p-head';
      h.innerHTML = `<button class="p-back">←</button><b>${title}</b>`;
      h.querySelector('.p-back').addEventListener('click', () => {
        this.el.phoneHome.classList.remove('hidden');
        content.classList.add('hidden');
      });
      content.appendChild(h);
    };
    const game = this.game;
    switch (app) {
      case 'map': {
        head('Mapa');
        const cv = document.createElement('canvas');
        cv.width = 512; cv.height = 512;
        cv.id = 'phone-map-canvas';
        content.appendChild(cv);
        const player = game.player;
        game.world.drawMap(cv.getContext('2d'), 512, { x: player.x, z: player.z, heading: player.heading }, game.missions.getMarked() || { x: player.x, z: player.z }, true);
        const info = document.createElement('div');
        info.className = 'p-card';
        info.innerHTML = `<div class="t">${game.world.regionAt(player.x, player.z)}</div><div class="m">${Math.round(player.x)}, ${Math.round(player.z)} · ${formatMoney(game.money)}</div>`;
        content.appendChild(info);
        const btn = document.createElement('button');
        btn.className = 'p-btn';
        btn.textContent = 'Abrir mapa grande';
        btn.addEventListener('click', () => { this.closePhone(); this.openMap(); });
        content.appendChild(btn);
        break;
      }
      case 'messages': {
        head('Mensagens');
        const list = game.messages;
        if (!list.length) {
          content.innerHTML += '<div class="p-muted">Nenhuma mensagem ainda. Converse com NPCs e complete missões.</div>';
        }
        for (const msg of list) {
          const d = document.createElement('div');
          d.className = 'p-card' + (msg.unread ? ' unread' : '');
          d.innerHTML = `<div class="t">${msg.from}</div><div class="m">${msg.text}</div>`;
          d.addEventListener('click', () => { msg.unread = false; d.classList.remove('unread'); });
          content.appendChild(d);
        }
        const add = document.createElement('button');
        add.className = 'p-btn ghost';
        add.textContent = 'Mandar mensagem para Ayla';
        add.addEventListener('click', () => {
          game.addMessage('AYLA', game.randomAylaLine());
          this.openApp('messages');
        });
        content.appendChild(add);
        break;
      }
      case 'social': {
        head('LeoGram');
        for (const post of game.social) {
          const d = document.createElement('div');
          d.className = 'feed-post';
          d.innerHTML = `<div class="feed-top"><div class="feed-av"></div><b>@${post.user}</b></div><div class="feed-img">${post.tag}</div><div class="p-muted" style="margin-top:5px">${post.text}</div>`;
          content.appendChild(d);
        }
        break;
      }
      case 'bank': {
        head('Banco Leonora');
        const d = document.createElement('div');
        d.className = 'p-card';
        d.innerHTML = `<div class="p-muted">Saldo em conta</div><div class="balance-big">${formatMoney(game.bank)}</div><div class="p-muted">Carteira: ${formatMoney(game.money)}</div>`;
        content.appendChild(d);
        const dep = document.createElement('button');
        dep.className = 'p-btn';
        dep.textContent = 'Depositar $1.000';
        dep.addEventListener('click', () => {
          if (game.money < 1000) { game.notify('Dinheiro insuficiente.', 'bad'); return; }
          game.money -= 1000; game.bank += 1000;
          game.addMessage('BANCO LEONORA', 'Depósito de $1.000 confirmado.');
          this.openApp('bank');
        });
        content.appendChild(dep);
        const wd = document.createElement('button');
        wd.className = 'p-btn ghost';
        wd.style.marginLeft = '8px';
        wd.textContent = 'Sacar $1.000';
        wd.addEventListener('click', () => {
          if (game.bank < 1000) { game.notify('Saldo insuficiente.', 'bad'); return; }
          game.bank -= 1000; game.money += 1000;
          this.openApp('bank');
        });
        content.appendChild(wd);
        break;
      }
      case 'contacts': {
        head('Contatos');
        const contacts = [
          { name: 'AYLA', note: 'Parceira. Sempre com um plano.' },
          { name: 'TURCO', note: 'Oficina Turbo Norte. Paga bem.' },
          { name: 'MARINA', note: 'Aluga barcos nas Keys.' },
          ...game.npcs.list.slice(0, 6).map((n) => ({ name: n.name, note: `${n.job} · ${n.personality}` })),
        ];
        for (const c of contacts) {
          const d = document.createElement('div');
          d.className = 'p-card';
          d.innerHTML = `<div class="t">${c.name}</div><div class="m">${c.note}</div>`;
          content.appendChild(d);
        }
        break;
      }
      case 'settings': {
        head('Ajustes');
        const d = document.createElement('div');
        d.className = 'p-card';
        d.innerHTML = `<div class="t">Qualidade: ${game.quality.toUpperCase()}</div><div class="m">Use o menu de pausa para gráficos, áudio e sensibilidade.</div>`;
        content.appendChild(d);
        const b = document.createElement('button');
        b.className = 'p-btn';
        b.textContent = 'Abrir configurações';
        b.addEventListener('click', () => { this.closePhone(); this.openSettings(); });
        content.appendChild(b);
        break;
      }
      case 'camera': {
        head('Câmera');
        const cv = document.createElement('canvas');
        cv.width = 320; cv.height = 180;
        cv.style.width = '100%';
        cv.style.borderRadius = '10px';
        content.appendChild(cv);
        // draw the renderer frame
        try {
          const src = game.engine.renderer.domElement;
          cv.getContext('2d').drawImage(src, 0, 0, 320, 180);
        } catch {}
        const b = document.createElement('button');
        b.className = 'p-btn';
        b.textContent = 'Tirar foto';
        b.addEventListener('click', () => {
          try {
            const src = game.engine.renderer.domElement;
            const shot = document.createElement('canvas');
            shot.width = 320; shot.height = 180;
            shot.getContext('2d').drawImage(src, 0, 0, 320, 180);
            game.photos.push(shot.toDataURL('image/jpeg', 0.7));
            game.notify('Foto salva na galeria.', 'gold');
            audio.sfx('click');
          } catch { game.notify('Não foi possível tirar a foto.', 'bad'); }
        });
        content.appendChild(b);
        for (const src of game.photos.slice(-4)) {
          const img = document.createElement('img');
          img.src = src;
          img.style.cssText = 'width:48%;border-radius:6px;margin:6px 1%;border:1px solid rgba(255,255,255,.1)';
          content.appendChild(img);
        }
        break;
      }
      case 'music': {
        head('Rádio');
        const stations = ['RÁDIO MARÉ — SYNTHWAVE', 'CALOR 102 — LATINA', 'NOITE FM — CHILL'];
        stations.forEach((name, i) => {
          const d = document.createElement('div');
          d.className = 'music-station' + (audio.musicOn && audio.station === i ? ' active' : '');
          d.innerHTML = `<span>${name}</span><button class="p-btn">${audio.musicOn && audio.station === i ? 'Tocando' : 'Ouvir'}</button>`;
          d.querySelector('button').addEventListener('click', () => {
            audio.setStation(i);
            if (!audio.musicOn) audio.toggleMusic(true);
            this.openApp('music');
          });
          content.appendChild(d);
        });
        const stop = document.createElement('button');
        stop.className = 'p-btn ghost';
        stop.textContent = audio.musicOn ? 'Desligar rádio' : 'Ligar rádio';
        stop.addEventListener('click', () => { audio.toggleMusic(); this.openApp('music'); });
        content.appendChild(stop);
        break;
      }
      case 'help': {
        head('Controles');
        content.innerHTML += `<div class="p-card"><div class="t">Teclado</div><div class="m">WASD mover · Shift correr · Espaço pular · E interagir · F entrar/sair · Tab celular · M mapa · 2 trocar personagem · Clique socar/atirar · Botão direito mirar · R câmera do veículo · H buzina · L faróis · G freio de mão · X recarregar · Esc pausa</div></div>
        <div class="p-card"><div class="t">Celular / Android</div><div class="m">Joystick esquerdo · arraste a tela para câmera · botões à direita para correr, pular, atacar, entrar em veículo, trocar personagem, mapa e celular.</div></div>`;
        break;
      }
      default: {
        head('Leonora OS');
        content.innerHTML += '<div class="p-muted">Aplicativo indisponível.</div>';
      }
    }
  }

  openSettings() {
    this.el.settings.classList.remove('hidden');
    this.el.credits.classList.add('hidden');
    this.pauseGame(true);
  }

  showArrest(sub, fine) {
    this.el.arrest.classList.remove('hidden');
    this.el.arrestSub.textContent = sub;
    this.el.arrestFine.textContent = fine ? `Multa: ${formatMoney(fine)}` : '';
  }

  hideArrest() { this.el.arrest.classList.add('hidden'); }

  hideLoading() {
    this.el.loading.classList.add('hidden');
  }

  setLoading(pct, note) {
    this.el.loadFill.style.width = `${pct}%`;
    if (note) this.el.loadNote.textContent = note;
  }

  showEnding() {
    const d = document.createElement('div');
    d.className = 'overlay';
    d.style.cssText = 'background:rgba(3,6,12,.92);z-index:75;flex-direction:column;text-align:center;padding:30px';
    d.innerHTML = `<div style="max-width:640px">
      <div style="color:var(--gold);letter-spacing:.4em;font-size:11px">FIM DA CAMPANHA</div>
      <h1 style="font-size:clamp(28px,6vw,64px);letter-spacing:.06em;margin:14px 0">VIDA CRIMINAL<span style="display:block;color:transparent;-webkit-text-stroke:1px var(--pink)">LEONORA</span></h1>
      <p style="color:#a9c1cb;line-height:1.6;font-size:13px">Diego e Ayla sobreviveram à guerra pelo porto. A cidade continua viva, com novos problemas e novas oportunidades.<br><br>O mundo aberto permanece liberado: missões secundárias, propriedades, corridas, pesca e exploração.</p>
      <button class="btn primary" style="margin:18px auto 0;text-align:center" id="end-continue">Continuar jogando</button>
    </div>`;
    document.body.appendChild(d);
    d.querySelector('#end-continue').addEventListener('click', () => {
      d.remove();
      this.pauseGame(false);
    });
    this.pauseGame(true);
  }

  updateFPS(dt) {
    this.fpsSamples.push(1 / Math.max(0.0001, dt));
    if (this.fpsSamples.length > 30) this.fpsSamples.shift();
    this.fps = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
  }
}
