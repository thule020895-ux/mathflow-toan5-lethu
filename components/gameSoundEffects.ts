// Shared Web Audio API sound effects for MathFlow games & interactive quizzes

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(soundEnabled = true): AudioContext | null {
  if (!soundEnabled || typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

/**
 * Âm thanh báo ĐÚNG vui tươi, rõ ràng (C5 -> E5 -> G5 -> C6)
 */
export function playCorrectSound(soundEnabled = true): void {
  const ctx = getAudioContext(soundEnabled);
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const start = now + idx * 0.065;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.32);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.35);
    });
  } catch {
    // ignore Web Audio errors
  }
}

/**
 * Âm thanh báo ĐÚNG kèm tiếng vỗ tay rộn ràng (dùng cho Săn tìm đáp án đúng)
 */
export function playApplauseSound(soundEnabled = true): void {
  const ctx = getAudioContext(soundEnabled);
  if (!ctx) return;

  try {
    playCorrectSound(true);
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.09);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const channelData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      channelData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }

    const totalClaps = 22;
    for (let c = 0; c < totalClaps; c++) {
      const startOffset = 0.04 + (c / totalClaps) * 1.15 + Math.random() * 0.05;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(950 + Math.random() * 1100, now + startOffset);
      filter.Q.setValueAtTime(1.6 + Math.random() * 1.2, now + startOffset);

      const clapGain = ctx.createGain();
      const peak = 0.14 + Math.random() * 0.12;
      clapGain.gain.setValueAtTime(peak, now + startOffset);
      clapGain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + 0.085);

      src.connect(filter);
      filter.connect(clapGain);
      clapGain.connect(ctx.destination);
      src.start(now + startOffset);
    }
  } catch {
    // ignore Web Audio errors
  }
}

/**
 * Âm thanh báo SAI nhẹ nhàng, dễ nhận biết (E4 -> C4)
 */
export function playWrongSound(soundEnabled = true): void {
  const ctx = getAudioContext(soundEnabled);
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const tones = [329.63, 246.94];
    tones.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + i * 0.13;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.27);
    });
  } catch {
    // ignore Web Audio errors
  }
}
