// Rainbow Piano: Play 3 guided songs or free-jam across 4 instruments with a dancing buddy.

export const GAME_META = {
  id: 'music-piano',
  title: 'Rainbow Piano',
  subtitle: 'Play Songs & Dance',
  badge: 'MUSIC',
  color: '#F06595',
  accent: '#FFF0F6',
  shade: '#FFADD2',
  iconSvg: `<svg viewBox="0 0 180 120" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="mp-card-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3B1D6E"/>
        <stop offset="100%" stop-color="#6A2C91"/>
      </linearGradient>
    </defs>
    <rect width="180" height="120" rx="14" fill="url(#mp-card-bg)"/>
    <polygon points="90,4 38,88 78,88" fill="#FFD43B" opacity="0.18"/>
    <polygon points="90,4 102,88 142,88" fill="#FF66B3" opacity="0.18"/>
    <circle cx="24" cy="22" r="2.2" fill="#FFF3BF"/>
    <circle cx="154" cy="20" r="2.6" fill="#FFADD2"/>
    <circle cx="136" cy="36" r="1.8" fill="#A5D8FF"/>
    <!-- Floating Music Notes -->
    <g fill="#FFD43B" transform="translate(26 28) rotate(-12)">
      <ellipse cx="6" cy="18" rx="5.5" ry="4"/>
      <rect x="9.5" y="2" width="3" height="16" rx="1.5"/>
      <path d="M11 2 Q20 4 19 10 Q14 8 11 7 Z"/>
    </g>
    <g fill="#72EFDD" transform="translate(132 22) rotate(10)">
      <ellipse cx="5" cy="19" rx="4.5" ry="3.3"/>
      <ellipse cx="17" cy="17" rx="4.5" ry="3.3"/>
      <rect x="7.5" y="4" width="2.5" height="15" rx="1.2"/>
      <rect x="19.5" y="2" width="2.5" height="15" rx="1.2"/>
      <polygon points="7.5,4 22,2 22,6 7.5,8"/>
    </g>
    <g fill="#FF85B3" transform="translate(48 12) rotate(8)">
      <ellipse cx="5" cy="14" rx="4" ry="3"/>
      <rect x="7.5" y="2" width="2.5" height="12" rx="1.2"/>
    </g>
    <!-- Dancing Mascot -->
    <g transform="translate(90 42) rotate(-7)">
      <ellipse cx="0" cy="24" rx="16" ry="5" fill="#230E47" opacity="0.45"/>
      <circle cx="-13" cy="-12" r="7.5" fill="#FF85B3"/>
      <circle cx="13" cy="-12" r="7.5" fill="#FF85B3"/>
      <circle cx="0" cy="2" r="19" fill="#FFA6C9" stroke="#FFFFFF" stroke-width="2.5"/>
      <path d="M-8 -3 Q-5 -8 -2 -3" fill="none" stroke="#2D2246" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M2 -3 Q5 -8 8 -3" fill="none" stroke="#2D2246" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-5 5 Q0 12 5 5 Z" fill="#FF477E" stroke="#2D2246" stroke-width="1.6"/>
      <path d="M-19 2 Q-27 -6 -24 -13" fill="none" stroke="#FFA6C9" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M19 2 Q27 -4 25 -12" fill="none" stroke="#FFA6C9" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Headphones -->
      <path d="M-19 0 A19 19 0 0 1 19 0" fill="none" stroke="#FFD43B" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="-22" y="-5" width="6" height="11" rx="3" fill="#29B6FF"/>
      <rect x="16" y="-5" width="6" height="11" rx="3" fill="#29B6FF"/>
    </g>
    <!-- 8-Key Rainbow Piano -->
    <g transform="translate(10 72)">
      <rect x="0" y="0" width="18" height="40" rx="5" fill="#FF595E" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="20" y="0" width="18" height="40" rx="5" fill="#FF922B" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="40" y="0" width="18" height="40" rx="5" fill="#FFD43B" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="60" y="0" width="18" height="40" rx="5" fill="#51CF66" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="80" y="0" width="18" height="40" rx="5" fill="#22B8CF" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="100" y="0" width="18" height="40" rx="5" fill="#339AF0" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="120" y="0" width="18" height="40" rx="5" fill="#845EF7" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="140" y="0" width="18" height="40" rx="5" fill="#F06595" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="14" y="0" width="9" height="17" rx="3" fill="#232042"/>
      <rect x="34" y="0" width="9" height="17" rx="3" fill="#232042"/>
      <rect x="74" y="0" width="9" height="17" rx="3" fill="#232042"/>
      <rect x="94" y="0" width="9" height="17" rx="3" fill="#232042"/>
      <rect x="114" y="0" width="9" height="17" rx="3" fill="#232042"/>
    </g>
  </svg>`,
};

