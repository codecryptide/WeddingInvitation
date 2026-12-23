// Dual-Theme Pure Web Audio API Music Engine
// - Night Theme: Cozy Arabian Oasis Lullaby (D Hijaz Maqam, dreamy plucked Oud/Harp + warm bass)
// - Day Theme:   Sunny Harvest Moon Morning Meadow (G Major Pastoral Flute + cheerful Kalimba/Guitar)
// Also supports optional separate custom MP3 files per theme in src/config/weddingData.ts.

export type TimeTheme = 'day' | 'night';

interface CustomTrackUrls {
  day?: string;
  night?: string;
}

class OasisAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private activeTheme: TimeTheme = 'night';
  private loopTimer: number | null = null;
  private masterGain: GainNode | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private customUrls: CustomTrackUrls = {};
  private step = 0;

  // === NIGHT TRACK: D Hijaz Arabian Oasis Lullaby (430ms gentle waltz feel) ===
  private readonly nightMelody: (number | null)[] = [
    293.66, 311.13, 369.99, 392.0,
    440.0, 392.0, 369.99, null,
    466.16, 440.0, 392.0, 369.99,
    311.13, 293.66, null, null,
    440.0, 466.16, 554.37, 587.33,
    554.37, 466.16, 440.0, null,
    392.0, 369.99, 311.13, 369.99,
    293.66, null, 220.0, null,
  ];

  private readonly nightBass: (number | null)[] = [
    146.83, null, null, null,
    146.83, null, 110.0, null,
    155.56, null, null, null,
    146.83, null, 110.0, null,
    146.83, null, null, null,
    196.0, null, 185.0, null,
    155.56, null, 110.0, null,
    146.83, null, null, null,
  ];

  // === DAY TRACK: G Major Sunny Harvest Moon Pastoral Meadow (295ms upbeat cozy stroll) ===
  private readonly dayMelody: (number | null)[] = [
    392.0, 440.0, 493.88, 587.33,
    659.25, 587.33, 493.88, null,
    523.25, 587.33, 659.25, 783.99,
    659.25, 587.33, 493.88, null,
    440.0, 493.88, 523.25, 587.33,
    659.25, 587.33, 523.25, 493.88,
    440.0, 493.88, 587.33, 440.0,
    392.0, null, 493.88, null,
  ];

  private readonly dayChords: (number | null)[] = [
    196.0, null, 293.66, null,
    196.0, null, 246.94, null,
    261.63, null, 329.63, null,
    196.0, null, 293.66, null,
    220.0, null, 261.63, null,
    261.63, null, 329.63, null,
    293.66, null, 220.0, null,
    196.0, null, 293.66, null,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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

  private playTone(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'triangle',
    cutoff = 1900,
    harmonicMul = 2,
    harmonicVol = 0.14
  ) {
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
    osc2.frequency.setValueAtTime(freq * harmonicMul, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(380, cutoff * 0.28), now + duration);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value = harmonicVol;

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

  private stopCurrentSource() {
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
    if (this.loopTimer !== null) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private startActiveTrack() {
    this.stopCurrentSource();
    const customUrl = this.activeTheme === 'day' ? this.customUrls.day : this.customUrls.night;

    if (customUrl) {
      this.customAudio = new Audio(customUrl);
      this.customAudio.loop = true;
      this.customAudio.volume = 0.45;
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
    this.step = 0;

    const isDay = this.activeTheme === 'day';
    const intervalMs = isDay ? 295 : 430;

    const tick = () => {
      if (!this.isPlaying) return;
      if (this.activeTheme === 'day') {
        const idx = this.step % this.dayMelody.length;
        const mel = this.dayMelody[idx];
        const chord = this.dayChords[idx];
        // Bright sunny flute + cheerful marimba accompaniment
        if (mel) {
          this.playTone(mel, 0.46, 0.24, 'sine', 2800, 2, 0.12);
        }
        if (chord) {
          this.playTone(chord, 0.52, 0.19, 'triangle', 1500, 1.5, 0.08);
        }
      } else {
        const idx = this.step % this.nightMelody.length;
        const mel = this.nightMelody[idx];
        const bass = this.nightBass[idx];
        // Warm plucked Oud/Harp Hijaz lullaby
        if (mel) {
          this.playTone(mel, 0.78, 0.3, 'triangle', 1850, 2, 0.14);
        }
        if (bass) {
          this.playTone(bass, 1.35, 0.24, 'sine', 900, 2, 0.06);
        }
      }
      this.step++;
    };

    tick();
    this.loopTimer = window.setInterval(tick, intervalMs);
  }

  configureUrls(urls: CustomTrackUrls) {
    this.customUrls = urls;
  }

  setTheme(theme: TimeTheme) {
    if (this.activeTheme === theme) return;
    this.activeTheme = theme;
    if (this.isPlaying) {
      this.startActiveTrack();
      this.playChime(theme === 'day' ? 'day' : 'night');
    }
  }

  start(theme?: TimeTheme, urls?: CustomTrackUrls) {
    if (theme) this.activeTheme = theme;
    if (urls) this.customUrls = urls;
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.startActiveTrack();
  }

  stop() {
    this.isPlaying = false;
    this.stopCurrentSource();
  }

  toggle(theme?: TimeTheme, urls?: CustomTrackUrls): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start(theme, urls);
      return true;
    }
  }

  getPlaying(): boolean {
    return this.isPlaying;
  }

  getTrackLabel(theme: TimeTheme): string {
    return theme === 'day' ? 'Morning Meadow' : 'Oasis Lullaby';
  }

  playChime(kind: 'open' | 'heart' | 'success' | 'day' | 'night' = 'open') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (kind === 'day') {
      // Bright sunlit rising harp arpeggio
      this.playTone(523.25, 0.3, 0.18, 'sine', 2600);
      setTimeout(() => this.playTone(659.25, 0.32, 0.18, 'sine', 2600), 65);
      setTimeout(() => this.playTone(783.99, 0.42, 0.2, 'sine', 2600), 130);
    } else if (kind === 'night') {
      // Gentle dreamy twilight bell
      this.playTone(587.33, 0.45, 0.18, 'triangle', 1600);
      setTimeout(() => this.playTone(466.16, 0.55, 0.17, 'sine', 1400), 95);
    } else if (kind === 'open') {
      this.playTone(587.33, 0.35, 0.22, 'sine');
      setTimeout(() => this.playTone(739.99, 0.45, 0.18, 'sine'), 85);
    } else if (kind === 'heart') {
      this.playTone(523.25, 0.25, 0.2, 'triangle');
      setTimeout(() => this.playTone(659.25, 0.3, 0.2, 'triangle'), 70);
      setTimeout(() => this.playTone(783.99, 0.4, 0.22, 'sine'), 140);
    } else {
      this.playTone(440, 0.28, 0.2, 'triangle');
      setTimeout(() => this.playTone(554.37, 0.32, 0.2, 'triangle'), 80);
      setTimeout(() => this.playTone(659.25, 0.5, 0.25, 'sine'), 160);
    }
  }
}

export const oasisAudio = new OasisAudioEngine();
