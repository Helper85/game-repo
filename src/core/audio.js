// Web Audio synthesizer + SpeechSynthesis English voice-over
// Built with iOS Safari touch-unlock safety and zero external audio asset dependencies.

const PHRASES = [
  'Great job!',
  'Awesome!',
  'You did it!',
  'Superstar!',
  'Way to go!',
  'Hooray!',
];

export function createAudioEngine(store) {
  let ctx = null;
  let masterGain = null;
  let unlocked = false;

  function syncMasterGain() {
    if (!ctx || !masterGain) return;
    try {
      masterGain.gain.setValueAtTime(store.getState().soundEnabled ? 1 : 0, ctx.currentTime);
    } catch {
      masterGain.gain.value = store.getState().soundEnabled ? 1 : 0;
    }
  }

  store.subscribe(() => {
    syncMasterGain();
  });

  function ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      if (!ctx) {
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        masterGain.gain.value = store.getState().soundEnabled ? 1 : 0;
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
        ctx.resume().catch(() => {});
      }
      syncMasterGain();
      return ctx;
    } catch {
      return null;
    }
  }

  function unlock() {
    const audioCtx = ensureContext();
    if (!audioCtx || unlocked) return;
    try {
      const buf = audioCtx.createBuffer(1, 1, 22050);
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      src.connect(audioCtx.destination);
      src.start(0);
      unlocked = true;
    } catch {
      // Ignore if blocked before gesture
    }
  }

  function tone(freq, duration = 0.12, type = 'sine', gainPeak = 0.18, delay = 0, slideTo = null) {
    if (!store.getState().soundEnabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(masterGain || audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function play(name) {
    if (!store.getState().soundEnabled) return;
    switch (name) {
      case 'pop':
        tone(480, 0.08, 'sine', 0.2, 0, 760);
        break;
      case 'flip':
        tone(340, 0.09, 'triangle', 0.16, 0, 520);
        break;
      case 'jump':
        tone(280, 0.16, 'sine', 0.2, 0, 620);
        break;
      case 'coin':
      case 'star':
        tone(784, 0.09, 'triangle', 0.18, 0);
        tone(1046.5, 0.18, 'triangle', 0.2, 0.07);
        break;
      case 'bubble':
        tone(420, 0.07, 'sine', 0.16, 0, 920);
        break;
      case 'splash':
        tone(320, 0.1, 'sine', 0.14, 0, 180);
        tone(640, 0.12, 'triangle', 0.12, 0.05, 880);
        break;
      case 'slice':
        tone(520, 0.06, 'sawtooth', 0.09, 0, 260);
        break;
      case 'ding':
        tone(880, 0.28, 'sine', 0.22, 0);
        tone(1318.5, 0.35, 'sine', 0.14, 0.05);
        break;
      case 'success':
        tone(523.25, 0.11, 'triangle', 0.2, 0);
        tone(659.25, 0.11, 'triangle', 0.2, 0.09);
        tone(783.99, 0.2, 'triangle', 0.22, 0.18);
        break;
      case 'fanfare':
        tone(523.25, 0.12, 'triangle', 0.2, 0);
        tone(659.25, 0.12, 'triangle', 0.2, 0.1);
        tone(783.99, 0.12, 'triangle', 0.2, 0.2);
        tone(1046.5, 0.38, 'triangle', 0.24, 0.3);
        break;
      case 'oops':
        tone(280, 0.15, 'sine', 0.16, 0, 190);
        break;
      default:
        tone(520, 0.08, 'sine', 0.16, 0);
    }
  }

  function speak(text, opts = {}) {
    if (!store.getState().voiceEnabled) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!text) return;

    try {
      const synth = window.speechSynthesis;
      if (opts.interrupt !== false) {
        synth.cancel();
      }
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = opts.lang || 'en-US';
      utter.rate = opts.rate ?? 0.94;
      utter.pitch = opts.pitch ?? 1.12;
      utter.volume = opts.volume ?? 0.95;

      const voices = synth.getVoices ? synth.getVoices() : [];
      const enVoice =
        voices.find((v) => v.lang.startsWith('en-US') && /samantha|ava|aria|google/i.test(v.name)) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (enVoice) utter.voice = enVoice;

      synth.speak(utter);
    } catch {
      // Safe fallback when speech synthesis isn't ready
    }
  }

  function celebratePhrase() {
    const phrase = PHRASES[Math.floor(Math.random() * PHRASES.length)];
    speak(phrase);
    return phrase;
  }

  function stopSpeech() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancellation errors
    }
  }

  return {
    unlock,
    play,
    speak,
    stopSpeech,
    celebratePhrase,
  };
}
