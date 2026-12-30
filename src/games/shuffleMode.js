// Mini-Games Shuffle — Inspired by Lingokids Mini-Games Shuffle
// Plays 3 randomized, rapid-fire micro-games back-to-back with a smooth countdown bar.

export const GAME_META = {
  id: 'mini-shuffle',
  title: 'Mini-Games Shuffle',
  subtitle: '3 Rapid-Fire Challenges',
  badge: 'SHUFFLE',
  color: '#845EF7',
  accent: '#F3EEFF',
  shade: '#D0BFFF',
  iconSvg: `
    <svg viewBox="0 0 140 96" width="126" height="86" aria-hidden="true">
      <circle cx="34" cy="24" r="6" fill="#FF66B3" opacity="0.8"/>
      <circle cx="110" cy="70" r="6" fill="#29B6FF" opacity="0.8"/>
      <path d="M22 60 C34 40 52 38 66 50" fill="none" stroke="#845EF7" stroke-width="5.5" stroke-linecap="round"/>
      <polygon points="68,54 64,41 75,46" fill="#845EF7"/>
      <path d="M118 34 C106 54 88 56 74 44" fill="none" stroke="#20C997" stroke-width="5.5" stroke-linecap="round"/>
      <polygon points="72,40 76,53 65,48" fill="#20C997"/>
      <polygon points="74,10 52,48 69,48 62,86 92,42 74,42" fill="#FFD43B" stroke="#F08C00" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="24,26 26,31 31,32 27,35 28,40 24,37 20,40 21,35 17,32 22,31" fill="#FFD43B"/>
      <polygon points="116,20 118,24 122,25 119,28 120,32 116,30 112,32 113,28 110,25 114,24" fill="#FF66B3"/>
    </svg>
  `,
};

const CHALLENGE_DURATION_MS = 18000;

