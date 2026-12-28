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
  gameStats: {},
  soundEnabled: true,
  voiceEnabled: true,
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
          unlockedStickers: Array.isArray(parsed.unlockedStickers)
            ? parsed.unlockedStickers
            : ['pizza', 'star'],
          learnedWords: Array.isArray(parsed.learnedWords) ? parsed.learnedWords : [],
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
    state = { ...state, soundEnabled: !state.soundEnabled };
    save();
    return state.soundEnabled;
  }

  function toggleVoice() {
    state = { ...state, voiceEnabled: !state.voiceEnabled };
    save();
    return state.voiceEnabled;
  }

  function toggleMuteAll() {
    const anyOn = state.soundEnabled || state.voiceEnabled;
    const next = !anyOn;
    state = { ...state, soundEnabled: next, voiceEnabled: next };
    save();
    return next;
  }

  function learnWord(word, category = 'general') {
    if (!word) return;
    const clean = String(word).trim().toLowerCase();
    if (!clean) return;
    const exists = state.learnedWords.some((item) => item.word === clean);
    if (!exists) {
      state = {
        ...state,
        learnedWords: [...state.learnedWords, { word: clean, category, seenAt: Date.now() }],
      };
      save();
    }
  }

  function recordRound({ gameId, stars = 1, score = 0, words = [] }) {
    const safeStars = Math.max(1, Math.min(3, Math.round(stars)));
    let nextProgress = state.giftStarsProgress + safeStars;
    let unlockedNow = null;

    if (nextProgress >= STARS_PER_GIFT) {
      nextProgress = nextProgress % STARS_PER_GIFT;
      const locked = STICKERS.filter((s) => !state.unlockedStickers.includes(s.id));
      if (locked.length > 0) {
        unlockedNow = locked[Math.floor(Math.random() * locked.length)];
        state.unlockedStickers = [...state.unlockedStickers, unlockedNow.id];
      }
    }

    const prevGame = state.gameStats[gameId] || { plays: 0, bestScore: 0, stars: 0 };
    const nextLearned = [...state.learnedWords];
    words.forEach((w) => {
      const clean = String(w).trim().toLowerCase();
      if (clean && !nextLearned.some((item) => item.word === clean)) {
        nextLearned.push({ word: clean, category: gameId, seenAt: Date.now() });
      }
    });

    state = {
      ...state,
      stars: state.stars + safeStars,
      totalStarsEarned: state.totalStarsEarned + safeStars,
      giftStarsProgress: nextProgress,
      learnedWords: nextLearned,
      gameStats: {
        ...state.gameStats,
        [gameId]: {
          plays: prevGame.plays + 1,
          bestScore: Math.max(prevGame.bestScore, score),
          stars: prevGame.stars + safeStars,
        },
      },
    };
    save();
    return {
      earnedStars: safeStars,
      unlockedSticker: unlockedNow,
      giftStarsProgress: nextProgress,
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
    toggleMuteAll,
    learnWord,
    recordRound,
    addPlacedSticker,
    movePlacedSticker,
    clearScene,
    resetAll,
  };
}
