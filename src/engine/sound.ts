/**
 * Lightweight Web Audio synthesizer for gentle BRIO toy motor hum & wooden click feedback.
 * Starts silently and only activates when the user toggles sound ON.
 */
class BrioSoundEngine {
  private ctx: AudioContext | null = null;
  private motorOsc: OscillatorNode | null = null;
  private motorGain: GainNode | null = null;
  private enabled = false;

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (!enabled) {
      this.stopMotor();
    }
  }

  public isEnabled() {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public updateMotor(running: boolean, speed: number) {
    if (!this.enabled || !running) {
      this.stopMotor();
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (!this.motorOsc || !this.motorGain) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.value = 68 + speed * 26;

      filter.type = 'lowpass';
      filter.frequency.value = 260;

      gain.gain.value = 0.001;
      gain.gain.exponentialRampToValueAtTime(0.032, ctx.currentTime + 0.15);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      this.motorOsc = osc;
      this.motorGain = gain;
    } else {
      this.motorOsc.frequency.setTargetAtTime(68 + speed * 26, ctx.currentTime, 0.08);
    }
  }

  public stopMotor() {
    if (this.motorGain && this.ctx) {
      try {
        this.motorGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
      } catch {
        // ignore
      }
    }
    if (this.motorOsc) {
      const osc = this.motorOsc;
      setTimeout(() => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      }, 120);
      this.motorOsc = null;
      this.motorGain = null;
    }
  }

  /** Soft wooden snap sound when advancing assembly steps or drumming */
  public playWoodClick(pitch = 420) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.42, ctx.currentTime + 0.06);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  }
}

export const soundEngine = new BrioSoundEngine();
