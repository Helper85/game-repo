// Phonics Builder: Elementary Phonemic Awareness, Sound Blending & Spelling Game
import { lookupWord } from '../core/curriculum.js';

export const GAME_META = {
  id: 'phonics-builder',
  title: 'Phonics Builder',
  subtitle: 'Sounds, Letters & Spelling',
  badge: 'ENGLISH',
  color: '#FF6B6B',
  accent: '#FFF0F0',
  shade: '#FFC9C9',
  iconSvg: `<svg viewBox="0 0 180 120" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="pbBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFE3E3"/>
        <stop offset="100%" stop-color="#FFF9DB"/>
      </linearGradient>
    </defs>
    <rect width="180" height="120" rx="16" fill="url(#pbBg)"/>
    <circle cx="24" cy="20" r="11" fill="#FFD43B" opacity="0.55"/>
    <circle cx="156" cy="20" r="9" fill="#74C0FC" opacity="0.55"/>
    <g transform="translate(26, 29) rotate(-4)">
      <rect width="36" height="30" rx="8" fill="#4DABF7" stroke="#FFFFFF" stroke-width="2.4"/>
      <text x="18" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui" font-weight="900" font-size="19">c</text>
    </g>
    <g transform="translate(72, 28)">
      <rect width="36" height="30" rx="8" fill="#FF6B6B" stroke="#FFFFFF" stroke-width="2.4"/>
      <text x="18" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui" font-weight="900" font-size="19">a</text>
    </g>
    <g transform="translate(118, 29) rotate(4)">
      <rect width="36" height="30" rx="8" fill="#20C997" stroke="#FFFFFF" stroke-width="2.4"/>
      <text x="18" y="21" text-anchor="middle" fill="#FFFFFF" font-family="system-ui" font-weight="900" font-size="19">t</text>
    </g>
    <rect x="30" y="61" width="120" height="20" rx="10" fill="#FFFFFF" stroke="#FFA8A8" stroke-width="2"/>
    <text x="90" y="75.5" text-anchor="middle" fill="#D9480F" font-family="system-ui" font-weight="900" font-size="13">🐱 c · a · t</text>
  </svg>`,
};

const LEVEL_POOLS = {
  starter: ['cat', 'dog', 'pig', 'bus', 'sun', 'hat', 'bed', 'box', 'cup', 'bug'],
  elementary: ['fish', 'ship', 'duck', 'frog', 'star', 'book', 'tree', 'moon', 'cake', 'ball'],
  plus: ['cloud', 'plant', 'train', 'whale', 'soccer', 'guitar', 'planet', 'turtle', 'carrot', 'rocket'],
};

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('');
const ROUNDS_PER_PLAY = 5;

