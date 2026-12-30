// Sentence Story Maker: Elementary English Word Order & Scene Expression Game
export const GAME_META = {
  id: 'sentence-maker',
  title: 'Sentence Story',
  subtitle: 'Build Real English Sentences',
  badge: 'ENGLISH',
  color: '#20C997',
  accent: '#E6FCF5',
  shade: '#96F2D7',
  iconSvg: `<svg viewBox="0 0 180 120" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="smBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D3F9D8"/>
        <stop offset="100%" stop-color="#E7F5FF"/>
      </linearGradient>
    </defs>
    <rect width="180" height="120" rx="16" fill="url(#smBg)"/>
    <ellipse cx="56" cy="84" rx="40" ry="9" fill="#8CE99A" opacity="0.65"/>
    <rect x="34" y="58" width="44" height="24" rx="7" fill="#FFA94D" stroke="#D9480F" stroke-width="3"/>
    <circle cx="56" cy="42" r="14" fill="#FFB36B" stroke="#D9480F" stroke-width="2.8"/>
    <polygon points="44,33 42,21 53,29" fill="#FFB36B" stroke="#D9480F" stroke-width="2.2"/>
    <polygon points="68,33 70,21 59,29" fill="#FFB36B" stroke="#D9480F" stroke-width="2.2"/>
    <circle cx="51" cy="40" r="2.3" fill="#2B2D42"/><circle cx="61" cy="40" r="2.3" fill="#2B2D42"/>
    <rect x="94" y="40" width="68" height="16" rx="8" fill="#FFD43B" stroke="#FFFFFF" stroke-width="1.8"/>
    <text x="128" y="51.5" text-anchor="middle" fill="#5C3400" font-family="system-ui" font-weight="900" font-size="11.5">The cat</text>
    <rect x="98" y="59" width="60" height="16" rx="8" fill="#20C997" stroke="#FFFFFF" stroke-width="1.8"/>
    <text x="128" y="70.5" text-anchor="middle" fill="#FFFFFF" font-family="system-ui" font-weight="900" font-size="11.5">is on</text>
    <rect x="92" y="78" width="72" height="16" rx="8" fill="#4DABF7" stroke="#FFFFFF" stroke-width="1.8"/>
    <text x="128" y="89.5" text-anchor="middle" fill="#FFFFFF" font-family="system-ui" font-weight="900" font-size="11.5">the box!</text>
  </svg>`,
};