const WORD_CARDS = [
  {
    word: 'rocket',
    label: 'Rocket',
    bg: '#EDF2FF',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <polygon points="34,58 46,58 40,72" fill="#FF922B"/>
        <path d="M27 48 L17 58 L28 56 Z" fill="#FF6B6B"/>
        <path d="M53 48 L63 58 L52 56 Z" fill="#FF6B6B"/>
        <path d="M40 10 C52 22 54 42 50 57 L30 57 C26 42 28 22 40 10 Z" fill="#FFFFFF" stroke="#4C6EF5" stroke-width="3"/>
        <path d="M40 10 C46 16 48 22 49 26 L31 26 C32 22 34 16 40 10 Z" fill="#FF6B6B"/>
        <circle cx="40" cy="38" r="8" fill="#74C0FC" stroke="#364FC7" stroke-width="2.5"/>
      </svg>
    `,
  },
  {
    word: 'banana',
    label: 'Banana',
    bg: '#FFF9DB',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <path d="M18 54 C24 64 52 62 62 34 C65 25 63 18 59 14 C56 17 55 24 51 32 C44 46 28 52 18 54 Z" fill="#FFD43B" stroke="#F08C00" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M57 14 L62 10" stroke="#8D5524" stroke-width="4" stroke-linecap="round"/>
        <path d="M15 53 L19 56" stroke="#8D5524" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    word: 'elephant',
    label: 'Elephant',
    bg: '#E7F5FF',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <ellipse cx="21" cy="38" rx="12" ry="16" fill="#74C0FC" stroke="#339AF0" stroke-width="2.5"/>
        <ellipse cx="59" cy="38" rx="12" ry="16" fill="#74C0FC" stroke="#339AF0" stroke-width="2.5"/>
        <circle cx="40" cy="38" r="19" fill="#A5D8FF" stroke="#339AF0" stroke-width="2.5"/>
        <path d="M36 44 C36 58 46 65 54 58 C57 55 54 50 50 53 C46 56 43 52 43 44 Z" fill="#A5D8FF" stroke="#339AF0" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="33" cy="35" r="2.8" fill="#232042"/>
        <circle cx="47" cy="35" r="2.8" fill="#232042"/>
        <circle cx="29" cy="42" r="3" fill="#FF8FA3" opacity="0.6"/>
        <circle cx="51" cy="42" r="3" fill="#FF8FA3" opacity="0.6"/>
      </svg>
    `,
  },
  {
    word: 'apple',
    label: 'Apple',
    bg: '#FFF5F5',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <path d="M40 21 C41 14 44 11 47 10" fill="none" stroke="#8D5524" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M42 18 C50 11 59 14 55 22 C50 25 44 22 42 18 Z" fill="#51CF66"/>
        <path d="M40 24 C25 18 16 29 18 45 C20 60 30 66 38 64 C40 63 40 63 42 64 C50 66 60 60 62 45 C64 29 55 18 40 24 Z" fill="#FF595E" stroke="#C92A2A" stroke-width="2.5"/>
        <ellipse cx="29" cy="35" rx="4" ry="7" transform="rotate(-20 29 35)" fill="#FF8787" opacity="0.65"/>
      </svg>
    `,
  },
  {
    word: 'lion',
    label: 'Lion',
    bg: '#FFF4E6',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="41" r="25" fill="#F76707"/>
        <circle cx="24" cy="24" r="7.5" fill="#FFA94D"/>
        <circle cx="56" cy="24" r="7.5" fill="#FFA94D"/>
        <circle cx="40" cy="42" r="18" fill="#FFD43B"/>
        <circle cx="34" cy="38" r="2.6" fill="#232042"/>
        <circle cx="46" cy="38" r="2.6" fill="#232042"/>
        <polygon points="36,44 44,44 40,49" fill="#D9480F"/>
        <path d="M35 51 Q40 55 45 51" fill="none" stroke="#232042" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    word: 'star',
    label: 'Star',
    bg: '#FFF9DB',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <polygon points="40,12 48,30 68,32 53,45 58,65 40,54 22,65 27,45 12,32 32,30" fill="#FFD43B" stroke="#F08C00" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="35" cy="38" r="2.3" fill="#232042"/>
        <circle cx="45" cy="38" r="2.3" fill="#232042"/>
        <path d="M36 44 Q40 48 44 44" fill="none" stroke="#232042" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    word: 'duck',
    label: 'Duck',
    bg: '#FFF9DB',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <ellipse cx="44" cy="49" rx="21" ry="15" fill="#FFD43B" stroke="#F08C00" stroke-width="2.5"/>
        <circle cx="31" cy="31" r="13" fill="#FFD43B" stroke="#F08C00" stroke-width="2.5"/>
        <path d="M12 31 L22 28 L22 36 Z" fill="#FF922B" stroke="#D9480F" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="29" cy="28" r="2.5" fill="#232042"/>
        <path d="M39 47 Q50 42 56 50 Q48 56 39 47 Z" fill="#FFE066" stroke="#F08C00" stroke-width="2"/>
      </svg>
    `,
  },
  {
    word: 'frog',
    label: 'Frog',
    bg: '#EBFBEE',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="27" cy="27" r="8.5" fill="#51CF66"/>
        <circle cx="53" cy="27" r="8.5" fill="#51CF66"/>
        <circle cx="27" cy="27" r="4.5" fill="#FFFFFF"/>
        <circle cx="53" cy="27" r="4.5" fill="#FFFFFF"/>
        <circle cx="27" cy="27" r="2.4" fill="#232042"/>
        <circle cx="53" cy="27" r="2.4" fill="#232042"/>
        <ellipse cx="40" cy="46" rx="24" ry="17" fill="#51CF66"/>
        <ellipse cx="40" cy="51" rx="16" ry="9" fill="#B2F2BB"/>
        <path d="M29 45 Q40 53 51 45" fill="none" stroke="#232042" stroke-width="2.4" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    word: 'guitar',
    label: 'Guitar',
    bg: '#FFF4E6',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <g transform="rotate(-35 40 40)">
          <rect x="37" y="9" width="6" height="31" rx="2" fill="#8D5524"/>
          <rect x="35" y="7" width="10" height="7" rx="2" fill="#5C3A21"/>
          <circle cx="40" cy="46" r="11" fill="#FF922B"/>
          <circle cx="40" cy="56" r="14" fill="#FF922B"/>
          <circle cx="40" cy="49" r="5" fill="#5C3A21"/>
        </g>
      </svg>
    `,
  },
  {
    word: 'rainbow',
    label: 'Rainbow',
    bg: '#E6FCF5',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <path d="M12 54 A28 28 0 0 1 68 54" fill="none" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round"/>
        <path d="M18 54 A22 22 0 0 1 62 54" fill="none" stroke="#FFD43B" stroke-width="6" stroke-linecap="round"/>
        <path d="M24 54 A16 16 0 0 1 56 54" fill="none" stroke="#51CF66" stroke-width="6" stroke-linecap="round"/>
        <path d="M30 54 A10 10 0 0 1 50 54" fill="none" stroke="#339AF0" stroke-width="6" stroke-linecap="round"/>
        <circle cx="17" cy="56" r="8" fill="#FFFFFF"/>
        <circle cx="63" cy="56" r="8" fill="#FFFFFF"/>
      </svg>
    `,
  },
  {
    word: 'sun',
    label: 'Sun',
    bg: '#FFF4E6',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <g stroke="#FF922B" stroke-width="4.5" stroke-linecap="round">
          <line x1="40" y1="8" x2="40" y2="16"/>
          <line x1="40" y1="64" x2="40" y2="72"/>
          <line x1="8" y1="40" x2="16" y2="40"/>
          <line x1="64" y1="40" x2="72" y2="40"/>
          <line x1="17" y1="17" x2="23" y2="23"/>
          <line x1="57" y1="57" x2="63" y2="63"/>
          <line x1="63" y1="17" x2="57" y2="23"/>
          <line x1="23" y1="57" x2="17" y2="63"/>
        </g>
        <circle cx="40" cy="40" r="18" fill="#FFD43B" stroke="#FFA94D" stroke-width="3"/>
        <circle cx="34" cy="37" r="2.4" fill="#232042"/>
        <circle cx="46" cy="37" r="2.4" fill="#232042"/>
        <path d="M35 45 Q40 49 45 45" fill="none" stroke="#232042" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    word: 'train',
    label: 'Train',
    bg: '#E7F5FF',
    svg: `
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="24" cy="21" r="4" fill="#DEE2E6"/>
        <circle cx="31" cy="14" r="5" fill="#E9ECEF"/>
        <rect x="20" y="25" width="9" height="12" rx="2" fill="#495057"/>
        <rect x="14" y="36" width="38" height="20" rx="5" fill="#339AF0" stroke="#1864AB" stroke-width="2.5"/>
        <rect x="44" y="24" width="22" height="32" rx="5" fill="#FF6B6B" stroke="#C92A2A" stroke-width="2.5"/>
        <rect x="49" y="29" width="12" height="10" rx="2.5" fill="#D0EBFF"/>
        <circle cx="24" cy="59" r="7" fill="#FFD43B" stroke="#232042" stroke-width="2.5"/>
        <circle cx="41" cy="59" r="7" fill="#FFD43B" stroke="#232042" stroke-width="2.5"/>
        <circle cx="58" cy="59" r="7" fill="#FFD43B" stroke="#232042" stroke-width="2.5"/>
      </svg>
    `,
  },
];

