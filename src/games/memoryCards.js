// Memory Match — Inspired by Lingokids Museum & Memory Card Games
// 3 progressive rounds: Animals (4 cards), Space & Nature (6 cards), Music & Sports (8 cards).

export const GAME_META = {
  id: 'memory-cards',
  title: 'Memory Match',
  subtitle: 'Animals, Space & Music',
  badge: 'MEMORY',
  color: '#FF66B3',
  accent: '#FFF0F7',
  shade: '#FFADD6',
  iconSvg: `
    <svg viewBox="0 0 180 120" width="100%" height="100%" aria-hidden="true">
      <rect width="180" height="120" rx="16" fill="#FFE3F1"/>
      <circle cx="24" cy="22" r="5" fill="#FFADD6"/>
      <circle cx="158" cy="26" r="6" fill="#74C0FC"/>
      <polygon points="154,84 157,91 164,92 159,97 160,104 154,100 148,104 149,97 144,92 151,91" fill="#FFD43B"/>
      <g transform="translate(22 18) rotate(-11 30 42)">
        <rect x="0" y="0" width="58" height="82" rx="14" fill="#FF66B3" stroke="#FFFFFF" stroke-width="4"/>
        <rect x="6" y="6" width="46" height="70" rx="9" fill="none" stroke="#FFC9E3" stroke-width="2.2" stroke-dasharray="4 3"/>
        <polygon points="29,22 34,34 47,35 37,43 40,56 29,49 18,56 21,43 11,35 24,34" fill="#FFD43B"/>
      </g>
      <g transform="translate(82 14) rotate(8 34 44)">
        <rect x="0" y="0" width="68" height="90" rx="15" fill="#FFFFFF" stroke="#FF85C0" stroke-width="4"/>
        <circle cx="34" cy="39" r="22" fill="#F76707"/>
        <circle cx="20" cy="24" r="6.5" fill="#FFA94D"/>
        <circle cx="48" cy="24" r="6.5" fill="#FFA94D"/>
        <circle cx="34" cy="40" r="16" fill="#FFD43B"/>
        <circle cx="28" cy="37" r="2.4" fill="#232042"/>
        <circle cx="40" cy="37" r="2.4" fill="#232042"/>
        <polygon points="31,42 37,42 34,46" fill="#D9480F"/>
        <path d="M29 48 Q34 52 39 48" fill="none" stroke="#232042" stroke-width="2" stroke-linecap="round"/>
        <rect x="16" y="68" width="36" height="9" rx="4.5" fill="#FF66B3"/>
      </g>
    </svg>
  `,
};

