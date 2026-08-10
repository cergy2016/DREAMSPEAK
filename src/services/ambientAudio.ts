import { AmbientSoundType } from '../types';

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private currentSound: AmbientSoundType = 'none';
  private gainNode: GainNode | null = null;
  private sourceNodes: (AudioNode | number)[] = [];
  private volume: number = 0.4;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.gainNode) {
      this.gainNode.gain.setTargetAtTime(this.volume, this.ctx?.currentTime || 0, 0.1);
    }
  }

  public play(type: AmbientSoundType) {
    if (this.currentSound === type) return;
    this.stop();
    if (type === 'none') return;

    this.initCtx();
    if (!this.ctx) return;

    this.currentSound = type;
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    this.gainNode.connect(this.ctx.destination);

    switch (type) {
      case 'rain':
        this.startRain();
        break;
      case 'fire':
        this.startFireplace();
        break;
      case 'wind':
        this.startNightWind();
        break;
      case 'lullaby':
        this.startLullabyDrone();
        break;
    }
  }

  public stop() {
    this.sourceNodes.forEach((node) => {
      if (typeof node === 'object' && 'stop' in node && typeof node.stop === 'function') {
        try {
          (node as AudioScheduledSourceNode).stop();
        } catch {
          // ignore
        }
      } else if (typeof node === 'number') {
        window.clearInterval(node);
      }
    });
    this.sourceNodes = [];
    if (this.gainNode) {
      this.gainNode.disconnect();
      this.gainNode = null;
    }
    this.currentSound = 'none';
  }

  private createNoiseBuffer(): AudioBuffer | null {
    if (!this.ctx) return null;
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private startRain() {
    if (!this.ctx || !this.gainNode) return;
    const buffer = this.createNoiseBuffer();
    if (!buffer) return;

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(this.gainNode);
    noise.start();

    this.sourceNodes.push(noise);
  }

  private startFireplace() {
    if (!this.ctx || !this.gainNode) return;
    const buffer = this.createNoiseBuffer();
    if (!buffer) return;

    // Soft rumble
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(400, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.5, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(this.gainNode);
    noise.start();
    this.sourceNodes.push(noise);

    // Random pops/crackles
    const timer = window.setInterval(() => {
      if (!this.ctx || !this.gainNode || this.currentSound !== 'fire') return;
      if (Math.random() < 0.4) {
        const pop = this.ctx.createBufferSource();
        pop.buffer = buffer;
        const popFilter = this.ctx.createBiquadFilter();
        popFilter.type = 'highpass';
        popFilter.frequency.setValueAtTime(2500, this.ctx.currentTime);

        const popGain = this.ctx.createGain();
        popGain.gain.setValueAtTime(0.08 + Math.random() * 0.15, this.ctx.currentTime);

        pop.connect(popFilter);
        popFilter.connect(popGain);
        popGain.connect(this.gainNode);

        pop.start(this.ctx.currentTime);
        pop.stop(this.ctx.currentTime + 0.03);
      }
    }, 150);

    this.sourceNodes.push(timer);
  }

  private startNightWind() {
    if (!this.ctx || !this.gainNode) return;
    const buffer = this.createNoiseBuffer();
    if (!buffer) return;

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(4, this.ctx.currentTime);

    // Modulation for howling effect
    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.2, this.ctx.currentTime);

    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(300, this.ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    filter.frequency.setValueAtTime(450, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(this.gainNode);

    lfo.start();
    noise.start();

    this.sourceNodes.push(noise, lfo);
  }

  private startLullabyDrone() {
    if (!this.ctx || !this.gainNode) return;
    const freqs = [130.81, 164.81, 196.0, 246.94]; // C chord pad
    freqs.forEach((freq) => {
      if (!this.ctx || !this.gainNode) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      const oscGain = this.ctx.createGain();
      oscGain.gain.setValueAtTime(0.04, this.ctx.currentTime);

      // Slow tremolo
      const lfo = this.ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.1 + Math.random() * 0.05, this.ctx.currentTime);
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(0.015, this.ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(oscGain.gain);

      osc.connect(oscGain);
      oscGain.connect(this.gainNode);

      lfo.start();
      osc.start();
      this.sourceNodes.push(osc, lfo);
    });
  }
}

export const ambientEngine = new AmbientSoundEngine();
