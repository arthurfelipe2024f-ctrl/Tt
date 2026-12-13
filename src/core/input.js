import { clamp } from './utils.js';

const KEYMAP = {
  KeyW: 'up', ArrowUp: 'up',
  KeyS: 'down', ArrowDown: 'down',
  KeyA: 'left', ArrowLeft: 'left',
  KeyD: 'right', ArrowRight: 'right',
  ShiftLeft: 'run', ShiftRight: 'run',
  Space: 'jump',
  KeyE: 'interact',
  KeyF: 'enter',
  Tab: 'phone',
  KeyM: 'map',
  Digit2: 'switch',
  Digit1: 'switch',
  Escape: 'pause',
  KeyR: 'camera',
  KeyH: 'horn',
  KeyL: 'lights',
  KeyG: 'handbrake',
  KeyQ: 'melee',
  KeyX: 'reload',
  KeyC: 'crouch',
  KeyT: 'weapon',
  Enter: 'confirm',
};

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.look = { x: 0, y: 0 };
    this.listeners = new Map();
    this.joystick = { x: 0, y: 0, active: false };
    this.touchLook = null;
    this.driving = false;
    this.enabled = true;
    this.pointerLocked = false;
    this.sensitivity = 1;
    this.attackHeld = false;
    this.aimHeld = false;
    this.gasTouch = false;
    this.brakeTouch = false;
    this.handbrakeTouch = false;
    this._bindKeyboard();
    this._bindPointer();
    this._bindTouch();
  }

  on(action, fn) {
    if (!this.listeners.has(action)) this.listeners.set(action, []);
    this.listeners.get(action).push(fn);
    return () => {
      const a = this.listeners.get(action);
      if (a) a.splice(a.indexOf(fn), 1);
    };
  }

  emit(action, payload) {
    const arr = this.listeners.get(action);
    if (!arr) return;
    for (const fn of arr) fn(payload);
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      const act = KEYMAP[e.code];
      if (!act) return;
      if (['phone', 'map', 'jump', 'interact', 'pause', 'confirm'].includes(act)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(act);
      if (act === 'phone') this.emit('phone');
      else if (act === 'map') this.emit('map');
      else if (act === 'pause') this.emit('pause');
      else if (act === 'switch') this.emit('switch');
      else if (act === 'interact') this.emit('interact');
      else if (act === 'enter') this.emit('enter');
      else if (act === 'camera') this.emit('camera');
      else if (act === 'horn') this.emit('horn');
      else if (act === 'lights') this.emit('lights');
      else if (act === 'confirm') this.emit('confirm');
      else if (act === 'melee') this.emit('attackDown');
      else if (act === 'reload') this.emit('reload');
      else if (act === 'weapon') this.emit('weapon');
      else if (act === 'jump' && this.driving) this.emit('handbrakeKey');
    });
    window.addEventListener('keyup', (e) => {
      const act = KEYMAP[e.code];
      if (act) this.keys.delete(act);
    });
    window.addEventListener('blur', () => this.keys.clear());
  }

  _bindPointer() {
    const el = this.canvas;
    el.addEventListener('mousedown', (e) => {
      if (!this.enabled) return;
      if (e.button === 0) {
        if (!this.pointerLocked && !this.driving && window.matchMedia('(pointer: fine)').matches) {
          this.requestLock();
          this.emit('attack');
        } else {
          this.attackHeld = true;
          this.emit('attackDown');
        }
      }
      if (e.button === 2) { this.aimHeld = true; this.emit('aim', true); }
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) { this.attackHeld = false; this.emit('attackUp'); }
      if (e.button === 2) { this.aimHeld = false; this.emit('aim', false); }
    });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('mousemove', (e) => {
      if (!this.enabled) return;
      if (this.pointerLocked || this.dragging) {
        this.look.x += e.movementX || 0;
        this.look.y += e.movementY || 0;
      }
    });
    el.addEventListener('mousedown', (e) => { if (!this.pointerLocked) this.dragging = true; });
    window.addEventListener('mouseup', () => { this.dragging = false; });
    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === el;
    });
    // wheel changes camera distance
    el.addEventListener('wheel', (e) => { this.emit('cameraWheel', e.deltaY); }, { passive: true });
  }

  requestLock() {
    try { this.canvas.requestPointerLock?.(); } catch {}
  }

  exitLock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  _bindTouch() {
    const joy = document.getElementById('joystick');
    const stick = document.getElementById('stick');
    let joyId = null;
    const setJoy = (e) => {
      const r = joy.getBoundingClientRect();
      let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      let dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const len = Math.hypot(dx, dy);
      if (len > 1) { dx /= len; dy /= len; }
      this.joystick.x = dx; this.joystick.y = dy;
      if (stick) stick.style.transform = `translate(${dx * 26}px, ${dy * 26}px)`;
    };
    if (joy) {
      joy.addEventListener('pointerdown', (e) => {
        joyId = e.pointerId; this.joystick.active = true;
        joy.setPointerCapture(e.pointerId); setJoy(e); e.preventDefault();
      });
      joy.addEventListener('pointermove', (e) => { if (e.pointerId === joyId) { setJoy(e); e.preventDefault(); } });
      const end = (e) => {
        if (e.pointerId !== joyId) return;
        joyId = null; this.joystick.active = false; this.joystick.x = 0; this.joystick.y = 0;
        if (stick) stick.style.transform = 'translate(0,0)';
      };
      joy.addEventListener('pointerup', end);
      joy.addEventListener('pointercancel', end);
    }

    // camera drag on the canvas (touch): exclude UI via pointer target
    let lookId = null, last = { x: 0, y: 0 };
    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      if (e.clientX < window.innerWidth * 0.38 && e.clientY > window.innerHeight * 0.5) return;
      lookId = e.pointerId; last = { x: e.clientX, y: e.clientY };
    });
    this.canvas.addEventListener('pointermove', (e) => {
      if (e.pointerId !== lookId) return;
      this.look.x += (e.clientX - last.x) * 1.7;
      this.look.y += (e.clientY - last.y) * 1.7;
      last = { x: e.clientX, y: e.clientY };
    });
    const endLook = (e) => { if (e.pointerId === lookId) lookId = null; };
    this.canvas.addEventListener('pointerup', endLook);
    this.canvas.addEventListener('pointercancel', endLook);
  }

  bindActionButtons() {
    document.querySelectorAll('[data-act]').forEach((btn) => {
      const act = btn.dataset.act;
      const down = (e) => {
        e.preventDefault();
        btn.classList.add('active');
        if (act === 'gas') this.gasTouch = true;
        else if (act === 'brake') this.brakeTouch = true;
        else if (act === 'handbrake') this.handbrakeTouch = true;
        else if (act === 'run') this.keys.add('run');
        else if (act === 'attack') { this.attackHeld = true; this.emit('attackDown'); }
        else if (act === 'aim') { this.aimHeld = true; this.emit('aim', true); }
        else if (act === 'interact') this.emit('interact');
        else if (act === 'enter' || act === 'exit') this.emit('enter');
        else if (act === 'jump') { this.keys.add('jump'); this.emit('jump'); }
        else if (act === 'phone') this.emit('phone');
        else if (act === 'map') this.emit('map');
        else if (act === 'switch') this.emit('switch');
        else if (act === 'camera') this.emit('camera');
        else if (act === 'horn') this.emit('horn');
        else if (act === 'weapon') { this.emit('weapon'); }
      };
      const up = (e) => {
        e.preventDefault();
        btn.classList.remove('active');
        if (act === 'gas') this.gasTouch = false;
        else if (act === 'brake') this.brakeTouch = false;
        else if (act === 'handbrake') this.handbrakeTouch = false;
        else if (act === 'run') this.keys.delete('run');
        else if (act === 'attack') { this.attackHeld = false; this.emit('attackUp'); }
        else if (act === 'aim') { this.aimHeld = false; this.emit('aim', false); }
        else if (act === 'jump') this.keys.delete('jump');
      };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', (e) => { if (e.buttons) up(e); });
    });
  }

  consumeLook() {
    const x = this.look.x * 0.0022 * this.sensitivity;
    const y = this.look.y * 0.0022 * this.sensitivity;
    this.look.x = 0; this.look.y = 0;
    return { x, y };
  }

  moveVector() {
    let x = 0, z = 0;
    if (this.keys.has('up')) z += 1;
    if (this.keys.has('down')) z -= 1;
    if (this.keys.has('left')) x -= 1;
    if (this.keys.has('right')) x += 1;
    if (this.joystick.active) { x += this.joystick.x; z += -this.joystick.y; }
    const len = Math.hypot(x, z);
    if (len > 1) { x /= len; z /= len; }
    return { x, z, len: Math.min(len, 1) };
  }

  get run() { return this.keys.has('run'); }

  throttle() {
    let t = 0;
    if (this.keys.has('up')) t += 1;
    if (this.keys.has('down')) t -= 1;
    if (this.gasTouch) t += 1;
    if (this.brakeTouch) t -= 1;
    return clamp(t, -1, 1);
  }

  steer() {
    let s = 0;
    if (this.keys.has('left')) s -= 1;
    if (this.keys.has('right')) s += 1;
    if (this.joystick.active) s += this.joystick.x;
    return clamp(s, -1, 1);
  }

  get handbrake() {
    return this.keys.has('handbrake') || this.handbrakeTouch || (this.keys.has('jump') && this.driving);
  }

  setDriving(v) {
    this.driving = v;
    document.getElementById('touch-drive')?.classList.toggle('hidden', !v);
    document.getElementById('touch-right')?.classList.toggle('hidden', v);
  }

  clearKeys() {
    this.keys.clear();
    this.attackHeld = false;
    this.aimHeld = false;
    this.gasTouch = false;
    this.brakeTouch = false;
    this.handbrakeTouch = false;
  }
}