const CARD_POOLS = {
  animals: [
    {
      word: 'lion',
      label: 'Lion',
      bg: '#FFF4E6',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="41" r="26" fill="#F76707"/>
          <circle cx="23" cy="24" r="8" fill="#FFA94D"/>
          <circle cx="57" cy="24" r="8" fill="#FFA94D"/>
          <circle cx="40" cy="42" r="19" fill="#FFD43B"/>
          <circle cx="33" cy="38" r="2.8" fill="#232042"/>
          <circle cx="47" cy="38" r="2.8" fill="#232042"/>
          <polygon points="36,44 44,44 40,49" fill="#D9480F"/>
          <path d="M34 51 Q40 56 46 51" fill="none" stroke="#232042" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="27" cy="45" r="3.5" fill="#FF8787" opacity="0.5"/>
          <circle cx="53" cy="45" r="3.5" fill="#FF8787" opacity="0.5"/>
        </svg>
      `,
    },
    {
      word: 'whale',
      label: 'Whale',
      bg: '#E7F5FF',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M38 22 Q34 10 26 14" fill="none" stroke="#74C0FC" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M42 22 Q46 10 54 14" fill="none" stroke="#74C0FC" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M14 48 C14 31 28 24 44 24 C57 24 64 33 64 46 C64 56 54 62 36 62 C22 62 14 56 14 48 Z" fill="#339AF0"/>
          <path d="M62 45 L73 36 L71 46 L74 55 Z" fill="#228BE6"/>
          <path d="M22 52 Q38 61 56 53 L53 60 Q36 64 22 58 Z" fill="#D0EBFF"/>
          <circle cx="28" cy="42" r="3" fill="#232042"/>
          <circle cx="27" cy="41" r="1" fill="#FFFFFF"/>
          <path d="M18 49 Q24 53 31 50" fill="none" stroke="#1864AB" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      word: 'frog',
      label: 'Frog',
      bg: '#EBFBEE',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="27" cy="27" r="9" fill="#51CF66"/>
          <circle cx="53" cy="27" r="9" fill="#51CF66"/>
          <circle cx="27" cy="27" r="5" fill="#FFFFFF"/>
          <circle cx="53" cy="27" r="5" fill="#FFFFFF"/>
          <circle cx="27" cy="27" r="2.6" fill="#232042"/>
          <circle cx="53" cy="27" r="2.6" fill="#232042"/>
          <ellipse cx="40" cy="46" rx="25" ry="18" fill="#51CF66"/>
          <ellipse cx="40" cy="52" rx="17" ry="10" fill="#B2F2BB"/>
          <circle cx="24" cy="44" r="3.5" fill="#FF8FA3" opacity="0.6"/>
          <circle cx="56" cy="44" r="3.5" fill="#FF8FA3" opacity="0.6"/>
          <path d="M28 45 Q40 54 52 45" fill="none" stroke="#232042" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      word: 'unicorn',
      label: 'Unicorn',
      bg: '#F8F0FC',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <polygon points="40,8 46,28 34,28" fill="#FFD43B" stroke="#F08C00" stroke-width="2"/>
          <path d="M24 27 Q16 17 26 16 L32 27 Z" fill="#FCC2D7"/>
          <path d="M56 27 Q64 17 54 16 L48 27 Z" fill="#FCC2D7"/>
          <circle cx="40" cy="44" r="20" fill="#FFFFFF" stroke="#E599F7" stroke-width="3"/>
          <path d="M24 31 Q35 20 50 28" fill="none" stroke="#FF66B3" stroke-width="6" stroke-linecap="round"/>
          <path d="M28 28 Q39 18 52 26" fill="none" stroke="#74C0FC" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="40" cy="53" rx="12" ry="8" fill="#FFE3EC"/>
          <circle cx="33" cy="41" r="2.7" fill="#232042"/>
          <circle cx="47" cy="41" r="2.7" fill="#232042"/>
          <path d="M36 53 Q40 57 44 53" fill="none" stroke="#D6336C" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      word: 'butterfly',
      label: 'Butterfly',
      bg: '#FFF0F6',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <ellipse cx="24" cy="31" rx="14" ry="13" fill="#FF66B3"/>
          <ellipse cx="56" cy="31" rx="14" ry="13" fill="#FF66B3"/>
          <ellipse cx="27" cy="51" rx="11" ry="10" fill="#845EF7"/>
          <ellipse cx="53" cy="51" rx="11" ry="10" fill="#845EF7"/>
          <circle cx="22" cy="30" r="5" fill="#FFD43B"/>
          <circle cx="58" cy="30" r="5" fill="#FFD43B"/>
          <rect x="36" y="24" width="8" height="34" rx="4" fill="#232042"/>
          <path d="M37 25 Q30 14 25 16" fill="none" stroke="#232042" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M43 25 Q50 14 55 16" fill="none" stroke="#232042" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      word: 'octopus',
      label: 'Octopus',
      bg: '#FFF5F5',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M22 52 Q16 66 24 66" fill="none" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round"/>
          <path d="M33 54 Q30 68 37 67" fill="none" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round"/>
          <path d="M47 54 Q50 68 43 67" fill="none" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round"/>
          <path d="M58 52 Q64 66 56 66" fill="none" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round"/>
          <circle cx="40" cy="36" r="21" fill="#FF6B6B"/>
          <circle cx="33" cy="35" r="4" fill="#FFFFFF"/>
          <circle cx="47" cy="35" r="4" fill="#FFFFFF"/>
          <circle cx="33" cy="35" r="2" fill="#232042"/>
          <circle cx="47" cy="35" r="2" fill="#232042"/>
          <path d="M35 44 Q40 49 45 44" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      `,
    },
  ],
  space: [
    {
      word: 'rocket',
      label: 'Rocket',
      bg: '#EDF2FF',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <polygon points="34,58 46,58 40,72" fill="#FF922B"/>
          <polygon points="37,58 43,58 40,67" fill="#FFD43B"/>
          <path d="M27 48 L17 58 L28 56 Z" fill="#FF6B6B"/>
          <path d="M53 48 L63 58 L52 56 Z" fill="#FF6B6B"/>
          <path d="M40 10 C52 22 54 42 50 57 L30 57 C26 42 28 22 40 10 Z" fill="#FFFFFF" stroke="#4C6EF5" stroke-width="3"/>
          <path d="M40 10 C46 16 48 22 49 26 L31 26 C32 22 34 16 40 10 Z" fill="#FF6B6B"/>
          <circle cx="40" cy="38" r="8" fill="#74C0FC" stroke="#364FC7" stroke-width="2.5"/>
          <circle cx="38" cy="36" r="2.2" fill="#FFFFFF"/>
        </svg>
      `,
    },
    {
      word: 'planet',
      label: 'Planet',
      bg: '#F3F0FF',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="19" fill="#845EF7"/>
          <circle cx="33" cy="33" r="4" fill="#B197FC"/>
          <circle cx="47" cy="45" r="3" fill="#B197FC"/>
          <ellipse cx="40" cy="40" rx="32" ry="9" transform="rotate(-18 40 40)" fill="none" stroke="#FFD43B" stroke-width="5"/>
          <path d="M22 38 A19 19 0 0 1 58 38" fill="none" stroke="#845EF7" stroke-width="6"/>
        </svg>
      `,
    },
    {
      word: 'moon',
      label: 'Moon',
      bg: '#FFF9DB',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M49 15 A25 25 0 1 0 65 56 A20 20 0 1 1 49 15 Z" fill="#FFD43B" stroke="#F08C00" stroke-width="2.5"/>
          <circle cx="56" cy="24" r="3.5" fill="#74C0FC"/>
          <circle cx="62" cy="36" r="2.5" fill="#FF8787"/>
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
          <circle cx="25" cy="57" r="6.5" fill="#FFFFFF"/>
          <circle cx="63" cy="56" r="8" fill="#FFFFFF"/>
          <circle cx="55" cy="57" r="6.5" fill="#FFFFFF"/>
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
          <circle cx="34" cy="37" r="2.5" fill="#232042"/>
          <circle cx="46" cy="37" r="2.5" fill="#232042"/>
          <path d="M35 45 Q40 49 45 45" fill="none" stroke="#232042" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      word: 'star',
      label: 'Star',
      bg: '#FFF9DB',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <polygon points="40,11 48,30 69,32 53,45 58,66 40,55 22,66 27,45 11,32 32,30" fill="#FFD43B" stroke="#F08C00" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="35" cy="38" r="2.3" fill="#232042"/>
          <circle cx="45" cy="38" r="2.3" fill="#232042"/>
          <path d="M36 44 Q40 48 44 44" fill="none" stroke="#232042" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `,
    },
  ],
  musicSports: [
    {
      word: 'guitar',
      label: 'Guitar',
      bg: '#FFF4E6',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <g transform="rotate(-35 40 40)">
            <rect x="37" y="8" width="6" height="32" rx="2" fill="#8D5524"/>
            <rect x="35" y="6" width="10" height="7" rx="2" fill="#5C3A21"/>
            <circle cx="40" cy="46" r="11" fill="#FF922B"/>
            <circle cx="40" cy="56" r="14" fill="#FF922B"/>
            <circle cx="40" cy="49" r="5" fill="#5C3A21"/>
            <line x1="39" y1="12" x2="39" y2="57" stroke="#FFF3BF" stroke-width="1.2"/>
            <line x1="41" y1="12" x2="41" y2="57" stroke="#FFF3BF" stroke-width="1.2"/>
          </g>
        </svg>
      `,
    },
    {
      word: 'drum',
      label: 'Drum',
      bg: '#FFF0F6',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <line x1="18" y1="14" x2="36" y2="30" stroke="#A6633C" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="36" cy="30" r="3.5" fill="#FFD43B"/>
          <line x1="62" y1="14" x2="44" y2="30" stroke="#A6633C" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="44" cy="30" r="3.5" fill="#FFD43B"/>
          <rect x="17" y="32" width="46" height="29" rx="7" fill="#FF6B6B" stroke="#C92A2A" stroke-width="2.5"/>
          <ellipse cx="40" cy="32" rx="23" ry="7" fill="#FFF9DB" stroke="#F08C00" stroke-width="2.5"/>
          <polyline points="20,40 30,56 40,40 50,56 60,40" fill="none" stroke="#FFD43B" stroke-width="2.8" stroke-linejoin="round"/>
        </svg>
      `,
    },
    {
      word: 'soccer',
      label: 'Soccer',
      bg: '#EBFBEE',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="24" fill="#FFFFFF" stroke="#232042" stroke-width="3"/>
          <polygon points="40,29 50,36 46,48 34,48 30,36" fill="#232042"/>
          <polygon points="40,16 47,22 33,22" fill="#232042"/>
          <polygon points="18,34 25,30 24,41 17,44" fill="#232042"/>
          <polygon points="62,34 55,30 56,41 63,44" fill="#232042"/>
          <polygon points="27,60 32,54 24,52" fill="#232042"/>
          <polygon points="53,60 48,54 56,52" fill="#232042"/>
        </svg>
      `,
    },
    {
      word: 'trophy',
      label: 'Trophy',
      bg: '#FFF9DB',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M22 22 C13 22 13 38 24 38" fill="none" stroke="#F08C00" stroke-width="4" stroke-linecap="round"/>
          <path d="M58 22 C67 22 67 38 56 38" fill="none" stroke="#F08C00" stroke-width="4" stroke-linecap="round"/>
          <path d="M23 17 L57 17 L53 40 C51 48 46 52 40 52 C34 52 29 48 27 40 Z" fill="#FFD43B" stroke="#F08C00" stroke-width="2.5"/>
          <rect x="36" y="51" width="8" height="11" fill="#F08C00"/>
          <rect x="27" y="61" width="26" height="8" rx="3" fill="#5C3A21"/>
          <polygon points="40,24 42,30 48,30 43,34 45,40 40,36 35,40 37,34 32,30 38,30" fill="#FFF9DB"/>
        </svg>
      `,
    },
    {
      word: 'bike',
      label: 'Bike',
      bg: '#E7F5FF',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="22" cy="52" r="12" fill="none" stroke="#232042" stroke-width="4"/>
          <circle cx="58" cy="52" r="12" fill="none" stroke="#232042" stroke-width="4"/>
          <circle cx="22" cy="52" r="3" fill="#29B6FF"/>
          <circle cx="58" cy="52" r="3" fill="#29B6FF"/>
          <polyline points="22,52 36,34 52,34 58,52" fill="none" stroke="#FF6B6B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="36,34 40,52 22,52" fill="none" stroke="#FF6B6B" stroke-width="3.5" stroke-linejoin="round"/>
          <line x1="32" y1="30" x2="40" y2="30" stroke="#232042" stroke-width="4" stroke-linecap="round"/>
          <polyline points="50,27 55,27 52,34" fill="none" stroke="#232042" stroke-width="3.5" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      word: 'paint',
      label: 'Paint',
      bg: '#F8F0FC',
      svg: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <path d="M40 16 C23 16 12 28 12 42 C12 56 24 64 38 64 C44 64 47 59 46 54 C45 49 49 46 55 46 C63 46 68 41 68 34 C68 23 55 16 40 16 Z" fill="#FFE8CC" stroke="#E8590C" stroke-width="2.5"/>
          <circle cx="26" cy="34" r="5.5" fill="#FF6B6B"/>
          <circle cx="39" cy="26" r="5.5" fill="#FFD43B"/>
          <circle cx="53" cy="31" r="5.5" fill="#51CF66"/>
          <circle cx="25" cy="48" r="5.5" fill="#339AF0"/>
          <circle cx="57" cy="54" r="4" fill="#FFFFFF" stroke="#E8590C" stroke-width="2"/>
        </svg>
      `,
    },
  ],
};

