/**
 * Antigravity Typing Trainer - Procedural Web Audio & Metronome Engine
 * Interactive low-latency mechanical switch synthesis, rhythmic metronome cadence,
 * error feedback, and milestone chimes — 100% Web Audio API, zero external assets.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.soundType = 'blue'; // 'blue' | 'thock' | 'typewriter' | 'silent' | 'off'
    this.volume = 0.42;
    this.initialized = false;

    // Metronome cadence state
    this.metronomeEnabled = false;
    this.metronomeBpm = 180;
    this.metronomeTimer = null;
    this.metronomeBeatIndex = 0;
  }

  init() {
    if (this.initialized && this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx({ latencyHint: 'interactive' });
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
        this.initialized = true;
      }
    } catch (e) {
      console.warn('Web Audio API not supported:', e);
    }
  }

  _ensureRunning() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  setSoundType(type) {
    this.soundType = type;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  playKeyPress(isSpace = false) {
    if (this.soundType === 'off') return;
    if (!this._ensureRunning()) return;

    const t = this.ctx.currentTime;
    switch (this.soundType) {
      case 'blue':
        this._playClickySwitch(t, isSpace);
        break;
      case 'thock':
        this._playThockSwitch(t, isSpace);
        break;
      case 'typewriter':
        this._playTypewriterSwitch(t, isSpace);
        break;
      case 'silent':
        this._playSilentSwitch(t, isSpace);
        break;
      default:
        this._playClickySwitch(t, isSpace);
    }
  }

  playError() {
    if (this.soundType === 'off') return;
    if (!this._ensureRunning()) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(72, t + 0.11);

    gain.gain.setValueAtTime(this.volume * 0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.12);
  }

  playUnlockChime() {
    if (this.soundType === 'off') return;
    if (!this._ensureRunning()) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    const now = this.ctx.currentTime;
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.065;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(this.volume * 0.28, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  }

  // Metronome for steady Inter-Keystroke Interval (IKI) rhythm training
  setMetronome(enabled, bpm = 180) {
    this.metronomeEnabled = !!enabled;
    this.metronomeBpm = Math.max(60, Math.min(480, parseInt(bpm, 10) || 180));
    if (!this.metronomeEnabled) {
      this.stopMetronome();
    }
  }

  startMetronome() {
    if (!this.metronomeEnabled) return;
    this.stopMetronome();
    if (!this._ensureRunning()) return;

    this.metronomeBeatIndex = 0;
    const intervalMs = Math.round(60000 / this.metronomeBpm);
    this._playMetronomeTick(true);
    this.metronomeTimer = setInterval(() => {
      if (!this.metronomeEnabled) {
        this.stopMetronome();
        return;
      }
      this.metronomeBeatIndex = (this.metronomeBeatIndex + 1) % 4;
      this._playMetronomeTick(this.metronomeBeatIndex === 0);
    }, intervalMs);
  }

  stopMetronome() {
    if (this.metronomeTimer) {
      clearInterval(this.metronomeTimer);
      this.metronomeTimer = null;
    }
  }

  _playMetronomeTick(isAccent) {
    if (!this._ensureRunning()) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(isAccent ? 980 : 720, t);
    osc.frequency.exponentialRampToValueAtTime(isAccent ? 520 : 420, t + 0.03);

    gain.gain.setValueAtTime(this.volume * (isAccent ? 0.35 : 0.2), t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.04);
  }

  // Mechanical Clicky Switch (Cherry MX Blue)
  _playClickySwitch(t, isSpace) {
    const baseFreq = isSpace ? 1750 : 2500 + Math.random() * 450;

    const clickOsc = this.ctx.createOscillator();
    const clickGain = this.ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(baseFreq, t);
    clickOsc.frequency.exponentialRampToValueAtTime(780, t + 0.025);

    clickGain.gain.setValueAtTime(this.volume * 0.45, t);
    clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.025);

    clickOsc.connect(clickGain);
    clickGain.connect(this.masterGain);
    clickOsc.start(t);
    clickOsc.stop(t + 0.026);

    const thudOsc = this.ctx.createOscillator();
    const thudGain = this.ctx.createGain();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(isSpace ? 140 : 210, t);
    thudOsc.frequency.exponentialRampToValueAtTime(60, t + 0.04);

    thudGain.gain.setValueAtTime(this.volume * 0.38, t);
    thudGain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);

    thudOsc.connect(thudGain);
    thudGain.connect(this.masterGain);
    thudOsc.start(t);
    thudOsc.stop(t + 0.042);
  }

  // Deep Thock Switch (Lubed PBT / Holy Panda)
  _playThockSwitch(t, isSpace) {
    const thockOsc = this.ctx.createOscillator();
    const thockGain = this.ctx.createGain();

    thockOsc.type = 'sine';
    const startFreq = isSpace ? 260 : 360 + Math.random() * 45;
    thockOsc.frequency.setValueAtTime(startFreq, t);
    thockOsc.frequency.exponentialRampToValueAtTime(85, t + 0.06);

    thockGain.gain.setValueAtTime(this.volume * 0.65, t);
    thockGain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    const bufferSize = Math.floor(this.ctx.sampleRate * 0.02);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.setValueAtTime(1150, t);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(this.volume * 0.22, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.02);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    thockOsc.connect(thockGain);
    thockGain.connect(this.masterGain);

    thockOsc.start(t);
    thockOsc.stop(t + 0.062);
    noise.start(t);
    noise.stop(t + 0.022);
  }

  // Classic Mechanical Typewriter Strike
  _playTypewriterSwitch(t, isSpace) {
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.032);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isSpace ? 900 : 1900 + Math.random() * 400, t);
    filter.Q.setValueAtTime(2.0, t);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(this.volume * 0.7, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.032);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(t);
    noise.stop(t + 0.035);
  }

  // Silent Linear Tactile
  _playSilentSwitch(t, isSpace) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(isSpace ? 150 : 220, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.03);

    gain.gain.setValueAtTime(this.volume * 0.24, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.032);
  }
}

window.soundEngine = new SoundEngine();
