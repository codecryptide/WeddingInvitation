// Pure Web Audio API Cozy Arabian Oasis × Harvest Moon Lullaby Engine
// Zero external MP3 dependencies — plus optional custom audio file support.

class OasisAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private loopTimer: number | null = null;
  private masterGain: GainNode | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private step = 0;

  // D Hijaz / Maqam scale notes (Hz) for gentle, magical Arabian × Cozy Village vibe
  private readonly melodyNotes: (number | null)[] = [
    293.66, 311.13, 369.99, 392.0,
    440.0, 392.0, 369.99, null,
    466.16, 440.0, 392.0, 369.99,
    311.13, 293.66, null, null,
    440.0, 466.16, 554.37, 587.33,
    554.37, 466.16, 440.0, null,
    392.0, 369.99, 311.13, 369.99,
    293.66, null, 220.0, null,
  ];

  private readonly bassNotes: (number | null)[] = [
    146.83, null, null, null,
    146.83, null, 110.0, null,
    155.56, null, null, null,
    146.83, null, 110.0, null,
    146.83, null, null, null,
    196.0, null, 185.0, null,
    155.56, null, 110.0, null,
    146.83, null, null, null,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playPluck(freq: number, duration: number, volume: number, type: OscillatorType = 'triangle') {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value = 0.14;

    osc.connect(filter);
    osc2.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  start(customUrl?: string) {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (customUrl) {
      if (!this.customAudio) {
        this.customAudio = new Audio(customUrl);
        this.customAudio.loop = true;
        this.customAudio.volume = 0.45;
      }
      this.customAudio.play().catch(() => {
        this.startSynthLoop();
      });
      return;
    }

    this.startSynthLoop();
  }

  private startSynthLoop() {
    this.ensureContext();
    if (this.loopTimer !== null) return;

    const tick = () => {
      if (!this.isPlaying) return;
      const idx = this.step % this.melodyNotes.length;
      const mel = this.melodyNotes[idx];
      const bass = this.bassNotes[idx];
      if (mel) {
        this.playPluck(mel, 0.75, 0.32, 'triangle');
      }
      if (bass) {
        this.playPluck(bass, 1.35, 0.24, 'sine');
      }
      this.step++;
    };

    tick();
    this.loopTimer = window.setInterval(tick, 430);
  }

  stop() {
    this.isPlaying = false;
    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.loopTimer !== null) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  toggle(customUrl?: string): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start(customUrl);
      return true;
    }
  }

  getPlaying(): boolean {
    return this.isPlaying;
  }

  playChime(kind: 'open' | 'heart' | 'success' = 'open') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (kind === 'open') {
      this.playPluck(587.33, 0.35, 0.22, 'sine');
      setTimeout(() => this.playPluck(739.99, 0.45, 0.18, 'sine'), 85);
    } else if (kind === 'heart') {
      this.playPluck(523.25, 0.25, 0.2, 'triangle');
      setTimeout(() => this.playPluck(659.25, 0.3, 0.2, 'triangle'), 70);
      setTimeout(() => this.playPluck(783.99, 0.4, 0.22, 'sine'), 140);
    } else {
      this.playPluck(440, 0.28, 0.2, 'triangle');
      setTimeout(() => this.playPluck(554.37, 0.32, 0.2, 'triangle'), 80);
      setTimeout(() => this.playPluck(659.25, 0.5, 0.25, 'sine'), 160);
    }
  }
}

export const oasisAudio = new OasisAudioEngine();
