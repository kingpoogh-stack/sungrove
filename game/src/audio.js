// SUNGROVE WebAudio Synthesizer & Music

class SoundSystem {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicInterval = null;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      this.ctx = new AudioCtx();
    }
  }

  playTone(freq, type, duration, vol = 0.1) {
    if (this.muted || !this.ctx) return;
    try {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio context error ignored
    }
  }

  playPlant() {
    this.init();
    this.playTone(320, 'sine', 0.15, 0.15);
    setTimeout(() => this.playTone(480, 'sine', 0.2, 0.15), 100);
  }

  playWater() {
    this.init();
    // white noise-like bubbling effect or gentle frequency sweep
    if (this.muted || !this.ctx) return;
    try {
      const bufferSize = this.ctx.sampleRate * 0.3;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 800;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start();
    } catch (e) {}
  }

  playHarvest() {
    this.init();
    this.playTone(523.25, 'triangle', 0.12, 0.2); // C5
    setTimeout(() => this.playTone(659.25, 'triangle', 0.15, 0.2), 80); // E5
    setTimeout(() => this.playTone(783.99, 'triangle', 0.25, 0.2), 160); // G5
  }

  playCoin() {
    this.init();
    this.playTone(880, 'sine', 0.1, 0.15);
    setTimeout(() => this.playTone(1320, 'sine', 0.2, 0.15), 90);
  }

  playClick() {
    this.init();
    this.playTone(400, 'sine', 0.05, 0.08);
  }

  startMusic() {
    if (this.musicInterval || this.muted) return;
    this.init();
    // Gentle pentatonic chime loop
    const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
    this.musicInterval = setInterval(() => {
      if (Math.random() < 0.6) {
        const note = notes[Math.floor(Math.random() * notes.length)];
        this.playTone(note, 'sine', 0.8, 0.04);
      }
    }, 2500);
  }

  stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}

export const audio = new SoundSystem();
