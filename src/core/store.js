import { STICKERS } from './stickers.js';

const STORAGE_KEY = 'playjoy_arcade_state_v1';
export const STARS_PER_GIFT = 5;

const DEFAULT_STATE = {
  characterId: 'momo',
  stars: 0,
  totalStarsEarned: 0,
  giftStarsProgress: 0,
  unlockedStickers: ['pizza', 'star'],
  placedStickers: {
    park: [{ uid: 'init-1', stickerId: 'star', x: 50, y: 24 }],
    kitchen: [{ uid: 'init-2', stickerId: 'pizza', x: 50, y: 55 }],
    space: [],
  },
  learnedWords: [],
  wordStats: {},
  gameStats: {},
  soundEnabled: true,
  voiceEnabled: true,
  bgmEnabled: true,
  koreanHints: true,
  learningLevel: 'elementary',
  muted: false,
  preMute: null,
};

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function safeGetStorage() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage || null;
  } catch {
    return null;
  }
}

export function createStore() {
  let state = cloneDefaults();

  const storage = safeGetStorage();
  if (storage) {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = {
          ...cloneDefaults(),
          ...parsed,
          placedStickers: {
            ...cloneDefaults().placedStickers,
            ...(parsed.placedStickers || {}),
          },
          gameStats: parsed.gameStats || {},
          wordStats: parsed.wordStats || {},
          unlockedStickers: Array.isArray(parsed.unlockedStickers)
            ? parsed.unlockedStickers
            : ['pizza', 'star'],
          learnedWords: Array.isArray(parsed.learnedWords) ? parsed.learnedWords : [],
          koreanHints: typeof parsed.koreanHints === 'boolean' ? parsed.koreanHints : true,
          learningLevel: ['starter', 'elementary', 'plus'].includes(parsed.learningLevel)
            ? parsed.learningLevel
            : 'elementary',
        };
      }
    } catch {
      state = cloneDefaults();
    }
  }

  const listeners = new Set();

  function save() {
    const ls = safeGetStorage();
    if (ls) {
      try {
        ls.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignore storage quota or private-mode errors
      }
    }
    listeners.forEach((fn) => fn(state));
  }

  function getState() {
    return state;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function setCharacter(characterId) {
    state = { ...state, characterId };
    save();
  }

  function toggleSound() {
    const next = !state.soundEnabled;
    state = { ...state, soundEnabled: next, muted: next ? false : state.muted && !state.voiceEnabled && !state.bgmEnabled };
    save();
    return state.soundEnabled;
  }

  function toggleVoice() {
    const next = !state.voiceEnabled;
    state = { ...state, voiceEnabled: next, muted: next ? false : state.muted && !state.soundEnabled && !state.bgmEnabled };
    save();
    return state.voiceEnabled;
  }

  function toggleBgm({ unmuteIfMuted = false } = {}) {
    if (unmuteIfMuted && state.muted) {
      const prev = state.preMute || { soundEnabled: true, voiceEnabled: true, bgmEnabled: true };
      state = {
        ...state,
        muted: false,
        preMute: null,
        soundEnabled: prev.soundEnabled,
        voiceEnabled: prev.voiceEnabled,
        bgmEnabled: true,
      };
      save();
      return true;
    }
    const next = !state.bgmEnabled;
    state = { ...state, bgmEnabled: next };
    if (state.muted && state.preMute) {
      state = { ...state, preMute: { ...state.preMute, bgmEnabled: next } };
    }
    save();
    return state.bgmEnabled;
  }

  function toggleMuteAll() {
    const anyOn = !state.muted && (state.soundEnabled || state.voiceEnabled || state.bgmEnabled);
    if (anyOn) {
      state = {
        ...state,
        muted: true,
        preMute: {
          soundEnabled: state.soundEnabled,
          voiceEnabled: state.voiceEnabled,
          bgmEnabled: state.bgmEnabled,
        },
        soundEnabled: false,
        voiceEnabled: false,
        bgmEnabled: false,
      };
      save();
      return false;
    }
    const prev = state.preMute || { soundEnabled: true, voiceEnabled: true, bgmEnabled: true };
    const restored = prev.soundEnabled || prev.voiceEnabled || prev.bgmEnabled
      ? prev
      : { soundEnabled: true, voiceEnabled: true, bgmEnabled: true };
    state = {
      ...state,
      muted: false,
      preMute: null,
      ...restored,
    };
    save();
    return true;
  }

  function upsertWordStat(wordStatsMap, learnedList, cleanWord, category, { seenInc = 0, practiceInc = 0, mastered = false } = {}) {
    if (!cleanWord) return;
    const now = Date.now();
    if (!learnedList.some((item) => item.word === cleanWord)) {
      learnedList.push({ word: cleanWord, category, seenAt: now });
    }
    const prev = wordStatsMap[cleanWord] || {
      seen: 0,
      practiced: 0,
      mastered: false,
      category,
      lastSeenAt: now,
    };
    wordStatsMap[cleanWord] = {
      ...prev,
      category: prev.category || category,
      seen: prev.seen + seenInc,
      practiced: prev.practiced + practiceInc,
      mastered: Boolean(prev.mastered || mastered),
      lastSeenAt: now,
    };
  }

  function applyStarsAndGift(count) {
    const safeStars = Math.max(1, Math.min(5, Math.round(count)));
    let nextProgress = state.giftStarsProgress + safeStars;
    let unlockedNow = null;
    let nextUnlocked = state.unlockedStickers;

    if (nextProgress >= STARS_PER_GIFT) {
      nextProgress = nextProgress % STARS_PER_GIFT;
      const locked = STICKERS.filter((s) => !nextUnlocked.includes(s.id));
      if (locked.length > 0) {
        unlockedNow = locked[Math.floor(Math.random() * locked.length)];
        nextUnlocked = [...nextUnlocked, unlockedNow.id];
      }
    }
    return { safeStars, nextProgress, unlockedNow, nextUnlocked };
  }

  function toggleKoreanHints() {
    state = { ...state, koreanHints: !state.koreanHints };
    save();
    return state.koreanHints;
  }

  function setLearningLevel(level) {
    if (!['starter', 'elementary', 'plus'].includes(level)) return;
    state = { ...state, learningLevel: level };
    save();
  }

  function learnWord(word, category = 'general') {
    if (!word) return;
    const clean = String(word).trim().toLowerCase();
    if (!clean) return;
    const nextLearned = [...state.learnedWords];
    const nextStats = { ...state.wordStats };
    upsertWordStat(nextStats, nextLearned, clean, category, { seenInc: 1 });
    state = {
      ...state,
      learnedWords: nextLearned,
      wordStats: nextStats,
    };
    save();
  }

  function practiceWord(word, mastered = false, category = 'quiz') {
    if (!word) return;
    const clean = String(word).trim().toLowerCase();
    if (!clean) return;
    const nextLearned = [...state.learnedWords];
    const nextStats = { ...state.wordStats };
    upsertWordStat(nextStats, nextLearned, clean, category, { seenInc: 1, practiceInc: 1, mastered });
    state = {
      ...state,
      learnedWords: nextLearned,
      wordStats: nextStats,
    };
    save();
  }

  function addBonusStar(count = 1) {
    const reward = applyStarsAndGift(count);
    state = {
      ...state,
      stars: state.stars + reward.safeStars,
      totalStarsEarned: state.totalStarsEarned + reward.safeStars,
      giftStarsProgress: reward.nextProgress,
      unlockedStickers: reward.nextUnlocked,
    };
    save();
    return {
      earnedStars: reward.safeStars,
      unlockedSticker: reward.unlockedNow,
      giftStarsProgress: reward.nextProgress,
    };
  }

  function recordRound({ gameId, stars = 1, score = 0, words = [] }) {
    const reward = applyStarsAndGift(Math.min(3, stars));
    const prevGame = state.gameStats[gameId] || { plays: 0, bestScore: 0, stars: 0 };
    const nextLearned = [...state.learnedWords];
    const nextStats = { ...state.wordStats };
    words.forEach((w) => {
      const clean = String(w).trim().toLowerCase();
      upsertWordStat(nextStats, nextLearned, clean, gameId, { seenInc: 1, practiceInc: 1 });
    });

    state = {
      ...state,
      stars: state.stars + reward.safeStars,
      totalStarsEarned: state.totalStarsEarned + reward.safeStars,
      giftStarsProgress: reward.nextProgress,
      unlockedStickers: reward.nextUnlocked,
      learnedWords: nextLearned,
      wordStats: nextStats,
      gameStats: {
        ...state.gameStats,
        [gameId]: {
          plays: prevGame.plays + 1,
          bestScore: Math.max(prevGame.bestScore, score),
          stars: prevGame.stars + reward.safeStars,
        },
      },
    };
    save();
    return {
      earnedStars: reward.safeStars,
      unlockedSticker: reward.unlockedNow,
      giftStarsProgress: reward.nextProgress,
    };
  }

  function addPlacedSticker(sceneId, stickerId, x = 50, y = 50) {
    const list = state.placedStickers[sceneId] || [];
    const uid = `st-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    state = {
      ...state,
      placedStickers: {
        ...state.placedStickers,
        [sceneId]: [...list, { uid, stickerId, x, y }],
      },
    };
    save();
    return uid;
  }

  function movePlacedSticker(sceneId, uid, x, y) {
    const list = state.placedStickers[sceneId] || [];
    state = {
      ...state,
      placedStickers: {
        ...state.placedStickers,
        [sceneId]: list.map((item) => (item.uid === uid ? { ...item, x, y } : item)),
      },
    };
    save();
  }

  function clearScene(sceneId) {
    state = {
      ...state,
      placedStickers: {
        ...state.placedStickers,
        [sceneId]: [],
      },
    };
    save();
  }

  function resetAll() {
    state = cloneDefaults();
    save();
  }

  return {
    getState,
    subscribe,
    setCharacter,
    toggleSound,
    toggleVoice,
    toggleBgm,
    toggleMuteAll,
    toggleKoreanHints,
    setLearningLevel,
    learnWord,
    practiceWord,
    addBonusStar,
    recordRound,
    addPlacedSticker,
    movePlacedSticker,
    clearScene,
    resetAll,
  };
}