const SENTENCES_BY_LEVEL = {
  starter: [
    {
      blocks: [{ text: 'I', role: 'sub' }, { text: 'like', role: 'verb' }, { text: 'apples.', role: 'obj' }],
      extra: 'jump.',
      ko: '나는 사과를 좋아해요.',
      scene: 'apples',
      words: ['apple'],
    },
    {
      blocks: [{ text: 'It', role: 'sub' }, { text: 'is', role: 'verb' }, { text: 'red.', role: 'obj' }],
      extra: 'swim',
      ko: '그것은 빨간색이에요.',
      scene: 'red',
      words: ['red'],
    },
    {
      blocks: [{ text: 'I', role: 'sub' }, { text: 'am', role: 'verb' }, { text: 'happy.', role: 'obj' }],
      extra: 'box',
      ko: '나는 기분이 좋아요!',
      scene: 'happy',
      words: ['happy'],
    },
    {
      blocks: [{ text: 'Cats', role: 'sub' }, { text: 'can', role: 'verb' }, { text: 'run.', role: 'obj' }],
      extra: 'cheese',
      ko: '고양이는 달릴 수 있어요.',
      scene: 'run',
      words: ['cat', 'run'],
    },
    {
      blocks: [{ text: 'Open', role: 'verb' }, { text: 'the', role: 'obj' }, { text: 'box.', role: 'obj' }],
      extra: 'sun.',
      ko: '상자를 열어 보세요.',
      scene: 'box',
      words: ['open', 'box'],
    },
    {
      blocks: [{ text: 'Look at', role: 'verb' }, { text: 'the', role: 'obj' }, { text: 'sun!', role: 'obj' }],
      extra: 'eat',
      ko: '저기 해를 보세요!',
      scene: 'sun',
      words: ['sun'],
    },
  ],
  elementary: [
    {
      blocks: [{ text: 'The rabbit', role: 'sub' }, { text: 'can', role: 'verb' }, { text: 'jump', role: 'verb' }, { text: 'high.', role: 'obj' }],
      extra: 'sleep',
      ko: '토끼가 높이 뛸 수 있어요.',
      scene: 'rabbit',
      words: ['rabbit', 'jump'],
    },
    {
      blocks: [{ text: 'I', role: 'sub' }, { text: 'want', role: 'verb' }, { text: 'cheese', role: 'obj' }, { text: 'pizza.', role: 'obj' }],
      extra: 'book.',
      ko: '치즈 피자를 먹고 싶어요.',
      scene: 'pizza',
      words: ['cheese', 'pizza'],
    },
    {
      blocks: [{ text: 'The cat', role: 'sub' }, { text: 'is', role: 'verb' }, { text: 'on', role: 'obj' }, { text: 'the box.', role: 'obj' }],
      extra: 'under',
      ko: '고양이가 상자 위에 있어요.',
      scene: 'on_box',
      words: ['cat', 'box'],
    },
    {
      blocks: [{ text: 'The dog', role: 'sub' }, { text: 'is', role: 'verb' }, { text: 'under', role: 'obj' }, { text: 'the tree.', role: 'obj' }],
      extra: 'music.',
      ko: '강아지가 나무 아래에 있어요.',
      scene: 'under_tree',
      words: ['dog', 'tree'],
    },
    {
      blocks: [{ text: 'My robot', role: 'sub' }, { text: 'can', role: 'verb' }, { text: 'dance', role: 'verb' }, { text: 'fast.', role: 'obj' }],
      extra: 'apples',
      ko: '내 로봇은 빠르게 춤출 수 있어요.',
      scene: 'robot',
      words: ['robot', 'dance'],
    },
    {
      blocks: [{ text: 'Brush', role: 'verb' }, { text: 'your', role: 'obj' }, { text: 'teeth', role: 'obj' }, { text: 'clean!', role: 'obj' }],
      extra: 'frog',
      ko: '이를 깨끗하게 닦아요!',
      scene: 'teeth',
      words: ['brush', 'teeth', 'clean'],
    },
  ],
  plus: [
    {
      blocks: [{ text: 'The cat', role: 'sub' }, { text: 'is', role: 'verb' }, { text: 'sleeping', role: 'verb' }, { text: 'on the', role: 'obj' }, { text: 'bed.', role: 'obj' }],
      extra: 'pizza.',
      ko: '고양이가 침대 위에서 자고 있어요.',
      scene: 'bed',
      words: ['cat', 'bed'],
    },
    {
      blocks: [{ text: 'Let us', role: 'sub' }, { text: 'play', role: 'verb' }, { text: 'piano', role: 'obj' }, { text: 'music', role: 'obj' }, { text: 'together!', role: 'obj' }],
      extra: 'under',
      ko: '함께 피아노 음악을 연주해요!',
      scene: 'music',
      words: ['piano', 'music'],
    },
    {
      blocks: [{ text: 'She', role: 'sub' }, { text: 'is', role: 'verb' }, { text: 'reading', role: 'verb' }, { text: 'an English', role: 'obj' }, { text: 'book.', role: 'obj' }],
      extra: 'train.',
      ko: '그녀는 영어 책을 읽고 있어요.',
      scene: 'book',
      words: ['book'],
    },
    {
      blocks: [{ text: 'The duck', role: 'sub' }, { text: 'swims', role: 'verb' }, { text: 'in', role: 'obj' }, { text: 'the blue', role: 'obj' }, { text: 'water.', role: 'obj' }],
      extra: 'robot',
      ko: '오리가 파란 물속에서 헤엄쳐요.',
      scene: 'duck',
      words: ['duck', 'water'],
    },
    {
      blocks: [{ text: 'The frog', role: 'sub' }, { text: 'is', role: 'verb' }, { text: 'jumping', role: 'verb' }, { text: 'on the', role: 'obj' }, { text: 'leaf.', role: 'obj' }],
      extra: 'hat.',
      ko: '개구리가 나뭇잎 위에서 뛰고 있어요.',
      scene: 'frog',
      words: ['frog', 'jump'],
    },
  ],
};

