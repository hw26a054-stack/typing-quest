/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundEffects {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private init() {
    if (!this.ctx) {
      // ユーザーインタラクションの後に初期化する必要がある
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public getMutedState() {
    return this.isMuted;
  }

  private createOscillator(
    type: OscillatorType,
    freq: number,
    duration: number,
    startGain: number,
    endGain: number = 0.01
  ) {
    if (!this.ctx || this.isMuted) return null;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(startGain, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(endGain, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    return { osc, gain };
  }

  // 正しいタイピング音（ピッ）
  public playType() {
    this.init();
    const sound = this.createOscillator('sine', 800, 0.05, 0.1);
    if (sound) {
      sound.osc.start();
      sound.osc.stop(this.ctx!.currentTime + 0.05);
    }
  }

  // ミス音（ブッ）
  public playMiss() {
    this.init();
    const sound = this.createOscillator('triangle', 130, 0.15, 0.2);
    if (sound) {
      sound.osc.frequency.setValueAtTime(130, this.ctx!.currentTime);
      sound.osc.frequency.linearRampToValueAtTime(80, this.ctx!.currentTime + 0.15);
      sound.osc.start();
      sound.osc.stop(this.ctx!.currentTime + 0.15);
    }
  }

  // 敵への攻撃ヒット（斬撃）
  public playHit() {
    this.init();
    if (!this.ctx || this.isMuted) return;

    const now = this.ctx.currentTime;
    
    // 1つ目のノイズ（ザシュッ）
    const bufferSize = this.ctx.sampleRate * 0.12; // 0.12秒
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    filter.Q.value = 3.0;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start();
    noise.stop(now + 0.12);

    // 2つ目のトーン（金属的なピキーン）
    const sound = this.createOscillator('sawtooth', 600, 0.15, 0.12);
    if (sound) {
      sound.osc.frequency.setValueAtTime(600, now);
      sound.osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);
      sound.osc.start();
      sound.osc.stop(now + 0.15);
    }
  }

  // プレイヤーの被ダメージ（ドカッ）
  public playPlayerHit() {
    this.init();
    if (!this.ctx || this.isMuted) return;

    const now = this.ctx.currentTime;
    
    // 低音ノイズ（ボグッ）
    const bufferSize = this.ctx.sampleRate * 0.25;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, now);
    filter.frequency.linearRampToValueAtTime(50, now + 0.25);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start();
    noise.stop(now + 0.25);
  }

  // レベルアップ音
  public playLevelUp() {
    this.init();
    if (!this.ctx || this.isMuted) return;

    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C4, E4, G4, C5, E5, G5, C6
    const duration = 0.08;
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * duration);
      
      gain.gain.setValueAtTime(0.15, now + idx * duration);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * duration + 0.25);
      
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      
      osc.start(now + idx * duration);
      osc.stop(now + idx * duration + 0.25);
    });
  }

  // 勝利のファンファーレ
  public playVictory() {
    this.init();
    if (!this.ctx || this.isMuted) return;

    // C4, E4, G4, C5 (同時和音) -> D4, F#4, A4, D5 -> G4, B4, D5, G5
    const now = this.ctx.currentTime;
    
    const playChord = (freqs: number[], startTime: number, duration: number) => {
      freqs.forEach((freq) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0.06, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(startTime);
        osc.stop(startTime + duration);
      });
    };

    // ドミソ (C major)
    playChord([261.63, 329.63, 392.00, 523.25], now, 0.2);
    // レファ#ラ (D major)
    playChord([293.66, 369.99, 440.00, 587.33], now + 0.22, 0.2);
    // ソシレソ (G major)
    playChord([392.00, 493.88, 587.33, 783.99], now + 0.44, 0.6);
  }

  // ゲームオーバー
  public playGameOver() {
    this.init();
    if (!this.ctx || this.isMuted) return;

    const now = this.ctx.currentTime;
    const notes = [392.00, 369.99, 349.23, 311.13]; // G4, F#4, F4, D#4
    const dur = 0.25;

    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + idx * dur);
      // ややこもらせるためにフィルタ
      const filter = this.ctx!.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, now);

      gain.gain.setValueAtTime(0.12, now + idx * dur);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * dur + dur * 1.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx!.destination);

      osc.start(now + idx * dur);
      osc.stop(now + idx * dur + dur * 1.5);
    });
  }
}

export const soundEffects = new SoundEffects();
