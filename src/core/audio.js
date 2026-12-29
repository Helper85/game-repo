// Web Audio synthesizer (SFX + Musical Notes + Cartoon Animal Sounds + Soft Playful BGM)
// + SpeechSynthesis English voice-over with iOS Safari touch-unlock safety.

const PHRASES = [
  'Great job!',
  'Awesome!',
  'You did it!',
  'Superstar!',
  'Way to go!',
  'Tooth-tastic!',
  'Hooray!',
];

// Cheerful C-major pentatonic marimba loop (freq Hz, duration beats)
const BGM_MELODY = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 659.25, 523.25,
  523.25, 659.25, 783.99, 880.0,
  783.99, 659.25, 587.33, 523.25,
];

export function createAudioEngine(store) {
  let ctx = null;
  let masterGain = null;
  let sfxGain = null;
  let bgmGain = null;
  let unlocked = false;
  let bgmTimer = null;
  let bgmStep = 0;
  let bgmPausedForHide = false;
  let bgmSuppressed = false;

  function setGain(node, val) {
    if (!ctx || !node) return;
    try {
      node.gain.setValueAtTime(val, ctx.currentTime);
    } catch {
      node.gain.value = val;
    }
  }

  function syncMasterGain() {
    if (!ctx) return;
    const s = store.getState();
    setGain(masterGain, s.muted ? 0 : 1);
    setGain(sfxGain, s.soundEnabled ? 1 : 0);
    setGain(bgmGain, !s.muted && s.bgmEnabled && !bgmSuppressed ? 0.22 : 0);
  }

  store.subscribe(() => {
    syncMasterGain();
    const s = store.getState();
    if (s.muted || !s.bgmEnabled || bgmSuppressed) {
      clearBgmTimer();
    } else if (unlocked && !bgmTimer) {
      startBgm();
    }
  });

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (bgmTimer) {
          bgmPausedForHide = true;
          clearBgmTimer();
        }
      } else if (bgmPausedForHide) {
        bgmPausedForHide = false;
        const s = store.getState();
        if (unlocked && !s.muted && s.bgmEnabled && !bgmSuppressed) {
          startBgm();
        }
      }
    });
  }

  function ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      if (!ctx) {
        ctx = new AudioCtx();
        const s = store.getState();
        masterGain = ctx.createGain();
        masterGain.gain.value = s.muted ? 0 : 1;
        masterGain.connect(ctx.destination);

        sfxGain = ctx.createGain();
        sfxGain.gain.value = s.soundEnabled ? 1 : 0;
        sfxGain.connect(masterGain);

        bgmGain = ctx.createGain();
        bgmGain.gain.value = !s.muted && s.bgmEnabled && !bgmSuppressed ? 0.22 : 0;
        bgmGain.connect(masterGain);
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

  function clearBgmTimer() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function startBgm() {
    if (bgmSuppressed || bgmTimer || typeof window === 'undefined') return;
    const s = store.getState();
    if (s.muted || !s.bgmEnabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    bgmTimer = setInterval(() => {
      const cur = store.getState();
      if (bgmSuppressed || cur.muted || !cur.bgmEnabled) {
        clearBgmTimer();
        return;
      }
      if (typeof document !== 'undefined' && document.hidden) return;
      const c = ensureContext();
      if (!c || !bgmGain) return;

      const freq = BGM_MELODY[bgmStep % BGM_MELODY.length];
      bgmStep += 1;
      try {
        const now = c.currentTime;
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        osc.connect(g);
        g.connect(bgmGain);
        osc.start(now);
        osc.stop(now + 0.26);
      } catch {
        // Ignore transient Web Audio error
      }
    }, 340);
  }

  function stopBgm() {
    clearBgmTimer();
  }

  function setBgmSuppressed(suppressed) {
    bgmSuppressed = Boolean(suppressed);
    syncMasterGain();
    if (bgmSuppressed) {
      clearBgmTimer();
    } else {
      const s = store.getState();
      if (unlocked && !s.muted && s.bgmEnabled && !bgmTimer) {
        startBgm();
      }
    }
  }

  function unlock() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (!unlocked) {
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
    const s = store.getState();
    if (unlocked && !s.muted && s.bgmEnabled && !bgmSuppressed && !bgmTimer) {
      startBgm();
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
    gain.connect(sfxGain || masterGain || audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNote(freq, instrument = 'piano') {
    if (!store.getState().soundEnabled) return;
    if (instrument === 'xylophone') {
      tone(freq, 0.28, 'sine', 0.24, 0);
      tone(freq * 2, 0.12, 'triangle', 0.08, 0);
    } else if (instrument === 'bell') {
      tone(freq, 0.42, 'sine', 0.2, 0);
      tone(freq * 1.5, 0.3, 'sine', 0.09, 0.01);
    } else if (instrument === 'choir') {
      tone(freq, 0.32, 'triangle', 0.2, 0, freq * 1.03);
      tone(freq * 0.5, 0.28, 'sine', 0.12, 0);
    } else {
      tone(freq, 0.35, 'triangle', 0.22, 0);
      tone(freq * 2, 0.16, 'sine', 0.07, 0);
    }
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
      case 'boing':
        tone(220, 0.14, 'sine', 0.2, 0, 560);
        tone(560, 0.14, 'sine', 0.16, 0.1, 320);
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
      case 'slurp':
        tone(220, 0.18, 'sawtooth', 0.11, 0, 880);
        tone(640, 0.1, 'sine', 0.16, 0.12, 1100);
        break;
      case 'xray':
        tone(640, 0.16, 'sine', 0.11, 0, 720);
        tone(960, 0.12, 'triangle', 0.09, 0.08, 960);
        break;
      case 'zap':
        tone(620, 0.12, 'square', 0.08, 0, 240);
        tone(980, 0.12, 'triangle', 0.14, 0.05, 1320);
        break;
      case 'clink':
        tone(720, 0.08, 'triangle', 0.18, 0, 920);
        break;
      case 'ding':
        tone(880, 0.28, 'sine', 0.22, 0);
        tone(1318.5, 0.35, 'sine', 0.14, 0.05);
        break;
      case 'moo':
        tone(165, 0.26, 'sawtooth', 0.1, 0, 135);
        break;
      case 'neigh':
        tone(420, 0.1, 'sawtooth', 0.09, 0, 620);
        tone(560, 0.16, 'sawtooth', 0.08, 0.09, 340);
        break;
      case 'oink':
        tone(240, 0.08, 'sawtooth', 0.1, 0, 310);
        tone(260, 0.08, 'sawtooth', 0.1, 0.1, 330);
        break;
      case 'baa':
        tone(290, 0.11, 'triangle', 0.16, 0, 340);
        tone(310, 0.12, 'triangle', 0.15, 0.12, 260);
        break;
      case 'quack':
        tone(390, 0.08, 'square', 0.09, 0, 290);
        tone(380, 0.09, 'square', 0.09, 0.1, 270);
        break;
      case 'roar':
        tone(180, 0.24, 'sawtooth', 0.12, 0, 110);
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

  function speakSlow(text, opts = {}) {
    return speak(text, { ...opts, rate: opts.rate ?? 0.72, pitch: opts.pitch ?? 1.06 });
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
    playNote,
    speak,
    speakSlow,
    stopSpeech,
    celebratePhrase,
    startBgm,
    stopBgm,
    setBgmSuppressed,
  };
}