const BUBBLE_COLORS = [
  { key: 'blue', label: 'BLUE', fill: '#29B6FF', border: '#0E8FD6', light: '#A5D8FF' },
  { key: 'yellow', label: 'YELLOW', fill: '#FFD43B', border: '#F08C00', light: '#FFF3BF' },
  { key: 'pink', label: 'PINK', fill: '#FF66B3', border: '#D63384', light: '#FCC2D7' },
  { key: 'green', label: 'GREEN', fill: '#20C997', border: '#0CA678', light: '#96F2D7' },
];

const COUNT_ITEMS = [
  {
    singular: 'star',
    plural: 'stars',
    svg: WORD_CARDS.find((c) => c.word === 'star').svg,
  },
  {
    singular: 'duck',
    plural: 'ducks',
    svg: WORD_CARDS.find((c) => c.word === 'duck').svg,
  },
  {
    singular: 'apple',
    plural: 'apples',
    svg: WORD_CARDS.find((c) => c.word === 'apple').svg,
  },
  {
    singular: 'frog',
    plural: 'frogs',
    svg: WORD_CARDS.find((c) => c.word === 'frog').svg,
  },
];

const NUMBER_WORDS = {
  1: 'one',
  2: 'two',
  3: 'three',
  4: 'four',
  5: 'five',
  6: 'six',
  7: 'seven',
};