const KEYS = [
  { idx: 0, note: 'C4', label: 'C', freq: 261.63, color: '#FF595E', top: '#FF8787', dark: '#C92A2A', text: '#FFFFFF' },
  { idx: 1, note: 'D4', label: 'D', freq: 293.66, color: '#FF922B', top: '#FFB366', dark: '#D9480F', text: '#FFFFFF' },
  { idx: 2, note: 'E4', label: 'E', freq: 329.63, color: '#FFD43B', top: '#FFE885', dark: '#E67700', text: '#5C3400' },
  { idx: 3, note: 'F4', label: 'F', freq: 349.23, color: '#51CF66', top: '#8CE99A', dark: '#2B8A3E', text: '#FFFFFF' },
  { idx: 4, note: 'G4', label: 'G', freq: 392.00, color: '#22B8CF', top: '#66D9E8', dark: '#0B7285', text: '#FFFFFF' },
  { idx: 5, note: 'A4', label: 'A', freq: 440.00, color: '#339AF0', top: '#74C0FC', dark: '#1864AB', text: '#FFFFFF' },
  { idx: 6, note: 'B4', label: 'B', freq: 493.88, color: '#845EF7', top: '#B197FC', dark: '#5F3DC4', text: '#FFFFFF' },
  { idx: 7, note: 'C5', label: 'C↑', freq: 523.25, color: '#F06595', top: '#FF99C2', dark: '#A61E4D', text: '#FFFFFF' },
];

const BLACK_KEY_OFFSETS = [1, 2, 4, 5, 6]; // Divider positions after C, D, F, G, A

const INSTRUMENTS = [
  { id: 'piano', label: 'Piano', icon: '🎹', bg: '#FFF0F6', border: '#F06595', dark: '#C2255C' },
  { id: 'xylophone', label: 'Xylo', icon: '🎵', bg: '#FFF9DB', border: '#FCC419', dark: '#E67700' },
  { id: 'bell', label: 'Bells', icon: '🔔', bg: '#E7F5FF', border: '#339AF0', dark: '#1864AB' },
  { id: 'choir', label: 'Choir', icon: '🐾', bg: '#F3EEFF', border: '#845EF7', dark: '#5F3DC4' },
];

const SONGS = [
  {
    id: 'twinkle',
    title: 'Twinkle Star',
    icon: '⭐',
    word: 'star',
    notes: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0],
  },
  {
    id: 'mary',
    title: "Mary's Lamb",
    icon: '🐑',
    word: 'lamb',
    notes: [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4],
  },
  {
    id: 'birthday',
    title: 'Happy Birthday',
    icon: '🎂',
    word: 'birthday',
    notes: [0, 0, 1, 0, 3, 2, 0, 0, 1, 0, 4, 3],
  },
];

const STAR_SVG = `<svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true">
  <polygon points="20,2 25.4,13.5 38,15.2 28.8,24 31.1,36.6 20,30.5 8.9,36.6 11.2,24 2,15.2 14.6,13.5"
    fill="#FFD43B" stroke="#E67700" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="16.5" cy="18" r="2" fill="#FFFFFF" opacity="0.8"/>
</svg>`;

const NOTE_GLYPHS = [
  (color) => `<svg viewBox="0 0 36 42" width="100%" height="100%" aria-hidden="true">
    <ellipse cx="13" cy="32" rx="8" ry="6" transform="rotate(-18 13 32)" fill="${color}" stroke="#FFFFFF" stroke-width="2"/>
    <rect x="18" y="6" width="4.5" height="25" rx="2" fill="${color}" stroke="#FFFFFF" stroke-width="1.4"/>
    <path d="M21 6 Q33 10 31 19 Q25 15 21 14 Z" fill="${color}" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/>
  </svg>`,
  (color) => `<svg viewBox="0 0 44 42" width="100%" height="100%" aria-hidden="true">
    <ellipse cx="10" cy="32" rx="6.5" ry="4.8" transform="rotate(-18 10 32)" fill="${color}" stroke="#FFFFFF" stroke-width="1.8"/>
    <ellipse cx="30" cy="29" rx="6.5" ry="4.8" transform="rotate(-18 30 29)" fill="${color}" stroke="#FFFFFF" stroke-width="1.8"/>
    <rect x="14" y="8" width="4" height="23" rx="2" fill="${color}"/>
    <rect x="34" y="5" width="4" height="23" rx="2" fill="${color}"/>
    <polygon points="14,8 38,5 38,11 14,14" fill="${color}" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/>
  </svg>`,
];