const ROUNDS_PER_PLAY = 5;

function renderStoryScene(sceneId, active = false) {
  const sky = `<rect width="260" height="150" rx="22" fill="#E7F5FF"/>
    <circle cx="34" cy="30" r="16" fill="#FFD43B" opacity="0.85"/>
    <rect x="0" y="108" width="260" height="42" fill="#B2F2BB"/>`;

  switch (sceneId) {
    case 'on_box':
      return `<svg viewBox="0 0 260 150" width="100%" height="100%" aria-hidden="true">${sky}
        <rect x="92" y="76" width="76" height="44" rx="8" fill="#FFA94D" stroke="#D9480F" stroke-width="3.5"/>
        <path d="M92 92 H168" stroke="#D9480F" stroke-width="2.5"/>
        <g transform="translate(130, ${active ? '46' : '54'})">
          <circle cx="0" cy="0" r="21" fill="#FFB36B" stroke="#D9480F" stroke-width="3"/>
          <polygon points="-16,-11 -18,-27 -5,-17" fill="#FFB36B" stroke="#D9480F" stroke-width="2.5"/>
          <polygon points="16,-11 18,-27 5,-17" fill="#FFB36B" stroke="#D9480F" stroke-width="2.5"/>
          <circle cx="-7" cy="-2" r="3" fill="#2B2D42"/><circle cx="7" cy="-2" r="3" fill="#2B2D42"/>
          <path d="M-6 7 Q0 12 6 7" fill="none" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      </svg>`;
    case 'under_tree':
      return `<svg viewBox="0 0 260 150" width="100%" height="100%" aria-hidden="true">${sky}
        <rect x="112" y="64" width="32" height="58" rx="6" fill="#A65E2E" stroke="#6E3B1A" stroke-width="3"/>
        <circle cx="128" cy="48" r="36" fill="#51CF66" stroke="#2B8A3E" stroke-width="3.5"/>
        <circle cx="96" cy="54" r="24" fill="#69DB7C" stroke="#2B8A3E" stroke-width="3"/>
        <circle cx="160" cy="54" r="24" fill="#69DB7C" stroke="#2B8A3E" stroke-width="3"/>
        <g transform="translate(${active ? '186' : '176'}, 108)">
          <circle cx="0" cy="0" r="17" fill="#E6B17A" stroke="#6E3F1D" stroke-width="3"/>
          <circle cx="-5" cy="-3" r="2.8" fill="#2B2D42"/><circle cx="5" cy="-3" r="2.8" fill="#2B2D42"/>
          <ellipse cx="0" cy="4" rx="4" ry="3" fill="#2B2D42"/>
        </g>
      </svg>`;
    case 'pizza':
      return `<svg viewBox="0 0 260 150" width="100%" height="100%" aria-hidden="true">${sky}
        <circle cx="130" cy="82" r="48" fill="#FFEC99" stroke="#E67700" stroke-width="4"/>
        <circle cx="130" cy="82" r="38" fill="#FFD43B"/>
        <circle cx="114" cy="70" r="7" fill="#FA5252"/><circle cx="145" cy="74" r="7" fill="#FA5252"/>
        <circle cx="126" cy="96" r="7" fill="#FA5252"/><circle cx="148" cy="96" r="5" fill="#40C057"/>
        ${active ? '<text x="130" y="34" text-anchor="middle" font-size="22">😋✨</text>' : ''}
      </svg>`;
    case 'rabbit':
    case 'frog':
      return `<svg viewBox="0 0 260 150" width="100%" height="100%" aria-hidden="true">${sky}
        <ellipse cx="130" cy="116" rx="52" ry="12" fill="${sceneId === 'frog' ? '#40C057' : '#8CE99A'}"/>
        <g transform="translate(130, ${active ? '56' : '84'})">
          <text x="0" y="16" text-anchor="middle" font-size="52">${sceneId === 'frog' ? '🐸' : '🐰'}</text>
        </g>
      </svg>`;
    default: {
      const idleMap = {
        apples: { emoji: '🍎 🍎 🍎', bg: '#FFF9DB', tag: 'How many?' },
        red: { emoji: '⚪ ❓ 🎨', bg: '#F8F9FA', tag: 'What color?' },
        happy: { emoji: '🙂 ✨', bg: '#FFF9DB', tag: 'How do I feel?' },
        run: { emoji: '🐱 🌿', bg: '#E6FCF5', tag: 'Ready to go!' },
        box: { emoji: '📦 🎀', bg: '#FFF4E6', tag: 'Locked box' },
        sun: { emoji: '🌤️ ☁️', bg: '#E7F5FF', tag: 'Look up!' },
        robot: { emoji: '🤖 🔋', bg: '#F3EEFF', tag: 'Power ON!' },
        teeth: { emoji: '😬 🪥', bg: '#E7F5FF', tag: 'Time to brush' },
        bed: { emoji: '🐱 🛏️', bg: '#F3EEFF', tag: 'Bedtime!' },
        music: { emoji: '🎹 🎼', bg: '#FFF0F6', tag: 'Ready to play' },
        book: { emoji: '👧 📕', bg: '#E7F5FF', tag: 'Open the book' },
        duck: { emoji: '🦆 💧', bg: '#E7F5FF', tag: 'At the pond' },
      };
      const doneMap = {
        apples: { emoji: '😋 🍎✨🍎✨', bg: '#FFE3E3', tag: 'Yummy apples! ★' },
        red: { emoji: '❤️ 🔴 🎈 ✨', bg: '#FFE3E3', tag: 'Bright RED! ★' },
        happy: { emoji: '🥳 😄 🌟💖', bg: '#D3F9D8', tag: 'So HAPPY! ★' },
        run: { emoji: '🐱💨 🏃 🏁✨', bg: '#C3FAE8', tag: 'ZOOM! Run! ★' },
        box: { emoji: '🎁 🌟✨🎉', bg: '#FFF3BF', tag: 'Surprise Open! ★' },
        sun: { emoji: '☀️🌻🌈✨', bg: '#FFF3BF', tag: 'Bright Sun! ★' },
        robot: { emoji: '🤖💃🎶✨', bg: '#E5DBFF', tag: 'Dance Party! ★' },
        teeth: { emoji: '😁🦷✨🌟', bg: '#D0EBFF', tag: 'Sparkling Clean! ★' },
        bed: { emoji: '🐱💤🌙⭐', bg: '#E5DBFF', tag: 'Sweet Dreams! ★' },
        music: { emoji: '🎹🎵🎶🌟✨', bg: '#FFD6E7', tag: 'Awesome Song! ★' },
        book: { emoji: '👧📖✨🌟', bg: '#D3F9D8', tag: 'Great Reading! ★' },
        duck: { emoji: '🦆🌊💦✨', bg: '#A5D8FF', tag: 'Splash! Swim! ★' },
      };
      const data = (active ? doneMap[sceneId] : idleMap[sceneId]) || {
        emoji: active ? '🌟 ✨ 🎉' : '📘',
        bg: '#FFFFFF',
        tag: active ? 'Great job!' : 'Story',
      };
      const sparkles = active
        ? `<circle cx="32" cy="40" r="6" fill="#FFD43B"/><circle cx="228" cy="42" r="6" fill="#20C997"/><circle cx="220" cy="112" r="5" fill="#FF66B3"/>`
        : '';
      return `<svg viewBox="0 0 260 150" width="100%" height="100%" aria-hidden="true">${sky}${sparkles}
        <rect x="28" y="24" width="204" height="96" rx="22" fill="${data.bg}" stroke="${active ? '#20C997' : '#96F2D7'}" stroke-width="3.5"/>
        <text x="130" y="74" text-anchor="middle" font-size="${active ? '36' : '32'}">${data.emoji}</text>
        <rect x="52" y="90" width="156" height="24" rx="12" fill="#FFFFFF" opacity="0.94"/>
        <text x="130" y="106.5" text-anchor="middle" fill="${active ? '#087F5B' : '#3C395A'}" font-family="system-ui" font-weight="800" font-size="13.5">${data.tag}</text>
      </svg>`;
    }
  }
}