const STYLES = `
.sh-root {
  width: 100%;
  height: 100%;
  min-height: 0;
  background: linear-gradient(180deg, #F6F0FF 0%, #FFFDF8 100%);
  position: relative;
  overflow: hidden;
  container-type: size;
  container-name: sh;
}

.sh-layout {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 10px 12px 12px;
  gap: 8px;
}

.sh-timer-bar-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 12px;
  width: auto;
  margin: 0 202px 0 56px;
  border-radius: 18px;
  background: #FFFFFF;
  border: 2px solid #E5DBFF;
  box-shadow: 0 4px 0 #D0BFFF;
  flex-shrink: 0;
}

.sh-top-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sh-challenge-tag {
  font-family: var(--font-display);
  font-size: clamp(0.98rem, 2.7vw, 1.16rem);
  font-weight: 700;
  color: #5F3DC4;
}

.sh-goal-pill {
  padding: 4px 11px;
  border-radius: 999px;
  background: #F3EEFF;
  color: #5F3DC4;
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
}

.sh-timer-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sh-timer-track {
  flex: 1 1 auto;
  height: 14px;
  border-radius: 999px;
  background: #EDE9FE;
  overflow: hidden;
  border: 2px solid #FFFFFF;
}

.sh-timer-fill {
  width: 100%;
  height: 100%;
  border-radius: 999px;
  transform-origin: left center;
  background: linear-gradient(90deg, #845EF7 0%, #29B6FF 100%);
  transition: background 0.3s ease;
}

.sh-timer-fill.warn {
  background: linear-gradient(90deg, #FF922B 0%, #FFD43B 100%);
}

.sh-timer-fill.low {
  background: linear-gradient(90deg, #FF6B6B 0%, #FF8787 100%);
}

.sh-timer-sec {
  min-width: 38px;
  text-align: right;
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  color: #5F3DC4;
}

.sh-stage {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
}

.sh-prompt-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  flex-shrink: 0;
}

.sh-prompt-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 6px 18px;
  border-radius: 999px;
  background: #FFFFFF;
  border: 3px solid #D0BFFF;
  box-shadow: 0 4px 0 #E5DBFF;
  font-family: var(--font-display);
  font-size: clamp(1rem, 3.2vw, 1.24rem);
  font-weight: 700;
  color: var(--ink);
}

.sh-hear-btn {
  min-width: 48px;
  min-height: 48px;
  padding: 0 14px;
  border-radius: 999px;
  background: #845EF7;
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  box-shadow: 0 4px 0 #5F3DC4;
  transition: transform 0.1s ease;
}

.sh-hear-btn:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #5F3DC4;
}

/* Challenge A: Listen & Tap */
.sh-word-grid {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  max-width: 660px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@container sh (max-height: 520px) and (min-width: 480px) {
  .sh-layout {
    padding: 6px 10px 8px;
    gap: 5px;
  }
  .sh-timer-bar-wrap {
    padding: 5px 10px;
    gap: 4px;
  }
  .sh-stage {
    gap: 5px;
  }
  .sh-prompt-pill {
    min-height: 38px;
    padding: 3px 14px;
    font-size: 1.04rem;
  }
  .sh-word-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: minmax(0, 1fr);
    max-width: 820px;
    gap: 10px;
  }
  .sh-word-card {
    padding: 6px;
  }
  .sh-word-card svg {
    width: 82%;
    height: 82%;
  }
  .sh-count-tray {
    padding: 4px 10px;
    gap: 6px;
  }
  .sh-count-item {
    width: clamp(28px, 10cqh, 46px);
    height: clamp(28px, 10cqh, 46px);
    border-radius: 11px;
    padding: 3px;
  }
  .sh-num-btn {
    min-height: 48px;
    padding: 4px 18px;
    font-size: 1.3rem;
  }
  .sh-float-bubble {
    width: 54px;
    height: 54px;
    min-width: 48px;
    min-height: 48px;
  }
}

.sh-word-card {
  width: 100%;
  height: 100%;
  min-width: 48px;
  min-height: 48px;
  border-radius: 24px;
  border: 4px solid #FFFFFF;
  box-shadow: 0 7px 0 #D8E2F0, 0 12px 24px rgba(35, 32, 66, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10px;
  transition: transform 0.12s ease, border-color 0.15s ease;
}

.sh-word-card:active:not(:disabled) {
  transform: translateY(4px);
  box-shadow: 0 3px 0 #D8E2F0;
}

.sh-word-card svg {
  width: 74%;
  height: 74%;
  max-width: 112px;
  max-height: 112px;
}

.sh-word-card.correct {
  border-color: #20C997;
  box-shadow: 0 7px 0 #0CA678, 0 0 0 5px rgba(32, 201, 151, 0.25);
  animation: shPop 0.35s ease;
}

.sh-word-card.wrong {
  animation: shWobble 0.36s ease;
}

/* Challenge B: Rainbow Bubble Pop */
.sh-color-swatch {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 3px solid #FFFFFF;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.sh-bubble-tank {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  border-radius: 24px;
  background: linear-gradient(180deg, #E7F5FF 0%, #F8F0FC 100%);
  border: 4px solid #FFFFFF;
  box-shadow: inset 0 6px 18px rgba(132, 94, 247, 0.12);
  overflow: hidden;
  touch-action: none;
}

.sh-float-bubble {
  position: absolute;
  width: 68px;
  height: 68px;
  min-width: 56px;
  min-height: 56px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  cursor: pointer;
  touch-action: none;
  box-shadow: inset -6px -8px 14px rgba(0, 0, 0, 0.12), inset 8px 8px 14px rgba(255, 255, 255, 0.65), 0 6px 14px rgba(35, 32, 66, 0.16);
}

.sh-float-bubble::after {
  content: '';
  position: absolute;
  width: 18px;
  height: 11px;
  top: 12px;
  left: 14px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.72);
  transform: rotate(-30deg);
}

.sh-float-bubble.wobble {
  animation: shBubbleWobble 0.35s ease;
}

.sh-bubble-burst {
  position: absolute;
  width: 74px;
  height: 74px;
  border-radius: 50%;
  border: 5px solid #FFD43B;
  transform: translate(-50%, -50%);
  pointer-events: none;
  animation: shBurstOut 0.4s ease-out forwards;
}

/* Challenge C: Quick Count */
.sh-count-tray {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  border-radius: 24px;
  background: #FFFFFF;
  border: 4px solid #D0BFFF;
  box-shadow: 0 8px 20px rgba(132, 94, 247, 0.12);
  padding: clamp(6px, 2cqh, 14px) 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  align-content: center;
  justify-content: center;
  gap: clamp(5px, 1.5cqh, 14px);
  overflow: hidden;
}

.sh-count-item {
  width: clamp(32px, min(14cqw, 15cqh), 80px);
  height: clamp(32px, min(14cqw, 15cqh), 80px);
  border-radius: 16px;
  background: #F8F9FA;
  display: grid;
  place-items: center;
  padding: 4px;
  flex-shrink: 0;
  animation: shPop 0.3s cubic-bezier(0.22, 1.3, 0.36, 1) both;
}

.sh-count-item svg {
  width: 100%;
  height: 100%;
}

.sh-num-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-shrink: 0;
  position: relative;
  z-index: 2;
}

.sh-num-btn {
  min-width: 68px;
  min-height: 52px;
  padding: 6px 20px;
  border-radius: 20px;
  background: #FFFFFF;
  border: 4px solid #845EF7;
  box-shadow: 0 5px 0 #5F3DC4, 0 8px 18px rgba(95, 61, 196, 0.18);
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 4vw, 1.9rem);
  font-weight: 700;
  color: #5F3DC4;
  transition: transform 0.1s ease;
}

.sh-num-btn:active:not(:disabled) {
  transform: translateY(4px);
  box-shadow: 0 2px 0 #5F3DC4;
}

.sh-num-btn.correct {
  background: #20C997;
  border-color: #0CA678;
  box-shadow: 0 6px 0 #087F5B;
  color: #FFFFFF;
  animation: shPop 0.32s ease;
}

.sh-num-btn.wrong {
  background: #FFF5F5;
  border-color: #FF8787;
  color: #E03131;
  animation: shWobble 0.36s ease;
}

.sh-overlay {
  position: absolute;
  inset: 0;
  z-index: 8;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(3px);
}

.sh-overlay-card {
  padding: 18px 26px;
  border-radius: 28px;
  background: #FFFFFF;
  border: 4px solid #845EF7;
  box-shadow: 0 8px 0 #5F3DC4, 0 18px 34px rgba(95, 61, 196, 0.2);
  text-align: center;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 4vw, 1.6rem);
  color: var(--ink);
  animation: shPop 0.32s cubic-bezier(0.22, 1.35, 0.36, 1);
}

@keyframes shPop {
  0% { transform: scale(0.86); }
  55% { transform: scale(1.07); }
  100% { transform: scale(1); }
}

@keyframes shWobble {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  65% { transform: translateX(7px) rotate(2deg); }
}

@keyframes shBubbleWobble {
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  30% { transform: translate(-50%, -50%) scale(1.16, 0.86); }
  65% { transform: translate(-50%, -50%) scale(0.9, 1.12); }
}

@keyframes shBurstOut {
  0% { opacity: 1; transform: translate(-50%, -50%) scale(0.7); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(1.55); }
}
`;