const STYLES = `
.mp-root {
  position: relative;
  flex: 1 1 auto;
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  background: linear-gradient(180deg, #211042 0%, #371A6B 55%, #FFF0F6 55.2%, #FFE3EC 100%);
  container-type: size;
  container-name: mp;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

.mp-upper {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mp-stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 120px;
  border-radius: 24px;
  background: radial-gradient(circle at 50% 25%, #5A2DA8 0%, #2B1357 74%, #1A0B38 100%);
  border: 3px solid rgba(255, 255, 255, 0.25);
  box-shadow: inset 0 -10px 24px rgba(14, 6, 36, 0.55), 0 8px 20px rgba(35, 20, 68, 0.22);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 10px 10px;
}

.mp-stage-beams {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.mp-beam {
  position: absolute;
  top: -15%;
  width: 44%;
  height: 135%;
  transform-origin: top center;
  opacity: 0.22;
  transition: background 0.18s ease, opacity 0.18s ease;
  pointer-events: none;
}

.mp-beam.left {
  left: 8%;
  clip-path: polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%);
  background: linear-gradient(180deg, var(--beam-color, #FFD43B) 0%, transparent 92%);
  animation: mpBeamL 5s ease-in-out infinite;
}

.mp-beam.right {
  right: 8%;
  clip-path: polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%);
  background: linear-gradient(180deg, var(--beam-color-2, #FF66B3) 0%, transparent 92%);
  animation: mpBeamR 5s ease-in-out infinite;
}

.mp-stage.lit .mp-beam {
  opacity: 0.42;
}

.mp-stage.disco .mp-beam.left {
  animation: mpBeamL 0.8s ease-in-out infinite;
  opacity: 0.5;
}

.mp-stage.disco .mp-beam.right {
  animation: mpBeamR 0.8s ease-in-out infinite;
  opacity: 0.5;
}

.mp-fairy-lights {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 12px;
  display: flex;
  justify-content: space-around;
  pointer-events: none;
  z-index: 1;
}

.mp-fairy-lights span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #FFD43B;
  box-shadow: 0 0 8px #FFD43B;
  animation: mpTwinkle 1.4s ease-in-out infinite alternate;
}

.mp-fairy-lights span:nth-child(2n) {
  background: #FF66B3;
  box-shadow: 0 0 8px #FF66B3;
  animation-delay: 0.4s;
}

.mp-fairy-lights span:nth-child(3n) {
  background: #72EFDD;
  box-shadow: 0 0 8px #72EFDD;
  animation-delay: 0.8s;
}

.mp-stage-top {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 0 202px 0 56px;
  flex-wrap: wrap;
}

.mp-song-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  color: #2D1959;
  font-family: var(--font-display);
  font-size: clamp(0.94rem, 2.6vw, 1.1rem);
  font-weight: 700;
  box-shadow: 0 3px 0 rgba(0, 0, 0, 0.2);
}

.mp-stage-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mp-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: 48px;
  min-height: 48px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  color: #2D1959;
  font-family: var(--font-display);
  font-size: clamp(0.9rem, 2.4vw, 1.02rem);
  font-weight: 700;
  box-shadow: 0 4px 0 #C5B3E6;
  transition: transform 0.08s ease, box-shadow 0.08s ease, background 0.15s ease;
}

.mp-pill-btn:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #C5B3E6;
}

.mp-pill-btn.active {
  background: #FFD43B;
  color: #4D2C00;
  box-shadow: 0 4px 0 #E67700;
}

.mp-pill-btn.finish {
  background: #20C997;
  color: #FFFFFF;
  box-shadow: 0 4px 0 #0CA678;
}

.mp-stage-center {
  position: relative;
  z-index: 2;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.mp-eq {
  display: flex;
  align-items: flex-end;
  gap: 5px;
  height: 54px;
  padding-bottom: 6px;
}

.mp-eq i {
  display: block;
  width: 8px;
  height: 16px;
  border-radius: 99px;
  background: linear-gradient(180deg, #FFD43B, #FF66B3);
  transition: height 0.14s ease;
}

.mp-buddy-pad {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.mp-buddy-spot {
  position: absolute;
  bottom: -4px;
  width: 96px;
  height: 20px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(255, 224, 102, 0.7) 0%, rgba(255, 102, 179, 0.18) 65%, transparent 100%);
  pointer-events: none;
}

.mp-buddy-wrap {
  width: clamp(74px, 16cqh, 114px);
  height: clamp(74px, 16cqh, 114px);
  border-radius: 50%;
  border: 4px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  transform-origin: bottom center;
  transition: transform 0.12s cubic-bezier(0.22, 1.4, 0.36, 1);
}

.mp-buddy-wrap svg {
  display: block;
  width: 100%;
  height: 100%;
}

.mp-notes-track {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 5px;
  min-height: 28px;
}

.mp-note-dot {
  min-width: 24px;
  height: 24px;
  padding: 0 5px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-family: var(--font-display);
  font-size: 0.74rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.86);
  background: rgba(255, 255, 255, 0.14);
  border: 2px solid rgba(255, 255, 255, 0.22);
  transition: transform 0.16s ease, background 0.16s ease;
}

.mp-note-dot.done {
  background: var(--dot-color, #20C997);
  border-color: #FFFFFF;
  color: #FFFFFF;
  opacity: 0.85;
}

.mp-note-dot.cur {
  background: #FFD43B;
  border-color: #FFFFFF;
  color: #4D2C00;
  transform: scale(1.22);
  box-shadow: 0 0 12px rgba(255, 212, 59, 0.85);
}

.mp-free-banner {
  padding: 4px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  color: #FFF3BF;
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 700;
}

.mp-float-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 4;
}

.mp-float-note {
  position: absolute;
  width: 34px;
  height: 36px;
  bottom: 8px;
  transform: translate(-50%, 0) scale(0.7);
  animation: mpNoteFloat 1.15s cubic-bezier(0.22, 0.8, 0.32, 1) forwards;
  pointer-events: none;
}

.mp-controls-panel {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mp-instruments {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.mp-inst-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 48px;
  min-height: 48px;
  padding: 6px 8px;
  border-radius: 18px;
  background: #FFFFFF;
  border: 3px solid #E9ECEF;
  box-shadow: 0 4px 0 #D8E2F0;
  font-family: var(--font-display);
  font-size: clamp(0.92rem, 2.5vw, 1.06rem);
  font-weight: 700;
  color: var(--ink);
  transition: transform 0.08s ease, border-color 0.15s ease, background 0.15s ease;
}

.mp-inst-btn.active {
  background: var(--inst-bg, #FFF0F6);
  border-color: var(--inst-border, #F06595);
  box-shadow: 0 4px 0 var(--inst-dark, #C2255C);
  transform: translateY(-2px);
}

.mp-inst-btn:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 var(--inst-dark, #D8E2F0);
}

.mp-keyboard-shell {
  position: relative;
  flex: 0 0 auto;
  height: clamp(134px, 31cqh, 210px);
  padding: 22px 8px 10px;
  border-radius: 26px;
  background: linear-gradient(180deg, #FFFFFF 0%, #FFF5FA 100%);
  border: 4px solid #FFADD2;
  box-shadow: 0 8px 0 #F06595, 0 14px 28px rgba(166, 30, 77, 0.18);
  display: flex;
  flex-direction: column;
  touch-action: none;
}

.mp-keys-row {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 5px;
}

.mp-key {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 48px;
  padding: 0 2px 10px;
  border-radius: 10px 10px 18px 18px;
  background: linear-gradient(180deg, var(--key-top) 0%, var(--key-color) 42%, var(--key-color) 100%);
  border: 2.5px solid rgba(255, 255, 255, 0.72);
  box-shadow: 0 7px 0 var(--key-dark), inset 0 4px 6px rgba(255, 255, 255, 0.45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  color: var(--key-text, #FFFFFF);
  font-family: var(--font-display);
  touch-action: none;
  transition: transform 0.06s ease, box-shadow 0.06s ease, filter 0.1s ease;
}

.mp-key::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 20%;
  right: 20%;
  height: 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.45);
  pointer-events: none;
}

.mp-key.pressed {
  transform: translateY(5px);
  box-shadow: 0 2px 0 var(--key-dark), 0 0 18px var(--key-color);
  filter: brightness(1.12);
}

.mp-key.target {
  box-shadow: 0 7px 0 var(--key-dark), 0 0 0 4px #FFD43B, 0 0 20px rgba(255, 212, 59, 0.85);
}

.mp-key.target.pressed {
  transform: translateY(5px);
  box-shadow: 0 2px 0 var(--key-dark), 0 0 0 4px #FFD43B;
}

.mp-key-letter {
  font-size: clamp(1rem, 3.2vw, 1.45rem);
  font-weight: 700;
  line-height: 1;
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.16);
  pointer-events: none;
}

.mp-key-star {
  position: absolute;
  top: -19px;
  left: 50%;
  width: 30px;
  height: 30px;
  transform: translateX(-50%);
  pointer-events: none;
  z-index: 6;
  filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.25));
  animation: mpStarHop 0.65s ease-in-out infinite;
}

.mp-black-keys {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 4;
}

.mp-black-cap {
  position: absolute;
  top: -2px;
  width: 4.4%;
  min-width: 12px;
  max-width: 24px;
  height: 34%;
  transform: translateX(-50%);
  border-radius: 0 0 8px 8px;
  background: linear-gradient(180deg, #3D3559 0%, #1F1936 100%);
  border: 2px solid #594E82;
  border-top: 0;
  box-shadow: 0 4px 0 #120D24;
}

.mp-song-banner {
  position: absolute;
  inset: 0;
  z-index: 8;
  display: grid;
  place-items: center;
  background: rgba(29, 14, 62, 0.62);
  backdrop-filter: blur(2px);
  pointer-events: none;
}

.mp-song-banner-card {
  padding: 12px 24px;
  border-radius: 24px;
  background: #FFFFFF;
  border: 4px solid #FFD43B;
  box-shadow: 0 7px 0 #E67700;
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 3.6vw, 1.5rem);
  font-weight: 700;
  color: #2D1959;
  animation: mpPop 0.32s cubic-bezier(0.22, 1.4, 0.36, 1);
}

/* Mobile portrait adjustments: 4x2 spacious pads so every key stays well above 48px */
@container mp (max-width: 440px) {
  .mp-root {
    padding: 6px;
    gap: 6px;
  }
  .mp-stage {
    padding: 6px 8px 8px;
  }
  .mp-pill-btn {
    padding: 6px 9px;
    font-size: 0.76rem;
  }
  .mp-song-badge {
    min-height: 36px;
    padding: 4px 10px;
    font-size: 0.8rem;
  }
  .mp-inst-btn {
    flex-direction: column;
    gap: 1px;
    padding: 4px 2px;
    font-size: 0.72rem;
    border-radius: 14px;
  }
  .mp-keyboard-shell {
    height: clamp(160px, 36cqh, 224px);
    padding: 12px 6px 8px;
    border-radius: 20px;
  }
  .mp-black-keys {
    display: none;
  }
  .mp-keys-row {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(0, 1fr));
    gap: 7px;
  }
  .mp-key {
    border-radius: 14px;
    padding-bottom: 6px;
  }
  .mp-key-star {
    width: 24px;
    height: 24px;
    top: -10px;
  }
}

/* Short landscape (e.g. 667x375 / 844x390) compact horizontal layout */
@container mp (max-height: 430px) {
  .mp-root {
    padding: 6px;
    gap: 6px;
  }
  .mp-upper {
    flex: 0 0 clamp(156px, 47cqh, 178px);
    flex-direction: row;
    align-items: stretch;
    gap: 8px;
  }
  .mp-stage {
    flex: 1 1 auto;
    min-height: 0;
    padding: 5px 8px 6px;
    border-radius: 18px;
  }
  .mp-stage-top {
    flex-wrap: nowrap;
    padding: 0 4px 0 54px;
  }
  .mp-song-badge {
    min-height: 32px;
    padding: 3px 10px;
    font-size: 0.9rem;
  }
  .mp-stage-actions {
    display: none;
  }
  .mp-buddy-wrap {
    width: 52px;
    height: 52px;
    border-width: 3px;
  }
  .mp-buddy-spot {
    width: 68px;
    height: 12px;
  }
  .mp-eq {
    height: 34px;
    gap: 3px;
  }
  .mp-eq i {
    width: 6px;
  }
  .mp-notes-track {
    min-height: 20px;
    gap: 2px;
    flex-wrap: nowrap;
    overflow: hidden;
  }
  .mp-note-dot {
    min-width: 18px;
    height: 20px;
    font-size: 0.74rem;
    padding: 0 3px;
    border-width: 1.5px;
  }
  .mp-controls-panel {
    flex: 0 0 auto;
    justify-content: flex-start;
    gap: 6px;
    padding-top: 54px;
  }
  .mp-instruments {
    display: flex;
    gap: 4px;
  }
  .mp-inst-btn {
    min-height: 48px;
    min-width: 52px;
    padding: 4px 6px;
    font-size: 0.86rem;
    border-radius: 14px;
  }
  .mp-landscape-actions {
    display: flex !important;
    gap: 5px;
  }
  .mp-landscape-actions .mp-pill-btn {
    flex: 1 1 0;
    min-height: 48px;
    padding: 4px 8px;
    font-size: 0.88rem;
  }
  .mp-keyboard-shell {
    flex: 1 1 auto;
    height: auto;
    min-height: 86px;
    padding: 16px 6px 8px;
    border-radius: 20px;
  }
  .mp-key {
    padding-bottom: 6px;
  }
  .mp-key-star {
    width: 22px;
    height: 22px;
    top: -16px;
  }
}

.mp-landscape-actions {
  display: none;
}

@keyframes mpBeamL {
  0%, 100% { transform: rotate(-16deg); }
  50% { transform: rotate(8deg); }
}

@keyframes mpBeamR {
  0%, 100% { transform: rotate(16deg); }
  50% { transform: rotate(-8deg); }
}

@keyframes mpTwinkle {
  0% { opacity: 0.45; transform: scale(0.85); }
  100% { opacity: 1; transform: scale(1.15); }
}

@keyframes mpStarHop {
  0%, 100% { transform: translateX(-50%) translateY(0) scale(1); }
  50% { transform: translateX(-50%) translateY(-7px) scale(1.12); }
}

@keyframes mpNoteFloat {
  0% { opacity: 0; transform: translate(-50%, 6px) scale(0.6) rotate(-10deg); }
  18% { opacity: 1; transform: translate(-50%, -18px) scale(1.1) rotate(8deg); }
  100% { opacity: 0; transform: translate(calc(-50% + var(--drift, 14px)), -120px) scale(0.95) rotate(-14deg); }
}

@keyframes mpPop {
  0% { transform: scale(0.8); }
  65% { transform: scale(1.07); }
  100% { transform: scale(1); }
}
`;