const WORD_ART = {
  cat: `<circle cx="70" cy="64" r="36" fill="#FFB36B" stroke="#D9480F" stroke-width="3.5"/>
    <polygon points="40,42 36,16 58,32" fill="#FFB36B" stroke="#D9480F" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="100,42 104,16 82,32" fill="#FFB36B" stroke="#D9480F" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="56" cy="59" r="5" fill="#2B2D42"/><circle cx="84" cy="59" r="5" fill="#2B2D42"/>
    <polygon points="65,68 75,68 70,75" fill="#FF6B8B"/>
    <path d="M58 79 Q70 87 82 79" fill="none" stroke="#2B2D42" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 66 H46 M30 74 H46 M94 66 H110 M94 74 H110" stroke="#A64B00" stroke-width="2.5" stroke-linecap="round"/>`,
  dog: `<ellipse cx="36" cy="56" rx="12" ry="24" transform="rotate(14 36 56)" fill="#B87545" stroke="#6E3F1D" stroke-width="3"/>
    <ellipse cx="104" cy="56" rx="12" ry="24" transform="rotate(-14 104 56)" fill="#B87545" stroke="#6E3F1D" stroke-width="3"/>
    <circle cx="70" cy="60" r="34" fill="#E6B17A" stroke="#6E3F1D" stroke-width="3.5"/>
    <ellipse cx="70" cy="71" rx="17" ry="12" fill="#FFF3E0"/>
    <circle cx="57" cy="52" r="4.8" fill="#2B2D42"/><circle cx="83" cy="52" r="4.8" fill="#2B2D42"/>
    <ellipse cx="70" cy="66" rx="7" ry="5" fill="#2B2D42"/>
    <path d="M62 77 Q70 84 78 77" fill="none" stroke="#2B2D42" stroke-width="3" stroke-linecap="round"/>`,
  pig: `<circle cx="42" cy="34" r="12" fill="#FFA8C5" stroke="#C2255C" stroke-width="3"/>
    <circle cx="98" cy="34" r="12" fill="#FFA8C5" stroke="#C2255C" stroke-width="3"/>
    <circle cx="70" cy="62" r="36" fill="#FFC2D7" stroke="#C2255C" stroke-width="3.5"/>
    <ellipse cx="70" cy="68" rx="16" ry="11" fill="#FF8FB5" stroke="#C2255C" stroke-width="2.5"/>
    <circle cx="64" cy="68" r="3" fill="#8C1842"/><circle cx="76" cy="68" r="3" fill="#8C1842"/>
    <circle cx="55" cy="50" r="4.5" fill="#2B2D42"/><circle cx="85" cy="50" r="4.5" fill="#2B2D42"/>`,
  bus: `<rect x="20" y="34" width="100" height="54" rx="14" fill="#FFD43B" stroke="#E67700" stroke-width="3.5"/>
    <rect x="30" y="43" width="22" height="18" rx="4" fill="#D0EBFF" stroke="#E67700" stroke-width="2"/>
    <rect x="59" y="43" width="22" height="18" rx="4" fill="#D0EBFF" stroke="#E67700" stroke-width="2"/>
    <rect x="88" y="43" width="22" height="18" rx="4" fill="#D0EBFF" stroke="#E67700" stroke-width="2"/>
    <circle cx="44" cy="90" r="11" fill="#2B2D42" stroke="#FFFFFF" stroke-width="3"/>
    <circle cx="96" cy="90" r="11" fill="#2B2D42" stroke="#FFFFFF" stroke-width="3"/>`,
  sun: `<g stroke="#FFA94D" stroke-width="6" stroke-linecap="round">
      <line x1="70" y1="12" x2="70" y2="24"/><line x1="70" y1="96" x2="70" y2="108"/>
      <line x1="22" y1="60" x2="34" y2="60"/><line x1="106" y1="60" x2="118" y2="60"/>
      <line x1="36" y1="26" x2="45" y2="35"/><line x1="95" y1="85" x2="104" y2="94"/>
      <line x1="104" y1="26" x2="95" y2="35"/><line x1="45" y1="85" x2="36" y2="94"/>
    </g>
    <circle cx="70" cy="60" r="28" fill="#FFD43B" stroke="#F08C00" stroke-width="3.5"/>
    <circle cx="60" cy="55" r="3.8" fill="#5C3400"/><circle cx="80" cy="55" r="3.8" fill="#5C3400"/>
    <path d="M59 67 Q70 76 81 67" fill="none" stroke="#5C3400" stroke-width="3" stroke-linecap="round"/>`,
  fish: `<ellipse cx="74" cy="60" rx="36" ry="24" fill="#339AF0" stroke="#1864AB" stroke-width="3.5"/>
    <polygon points="39,60 18,41 18,79" fill="#74C0FC" stroke="#1864AB" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="91" cy="53" r="5" fill="#FFFFFF"/><circle cx="92" cy="53" r="2.6" fill="#2B2D42"/>
    <path d="M64 46 Q74 60 64 74" fill="none" stroke="#D0EBFF" stroke-width="3" stroke-linecap="round"/>`,
  star: `<polygon points="70,12 84,42 117,47 93,70 99,103 70,87 41,103 47,70 23,47 56,42" fill="#FFD43B" stroke="#F08C00" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="60" cy="56" r="4" fill="#5C3400"/><circle cx="80" cy="56" r="4" fill="#5C3400"/>
    <path d="M61 68 Q70 75 79 68" fill="none" stroke="#5C3400" stroke-width="3" stroke-linecap="round"/>`,
};