const ROUNDS = [
  {
    id: 'animals',
    title: 'Round 1 · Animals',
    category: 'animals',
    pairs: 2,
    pool: CARD_POOLS.animals,
    speakIntro: 'Round 1! Match the animal cards!',
  },
  {
    id: 'space',
    title: 'Round 2 · Space & Nature',
    category: 'space',
    pairs: 3,
    pool: CARD_POOLS.space,
    speakIntro: 'Round 2! Match the space and nature cards!',
  },
  {
    id: 'music-sports',
    title: 'Round 3 · Music & Sports',
    category: 'music-sports',
    pairs: 4,
    pool: CARD_POOLS.musicSports,
    speakIntro: 'Final round! Match the music and sports cards!',
  },
];

const STYLES = `
.mc-root {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #FFF7FB 0%, #FFFDF7 100%);
  padding: 10px 12px 12px;
  gap: 8px;
  position: relative;
  overflow: hidden;
  container-type: size;
  container-name: mc;
}

.mc-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 12px;
  margin: 0 202px 0 56px;
  width: auto;
  border-radius: 18px;
  background: #FFFFFF;
  border: 2px solid #FFE0EF;
  box-shadow: 0 4px 0 #FAD2E5;
  flex-shrink: 0;
}

.mc-banner-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.mc-buddy-mini {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid #FFADD6;
  flex-shrink: 0;
}

.mc-round-badge {
  font-family: var(--font-display);
  font-size: clamp(0.92rem, 2.5vw, 1.12rem);
  font-weight: 700;
  color: #D63384;
}

.mc-stats-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: #FFF0F7;
  color: #8F1D57;
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 700;
}

.mc-board-wrap {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  padding: 2px 2px 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.mc-grid {
  display: grid;
  gap: 10px;
  width: 100%;
  height: 100%;
  min-height: 0;
}

.mc-grid[data-count="4"] {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  max-width: 460px;
  max-height: 440px;
}

.mc-grid[data-count="6"] {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(3, minmax(0, 1fr));
  max-width: 460px;
  max-height: 490px;
}

.mc-grid[data-count="8"] {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  max-width: 460px;
  max-height: 520px;
}

@container mc (min-width: 540px) {
  .mc-grid[data-count="4"] {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: minmax(0, 1fr);
    max-width: 820px;
    max-height: 280px;
  }
  .mc-grid[data-count="6"] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(0, 1fr));
    max-width: 680px;
    max-height: 430px;
  }
  .mc-grid[data-count="8"] {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(0, 1fr));
    max-width: 820px;
    max-height: 430px;
  }
}

@container mc (max-height: 500px) {
  .mc-banner {
    padding: 4px 10px;
  }
  .mc-board-wrap {
    padding: 0 0 2px;
  }
  .mc-grid {
    gap: 6px;
  }
  .mc-face-front {
    padding: 4px;
    gap: 1px;
  }
  .mc-art-box {
    padding: 2px;
  }
  .mc-art-box svg {
    width: 90%;
    height: 90%;
  }
  .mc-label {
    font-size: 0.78rem;
  }
}

.mc-card {
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 48px;
  min-height: 48px;
  padding: 0;
  perspective: 950px;
  background: transparent;
  touch-action: manipulation;
}

.mc-card:active:not(:disabled) .mc-card-inner {
  transform: scale(0.96);
}

.mc-card.flipped .mc-card-inner,
.mc-card.matched .mc-card-inner {
  transform: rotateY(180deg);
}

.mc-card.matched:active .mc-card-inner {
  transform: rotateY(180deg);
}

.mc-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  -webkit-transform-style: preserve-3d;
  transition: transform 0.44s cubic-bezier(0.22, 1.18, 0.36, 1);
}

.mc-face {
  position: absolute;
  inset: 0;
  border-radius: 20px;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.mc-face-back {
  background: linear-gradient(145deg, #FF70B8 0%, #D63384 100%);
  border: 4px solid #FFFFFF;
  box-shadow: 0 6px 0 #AD1E66, 0 10px 18px rgba(214, 51, 132, 0.22);
}

.mc-back-inner {
  width: calc(100% - 14px);
  height: calc(100% - 14px);
  border-radius: 13px;
  border: 2.5px dashed rgba(255, 255, 255, 0.55);
  display: grid;
  place-items: center;
}

.mc-back-star {
  width: 44%;
  height: 44%;
  max-width: 56px;
  max-height: 56px;
  filter: drop-shadow(0 3px 0 rgba(173, 30, 102, 0.35));
}

.mc-face-front {
  transform: rotateY(180deg);
  background: #FFFFFF;
  border: 4px solid #FFADD6;
  box-shadow: 0 6px 0 #F1C4DA, 0 8px 18px rgba(35, 32, 66, 0.1);
  padding: 6px 6px 8px;
  gap: 2px;
}

.mc-art-box {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  border-radius: 13px;
  display: grid;
  place-items: center;
  padding: 4px;
}

.mc-art-box svg {
  width: 82%;
  height: 82%;
  max-width: 96px;
  max-height: 96px;
}

.mc-label {
  flex-shrink: 0;
  font-family: var(--font-display);
  font-size: clamp(0.84rem, 2.6vw, 1.08rem);
  font-weight: 700;
  color: var(--ink);
  line-height: 1.1;
  letter-spacing: 0.02em;
}

.mc-card.matched .mc-face-front {
  border-color: #20C997;
  box-shadow: 0 6px 0 #0CA678, 0 0 0 4px rgba(32, 201, 151, 0.25);
}

.mc-card.just-matched {
  animation: mcMatchPop 0.52s cubic-bezier(0.22, 1.35, 0.36, 1);
}

.mc-card.wobble {
  animation: mcWobble 0.38s ease;
}

.mc-sparkle-ring {
  position: absolute;
  inset: -4px;
  border-radius: 24px;
  border: 4px solid #FFD43B;
  pointer-events: none;
  animation: mcSparkleRing 0.65s ease-out forwards;
}

.mc-round-overlay {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(3px);
  animation: mcFadeIn 0.2s ease;
}

.mc-round-toast {
  padding: 16px 26px;
  border-radius: 28px;
  background: #FFFFFF;
  border: 4px solid #FFD43B;
  box-shadow: 0 10px 0 #F08C00, 0 16px 32px rgba(35, 32, 66, 0.18);
  text-align: center;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 4vw, 1.65rem);
  color: var(--ink);
  animation: mcMatchPop 0.35s cubic-bezier(0.22, 1.35, 0.36, 1);
}

@keyframes mcMatchPop {
  0% { transform: scale(1); }
  45% { transform: scale(1.08); }
  100% { transform: scale(1); }
}

@keyframes mcWobble {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px) rotate(-2deg); }
  65% { transform: translateX(6px) rotate(2deg); }
}

@keyframes mcSparkleRing {
  0% { opacity: 1; transform: scale(0.88); }
  100% { opacity: 0; transform: scale(1.14); }
}

@keyframes mcFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
`;