const STYLES = `
.sm-root {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  container-type: size;
  container-name: sm;
  background: linear-gradient(180deg, #E6FCF5 0%, #E7F5FF 100%);
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
  font-family: var(--font-display);
}

.sm-layout {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 10px 14px 12px;
  gap: 8px;
}

.sm-top {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: auto;
  margin: 0 204px 0 56px;
  padding: 8px 14px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.96);
  border: 2.5px solid #96F2D7;
  box-shadow: 0 4px 0 #63E6BE;
}

.sm-coach {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.sm-buddy {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 3px solid #FFFFFF;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.14);
  overflow: hidden;
  flex-shrink: 0;
}

.sm-prompt-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

.sm-prompt-en {
  font-size: clamp(1.06rem, 2.4cqw, 1.28rem);
  font-weight: 700;
  color: #2B2D42;
}

.sm-prompt-ko {
  font-size: clamp(0.95rem, 2.1cqw, 1.12rem);
  font-weight: 700;
  color: #087F5B;
}

.sm-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.sm-tool-btn {
  min-width: 48px;
  min-height: 48px;
  padding: 0 12px;
  border-radius: 999px;
  background: #E6FCF5;
  border: 2px solid #96F2D7;
  color: #087F5B;
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  box-shadow: 0 3px 0 #38D9A9;
}
.sm-tool-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #38D9A9; }
.sm-tool-btn.slow { background: #E7F5FF; border-color: #A5D8FF; color: #1864AB; box-shadow: 0 3px 0 #74C0FC; }
.sm-tool-btn.hint { background: #FFF9DB; border-color: #FFE066; color: #9C5700; box-shadow: 0 3px 0 #FCC419; }

.sm-stage {
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.sm-scene-card {
  width: min(82cqw, 300px);
  height: clamp(110px, 28cqh, 172px);
  border-radius: 26px;
  background: #FFFFFF;
  border: 4px solid #FFFFFF;
  box-shadow: 0 8px 20px rgba(12, 166, 120, 0.16);
  overflow: hidden;
  cursor: pointer;
}
.sm-scene-card.done { animation: smBounce 0.55s ease; border-color: #20C997; }

.sm-slots {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  max-width: 760px;
}

.sm-slot {
  min-width: 78px;
  min-height: 48px;
  padding: 6px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.88);
  border: 3px dashed #ADB5BD;
  color: #495057;
  font-size: clamp(1.06rem, 2.4cqw, 1.28rem);
  font-weight: 700;
  display: inline-grid;
  place-items: center;
  transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
}

.sm-slot.role-sub { border-color: #FCC419; }
.sm-slot.role-verb { border-color: #38D9A9; }
.sm-slot.role-obj { border-color: #74C0FC; }

.sm-slot.current {
  border-style: solid;
  box-shadow: 0 0 0 4px rgba(41, 182, 255, 0.25);
  transform: scale(1.05);
}

.sm-slot.filled {
  border-style: solid;
  color: #2B2D42;
  background: #FFFFFF;
  animation: smPop 0.26s cubic-bezier(0.22, 1.4, 0.36, 1);
}
.sm-slot.role-sub.filled { background: #FFF9DB; border-color: #F59F00; color: #7A4400; box-shadow: 0 4px 0 #FFD43B; }
.sm-slot.role-verb.filled { background: #E6FCF5; border-color: #0CA678; color: #087F5B; box-shadow: 0 4px 0 #63E6BE; }
.sm-slot.role-obj.filled { background: #E7F5FF; border-color: #1C7ED6; color: #1864AB; box-shadow: 0 4px 0 #74C0FC; }

.sm-tray {
  flex: 0 0 auto;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 8px 10px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.94);
  border: 2.5px solid #96F2D7;
  box-shadow: 0 5px 0 #63E6BE;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.sm-tile {
  min-width: 74px;
  min-height: 48px;
  padding: 8px 16px;
  border-radius: 16px;
  background: linear-gradient(180deg, #4DABF7 0%, #228BE6 100%);
  border: 3px solid #FFFFFF;
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: clamp(1.06rem, 2.4cqw, 1.28rem);
  font-weight: 700;
  box-shadow: 0 5px 0 #1864AB;
  cursor: grab;
  touch-action: none;
  transition: transform 0.12s ease, opacity 0.15s ease;
}
.sm-tile.role-sub { background: linear-gradient(180deg, #FFD43B 0%, #F59F00 100%); color: #4D2C00; box-shadow: 0 5px 0 #C27300; }
.sm-tile.role-verb { background: linear-gradient(180deg, #38D9A9 0%, #12B886 100%); box-shadow: 0 5px 0 #087F5B; }
.sm-tile.role-obj { background: linear-gradient(180deg, #4DABF7 0%, #228BE6 100%); box-shadow: 0 5px 0 #1864AB; }

.sm-tile.used { opacity: 0.22; pointer-events: none; box-shadow: none; transform: scale(0.92); }
.sm-tile.wobble { animation: smWobble 0.36s ease; }
.sm-tile.hint-glow { box-shadow: 0 0 0 4px #FF6B6B, 0 5px 0 #1864AB; animation: smPulse 0.8s ease infinite; }

.sm-side-scene { display: none; }

@container sm (max-height: 480px) and (min-width: 480px) {
  .sm-layout {
    display: grid;
    grid-template-columns: minmax(210px, 38%) minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    gap: 8px;
    padding: 8px 10px;
  }
  .sm-top {
    grid-column: 1;
    grid-row: 1 / span 2;
    margin: 54px 0 0 0;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    padding: 8px 10px;
    gap: 8px;
  }
  .sm-buddy { width: 40px; height: 40px; }
  .sm-actions {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 5px;
  }
  .sm-tool-btn {
    padding: 0 4px;
    font-size: 0.88rem;
    min-width: 48px;
  }
  .sm-stage {
    grid-column: 2;
    grid-row: 1;
    padding-top: 56px;
    justify-content: center;
  }
  .sm-scene-card { display: none; }
  .sm-side-scene {
    display: block !important;
    width: 100%;
    flex: 1 1 0;
    min-height: 70px;
    border-radius: 18px;
    overflow: hidden;
    cursor: pointer;
    border: 3px solid #C3FAE8;
  }
  .sm-side-scene.done {
    animation: smBounce 0.55s ease;
    border-color: #20C997;
  }
  .sm-tray {
    grid-column: 2;
    grid-row: 2;
    align-self: center;
    padding: 6px 8px;
    gap: 6px;
  }
  .sm-slot { min-width: 68px; min-height: 46px; padding: 4px 10px; font-size: 1.04rem; }
  .sm-tile { min-width: 66px; min-height: 48px; padding: 6px 12px; font-size: 1.02rem; }
}

@keyframes smPop {
  0% { transform: scale(0.8); }
  70% { transform: scale(1.08); }
  100% { transform: scale(1); }
}

@keyframes smBounce {
  0%, 100% { transform: scale(1); }
  40% { transform: scale(1.04) translateY(-6px); }
}

@keyframes smWobble {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-4deg); }
  75% { transform: translateX(7px) rotate(4deg); }
}

@keyframes smPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}
`;