function renderWordArt(entry) {
  if (WORD_ART[entry.word]) {
    return `<svg viewBox="0 0 140 116" width="100%" height="100%" aria-hidden="true">${WORD_ART[entry.word]}</svg>`;
  }
  return `<svg viewBox="0 0 140 116" width="100%" height="100%" aria-hidden="true">
    <circle cx="70" cy="58" r="46" fill="#FFFFFF" stroke="#FF8787" stroke-width="4"/>
    <text x="70" y="76" text-anchor="middle" font-size="56">${entry.emoji || '📘'}</text>
  </svg>`;
}

const STYLES = `
.pb-root {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  container-type: size;
  container-name: pb;
  background: radial-gradient(circle at 20% 20%, #FFF9DB 0%, transparent 45%), linear-gradient(180deg, #FFF5F5 0%, #FFE8CC 100%);
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
  font-family: var(--font-display);
}

.pb-layout {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 10px 14px 12px;
  gap: 10px;
}

.pb-top {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: auto;
  margin: 0 204px 0 56px;
  padding: 8px 14px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.95);
  border: 2.5px solid #FFC9C9;
  box-shadow: 0 4px 0 #FFA8A8;
}

.pb-coach {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.pb-buddy {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 3px solid #FFFFFF;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.14);
  overflow: hidden;
  flex-shrink: 0;
}

.pb-prompt-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

.pb-prompt-en {
  font-size: clamp(1.06rem, 2.4cqw, 1.3rem);
  font-weight: 700;
  color: #2B2D42;
}

.pb-prompt-ko {
  font-size: clamp(0.95rem, 2.1cqw, 1.12rem);
  font-weight: 700;
  color: #D9480F;
}

.pb-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.pb-tool-btn {
  min-width: 48px;
  min-height: 48px;
  padding: 0 12px;
  border-radius: 999px;
  background: #FFF0F6;
  border: 2px solid #FFADD2;
  color: #A61E4D;
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  box-shadow: 0 3px 0 #FAA2C1;
}
.pb-tool-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #FAA2C1; }
.pb-tool-btn.slow { background: #E7F5FF; border-color: #A5D8FF; color: #1864AB; box-shadow: 0 3px 0 #74C0FC; }
.pb-tool-btn.hint { background: #FFF9DB; border-color: #FFE066; color: #9C5700; box-shadow: 0 3px 0 #FCC419; }

.pb-stage {
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.pb-card {
  width: clamp(132px, 26cqh, 210px);
  height: clamp(110px, 22cqh, 174px);
  border-radius: 26px;
  background: #FFFFFF;
  border: 4px solid #FFFFFF;
  box-shadow: 0 8px 20px rgba(217, 72, 15, 0.14);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px;
  position: relative;
  cursor: pointer;
}

.pb-card svg {
  width: 100%;
  height: 100%;
  display: block;
}

.pb-card.celebrate {
  animation: pbPop 0.45s cubic-bezier(0.22, 1.4, 0.36, 1);
  border-color: #20C997;
}

.pb-phonics-pill {
  padding: 4px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  border: 2px solid #FFD8A8;
  color: #D9480F;
  font-size: clamp(0.98rem, 2.3cqh, 1.18rem);
  font-weight: 700;
  letter-spacing: 0.04em;
}

.pb-slots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, 1.4cqw, 12px);
  flex-wrap: nowrap;
}

.pb-slot {
  width: clamp(48px, 10cqw, 68px);
  height: clamp(54px, 11cqw, 74px);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.85);
  border: 3px dashed #FFA94D;
  display: grid;
  place-items: center;
  font-size: clamp(1.45rem, 4cqw, 2.05rem);
  font-weight: 700;
  color: #2B2D42;
  transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
}

.pb-slot.vowel {
  border-color: #FF8787;
  background: rgba(255, 240, 240, 0.9);
}

.pb-slot.current {
  border-style: solid;
  border-color: #29B6FF;
  box-shadow: 0 0 0 4px rgba(41, 182, 255, 0.28);
  transform: scale(1.06);
}

.pb-slot.filled {
  border-style: solid;
  border-color: #20C997;
  background: #E6FCF5;
  color: #087F5B;
  box-shadow: 0 4px 0 #63E6BE;
  animation: pbPop 0.28s cubic-bezier(0.22, 1.4, 0.36, 1);
}

.pb-slot.vowel.filled {
  border-color: #FF6B6B;
  background: #FFF0F6;
  color: #C92A2A;
  box-shadow: 0 4px 0 #FFA8A8;
}

.pb-sentence-bar {
  min-height: 28px;
  padding: 4px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  color: #087F5B;
  font-size: clamp(0.94rem, 2cqw, 1.12rem);
  font-weight: 700;
  text-align: center;
  opacity: 0;
  transition: opacity 0.2s ease;
}
.pb-sentence-bar.show {
  opacity: 1;
}

.pb-tray {
  flex: 0 0 auto;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 8px 10px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.94);
  border: 2.5px solid #FFE066;
  box-shadow: 0 5px 0 #FFD43B;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.pb-tile {
  min-width: 52px;
  min-height: 52px;
  width: clamp(52px, 8cqw, 64px);
  height: clamp(52px, 8cqw, 64px);
  border-radius: 16px;
  background: linear-gradient(180deg, #4DABF7 0%, #228BE6 100%);
  border: 3px solid #FFFFFF;
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 3cqw, 1.75rem);
  font-weight: 700;
  display: grid;
  place-items: center;
  box-shadow: 0 5px 0 #1864AB, 0 8px 14px rgba(24, 100, 171, 0.22);
  cursor: grab;
  touch-action: none;
  transition: transform 0.12s ease, opacity 0.15s ease;
}

.pb-tile.vowel {
  background: linear-gradient(180deg, #FF8787 0%, #FA5252 100%);
  box-shadow: 0 5px 0 #C92A2A, 0 8px 14px rgba(201, 42, 42, 0.22);
}

.pb-tile:active { transform: translateY(3px); }
.pb-tile.used { opacity: 0.24; pointer-events: none; box-shadow: none; transform: scale(0.92); }
.pb-tile.hint-glow { box-shadow: 0 0 0 4px #FFD43B, 0 5px 0 #1864AB; animation: pbPulse 0.8s ease infinite; }
.pb-tile.wobble { animation: pbWobble 0.36s ease; }

.pb-ghost {
  position: fixed;
  z-index: 60;
  width: 60px;
  height: 60px;
  margin: -30px 0 0 -30px;
  pointer-events: none;
  opacity: 0.92;
  transform: scale(1.1);
}

@container pb (max-height: 480px) and (min-width: 480px) {
  .pb-layout {
    display: grid;
    grid-template-columns: minmax(205px, 36%) minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    gap: 8px;
    padding: 8px 10px;
  }
  .pb-top {
    grid-column: 1;
    grid-row: 1 / span 2;
    margin: 54px 0 0 0;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    padding: 8px 10px;
    gap: 8px;
  }
  .pb-buddy { width: 42px; height: 42px; }
  .pb-actions {
    display: flex;
    flex-wrap: nowrap;
    gap: 4px;
  }
  .pb-tool-btn {
    flex: 1 1 auto;
    white-space: nowrap;
    padding: 0 5px;
    font-size: 0.82rem;
    min-width: 48px;
  }
  .pb-stage {
    grid-column: 2;
    grid-row: 1;
    padding-top: 56px;
    gap: 4px;
  }
  .pb-slots {
    gap: 5px;
    max-width: 100%;
  }
  .pb-slot {
    width: clamp(44px, 7.2cqw, 60px);
    height: clamp(48px, 13cqh, 60px);
    font-size: clamp(1.3rem, 3.3cqw, 1.78rem);
  }
  .pb-sentence-bar {
    display: none;
    min-height: 22px;
    padding: 3px 10px;
    font-size: 0.88rem;
  }
  .pb-sentence-bar.show {
    display: block;
  }
  .pb-card {
    display: none;
  }
  .pb-side-art {
    display: grid !important;
    place-items: center;
    flex: 1 1 0;
    min-height: 64px;
    background: #FFFDF7;
    border-radius: 18px;
    border: 2px solid #FFE8CC;
    padding: 4px;
    cursor: pointer;
  }
  .pb-side-art svg {
    max-height: 112px;
    width: auto;
  }
  .pb-tray {
    grid-column: 2;
    grid-row: 2;
    align-self: center;
    padding: 5px 8px;
    gap: 5px;
  }
  .pb-tile {
    min-width: 48px;
    min-height: 48px;
    width: 48px;
    height: 48px;
    font-size: 1.28rem;
  }
}

.pb-side-art { display: none; }

@keyframes pbPop {
  0% { transform: scale(0.76); }
  65% { transform: scale(1.1); }
  100% { transform: scale(1); }
}

@keyframes pbWobble {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-5deg); }
  75% { transform: translateX(7px) rotate(5deg); }
}

@keyframes pbPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}
`;