export function mountGame(container, ctx) {
  const { el, shuffle, confetti } = ctx.utils;
  const timers = new Set();
  let unmounted = false;

  let roundIndex = 0;
  let totalAttempts = 0;
  const learnedWords = [];

  let isLocked = false;
  let flippedCards = [];
  let matchedPairs = 0;
  let activeRound = null;

  function addTimer(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!unmounted) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  const root = el('div', { className: 'mc-root' });
  const styleEl = el('style', {}, STYLES);
  const buddyMiniEl = el('div', { className: 'mc-buddy-mini', style: { background: ctx.character.bg } });
  buddyMiniEl.innerHTML = ctx.character.svg('happy');
  const roundLabelEl = el('div', { className: 'mc-round-badge' });
  const pairsPillEl = el('div', { className: 'mc-stats-pill' });
  const bannerEl = el(
    'div',
    { className: 'mc-banner' },
    el('div', { className: 'mc-banner-left' }, buddyMiniEl, roundLabelEl),
    pairsPillEl
  );
  const boardWrapEl = el('div', { className: 'mc-board-wrap' });

  root.append(styleEl, bannerEl, boardWrapEl);
  container.innerHTML = '';
  container.appendChild(root);

  function updateBanner() {
    if (!activeRound) return;
    roundLabelEl.textContent = activeRound.title;
    pairsPillEl.textContent = `Pairs ${matchedPairs} / ${activeRound.pairs}`;
  }

  function showRoundClearedOverlay(text) {
    const overlay = el(
      'div',
      { className: 'mc-round-overlay' },
      el('div', { className: 'mc-round-toast' }, text)
    );
    boardWrapEl.appendChild(overlay);
  }

  function finishAllRounds() {
    if (unmounted) return;
    // Perfect = 2 + 3 + 4 = 9 attempts. <= 14 attempts earns 3 stars, otherwise 2 stars.
    const stars = totalAttempts <= 14 ? 3 : 2;
    const score = Math.max(120, 320 - Math.max(0, totalAttempts - 9) * 16);
    ctx.completeRound({
      stars,
      score,
      words: [...new Set(learnedWords)],
      summary: `Matched all 9 pairs in ${totalAttempts} tries!`,
    });
  }

  function startRound(idx) {
    if (unmounted) return;
    roundIndex = idx;
    activeRound = ROUNDS[roundIndex];
    matchedPairs = 0;
    flippedCards = [];
    isLocked = false;

    ctx.setHud({
      title: GAME_META.title,
      hintText: `${activeRound.title} — Tap 2 matching cards!`,
      progressCurrent: roundIndex,
      progressTotal: ROUNDS.length,
      speakText: activeRound.speakIntro,
    });
    updateBanner();

    if (roundIndex === 0) {
      ctx.audio.speak('Match the cards!');
    } else {
      ctx.audio.speak(activeRound.speakIntro);
    }

    const chosen = shuffle(activeRound.pool).slice(0, activeRound.pairs);
    const deck = shuffle(
      chosen.flatMap((item, pairIdx) => [
        { ...item, pairIdx, uid: `${roundIndex}-${pairIdx}-a` },
        { ...item, pairIdx, uid: `${roundIndex}-${pairIdx}-b` },
      ])
    );

    const grid = el('div', { className: 'mc-grid', dataset: { count: String(deck.length) } });

    deck.forEach((cardData) => {
      const artBox = el('div', { className: 'mc-art-box', style: { background: cardData.bg } });
      artBox.innerHTML = cardData.svg;

      const backInner = el('div', { className: 'mc-back-inner' });
      backInner.innerHTML = `
        <svg class="mc-back-star" viewBox="0 0 60 60" aria-hidden="true">
          <polygon points="30,6 37,21 54,23 41,34 45,51 30,42 15,51 19,34 6,23 23,21" fill="#FFD43B" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>
        </svg>
      `;

      const cardBtn = el(
        'button',
        {
          type: 'button',
          className: 'mc-card',
          ariaLabel: `Memory card ${cardData.label}`,
          onClick: () => handleCardTap(cardState),
        },
        el(
          'div',
          { className: 'mc-card-inner' },
          el('div', { className: 'mc-face mc-face-back' }, backInner),
          el(
            'div',
            { className: 'mc-face mc-face-front' },
            artBox,
            el('span', { className: 'mc-label' }, cardData.label)
          )
        )
      );

      const cardState = {
        data: cardData,
        el: cardBtn,
        flipped: false,
        matched: false,
      };

      grid.appendChild(cardBtn);
    });

    boardWrapEl.innerHTML = '';
    boardWrapEl.appendChild(grid);
  }

  function handleCardTap(cardState) {
    if (unmounted || isLocked || cardState.flipped || cardState.matched) return;

    ctx.audio.unlock();
    ctx.audio.play('flip');

    cardState.flipped = true;
    cardState.el.classList.add('flipped');
    flippedCards.push(cardState);
    buddyMiniEl.innerHTML = ctx.character.svg('thinking');

    ctx.audio.speak(cardState.data.label);
    ctx.learnWord(cardState.data.word, activeRound.category, false);

    if (flippedCards.length < 2) return;

    isLocked = true;
    totalAttempts += 1;
    const [first, second] = flippedCards;

    if (first.data.word === second.data.word) {
      matchedPairs += 1;
      buddyMiniEl.innerHTML = ctx.character.svg('cheer');
      first.matched = true;
      second.matched = true;
      first.el.classList.add('matched', 'just-matched');
      second.el.classList.add('matched', 'just-matched');
      first.el.disabled = true;
      second.el.disabled = true;

      first.el.appendChild(el('div', { className: 'mc-sparkle-ring' }));
      second.el.appendChild(el('div', { className: 'mc-sparkle-ring' }));

      learnedWords.push(first.data.word);
      ctx.learnWord(first.data.word, activeRound.category, true);
      updateBanner();

      addTimer(() => {
        ctx.audio.play('star');
      }, 120);

      flippedCards = [];

      if (matchedPairs >= activeRound.pairs) {
        ctx.setHud({
          title: GAME_META.title,
          hintText: 'Awesome match!',
          progressCurrent: roundIndex + 1,
          progressTotal: ROUNDS.length,
        });
        addTimer(() => {
          ctx.audio.play('success');
          confetti(16);
          if (roundIndex < ROUNDS.length - 1) {
            showRoundClearedOverlay('★ Round Clear! ★');
            addTimer(() => startRound(roundIndex + 1), 1050);
          } else {
            showRoundClearedOverlay('★ Memory Star! ★');
            addTimer(finishAllRounds, 950);
          }
        }, 380);
      } else {
        addTimer(() => {
          isLocked = false;
        }, 280);
      }
    } else {
      addTimer(() => {
        buddyMiniEl.innerHTML = ctx.character.svg('happy');
        ctx.audio.play('oops');
        first.el.classList.add('wobble');
        second.el.classList.add('wobble');
        first.flipped = false;
        second.flipped = false;
        first.el.classList.remove('flipped');
        second.el.classList.remove('flipped');

        addTimer(() => {
          first.el.classList.remove('wobble');
          second.el.classList.remove('wobble');
          flippedCards = [];
          isLocked = false;
        }, 320);
      }, 750);
    }
  }

  startRound(0);

  return {
    unmount() {
      unmounted = true;
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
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
