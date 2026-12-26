// Web Audio API stage synthesizer & BPM metronome engine for H5-Revolution

let sharedMetronomeCtx = null;

const getAudioContextClass = () => {
  if (typeof window === "undefined") return null;
  return window.AudioContext || window.webkitAudioContext || null;
};

/**
 * Play a crisp percussive click/chime synchronized with fanchant BPM.
 */
export const playMetronomeTick = (isAccent = false) => {
  const Ctx = getAudioContextClass();
  if (!Ctx) return;

  try {
    if (!sharedMetronomeCtx || sharedMetronomeCtx.state === "closed") {
      sharedMetronomeCtx = new Ctx();
    }
    if (sharedMetronomeCtx.state === "suspended") {
      sharedMetronomeCtx.resume().catch(() => {});
    }

    const now = sharedMetronomeCtx.currentTime;
    const osc = sharedMetronomeCtx.createOscillator();
    const gain = sharedMetronomeCtx.createGain();

    osc.type = isAccent ? "triangle" : "sine";
    osc.frequency.setValueAtTime(isAccent ? 1046.5 : 660, now);
    osc.frequency.exponentialRampToValueAtTime(isAccent ? 523.25 : 330, now + 0.055);

    gain.gain.setValueAtTime(isAccent ? 0.14 : 0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    osc.connect(gain);
    gain.connect(sharedMetronomeCtx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  } catch {
    // Ignore autoplay or Web Audio blocks silently
  }
};

export class StageSynthPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.analyser = null;
    this.filter = null;
    this.timerId = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.currentTrack = null;
    this.stepIndex = 0;
  }

  _ensureGraph() {
    const Ctx = getAudioContextClass();
    if (!Ctx) return false;
    if (!this.ctx || this.ctx.state === "closed") {
      this.ctx = new Ctx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.28;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.value = 2400;
      this.filter.Q.value = 2.4;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  play(track) {
    if (!track) return;
    if (!this._ensureGraph()) return;

    this.stop();
    this.currentTrack = track;
    this.stepIndex = 0;
    this.isPlaying = true;

    const stepMs = Math.max(150, Math.round((60 / (track.bpm || 128) / 2) * 1000));
    this._triggerStep();
    this.timerId = window.setInterval(() => {
      if (this.isPlaying) {
        this._triggerStep();
      }
    }, stepMs);
  }

  _triggerStep() {
    if (!this.ctx || !this.currentTrack || !this.filter) return;
    const now = this.ctx.currentTime;
    const notes = this.currentTrack.notes || [440, 523.25, 587.33, 659.25];
    const bass = this.currentTrack.bass || [110, 110, 98, 130.81];
    const idx = this.stepIndex % notes.length;
    const leadFreq = notes[idx];
    const bassFreq = bass[idx % bass.length];

    // Lead synth shimmer
    const leadOsc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const leadGain = this.ctx.createGain();

    leadOsc.type = "triangle";
    leadOsc.frequency.setValueAtTime(leadFreq, now);
    subOsc.type = "sawtooth";
    subOsc.frequency.setValueAtTime(leadFreq * 1.003, now);

    leadGain.gain.setValueAtTime(0.001, now);
    leadGain.gain.linearRampToValueAtTime(0.22, now + 0.025);
    leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    leadOsc.connect(leadGain);
    subOsc.connect(leadGain);
    leadGain.connect(this.filter);
    leadOsc.start(now);
    subOsc.start(now);
    leadOsc.stop(now + 0.3);
    subOsc.stop(now + 0.3);

    // Warm bass pulse on even steps
    if (this.stepIndex % 2 === 0) {
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bassOsc.type = "sine";
      bassOsc.frequency.setValueAtTime(bassFreq, now);

      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.linearRampToValueAtTime(0.32, now + 0.02);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

      bassOsc.connect(bassGain);
      bassGain.connect(this.filter);
      bassOsc.start(now);
      bassOsc.stop(now + 0.38);
    }

    this.stepIndex += 1;
  }

  setMuted(muted) {
    this.isMuted = Boolean(muted);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.28, this.ctx.currentTime, 0.03);
    }
  }

  stop() {
    if (this.timerId) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.isPlaying = false;
  }

  getFrequencyData(targetArray) {
    if (!this.analyser || !targetArray) return false;
    this.analyser.getByteFrequencyData(targetArray);
    return true;
  }

  destroy() {
    this.stop();
    if (this.ctx && this.ctx.state !== "closed") {
      this.ctx.close().catch(() => {});
    }
    this.ctx = null;
  }
}