export function mountGame(container, ctx) {
  const { el, shuffle, pick, confetti, clamp } = ctx.utils;
  const getStageRect = ctx.utils.getStageRect || ((n) => n.getBoundingClientRect());
  const toStagePointer = ctx.utils.toStagePointer || ((x, y) => ({ x, y }));
  const { audio, character } = ctx;

  const level = typeof ctx.getLevel === 'function' ? ctx.getLevel() : 'elementary';
  const showKo = typeof ctx.showKoreanHints === 'function' ? ctx.showKoreanHints() : true;
  const pool = LEVEL_POOLS[level] || LEVEL_POOLS.elementary;
  const roundWords = shuffle(pool).slice(0, ROUNDS_PER_PLAY).map((w) => lookupWord(w));

  const abort = new AbortController();
  const { signal } = abort;
  const timers = new Set();
  let disposed = false;

  function addTimer(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  const root = el('div', { className: 'pb-root' });
  const styleEl = el('style', {}, STYLES);

  const buddyEl = el('div', { className: 'pb-buddy', style: { background: character.bg } });
  buddyEl.innerHTML = character.svg('happy');

  const promptEnEl = el('span', { className: 'pb-prompt-en' }, 'Spell the word!');
  const promptKoEl = el('span', { className: 'pb-prompt-ko' }, '');

  const hearBtn = el('button', { className: 'pb-tool-btn', ariaLabel: 'Listen to word' }, '🔊 듣기');
  const slowBtn = el('button', { className: 'pb-tool-btn slow', ariaLabel: 'Listen slowly' }, '🐢 천천히');
  const hintBtn = el('button', { className: 'pb-tool-btn hint', ariaLabel: 'Show letter hint' }, '💡 힌트');

  const sideArtEl = el('div', { className: 'pb-side-art', title: 'Tap to listen' });

  const topPanel = el(
    'div',
    { className: 'pb-top' },
    el('div', { className: 'pb-coach' }, buddyEl, el('div', { className: 'pb-prompt-stack' }, promptEnEl, promptKoEl)),
    sideArtEl,
    el('div', { className: 'pb-actions' }, hearBtn, slowBtn, hintBtn)
  );

  const cardEl = el('div', { className: 'pb-card' });
  const phonicsPillEl = el('div', { className: 'pb-phonics-pill' });
  const slotsRowEl = el('div', { className: 'pb-slots' });
  const sentenceBarEl = el('div', { className: 'pb-sentence-bar' });
  const stageEl = el('div', { className: 'pb-stage' }, cardEl, phonicsPillEl, slotsRowEl, sentenceBarEl);
  const trayEl = el('div', { className: 'pb-tray' });

  const layoutEl = el('div', { className: 'pb-layout' }, topPanel, stageEl, trayEl);
  root.append(styleEl, layoutEl);
  container.innerHTML = '';
  container.appendChild(root);

  let roundIdx = 0;
  let mistakesThisWord = 0;
  let totalMistakes = 0;
  let filledCount = 0;
  let wordDone = false;
  let slotNodes = [];
  let tileEntries = [];
  const completedWords = [];

  function speakCurrentWord(slow = false) {
    const item = roundWords[roundIdx];
    if (!item) return;
    if (slow) {
      audio.speakSlow(`${item.word.split('').join(', ')}... ${item.word}`);
    } else {
      audio.speak(item.word);
    }
  }

  hearBtn.addEventListener('click', () => {
    audio.unlock();
    audio.play('pop');
    speakCurrentWord(false);
  }, { signal });

  slowBtn.addEventListener('click', () => {
    audio.unlock();
    audio.play('pop');
    speakCurrentWord(true);
  }, { signal });

  sideArtEl.addEventListener('click', () => {
    audio.unlock();
    audio.play('pop');
    speakCurrentWord(false);
  }, { signal });

  cardEl.addEventListener('click', () => {
    audio.unlock();
    audio.play('pop');
    speakCurrentWord(false);
  }, { signal });

  hintBtn.addEventListener('click', () => {
    if (wordDone) return;
    audio.unlock();
    audio.play('pop');
    const item = roundWords[roundIdx];
    const targetChar = item.word[filledCount];
    const candidate = tileEntries.find((t) => !t.used && t.char === targetChar);
    if (candidate) {
      candidate.el.classList.add('hint-glow');
      audio.speakSlow(`Find the letter ${targetChar}`);
    }
  }, { signal });

  function buildTilesForWord(word) {
    const letters = word.split('');
    const distractorCount = level === 'starter' ? 2 : 3;
    const spare = shuffle(ALPHABET.filter((ch) => !letters.includes(ch))).slice(0, distractorCount);
    return shuffle([...letters, ...spare]);
  }

  function tryPlaceLetter(tileEntry, targetSlotIndex = filledCount) {
    if (wordDone || disposed || tileEntry.used) return false;
    const item = roundWords[roundIdx];
    if (targetSlotIndex !== filledCount) return false;
    const expected = item.word[filledCount];

    if (tileEntry.char === expected) {
      tileEntry.used = true;
      tileEntry.el.classList.add('used');
      tileEntry.el.classList.remove('hint-glow');

      const slot = slotNodes[filledCount];
      slot.textContent = tileEntry.char;
      slot.classList.remove('current');
      slot.classList.add('filled');

      audio.play('pop');
      filledCount += 1;

      if (filledCount < item.word.length) {
        slotNodes[filledCount].classList.add('current');
      } else {
        completeCurrentWord();
      }
      return true;
    }

    mistakesThisWord += 1;
    totalMistakes += 1;
    audio.play('oops');
    tileEntry.el.classList.remove('wobble');
    void tileEntry.el.offsetWidth;
    tileEntry.el.classList.add('wobble');

    if (mistakesThisWord >= 2) {
      const helperTile = tileEntries.find((t) => !t.used && t.char === expected);
      if (helperTile) helperTile.el.classList.add('hint-glow');
    }
    return false;
  }

  function completeCurrentWord() {
    wordDone = true;
    const item = roundWords[roundIdx];
    completedWords.push(item.word);
    if (typeof ctx.practiceWord === 'function') {
      ctx.practiceWord(item.word, true, 'phonics-builder');
    } else {
      ctx.learnWord(item.word, 'phonics-builder', false);
    }

    cardEl.classList.add('celebrate');
    buddyEl.innerHTML = character.svg('cheer');
    promptEnEl.textContent = `${item.word.toUpperCase()}!`;
    sentenceBarEl.textContent = showKo ? `${item.sentence} (${item.sentenceKo})` : item.sentence;
    sentenceBarEl.classList.add('show');

    audio.play('success');
    confetti(16);
    audio.speak(`${item.word}! ${item.sentence}`);

    ctx.setHud({
      title: GAME_META.title,
      progressCurrent: roundIdx + 1,
      progressTotal: ROUNDS_PER_PLAY,
      speakText: `${item.word}! ${item.sentence}`,
    });

    addTimer(() => {
      roundIdx += 1;
      if (roundIdx >= ROUNDS_PER_PLAY) {
        const stars = totalMistakes <= 2 ? 3 : totalMistakes <= 5 ? 2 : 1;
        ctx.completeRound({
          stars,
          score: clamp(500 - totalMistakes * 20, 150, 500),
          words: completedWords,
          summary: `Spelled ${ROUNDS_PER_PLAY} English phonics words!`,
        });
      } else {
        loadRound();
      }
    }, 1850);
  }

  function bindTileInteraction(tileEntry) {
    const btn = tileEntry.el;
    btn.addEventListener('pointerdown', (e) => {
      if (e.button > 0 || wordDone || tileEntry.used) return;
      e.preventDefault();
      audio.unlock();
      const startPt = toStagePointer(e.clientX, e.clientY);
      let dragging = false;
      let ghost = null;

      try { btn.setPointerCapture(e.pointerId); } catch {}

      const cleanup = () => {
        if (ghost) {
          ghost.remove();
          ghost = null;
        }
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onCancel);
      };

      const onMove = (me) => {
        if (me.pointerId !== e.pointerId) return;
        const pt = toStagePointer(me.clientX, me.clientY);
        if (!dragging && Math.hypot(pt.x - startPt.x, pt.y - startPt.y) > 10) {
          dragging = true;
          ghost = el('div', { className: `pb-tile pb-ghost ${VOWELS.has(tileEntry.char) ? 'vowel' : ''}` }, tileEntry.char);
          (root.closest('.landscape-stage') || document.body).appendChild(ghost);
        }
        if (ghost) {
          ghost.style.left = `${pt.x}px`;
          ghost.style.top = `${pt.y}px`;
        }
      };

      const onUp = (ue) => {
        if (ue.pointerId !== e.pointerId) return;
        const pt = toStagePointer(ue.clientX, ue.clientY);
        cleanup();
        if (!dragging) {
          tryPlaceLetter(tileEntry, filledCount);
          return;
        }
        const activeSlot = slotNodes[filledCount];
        if (activeSlot) {
          const sr = getStageRect(activeSlot);
          const margin = 24;
          if (
            pt.x >= sr.left - margin &&
            pt.x <= sr.right + margin &&
            pt.y >= sr.top - margin &&
            pt.y <= sr.bottom + margin
          ) {
            tryPlaceLetter(tileEntry, filledCount);
          }
        }
      };

      const onCancel = (ce) => {
        if (ce.pointerId !== e.pointerId) return;
        cleanup();
      };

      window.addEventListener('pointermove', onMove, { signal });
      window.addEventListener('pointerup', onUp, { signal });
      window.addEventListener('pointercancel', onCancel, { signal });
      signal.addEventListener('abort', cleanup, { once: true });
    }, { signal });

    btn.addEventListener('click', (e) => {
      if (e.detail === 0) {
        audio.unlock();
        tryPlaceLetter(tileEntry, filledCount);
      }
    }, { signal });
  }

  function loadRound() {
    const item = roundWords[roundIdx];
    mistakesThisWord = 0;
    filledCount = 0;
    wordDone = false;

    buddyEl.innerHTML = character.svg('happy');
    promptEnEl.textContent = `Spell "${item.word}" (${item.grade})`;
    promptKoEl.textContent = showKo ? `${item.emoji} 뜻: ${item.ko}` : `${item.emoji} Listen & spell`;
    phonicsPillEl.textContent = `🔤 ${item.phonics}`;
    sentenceBarEl.textContent = '';
    sentenceBarEl.classList.remove('show');
    cardEl.classList.remove('celebrate');

    const svgHtml = renderWordArt(item);
    cardEl.innerHTML = svgHtml;
    sideArtEl.innerHTML = svgHtml;

    slotsRowEl.innerHTML = '';
    slotNodes = item.word.split('').map((ch, idx) => {
      const slot = el('div', {
        className: `pb-slot ${VOWELS.has(ch) ? 'vowel' : ''} ${idx === 0 ? 'current' : ''}`,
      });
      slotsRowEl.appendChild(slot);
      return slot;
    });

    trayEl.innerHTML = '';
    const tileChars = buildTilesForWord(item.word);
    tileEntries = tileChars.map((ch) => {
      const node = el(
        'button',
        {
          className: `pb-tile ${VOWELS.has(ch) ? 'vowel' : ''}`,
          ariaLabel: `Letter ${ch}`,
        },
        ch
      );
      const entry = { char: ch, used: false, el: node };
      bindTileInteraction(entry);
      trayEl.appendChild(node);
      return entry;
    });

    ctx.setHud({
      title: GAME_META.title,
      progressCurrent: roundIdx,
      progressTotal: ROUNDS_PER_PLAY,
      speakText: `Spell the word ${item.word}! ${item.phonics.replace(/·/g, ' ')}`,
    });

    addTimer(() => speakCurrentWord(false), 260);
  }

  loadRound();

  return {
    unmount() {
      disposed = true;
      abort.abort();
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
      audio.stopSpeech();
      root.remove();
    },
  };
}