export function mountGame(container, ctx) {
  const { el, confetti, randInt } = ctx.utils;
  const { audio, character } = ctx;

  // Suppress hub background BGM while inside Rainbow Piano
  audio.setBgmSuppressed(true);

  const timers = new Set();
  const listeners = new AbortController();
  const { signal } = listeners;
  let disposed = false;

  let songIdx = 0;
  let noteStep = 0;
  let currentInstrument = 'piano';
  let freeJamMode = false;
  let isDemoPlaying = false;
  let transitioning = false;
  let finishedAll = false;
  let tiltDir = 1;
  let notesPlayed = 0;
  const learnedWords = ['music', 'piano'];

  function addTimer(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function learn(word) {
    if (!learnedWords.includes(word)) learnedWords.push(word);
    ctx.learnWord(word, 'music-piano', false);
  }

  function bindFastTap(node, handler) {
    node.addEventListener(
      'pointerdown',
      (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        handler(e);
      },
      { signal }
    );
    node.addEventListener(
      'click',
      (e) => {
        if (e.detail === 0) handler(e);
      },
      { signal }
    );
  }

  const root = el('div', { className: 'mp-root' });
  const styleEl = el('style', {}, STYLES);

  const beamLeft = el('div', { className: 'mp-beam left' });
  const beamRight = el('div', { className: 'mp-beam right' });
  const beamsWrap = el('div', { className: 'mp-stage-beams', 'aria-hidden': 'true' }, beamLeft, beamRight);
  const fairyLights = el(
    'div',
    { className: 'mp-fairy-lights', 'aria-hidden': 'true' },
    ...Array.from({ length: 10 }, () => el('span'))
  );

  const songBadgeEl = el('div', { className: 'mp-song-badge' });
  const listenBtn = el('button', { className: 'mp-pill-btn', 'aria-label': 'Hear song melody' }, '👂 Listen');
  const jamBtn = el('button', { className: 'mp-pill-btn', 'aria-label': 'Toggle Free Jam' }, '🎶 Free Jam');
  const finishBtn = el('button', { className: 'mp-pill-btn finish', 'aria-label': 'Finish Song' }, '✨ Finish');

  // Compact duplicate action row visible only in short landscape
  const listenBtnSm = el('button', { className: 'mp-pill-btn', 'aria-label': 'Hear song melody' }, '👂 Listen');
  const jamBtnSm = el('button', { className: 'mp-pill-btn', 'aria-label': 'Toggle Free Jam' }, '🎶 Jam');
  const finishBtnSm = el('button', { className: 'mp-pill-btn finish', 'aria-label': 'Finish Song' }, '✨ Finish');

  const stageTop = el(
    'div',
    { className: 'mp-stage-top' },
    songBadgeEl,
    el('div', { className: 'mp-stage-actions' }, listenBtn, jamBtn, finishBtn)
  );

  const eqLeft = el('div', { className: 'mp-eq', 'aria-hidden': 'true' }, el('i'), el('i'), el('i'));
  const eqRight = el('div', { className: 'mp-eq', 'aria-hidden': 'true' }, el('i'), el('i'), el('i'));

  const buddyWrap = el('div', { className: 'mp-buddy-wrap', style: { background: character.bg } });
  buddyWrap.innerHTML = character.svg('cheer');
  const buddyPad = el('div', { className: 'mp-buddy-pad' }, el('div', { className: 'mp-buddy-spot' }), buddyWrap);

  const stageCenter = el('div', { className: 'mp-stage-center' }, eqLeft, buddyPad, eqRight);
  const notesTrack = el('div', { className: 'mp-notes-track' });
  const floatLayer = el('div', { className: 'mp-float-layer', 'aria-hidden': 'true' });

  const stageEl = el(
    'section',
    { className: 'mp-stage' },
    beamsWrap,
    fairyLights,
    stageTop,
    stageCenter,
    notesTrack,
    floatLayer
  );

  const instButtons = INSTRUMENTS.map((inst) => {
    const btn = el(
      'button',
      {
        className: `mp-inst-btn ${inst.id === currentInstrument ? 'active' : ''}`,
        style: {
          '--inst-bg': inst.bg,
          '--inst-border': inst.border,
          '--inst-dark': inst.dark,
        },
        'aria-label': `Choose ${inst.label} sound`,
      },
      el('span', {}, inst.icon),
      el('span', {}, inst.label)
    );
    bindFastTap(btn, () => {
      if (finishedAll) return;
      audio.unlock();
      audio.stopBgm();
      currentInstrument = inst.id;
      audio.playNote(KEYS[4].freq, currentInstrument);
      learn(inst.id === 'bell' ? 'bell' : inst.id);
      instButtons.forEach(({ def, el: b }) => b.classList.toggle('active', def.id === currentInstrument));
      pulseBuddy(KEYS[4].color);
    });
    return { def: inst, el: btn };
  });

  const controlsPanel = el(
    'div',
    { className: 'mp-controls-panel' },
    el('div', { className: 'mp-instruments' }, ...instButtons.map((b) => b.el)),
    el('div', { className: 'mp-landscape-actions' }, listenBtnSm, jamBtnSm, finishBtnSm)
  );

  const upperWrap = el('div', { className: 'mp-upper' }, stageEl, controlsPanel);

  const starMarker = el('div', { className: 'mp-key-star', 'aria-hidden': 'true' });
  starMarker.innerHTML = STAR_SVG;

  const keyButtons = KEYS.map((k) => {
    const btn = el(
      'button',
      {
        className: 'mp-key',
        style: {
          '--key-color': k.color,
          '--key-top': k.top,
          '--key-dark': k.dark,
          '--key-text': k.text,
        },
        'aria-label': `Play note ${k.label}`,
      },
      el('span', { className: 'mp-key-letter' }, k.label)
    );
    bindFastTap(btn, () => handleKeyHit(k.idx, true));
    return btn;
  });

  const blackKeysLayer = el(
    'div',
    { className: 'mp-black-keys', 'aria-hidden': 'true' },
    ...BLACK_KEY_OFFSETS.map((pos) =>
      el('div', { className: 'mp-black-cap', style: { left: `${(pos / 8) * 100}%` } })
    )
  );

  const keysRow = el('div', { className: 'mp-keys-row' }, ...keyButtons, blackKeysLayer);
  const keyboardShell = el('div', { className: 'mp-keyboard-shell' }, keysRow);

  root.append(styleEl, upperWrap, keyboardShell);
  container.innerHTML = '';
  container.appendChild(root);

  let beamResetTimer = null;
  let buddyResetTimer = null;
  let demoTimers = [];

  function stopDemo() {
    demoTimers.forEach((id) => {
      clearTimeout(id);
      timers.delete(id);
    });
    demoTimers = [];
    isDemoPlaying = false;
  }

  function pulseBuddy(color) {
    tiltDir *= -1;
    const angle = tiltDir * 11;
    buddyWrap.style.transform = `translateY(-10px) rotate(${angle}deg) scale(1.08)`;
    stageEl.classList.add('lit');
    stageEl.style.setProperty('--beam-color', color);
    stageEl.style.setProperty('--beam-color-2', KEYS[(KEYS.findIndex((k) => k.color === color) + 3) % KEYS.length].color);

    [eqLeft, eqRight].forEach((eq) => {
      Array.from(eq.children).forEach((bar) => {
        bar.style.height = `${randInt(20, 100)}%`;
      });
    });

    if (beamResetTimer) {
      clearTimeout(beamResetTimer);
      timers.delete(beamResetTimer);
    }
    beamResetTimer = addTimer(() => {
      stageEl.classList.remove('lit');
      [eqLeft, eqRight].forEach((eq) => {
        Array.from(eq.children).forEach((bar) => {
          bar.style.height = '26%';
        });
      });
    }, 260);

    if (buddyResetTimer) {
      clearTimeout(buddyResetTimer);
      timers.delete(buddyResetTimer);
    }
    buddyResetTimer = addTimer(() => {
      buddyWrap.style.transform = 'translateY(0) rotate(0deg) scale(1)';
    }, 190);
  }

  function spawnFloatingNote(keyObj) {
    if (floatLayer.childElementCount > 14) {
      floatLayer.firstElementChild?.remove();
    }
    const noteEl = el('div', {
      className: 'mp-float-note',
      style: {
        left: `${((keyObj.idx + 0.5) / 8) * 100}%`,
        '--drift': `${randInt(-26, 26)}px`,
      },
    });
    const glyph = NOTE_GLYPHS[randInt(0, NOTE_GLYPHS.length - 1)];
    noteEl.innerHTML = glyph(keyObj.color);
    floatLayer.appendChild(noteEl);
    addTimer(() => noteEl.remove(), 1150);
  }

  function pressKeyVisual(idx) {
    const keyEl = keyButtons[idx];
    if (!keyEl) return;
    keyEl.classList.add('pressed');
    addTimer(() => keyEl.classList.remove('pressed'), 170);
  }

  function renderSongState() {
    const song = SONGS[songIdx];
    const targetKeyIdx = freeJamMode ? -1 : song.notes[noteStep];

    if (freeJamMode) {
      songBadgeEl.textContent = '🎶 Free Jam Mode!';
      ctx.setHud({
        title: 'Rainbow Piano',
        hintText: 'Free Jam — Tap any rainbow key!',
        progressCurrent: songIdx,
        progressTotal: SONGS.length,
        speakText: 'Tap any rainbow key to play your own song!',
      });
    } else {
      songBadgeEl.textContent = `${song.icon} ${songIdx + 1}/${SONGS.length} ${song.title}`;
      ctx.setHud({
        title: 'Rainbow Piano',
        hintText: `Song ${songIdx + 1}: ${song.title}`,
        progressCurrent: songIdx,
        progressTotal: SONGS.length,
        speakText: `Let's play ${song.title}! Tap the glowing star key.`,
      });
    }

    // Update toggle & finish labels
    [jamBtn, jamBtnSm].forEach((b, i) => {
      b.classList.toggle('active', freeJamMode);
      b.textContent = freeJamMode ? '⭐ Songs' : i === 0 ? '🎶 Free Jam' : '🎶 Jam';
    });
    [finishBtn, finishBtnSm].forEach((b) => {
      b.textContent = freeJamMode ? '🎉 Finish' : '✨ Finish';
    });

    // Update key star highlight
    keyButtons.forEach((btn, i) => btn.classList.toggle('target', i === targetKeyIdx));
    if (targetKeyIdx >= 0 && keyButtons[targetKeyIdx]) {
      keyButtons[targetKeyIdx].appendChild(starMarker);
    } else {
      starMarker.remove();
    }

    // Update song note dots
    notesTrack.innerHTML = '';
    if (freeJamMode) {
      notesTrack.appendChild(el('span', { className: 'mp-free-banner' }, '✨ Tap any keys to jam with your buddy!'));
    } else {
      song.notes.forEach((kIdx, i) => {
        const k = KEYS[kIdx];
        const cls = i < noteStep ? 'mp-note-dot done' : i === noteStep ? 'mp-note-dot cur' : 'mp-note-dot';
        notesTrack.appendChild(
          el('span', { className: cls, style: { '--dot-color': k.color } }, k.label)
        );
      });
    }
  }

  function showStageBanner(text) {
    const banner = el(
      'div',
      { className: 'mp-song-banner' },
      el('div', { className: 'mp-song-banner-card' }, text)
    );
    stageEl.appendChild(banner);
    addTimer(() => banner.remove(), 1100);
  }

  function completeCurrentSong() {
    if (finishedAll || transitioning) return;
    stopDemo();
    const song = SONGS[songIdx];
    learn(song.word);
    audio.play('success');
    confetti(22);

    if (songIdx < SONGS.length - 1) {
      transitioning = true;
      showStageBanner(`${song.icon} ${song.title} Done!`);
      audio.speak(`Hooray! ${song.title}!`);
      songIdx += 1;
      noteStep = 0;
      ctx.setHud({ progressCurrent: songIdx, progressTotal: SONGS.length });
      addTimer(() => {
        transitioning = false;
        renderSongState();
        audio.speak(`Next song, ${SONGS[songIdx].title}!`);
      }, 1150);
    } else {
      triggerFinale();
    }
  }

  function triggerFinale() {
    if (finishedAll) return;
    finishedAll = true;
    stopDemo();
    starMarker.remove();
    keyButtons.forEach((b) => b.classList.remove('target'));
    stageEl.classList.add('disco');
    ctx.setHud({ progressCurrent: SONGS.length, progressTotal: SONGS.length });
    showStageBanner('🎉 Concert Finale! 🎉');
    confetti(40);
    learn('song');
    learn('dance');
    audio.play('fanfare');
    audio.speak('Awesome rainbow concert!');

    // Fun celebratory arpeggio + buddy dance
    KEYS.forEach((k, i) => {
      addTimer(() => {
        pressKeyVisual(i);
        audio.playNote(k.freq, currentInstrument);
        pulseBuddy(k.color);
        spawnFloatingNote(k);
      }, i * 110);
    });

    addTimer(() => {
      ctx.completeRound({
        stars: 3,
        score: 120 + notesPlayed * 5,
        words: learnedWords,
        summary: 'You played Rainbow Piano and put on a dazzling concert!',
      });
    }, 1500);
  }

  function handleKeyHit(idx, fromUser = true) {
    if (finishedAll) return;
    if (fromUser && isDemoPlaying) stopDemo();

    const keyObj = KEYS[idx];
    if (!keyObj) return;

    audio.unlock();
    audio.stopBgm();
    audio.playNote(keyObj.freq, currentInstrument);
    pressKeyVisual(idx);
    pulseBuddy(keyObj.color);
    spawnFloatingNote(keyObj);

    if (!fromUser || transitioning) return;
    notesPlayed += 1;

    if (!freeJamMode) {
      const song = SONGS[songIdx];
      if (idx === song.notes[noteStep]) {
        noteStep += 1;
        if (noteStep >= song.notes.length) {
          completeCurrentSong();
        } else {
          renderSongState();
        }
      }
    }
  }

  function playSongDemo() {
    if (finishedAll || transitioning) return;
    audio.unlock();
    audio.stopBgm();
    stopDemo();
    isDemoPlaying = true;
    const song = SONGS[songIdx];
    audio.speak(song.title);

    const startFrom = freeJamMode ? 0 : noteStep;
    const slice = song.notes.slice(startFrom);
    slice.forEach((kIdx, i) => {
      const tid = addTimer(() => {
        handleKeyHit(kIdx, false);
        if (i === slice.length - 1) {
          isDemoPlaying = false;
        }
      }, 320 + i * 330);
      demoTimers.push(tid);
    });
  }

  function toggleFreeJam() {
    if (finishedAll || transitioning) return;
    audio.unlock();
    audio.stopBgm();
    stopDemo();
    audio.play('pop');
    freeJamMode = !freeJamMode;
    renderSongState();
    audio.speak(freeJamMode ? 'Free jam!' : SONGS[songIdx].title);
  }

  function finishSongOrJam() {
    if (finishedAll || transitioning) return;
    audio.unlock();
    audio.stopBgm();
    stopDemo();
    if (freeJamMode) {
      triggerFinale();
      return;
    }
    // Auto-play remaining few notes rapidly (max 6) as a flourish and finish current song
    const song = SONGS[songIdx];
    const remaining = song.notes.slice(noteStep);
    const preview = remaining.slice(0, 6);
    if (preview.length === 0) {
      completeCurrentSong();
      return;
    }
    isDemoPlaying = true;
    preview.forEach((kIdx, i) => {
      const tid = addTimer(() => {
        handleKeyHit(kIdx, false);
        if (i === preview.length - 1) {
          isDemoPlaying = false;
          completeCurrentSong();
        }
      }, i * 160);
      demoTimers.push(tid);
    });
  }

  [listenBtn, listenBtnSm].forEach((b) => bindFastTap(b, playSongDemo));
  [jamBtn, jamBtnSm].forEach((b) => bindFastTap(b, toggleFreeJam));
  [finishBtn, finishBtnSm].forEach((b) => bindFastTap(b, finishSongOrJam));

  // Optional desktop keyboard support (A S D F G H J K or 1-8)
  const KEYBOARD_MAP = { a: 0, s: 1, d: 2, f: 3, g: 4, h: 5, j: 6, k: 7, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6, 8: 7 };
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.repeat) return;
      const mapped = KEYBOARD_MAP[String(e.key).toLowerCase()];
      if (mapped !== undefined) {
        handleKeyHit(mapped, true);
      }
    },
    { signal }
  );

  renderSongState();
  addTimer(() => {
    audio.speak(`Play ${SONGS[0].title}!`);
  }, 240);

  return {
    unmount() {
      disposed = true;
      stopDemo();
      timers.forEach(clearTimeout);
      timers.clear();
      listeners.abort();
      audio.setBgmSuppressed(false);
      root.remove();
    },
  };
}
