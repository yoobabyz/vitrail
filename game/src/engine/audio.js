// Synthesized Web Audio sound effects for VITRAIL (glass chimes, refraction beams, pillar ricochets, fractures, cathedral bells).

class VitrailAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freqStart, freqEnd, dur, type, gainPeak, delay) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freqStart, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak || 0.12, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  playStep() {
    this.playTone(220, 150, 0.08, 'triangle', 0.08);
    this.playTone(620, 440, 0.05, 'sine', 0.04, 0.01);
  }

  playSelect() {
    this.playTone(540, 780, 0.09, 'sine', 0.07);
  }

  playRefractShot() {
    this.playTone(440, 1180, 0.16, 'triangle', 0.12);
    this.playTone(880, 1560, 0.22, 'sine', 0.10, 0.05);
    this.playTone(1320, 1980, 0.26, 'sine', 0.08, 0.10);
  }

  playCrack() {
    this.playTone(320, 95, 0.14, 'sawtooth', 0.08);
    this.playTone(1450, 620, 0.09, 'square', 0.04, 0.02);
  }

  playHit() {
    this.playTone(190, 68, 0.18, 'sawtooth', 0.14);
    this.playTone(680, 320, 0.12, 'triangle', 0.09, 0.02);
  }

  playMissDeflect() {
    this.playTone(1240, 720, 0.11, 'triangle', 0.10);
    this.playTone(1680, 2180, 0.14, 'sine', 0.08, 0.04);
  }

  playTurnBell() {
    this.playTone(392, 388, 0.36, 'sine', 0.09);
    this.playTone(784, 778, 0.28, 'triangle', 0.05, 0.01);
  }

  playVictory() {
    const notes = [392, 493.88, 587.33, 783.99];
    notes.forEach((n, idx) => {
      this.playTone(n, n * 1.005, 0.42, 'triangle', 0.10, idx * 0.09);
    });
  }
}

const vitrailAudio = new VitrailAudio();
