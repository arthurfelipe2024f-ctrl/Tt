import { clamp, pick } from './utils.js';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.volume = 0.65;
    this.musicVolume = 0.35;
    this.eng = null;
    this.musicTimer = null;
    this.station = 0;
    this.musicOn = false;
    this.rainGain = null;
    this.waveGain = null;
    this.sirenNodes = null;
    this.sirenLevel = 0;
    this.lastStep = 0;
    this._musicStep = 0;
  }

  init() {
    if (this.ctx) { this.ctx.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.volume;
    this.master.connect(this.ctx.destination);

    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 4;
    comp.connect(this.master);
    this.bus = comp;

    this._startAmbience();
  }

  setVolume(v) {
    this.volume = v;
    if (this.master) this.master.gain.value = v;
  }

  _noiseBuffer(seconds = 2, brown = false) {
    if (!this._noiseBuf) {
      const len = this.ctx.sampleRate * seconds;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
        else d[i] = w;
      }
      this._noiseBuf = buf;
    }
    return this._noiseBuf;
  }

  _startAmbience() {
    const ctx = this.ctx;
    const noise = ctx.createBufferSource();
    noise.buffer = this._noiseBuffer(3, true);
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 420;
    const g = ctx.createGain(); g.gain.value = 0.035;
    noise.connect(lp).connect(g).connect(this.bus); noise.start();
    this.cityGain = g;

    const wave = ctx.createBufferSource();
    wave.buffer = this._noiseBuffer(3, false);
    wave.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 550; bp.Q.value = 0.7;
    const wg = ctx.createGain(); wg.gain.value = 0;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.016;
    lfo.connect(lfoGain).connect(wg.gain); lfo.start();
    wave.connect(bp).connect(wg).connect(this.bus); wave.start();
    this.waveGain = wg;

    const rain = ctx.createBufferSource();
    rain.buffer = this._noiseBuffer(3, false); rain.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1300;
    const rg = ctx.createGain(); rg.gain.value = 0;
    rain.connect(hp).connect(rg).connect(this.bus); rain.start();
    this.rainGain = rg;
  }

  update(dt, { rain = 0, nearOcean = false, night = 0 } = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (this.rainGain) this.rainGain.gain.setTargetAtTime(rain * 0.11, t, 0.6);
    if (this.waveGain) this.waveGain.gain.setTargetAtTime(nearOcean ? 0.055 : 0.008, t, 0.7);
    if (this.cityGain) this.cityGain.gain.setTargetAtTime(night > 0.5 ? 0.02 : 0.038, t, 0.8);
    if (this.sirenNodes) {
      const target = this.sirenLevel;
      this.sirenNodes.g.gain.setTargetAtTime(target * 0.045, t, 0.15);
    }
  }

  tone({ freq = 440, type = 'sine', dur = 0.12, gain = 0.15, slide = 0, delay = 0, attack = 0.005 }) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(this.bus);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }

  noiseBurst({ dur = 0.15, gain = 0.2, freq = 900, type = 'lowpass', q = 1 }) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this._noiseBuffer(1, false);
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(this.bus);
    src.start(t0); src.stop(t0 + dur + 0.02);
  }

  sfx(name) {
    if (!this.ctx) return;
    switch (name) {
      case 'click': this.tone({ freq: 720, type: 'sine', dur: 0.05, gain: 0.05 }); break;
      case 'ui': this.tone({ freq: 520, type: 'triangle', dur: 0.07, gain: 0.055, slide: 180 }); break;
      case 'pickup': this.tone({ freq: 660, dur: 0.09, gain: 0.1 }); this.tone({ freq: 990, dur: 0.14, gain: 0.08, delay: 0.07 }); break;
      case 'cash': this.tone({ freq: 880, dur: 0.08, gain: 0.1 }); this.tone({ freq: 1320, dur: 0.1, gain: 0.08, delay: 0.06 }); this.tone({ freq: 1760, dur: 0.16, gain: 0.06, delay: 0.12 }); break;
      case 'punch': this.noiseBurst({ dur: 0.09, gain: 0.28, freq: 300 }); this.tone({ freq: 110, type: 'triangle', dur: 0.1, gain: 0.2, slide: -60 }); break;
      case 'hit': this.noiseBurst({ dur: 0.14, gain: 0.32, freq: 180 }); break;
      case 'shot': this.noiseBurst({ dur: 0.14, gain: 0.6, freq: 900 }); this.tone({ freq: 90, type: 'square', dur: 0.12, gain: 0.3, slide: -50 }); break;
      case 'reload': this.tone({ freq: 300, type: 'square', dur: 0.05, gain: 0.05 }); this.tone({ freq: 220, type: 'square', dur: 0.06, gain: 0.06, delay: 0.16 }); break;
      case 'jump': this.tone({ freq: 300, type: 'sine', dur: 0.12, gain: 0.05, slide: 120 }); break;
      case 'land': this.noiseBurst({ dur: 0.1, gain: 0.1, freq: 250 }); break;
      case 'splash': this.noiseBurst({ dur: 0.35, gain: 0.18, freq: 1200 }); break;
      case 'door': this.tone({ freq: 160, type: 'sawtooth', dur: 0.1, gain: 0.04, slide: -40 }); break;
      case 'error': this.tone({ freq: 180, type: 'square', dur: 0.18, gain: 0.07 }); break;
      case 'success': this.tone({ freq: 523, dur: 0.12, gain: 0.09 }); this.tone({ freq: 659, dur: 0.12, gain: 0.09, delay: 0.1 }); this.tone({ freq: 784, dur: 0.22, gain: 0.09, delay: 0.2 }); break;
      case 'horn': this.tone({ freq: 392, type: 'square', dur: 0.3, gain: 0.09 }); this.tone({ freq: 494, type: 'square', dur: 0.3, gain: 0.07 }); break;
      case 'engineStart': this.noiseBurst({ dur: 0.4, gain: 0.06, freq: 200 }); this.tone({ freq: 60, type: 'sawtooth', dur: 0.4, gain: 0.06 }); break;
      case 'switch': this.tone({ freq: 200, type: 'sine', dur: 0.5, gain: 0.06, slide: 600 }); break;
      case 'alarm': this.tone({ freq: 600, type: 'square', dur: 0.2, gain: 0.05 }); this.tone({ freq: 900, type: 'square', dur: 0.2, gain: 0.05, delay: 0.22 }); break;
    }
  }

  footstep(run) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastStep < (run ? 0.24 : 0.4)) return;
    this.lastStep = now;
    this.noiseBurst({ dur: 0.06, gain: 0.055, freq: 450 + Math.random() * 220 });
  }

  startEngine() {
    if (!this.ctx || this.eng) return;
    const ctx = this.ctx;
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 45;
    const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = 23;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320;
    const g = ctx.createGain(); g.gain.value = 0.0;
    o1.connect(lp); o2.connect(lp); lp.connect(g).connect(this.bus);
    o1.start(); o2.start();
    g.gain.setTargetAtTime(0.05, ctx.currentTime, 0.2);
    this.eng = { o1, o2, lp, g };
    this.sfx('engineStart');
  }

  setEngine(speedNorm, throttle) {
    if (!this.eng) return;
    const t = this.ctx.currentTime;
    const rpm = 0.25 + speedNorm * 0.75 + Math.abs(throttle) * 0.12;
    this.eng.o1.frequency.setTargetAtTime(42 + rpm * 145, t, 0.09);
    this.eng.o2.frequency.setTargetAtTime(22 + rpm * 72, t, 0.09);
    this.eng.lp.frequency.setTargetAtTime(240 + rpm * 900, t, 0.12);
    this.eng.g.gain.setTargetAtTime(0.032 + Math.abs(throttle) * 0.035, t, 0.15);
  }

  stopEngine() {
    if (!this.eng) return;
    const t = this.ctx.currentTime;
    this.eng.g.gain.setTargetAtTime(0.0001, t, 0.1);
    const eng = this.eng;
    setTimeout(() => { try { eng.o1.stop(); eng.o2.stop(); } catch {} }, 500);
    this.eng = null;
  }

  setSiren(level) {
    this.sirenLevel = clamp(level, 0, 1);
    if (!this.ctx) return;
    if (!this.sirenNodes) {
      const ctx = this.ctx;
      const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 700;
      const lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 0.7;
      const lg = ctx.createGain(); lg.gain.value = 280;
      lfo.connect(lg).connect(o.frequency);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800;
      const g = ctx.createGain(); g.gain.value = 0;
      o.connect(f).connect(g).connect(this.bus);
      o.start(); lfo.start();
      this.sirenNodes = { o, lfo, g };
    }
  }

  // ---------- procedural radio ----------
  toggleMusic(on) {
    this.musicOn = on ?? !this.musicOn;
    if (!this.ctx) return;
    if (this.musicOn) {
      if (this.musicTimer) clearInterval(this.musicTimer);
      this._musicStep = 0;
      this.musicTimer = setInterval(() => this._musicTick(), 190);
    } else if (this.musicTimer) {
      clearInterval(this.musicTimer); this.musicTimer = null;
    }
  }

  setStation(i) {
    this.station = i;
    this._musicStep = 0;
  }

  get stationName() {
    return ['RÁDIO MARÉ — SYNTHWAVE', 'CALOR 102 — LATINA', 'NOITE FM — CHILL'][this.station] || '';
  }

  _musicTick() {
    if (!this.ctx || !this.musicOn) return;
    const step = this._musicStep++;
    const t = this.ctx.currentTime;
    const styles = [
      { bass: [55, 55, 65.4, 49], scale: [220, 261.6, 329.6, 392, 440, 523.3], bpm: 104 },
      { bass: [65.4, 65.4, 73.4, 82.4], scale: [261.6, 293.7, 329.6, 392, 440, 523.3], bpm: 118 },
      { bass: [49, 55, 58.3, 65.4], scale: [196, 233, 261.6, 293.7, 349.2, 392], bpm: 82 },
    ];
    const st = styles[this.station] || styles[0];
    const bar = Math.floor(step / 16) % 4;
    const beat = step % 16;
    if (beat % 4 === 0) this._note(st.bass[bar] * 2, 'triangle', 0.34, 0.11, t);
    if (beat % 2 === 0) this._note(st.bass[bar], 'sine', 0.28, 0.09, t);
    if (beat % 4 === 2) this._noiseMusic(0.05, 0.02, t);
    if (step % 2 === 0) {
      const n = st.scale[Math.floor(Math.random() * st.scale.length)];
      this._note(n, 'sine', 0.18, 0.035, t);
    }
    if (beat === 0 || beat === 8) {
      const chord = [st.scale[0], st.scale[2], st.scale[4]];
      chord.forEach((n) => this._note(n, 'triangle', 0.9, 0.018, t));
    }
    if (this.station === 0 && step % 8 === 0) this._note(st.scale[3] * 2, 'square', 0.12, 0.012, t);
  }

  _note(freq, type, dur, gain, t0) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(this.bus); o.start(t0); o.stop(t0 + dur + 0.05);
  }

  _noiseMusic(dur, gain, t0) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this._noiseBuffer(1, false);
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 5000;
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(this.bus); src.start(t0); src.stop(t0 + dur + 0.01);
  }
}

export const audio = new AudioEngine();