export function mountGame(container, ctx) {
  const { el, pick, randInt, shuffle, clamp, confetti } = ctx.utils;
  const timers = new Set();
  const intervals = new Set();
  let rafIds = new Set();
  let unmounted = false;

  function addTimer(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!unmounted) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function addRaf(fn) {
    const id = requestAnimationFrame((ts) => {
      rafIds.delete(id);
      if (!unmounted) fn(ts);
    });
    rafIds.add(id);
    return id;
  }

  const root = el('div', { className: 'sh-root' });
  const styleEl = el('style', {}, STYLES);

  const challengeTagEl = el('span', { className: 'sh-challenge-tag' });
  const goalPillEl = el('span', { className: 'sh-goal-pill' });
  const timerFillEl = el('div', { className: 'sh-timer-fill' });
  const timerSecEl = el('span', { className: 'sh-timer-sec' }, '18s');

  const topWrapEl = el(
    'div',
    { className: 'sh-timer-bar-wrap' },
    el('div', { className: 'sh-top-meta' }, challengeTagEl, goalPillEl),
    el(
      'div',
      { className: 'sh-timer-row' },
      el('div', { className: 'sh-timer-track' }, timerFillEl),
      timerSecEl
    )
  );

  const stageEl = el('div', { className: 'sh-stage' });
  const layoutEl = el('div', { className: 'sh-layout' }, topWrapEl, stageEl);
  root.append(styleEl, layoutEl);
  container.innerHTML = '';
  container.appendChild(root);

  const challengeOrder = shuffle(['word', 'bubbles', 'count']);
  let challengeIdx = 0;
  let challengesCleared = 0;
  let totalScore = 0;
  const learnedWords = [];

  let activeCleanup = null;
  let timerRafId = null;

  function stopChallengeTimer() {
    if (timerRafId !== null) {
      cancelAnimationFrame(timerRafId);
      rafIds.delete(timerRafId);
      timerRafId = null;
    }
  }

  function clearActiveChallenge() {
    stopChallengeTimer();
    if (activeCleanup) {
      try {
        activeCleanup();
      } catch {
        // Ignore cleanup errors
      }
      activeCleanup = null;
    }
    stageEl.innerHTML = '';
  }

  function startCountdown(durationMs, onExpire) {
    stopChallengeTimer();
    let elapsed = 0;
    let lastTs = performance.now();

    function tick(now) {
      if (unmounted) return;
      const dt = Math.min(100, Math.max(0, now - lastTs));
      lastTs = now;
      if (typeof document === 'undefined' || !document.hidden) {
        elapsed += dt;
      }
      const remaining = Math.max(0, durationMs - elapsed);
      const ratio = remaining / durationMs;

      timerFillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
      timerFillEl.classList.toggle('warn', ratio <= 0.45 && ratio > 0.22);
      timerFillEl.classList.toggle('low', ratio <= 0.22);
      timerSecEl.textContent = `${Math.ceil(remaining / 1000)}s`;

      if (remaining <= 0) {
        timerRafId = null;
        onExpire();
        return;
      }
      timerRafId = addRaf(tick);
    }

    timerFillEl.style.transform = 'scaleX(1)';
    timerFillEl.classList.remove('warn', 'low');
    timerSecEl.textContent = `${Math.ceil(durationMs / 1000)}s`;
    timerRafId = addRaf(tick);
  }

  function finishShuffle() {
    if (unmounted) return;
    clearActiveChallenge();
    const stars = clamp(challengesCleared, 1, 3);
    const words = [...new Set(learnedWords)];
    ctx.completeRound({
      stars,
      score: Math.max(90, totalScore),
      words,
      summary: `Cleared ${challengesCleared} of 3 rapid-fire challenges!`,
    });
  }

  function completeChallenge(cleared, bonusWords = []) {
    if (unmounted) return;
    stopChallengeTimer();
    if (activeCleanup) {
      try {
        activeCleanup();
      } catch {
        // Ignore cleanup errors
      }
      activeCleanup = null;
    }

    bonusWords.forEach((w) => learnedWords.push(w));

    if (cleared) {
      challengesCleared += 1;
      totalScore += 100;
      ctx.audio.play('success');
      confetti(14);
    } else {
      totalScore += 35;
      ctx.audio.play('pop');
      ctx.audio.speak('Nice try! Let us keep going!');
    }

    ctx.setHud({
      title: GAME_META.title,
      hintText: cleared ? 'Challenge Cleared!' : 'Nice try! Next up!',
      progressCurrent: challengeIdx + 1,
      progressTotal: 3,
    });

    const msg = cleared
      ? challengeIdx === 2
        ? '★ Shuffle Complete! ★'
        : '★ Challenge Cleared! ★'
      : '★ Nice Try! Next Up! ★';

    const overlay = el(
      'div',
      { className: 'sh-overlay' },
      el('div', { className: 'sh-overlay-card' }, msg)
    );
    stageEl.appendChild(overlay);

    addTimer(() => {
      if (challengeIdx < challengeOrder.length - 1) {
        launchChallenge(challengeIdx + 1);
      } else {
        finishShuffle();
      }
    }, 1050);
  }

  // CHALLENGE A: LISTEN & TAP WORD
  function runListenAndTap() {
    const TARGET_FINDS = 3;
    let foundCount = 0;
    let ended = false;
    let questionLocked = false;
    let currentTarget = null;

    const targetQueue = shuffle(WORD_CARDS).slice(0, TARGET_FINDS);

    challengeTagEl.textContent = `Challenge ${challengeIdx + 1}/3 · Listen & Tap`;
    goalPillEl.textContent = `0 / ${TARGET_FINDS}`;

    const promptTextEl = el('div', { className: 'sh-prompt-pill' }, '🔊 Listen & Tap!');
    const hearBtn = el(
      'button',
      {
        type: 'button',
        className: 'sh-hear-btn',
        ariaLabel: 'Hear word again',
        onClick: () => {
          ctx.audio.unlock();
          ctx.audio.play('pop');
          if (currentTarget) ctx.audio.speak(`Find the ${currentTarget.label}!`);
        },
      },
      '🔊 Again'
    );
    const promptBar = el('div', { className: 'sh-prompt-bar' }, promptTextEl, hearBtn);
    const gridEl = el('div', { className: 'sh-word-grid' });
    stageEl.append(promptBar, gridEl);

    function dealQuestion() {
      if (ended || unmounted) return;
      questionLocked = false;
      currentTarget = targetQueue[foundCount];
      const distractors = shuffle(WORD_CARDS.filter((c) => c.word !== currentTarget.word)).slice(0, 3);
      const options = shuffle([currentTarget, ...distractors]);

      const promptStr = `Find the ${currentTarget.label}!`;
      promptTextEl.textContent = `🔊 ${promptStr}`;
      ctx.setHud({
        title: GAME_META.title,
        hintText: promptStr,
        progressCurrent: challengeIdx,
        progressTotal: 3,
        speakText: promptStr,
      });
      ctx.audio.speak(promptStr);

      gridEl.innerHTML = '';
      options.forEach((item) => {
        const cardBtn = el(
          'button',
          {
            type: 'button',
            className: 'sh-word-card',
            style: { background: item.bg },
            ariaLabel: item.label,
            onClick: () => {
              if (ended || questionLocked || unmounted) return;
              ctx.audio.unlock();

              if (item.word === currentTarget.word) {
                questionLocked = true;
                cardBtn.classList.add('correct');
                ctx.audio.play('star');
                learnedWords.push(item.word);
                ctx.learnWord(item.word, 'vocabulary', true);
                foundCount += 1;
                totalScore += 25;
                goalPillEl.textContent = `${foundCount} / ${TARGET_FINDS}`;
                if (foundCount >= TARGET_FINDS) {
                  ended = true;
                  stopChallengeTimer();
                }

                addTimer(() => {
                  if (unmounted) return;
                  if (foundCount >= TARGET_FINDS) {
                    completeChallenge(true);
                  } else if (!ended) {
                    dealQuestion();
                  }
                }, 320);
              } else {
                ctx.audio.play('oops');
                cardBtn.classList.remove('wrong');
                void cardBtn.offsetWidth;
                cardBtn.classList.add('wrong');
              }
            },
          }
        );
        cardBtn.innerHTML = item.svg;
        gridEl.appendChild(cardBtn);
      });
    }

    dealQuestion();
    startCountdown(CHALLENGE_DURATION_MS, () => {
      if (ended) return;
      ended = true;
      completeChallenge(false);
    });

    activeCleanup = () => {
      ended = true;
    };
  }

  // CHALLENGE B: RAINBOW BUBBLE POP
  function runBubblePop() {
    const TARGET_POPS = 5;
    const targetColor = pick(BUBBLE_COLORS);
    let poppedCount = 0;
    let ended = false;
    let bubbleUid = 0;

    const promptStr = `Pop the ${targetColor.label} bubbles!`;
    challengeTagEl.textContent = `Challenge ${challengeIdx + 1}/3 · Rainbow Bubble Pop`;
    goalPillEl.textContent = `0 / ${TARGET_POPS}`;
    ctx.setHud({
      title: GAME_META.title,
      hintText: promptStr,
      progressCurrent: challengeIdx,
      progressTotal: 3,
      speakText: promptStr,
    });
    ctx.audio.speak(promptStr);
    ctx.learnWord(targetColor.key, 'colors', false);

    const swatch = el('span', {
      className: 'sh-color-swatch',
      style: { background: targetColor.fill },
    });
    const promptBar = el(
      'div',
      { className: 'sh-prompt-bar' },
      el('div', { className: 'sh-prompt-pill' }, swatch, promptStr)
    );

    const tankEl = el('div', { className: 'sh-bubble-tank' });
    stageEl.append(promptBar, tankEl);

    const activeBubbles = [];
    let moveRaf = null;
    let spawnTimer = null;
    let lastFrameTime = performance.now();

    function spawnBubble(initialY = 108) {
      if (ended || unmounted || activeBubbles.length >= 11) return;

      // Guarantee at least 2 target-color bubbles are active on screen at all times
      const activeTargetCount = activeBubbles.filter((b) => b.colorKey === targetColor.key && !b.popped).length;
      const isMatch = activeTargetCount < 2 || Math.random() < 0.56;
      const colorCfg = isMatch
        ? targetColor
        : pick(BUBBLE_COLORS.filter((c) => c.key !== targetColor.key));

      const xPct = randInt(12, 88);
      const speed = randInt(24, 38); // % per second upward
      const swayAmp = randInt(2, 5);
      const swayFreq = 1.6 + Math.random() * 1.4;
      const phase = Math.random() * Math.PI * 2;
      bubbleUid += 1;

      const bEl = el('button', {
        type: 'button',
        className: 'sh-float-bubble',
        ariaLabel: `${colorCfg.label} bubble`,
        style: {
          left: `${xPct}%`,
          top: `${initialY}%`,
          background: `radial-gradient(circle at 35% 30%, ${colorCfg.light} 0%, ${colorCfg.fill} 68%, ${colorCfg.border} 100%)`,
          border: `3px solid ${colorCfg.border}`,
        },
      });

      const bubbleObj = {
        id: bubbleUid,
        colorKey: colorCfg.key,
        baseX: xPct,
        y: initialY,
        speed,
        swayAmp,
        swayFreq,
        phase,
        el: bEl,
        popped: false,
      };

      bEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (ended || bubbleObj.popped || unmounted) return;
        ctx.audio.unlock();

        if (bubbleObj.colorKey === targetColor.key) {
          bubbleObj.popped = true;
          ctx.audio.play('bubble');
          poppedCount += 1;
          totalScore += 20;
          goalPillEl.textContent = `${poppedCount} / ${TARGET_POPS}`;

          const burst = el('div', {
            className: 'sh-bubble-burst',
            style: { left: bEl.style.left, top: bEl.style.top, borderColor: targetColor.fill },
          });
          tankEl.appendChild(burst);
          addTimer(() => burst.remove(), 420);
          bEl.remove();

          if (poppedCount >= TARGET_POPS) {
            ended = true;
            stopChallengeTimer();
            ctx.learnWord(targetColor.key, 'colors', true);
            completeChallenge(true, [targetColor.key]);
          } else {
            // Immediately replenish if fewer than 2 target-color bubbles remain on screen
            const remainingTargets = activeBubbles.filter(
              (b) => b.colorKey === targetColor.key && !b.popped
            ).length;
            for (let k = remainingTargets; k < 2; k += 1) {
              spawnBubble(98 + k * 8);
            }
          }
        } else {
          ctx.audio.play('oops');
          bEl.classList.remove('wobble');
          void bEl.offsetWidth;
          bEl.classList.add('wobble');
        }
      });

      tankEl.appendChild(bEl);
      activeBubbles.push(bubbleObj);
    }

    // Seed initial bubbles across tank height so play starts instantly
    [82, 68, 54, 42, 92, 75].forEach((yPos) => spawnBubble(yPos));

    spawnTimer = setInterval(() => {
      if (!ended && !unmounted) {
        spawnBubble(108);
      }
    }, 430);
    intervals.add(spawnTimer);

    function animateBubbles(now) {
      if (ended || unmounted) return;
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      const t = now / 1000;

      for (let i = activeBubbles.length - 1; i >= 0; i -= 1) {
        const b = activeBubbles[i];
        if (b.popped) {
          activeBubbles.splice(i, 1);
          continue;
        }
        b.y -= b.speed * dt;
        const curX = clamp(b.baseX + Math.sin(t * b.swayFreq + b.phase) * b.swayAmp, 8, 92);
        b.el.style.left = `${curX.toFixed(2)}%`;
        b.el.style.top = `${b.y.toFixed(2)}%`;

        if (b.y < -15) {
          b.el.remove();
          activeBubbles.splice(i, 1);
        }
      }

      moveRaf = addRaf(animateBubbles);
    }

    moveRaf = addRaf(animateBubbles);

    startCountdown(CHALLENGE_DURATION_MS, () => {
      if (ended) return;
      ended = true;
      completeChallenge(false);
    });

    activeCleanup = () => {
      ended = true;
      if (spawnTimer) {
        clearInterval(spawnTimer);
        intervals.delete(spawnTimer);
      }
      if (moveRaf !== null) {
        cancelAnimationFrame(moveRaf);
        rafIds.delete(moveRaf);
      }
    };
  }

  // CHALLENGE C: QUICK COUNT
  function runQuickCount() {
    const TARGET_QUESTIONS = 3;
    let solvedCount = 0;
    let ended = false;
    let questionLocked = false;

    challengeTagEl.textContent = `Challenge ${challengeIdx + 1}/3 · Quick Count`;
    goalPillEl.textContent = `0 / ${TARGET_QUESTIONS}`;

    const promptTextEl = el('div', { className: 'sh-prompt-pill' }, '🔢 How many?');
    const promptBar = el('div', { className: 'sh-prompt-bar' }, promptTextEl);
    const trayEl = el('div', { className: 'sh-count-tray' });
    const numRowEl = el('div', { className: 'sh-num-row' });
    stageEl.append(promptBar, trayEl, numRowEl);

    const itemPool = shuffle(COUNT_ITEMS);

    function dealCountQuestion() {
      if (ended || unmounted) return;
      questionLocked = false;

      const itemCfg = itemPool[solvedCount % itemPool.length];
      const targetNum = randInt(2, 6);
      const promptStr = `Count the ${itemCfg.plural}!`;

      promptTextEl.textContent = `🔢 ${promptStr}`;
      ctx.setHud({
        title: GAME_META.title,
        hintText: promptStr,
        progressCurrent: challengeIdx,
        progressTotal: 3,
        speakText: promptStr,
      });
      ctx.audio.speak(promptStr);

      trayEl.innerHTML = '';
      for (let i = 0; i < targetNum; i += 1) {
        const iconNode = el('div', {
          className: 'sh-count-item',
          style: { animationDelay: `${i * 45}ms` },
        });
        iconNode.innerHTML = itemCfg.svg;
        trayEl.appendChild(iconNode);
      }

      const candidates = [1, 2, 3, 4, 5, 6, 7].filter((n) => n !== targetNum);
      const distractors = shuffle(candidates).slice(0, 2);
      const numOptions = [targetNum, ...distractors].sort((a, b) => a - b);

      numRowEl.innerHTML = '';
      numOptions.forEach((n) => {
        const btn = el(
          'button',
          {
            type: 'button',
            className: 'sh-num-btn',
            ariaLabel: `Number ${n}`,
            onClick: () => {
              if (ended || questionLocked || unmounted) return;
              ctx.audio.unlock();

              if (n === targetNum) {
                questionLocked = true;
                btn.classList.add('correct');
                ctx.audio.play('star');
                const numWord = NUMBER_WORDS[targetNum] || String(targetNum);
                learnedWords.push(numWord);
                ctx.learnWord(numWord, 'counting', true);
                solvedCount += 1;
                totalScore += 25;
                goalPillEl.textContent = `${solvedCount} / ${TARGET_QUESTIONS}`;
                if (solvedCount >= TARGET_QUESTIONS) {
                  ended = true;
                  stopChallengeTimer();
                }

                addTimer(() => {
                  if (unmounted) return;
                  if (solvedCount >= TARGET_QUESTIONS) {
                    completeChallenge(true);
                  } else if (!ended) {
                    dealCountQuestion();
                  }
                }, 320);
              } else {
                ctx.audio.play('oops');
                btn.classList.remove('wrong');
                void btn.offsetWidth;
                btn.classList.add('wrong');
              }
            },
          },
          String(n)
        );
        numRowEl.appendChild(btn);
      });
    }

    dealCountQuestion();
    startCountdown(CHALLENGE_DURATION_MS, () => {
      if (ended) return;
      ended = true;
      completeChallenge(false);
    });

    activeCleanup = () => {
      ended = true;
    };
  }

  function launchChallenge(idx) {
    if (unmounted) return;
    clearActiveChallenge();
    challengeIdx = idx;
    const type = challengeOrder[idx];

    if (type === 'word') {
      runListenAndTap();
    } else if (type === 'bubbles') {
      runBubblePop();
    } else {
      runQuickCount();
    }
  }

  launchChallenge(0);

  return {
    unmount() {
      unmounted = true;
      clearActiveChallenge();
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
      intervals.forEach((id) => clearInterval(id));
      intervals.clear();
      rafIds.forEach((id) => cancelAnimationFrame(id));
      rafIds.clear();
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore synthesis cancel errors
        }
      }
      container.innerHTML = '';
    },
  };
}