export function mountGame(container, ctx) {
  const { el, shuffle, confetti, clamp } = ctx.utils;
  const { audio, character } = ctx;

  const level = typeof ctx.getLevel === 'function' ? ctx.getLevel() : 'elementary';
  const showKo = typeof ctx.showKoreanHints === 'function' ? ctx.showKoreanHints() : true;
  const pool = SENTENCES_BY_LEVEL[level] || SENTENCES_BY_LEVEL.elementary;
  const rounds = shuffle(pool).slice(0, ROUNDS_PER_PLAY);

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

  const root = el('div', { className: 'sm-root' });
  const styleEl = el('style', {}, STYLES);

  const buddyEl = el('div', { className: 'sm-buddy', style: { background: character.bg } });
  buddyEl.innerHTML = character.svg('happy');

  const promptEnEl = el('span', { className: 'sm-prompt-en' }, 'Build the sentence!');
  const promptKoEl = el('span', { className: 'sm-prompt-ko' }, '');

  const hearBtn = el('button', { className: 'sm-tool-btn', ariaLabel: 'Hear full sentence' }, '🔊 듣기');
  const slowBtn = el('button', { className: 'sm-tool-btn slow', ariaLabel: 'Hear slowly' }, '🐢 천천히');
  const hintBtn = el('button', { className: 'sm-tool-btn hint', ariaLabel: 'Show next word hint' }, '💡 힌트');
  const sideSceneEl = el('div', { className: 'sm-side-scene', title: 'Tap to listen' });

  const topPanel = el(
    'div',
    { className: 'sm-top' },
    el('div', { className: 'sm-coach' }, buddyEl, el('div', { className: 'sm-prompt-stack' }, promptEnEl, promptKoEl)),
    sideSceneEl,
    el('div', { className: 'sm-actions' }, hearBtn, slowBtn, hintBtn)
  );

  const sceneCardEl = el('div', { className: 'sm-scene-card' });
  const slotsRowEl = el('div', { className: 'sm-slots' });
  const stageEl = el('div', { className: 'sm-stage' }, sceneCardEl, slotsRowEl);
  const trayEl = el('div', { className: 'sm-tray' });
  const layoutEl = el('div', { className: 'sm-layout' }, topPanel, stageEl, trayEl);

  root.append(styleEl, layoutEl);
  container.innerHTML = '';
  container.appendChild(root);

  let roundIdx = 0;
  let filledIdx = 0;
  let mistakesThisRound = 0;
  let totalMistakes = 0;
  let roundDone = false;
  let slotNodes = [];
  let tileEntries = [];
  const learnedWords = [];

  function fullSentenceOf(item) {
    return item.blocks.map((b) => b.text).join(' ');
  }

  function speakRoundSentence(slow = false) {
    const item = rounds[roundIdx];
    if (!item) return;
    const text = fullSentenceOf(item);
    if (slow) audio.speakSlow(text);
    else audio.speak(text);
  }

  hearBtn.addEventListener('click', () => {
    audio.unlock();
    audio.play('pop');
    speakRoundSentence(false);
  }, { signal });

  slowBtn.addEventListener('click', () => {
    audio.unlock();
    audio.play('pop');
    speakRoundSentence(true);
  }, { signal });

  sceneCardEl.addEventListener('click', () => {
    audio.unlock();
    audio.play('pop');
    speakRoundSentence(false);
  }, { signal });

  sideSceneEl.addEventListener('click', () => {
    audio.unlock();
    audio.play('pop');
    speakRoundSentence(false);
  }, { signal });

  hintBtn.addEventListener('click', () => {
    if (roundDone) return;
    audio.unlock();
    audio.play('pop');
    const item = rounds[roundIdx];
    const target = item.blocks[filledIdx];
    const match = tileEntries.find((t) => !t.used && t.text === target.text && !t.isExtra);
    if (match) {
      match.el.classList.add('hint-glow');
      audio.speakSlow(target.text);
    }
  }, { signal });

  function finishRoundItem() {
    roundDone = true;
    const item = rounds[roundIdx];
    const sentenceText = fullSentenceOf(item);

    (item.words || []).forEach((w) => {
      if (!learnedWords.includes(w)) learnedWords.push(w);
      if (typeof ctx.practiceWord === 'function') ctx.practiceWord(w, true, 'sentence-maker');
      else ctx.learnWord(w, 'sentence-maker', false);
    });

    buddyEl.innerHTML = character.svg('cheer');
    promptEnEl.textContent = sentenceText;
    const animatedSvg = renderStoryScene(item.scene, true);
    sceneCardEl.innerHTML = animatedSvg;
    sideSceneEl.innerHTML = animatedSvg;
    sceneCardEl.classList.add('done');
    sideSceneEl.classList.add('done');

    audio.play('success');
    confetti(16);
    audio.speak(sentenceText);

    ctx.setHud({
      title: GAME_META.title,
      progressCurrent: roundIdx + 1,
      progressTotal: ROUNDS_PER_PLAY,
      speakText: sentenceText,
    });

    addTimer(() => {
      roundIdx += 1;
      if (roundIdx >= ROUNDS_PER_PLAY) {
        const stars = totalMistakes <= 2 ? 3 : totalMistakes <= 5 ? 2 : 1;
        ctx.completeRound({
          stars,
          score: clamp(520 - totalMistakes * 20, 160, 520),
          words: learnedWords,
          summary: `Built ${ROUNDS_PER_PLAY} complete English sentences!`,
        });
      } else {
        loadRound();
      }
    }, 1900);
  }

  function tryPickBlock(tileEntry) {
    if (roundDone || disposed || tileEntry.used) return;
    const item = rounds[roundIdx];
    const expected = item.blocks[filledIdx];

    if (tileEntry.text === expected.text && !tileEntry.isExtra) {
      tileEntry.used = true;
      tileEntry.el.classList.add('used');
      tileEntry.el.classList.remove('hint-glow');

      const slot = slotNodes[filledIdx];
      slot.textContent = tileEntry.text;
      slot.classList.remove('current');
      slot.classList.add('filled');

      audio.play('pop');
      audio.speak(tileEntry.text);
      filledIdx += 1;

      if (filledIdx < item.blocks.length) {
        slotNodes[filledIdx].classList.add('current');
      } else {
        finishRoundItem();
      }
      return;
    }

    mistakesThisRound += 1;
    totalMistakes += 1;
    audio.play('oops');
    tileEntry.el.classList.remove('wobble');
    void tileEntry.el.offsetWidth;
    tileEntry.el.classList.add('wobble');

    if (mistakesThisRound >= 2) {
      const hintTile = tileEntries.find((t) => !t.used && t.text === expected.text && !t.isExtra);
      if (hintTile) hintTile.el.classList.add('hint-glow');
    }
  }

  function loadRound() {
    const item = rounds[roundIdx];
    filledIdx = 0;
    mistakesThisRound = 0;
    roundDone = false;

    buddyEl.innerHTML = character.svg('happy');
    promptEnEl.textContent = 'Put the words in order!';
    promptKoEl.textContent = showKo ? item.ko : 'Listen and build the sentence!';
    sceneCardEl.classList.remove('done');
    sideSceneEl.classList.remove('done');

    const sceneSvg = renderStoryScene(item.scene, false);
    sceneCardEl.innerHTML = sceneSvg;
    sideSceneEl.innerHTML = sceneSvg;

    slotsRowEl.innerHTML = '';
    slotNodes = item.blocks.map((block, idx) => {
      const slot = el(
        'div',
        { className: `sm-slot role-${block.role} ${idx === 0 ? 'current' : ''}` },
        `${idx + 1}`
      );
      slotsRowEl.appendChild(slot);
      return slot;
    });

    trayEl.innerHTML = '';
    const candidateBlocks = item.blocks.map((b) => ({ text: b.text, role: b.role, isExtra: false }));
    if (level !== 'starter' && item.extra) {
      candidateBlocks.push({ text: item.extra, role: 'obj', isExtra: true });
    }
    tileEntries = shuffle(candidateBlocks).map((b) => {
      const btn = el(
        'button',
        {
          className: `sm-tile role-${b.role}`,
          ariaLabel: `Word block ${b.text}`,
          onClick: () => {
            audio.unlock();
            tryPickBlock(entry);
          },
        },
        b.text
      );
      const entry = { text: b.text, role: b.role, isExtra: b.isExtra, used: false, el: btn };
      trayEl.appendChild(btn);
      return entry;
    });

    ctx.setHud({
      title: GAME_META.title,
      progressCurrent: roundIdx,
      progressTotal: ROUNDS_PER_PLAY,
      speakText: fullSentenceOf(item),
    });

    addTimer(() => speakRoundSentence(false), 260);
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
