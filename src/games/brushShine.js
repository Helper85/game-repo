// Brush & Shine — Inspired by Lingokids Elliot's Bathroom / Dentist Visit
// 3 interactive touch-scrubbing steps: Brush Teeth, Rinse & Sparkle, and Wash Hands.

export const GAME_META = {
  id: 'brush-shine',
  title: 'Brush & Shine',
  subtitle: 'Healthy Daily Habits',
  badge: 'HABITS',
  color: '#0284C7',
  accent: '#DFF2FF',
  shade: '#90D5FF',
  iconSvg: `
    <svg viewBox="0 0 180 120" width="100%" height="100%" aria-hidden="true">
      <rect width="180" height="120" rx="16" fill="#CCF3FF"/>
      <g stroke="#FFFFFF" stroke-width="2" opacity="0.65">
        <path d="M0 28H180M0 56H180M0 84H180M36 0V92M72 0V92M108 0V92M144 0V92"/>
      </g>
      <rect x="0" y="92" width="180" height="28" fill="#8BE3D0"/>
      <rect x="26" y="10" width="84" height="72" rx="18" fill="#FFFFFF" stroke="#38BDF8" stroke-width="4"/>
      <rect x="33" y="17" width="70" height="58" rx="12" fill="#E0F7FF"/>
      <circle cx="144" cy="24" r="7" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="158" cy="36" r="5" fill="#72EFDD" opacity="0.9"/>
      <circle cx="20" cy="40" r="6" fill="#74C0FC" opacity="0.8"/>
      <g transform="translate(39 14)">
        <path d="M10 22 C10 9 21 5 28 11 C32 14 36 14 40 11 C47 5 58 9 58 22 C58 36 53 44 51 60 C50 67 43 68 40 61 L37 50 C35 46 33 46 31 50 L28 61 C25 68 18 67 17 60 C15 44 10 36 10 22 Z" fill="#FFFFFF" stroke="#0CA678" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="25" cy="29" r="3" fill="#232042"/>
        <circle cx="43" cy="29" r="3" fill="#232042"/>
        <circle cx="20" cy="34" r="3.5" fill="#FF8FA3" opacity="0.6"/>
        <circle cx="48" cy="34" r="3.5" fill="#FF8FA3" opacity="0.6"/>
        <path d="M27 36 Q34 43 41 36" fill="none" stroke="#232042" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <g transform="translate(96 58) rotate(-20)">
        <rect x="16" y="14" width="58" height="10" rx="5" fill="#0284C7" stroke="#075985" stroke-width="2"/>
        <rect x="-2" y="5" width="22" height="12" rx="4" fill="#FFFFFF" stroke="#0CA678" stroke-width="2"/>
        <line x1="4" y1="5" x2="4" y2="17" stroke="#63E6BE" stroke-width="2"/>
        <line x1="9" y1="5" x2="9" y2="17" stroke="#63E6BE" stroke-width="2"/>
        <line x1="14" y1="5" x2="14" y2="17" stroke="#63E6BE" stroke-width="2"/>
        <circle cx="9" cy="4" r="5" fill="#E6FCF5" stroke="#63E6BE" stroke-width="1.5"/>
      </g>
      <polygon points="148,74 152,82 160,83 154,88 155,96 148,92 141,96 142,88 136,83 144,82" fill="#FFD43B" stroke="#F08C00" stroke-width="1.5"/>
    </svg>
  `,
};

const SUGAR_SPOTS = [
  { id: 's1', x: 28, y: 43, color: '#82C91E', kind: 'blob' },
  { id: 's2', x: 44, y: 43, color: '#D9480F', kind: 'crumb' },
  { id: 's3', x: 56, y: 44, color: '#9C36B5', kind: 'blob' },
  { id: 's4', x: 72, y: 43, color: '#E8590C', kind: 'crumb' },
  { id: 's5', x: 35, y: 68, color: '#F08C00', kind: 'crumb' },
  { id: 's6', x: 50, y: 69, color: '#74B816', kind: 'blob' },
  { id: 's7', x: 65, y: 68, color: '#C2255C', kind: 'crumb' },
];

const HAND_SMUDGES = [
  { id: 'm1', x: 24, y: 38, color: '#8D5524' },
  { id: 'm2', x: 32, y: 56, color: '#F76707' },
  { id: 'm3', x: 21, y: 64, color: '#74B816' },
  { id: 'm4', x: 69, y: 39, color: '#8D5524' },
  { id: 'm5', x: 77, y: 57, color: '#AE3EC9' },
  { id: 'm6', x: 66, y: 65, color: '#E8590C' },
];

const RAINBOW_BUBBLE_COLORS = [
  'rgba(116, 192, 252, 0.86)',
  'rgba(150, 242, 215, 0.88)',
  'rgba(255, 212, 59, 0.82)',
  'rgba(255, 173, 214, 0.86)',
  'rgba(208, 191, 255, 0.86)',
];

const STYLES = `
.bs-root {
  width: 100%;
  height: 100%;
  min-height: 0;
  background: linear-gradient(180deg, #E8FBF5 0%, #F4FBFF 62%, #FFFDF5 100%);
  position: relative;
  overflow: hidden;
  container-type: size;
  container-name: bs;
}

.bs-layout {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 10px 12px 12px;
  gap: 8px;
}

.bs-top-panel {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: auto;
  margin: 0 202px 0 56px;
  padding: 8px 12px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.94);
  border: 2px solid #C3FAE8;
  box-shadow: 0 4px 0 #96F2D7;
  flex-shrink: 0;
}

.bs-steps-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.bs-step-pill {
  padding: 5px 6px;
  border-radius: 999px;
  text-align: center;
  font-family: var(--font-display);
  font-size: clamp(0.88rem, 2.4vw, 1rem);
  font-weight: 700;
  background: #F1F5F9;
  color: #64748B;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.bs-step-pill.active {
  background: #0CA678;
  color: #FFFFFF;
  box-shadow: 0 3px 0 #087F5B;
}

.bs-step-pill.done {
  background: #D3F9D8;
  color: #087F5B;
}

.bs-meter-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bs-meter-track {
  flex: 1 1 auto;
  height: 14px;
  border-radius: 999px;
  background: #E2E8F0;
  overflow: hidden;
  border: 2px solid #FFFFFF;
}

.bs-meter-fill {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  background: linear-gradient(90deg, #20C997 0%, #38D9A9 55%, #29B6FF 100%);
  transition: width 0.2s ease;
}

.bs-meter-label {
  flex-shrink: 0;
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  color: #087F5B;
}

.bs-stage-area {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  container-type: size;
  display: grid;
  place-items: center;
  position: relative;
}

.bs-scene-box {
  position: relative;
  width: min(100cqw, calc(100cqh * 1.38), 520px);
  height: min(100cqh, calc(100cqw / 1.38), 376px);
  border-radius: 28px;
  background: #FFFFFF;
  border: 4px solid #C3FAE8;
  box-shadow: 0 10px 26px rgba(12, 166, 120, 0.12);
  overflow: hidden;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  cursor: pointer;
}

.bs-scene-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.bs-overlay-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.bs-spot {
  position: absolute;
  width: 14%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%) scale(1);
  border-radius: 50%;
  transition: transform 0.14s ease, opacity 0.14s ease;
  pointer-events: none;
}

.bs-foam-bubble {
  position: absolute;
  border-radius: 50%;
  transform: translate(-50%, -50%) scale(1);
  background: radial-gradient(circle at 32% 30%, #FFFFFF 12%, rgba(211, 249, 216, 0.92) 60%, rgba(99, 230, 190, 0.78) 100%);
  border: 2px solid rgba(255, 255, 255, 0.92);
  box-shadow: 0 2px 6px rgba(12, 166, 120, 0.18);
  pointer-events: none;
  animation: bsBubblePopIn 0.25s cubic-bezier(0.22, 1.4, 0.36, 1);
}

.bs-rainbow-bubble {
  position: absolute;
  border-radius: 50%;
  transform: translate(-50%, -50%) scale(1);
  border: 2.5px solid rgba(255, 255, 255, 0.95);
  box-shadow: inset -3px -4px 6px rgba(255, 255, 255, 0.65), 0 3px 8px rgba(35, 32, 66, 0.14);
  pointer-events: none;
  animation: bsBubblePopIn 0.25s cubic-bezier(0.22, 1.4, 0.36, 1);
}

.bs-sparkle-star {
  position: absolute;
  width: 24px;
  height: 24px;
  transform: translate(-50%, -50%);
  pointer-events: none;
  animation: bsStarBurst 0.7s ease-out forwards;
}

.bs-water-drop {
  position: absolute;
  width: 12px;
  height: 18px;
  border-radius: 50% 50% 50% 50% / 65% 65% 35% 35%;
  background: linear-gradient(180deg, #A5D8FF 0%, #29B6FF 100%);
  border: 1.5px solid #FFFFFF;
  pointer-events: none;
  animation: bsSplashFall 0.55s ease-in forwards;
}

.bs-toothbrush {
  position: absolute;
  width: 108px;
  height: 44px;
  transform: translate(-18%, -56%) rotate(-18deg);
  transform-origin: 20% 50%;
  pointer-events: none;
  z-index: 6;
  filter: drop-shadow(0 5px 6px rgba(35, 32, 66, 0.22));
  transition: left 0.05s linear, top 0.05s linear;
}

.bs-toothbrush.idle {
  animation: bsBrushIdle 1.2s ease-in-out infinite;
}

.bs-toothbrush.scrubbing {
  animation: bsBrushScrub 0.18s ease-in-out infinite alternate;
}

.bs-sponge-cursor {
  position: absolute;
  width: 56px;
  height: 56px;
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 6;
  filter: drop-shadow(0 4px 8px rgba(12, 166, 120, 0.25));
}

.bs-dock {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  flex-shrink: 0;
  min-height: 58px;
}

.bs-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 180px;
  min-height: 56px;
  padding: 10px 22px;
  border-radius: 999px;
  font-family: var(--font-display);
  font-size: clamp(0.98rem, 3vw, 1.14rem);
  font-weight: 700;
  color: #FFFFFF;
  touch-action: manipulation;
  transition: transform 0.1s ease, box-shadow 0.1s ease;
}

.bs-action-btn.water {
  background: linear-gradient(180deg, #4DABF7 0%, #228BE6 100%);
  box-shadow: 0 6px 0 #1864AB, 0 10px 20px rgba(34, 139, 230, 0.28);
}

.bs-action-btn.water:active,
.bs-action-btn.water.holding {
  transform: translateY(4px);
  box-shadow: 0 2px 0 #1864AB;
}

.bs-action-btn.soap {
  background: linear-gradient(180deg, #FF70B8 0%, #E64980 100%);
  box-shadow: 0 6px 0 #A61E4D, 0 10px 20px rgba(230, 73, 128, 0.28);
}

.bs-action-btn.soap:active {
  transform: translateY(4px);
  box-shadow: 0 2px 0 #A61E4D;
}

.bs-action-btn.pulse {
  animation: bsPulseGlow 1.15s ease-in-out infinite;
}

.bs-prompt-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 8px 18px;
  border-radius: 999px;
  background: #FFFFFF;
  border: 3px solid #96F2D7;
  color: #087F5B;
  font-family: var(--font-display);
  font-size: clamp(0.94rem, 2.8vw, 1.08rem);
  font-weight: 700;
  box-shadow: 0 4px 0 #C3FAE8;
}

.bs-step-banner {
  position: absolute;
  inset: 0;
  z-index: 8;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(2px);
}

.bs-step-card {
  padding: 16px 26px;
  border-radius: 26px;
  background: #FFFFFF;
  border: 4px solid #20C997;
  box-shadow: 0 8px 0 #0CA678, 0 16px 30px rgba(12, 166, 120, 0.2);
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 4vw, 1.55rem);
  color: var(--ink);
  text-align: center;
  animation: bsCardPop 0.3s cubic-bezier(0.22, 1.35, 0.36, 1);
}

@keyframes bsBubblePopIn {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3); }
  100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

@keyframes bsCardPop {
  0% { opacity: 0; transform: scale(0.75); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes bsBrushIdle {
  0%, 100% { transform: translate(-18%, -56%) rotate(-18deg) translateY(0px); }
  50% { transform: translate(-18%, -56%) rotate(-12deg) translateY(-6px); }
}

@keyframes bsBrushScrub {
  0% { transform: translate(-18%, -56%) rotate(-24deg) scale(1.03); }
  100% { transform: translate(-18%, -56%) rotate(-10deg) scale(1.03); }
}

@keyframes bsStarBurst {
  0% { opacity: 1; transform: translate(-50%, -50%) scale(0.3) rotate(0deg); }
  60% { opacity: 1; transform: translate(-50%, -70%) scale(1.15) rotate(25deg); }
  100% { opacity: 0; transform: translate(-50%, -95%) scale(0.7) rotate(45deg); }
}

@keyframes bsSplashFall {
  0% { opacity: 0.95; transform: translate(-50%, -20px) scale(0.8); }
  100% { opacity: 0; transform: translate(-50%, 60px) scale(1.15); }
}

@keyframes bsPulseGlow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04); }
}

@container bs (max-height: 540px) and (min-width: 480px) {
  .bs-layout {
    display: grid;
    grid-template-columns: minmax(196px, 34%) minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    align-items: stretch;
    padding: 8px 10px;
    gap: 8px;
  }
  .bs-top-panel {
    grid-column: 1;
    grid-row: 1;
    padding: 8px;
    margin: 54px 0 0 0;
  }
  .bs-steps-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .bs-dock {
    grid-column: 1;
    grid-row: 2;
    align-content: center;
  }
  .bs-action-btn {
    min-width: 170px;
    padding: 8px 12px;
    font-size: 0.94rem;
    white-space: nowrap;
  }
  .bs-prompt-chip {
    padding: 8px 12px;
    font-size: 0.98rem;
    text-align: center;
  }
  .bs-stage-area {
    grid-column: 2;
    grid-row: 1 / span 2;
  }
}
`;

function renderMouthSvg(isGleaming = false) {
  return `
    <svg class="bs-scene-svg" viewBox="0 0 360 260" aria-hidden="true">
      <rect x="0" y="0" width="360" height="260" fill="#DDF6FF"/>
      <g stroke="#FFFFFF" stroke-width="2" opacity="0.65">
        <path d="M0 44H360M0 88H360M0 132H360M0 176H360M60 0V220M120 0V220M180 0V220M240 0V220M300 0V220"/>
      </g>
      <rect x="0" y="210" width="360" height="50" fill="#B2F2BB"/>
      <rect x="0" y="206" width="360" height="8" fill="#63E6BE"/>
      <!-- Bathroom Mirror Frame & Sunny Window Glow -->
      <rect x="34" y="16" width="292" height="226" rx="36" fill="#FFFFFF" stroke="#74C0FC" stroke-width="5"/>
      <rect x="44" y="26" width="272" height="206" rx="28" fill="#FFF4EC"/>
      <circle cx="52" cy="146" r="24" fill="#FFA8A8" opacity="0.45"/>
      <circle cx="308" cy="146" r="24" fill="#FFA8A8" opacity="0.45"/>
      <circle cx="105" cy="48" r="10" fill="#232042"/>
      <circle cx="101" cy="44" r="3.5" fill="#FFFFFF"/>
      <circle cx="255" cy="48" r="10" fill="#232042"/>
      <circle cx="251" cy="44" r="3.5" fill="#FFFFFF"/>

      <!-- Outer friendly lips -->
      <path d="M52 130 C52 72 308 72 308 130 C308 212 258 232 180 232 C102 232 52 212 52 130 Z" fill="#FF6B8B" stroke="#D6336C" stroke-width="5"/>
      <!-- Mouth interior -->
      <path d="M72 132 C72 88 288 88 288 132 C288 192 246 212 180 212 C114 212 72 192 72 132 Z" fill="#7D183C"/>
      <!-- Cute tongue -->
      <path d="M122 198 C134 170 226 170 238 198 C215 212 145 212 122 198 Z" fill="#FF8FA3"/>

      <!-- Top row of 6 chunky teeth -->
      <g fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2.5">
        <rect x="82" y="96" width="32" height="36" rx="10"/>
        <rect x="115" y="93" width="32" height="40" rx="10"/>
        <rect x="148" y="91" width="32" height="43" rx="10"/>
        <rect x="180" y="91" width="32" height="43" rx="10"/>
        <rect x="213" y="93" width="32" height="40" rx="10"/>
        <rect x="246" y="96" width="32" height="36" rx="10"/>
      </g>

      <!-- Bottom row of 6 chunky teeth -->
      <g fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2.5">
        <rect x="84" y="160" width="31" height="32" rx="10"/>
        <rect x="116" y="163" width="31" height="34" rx="10"/>
        <rect x="148" y="165" width="32" height="35" rx="10"/>
        <rect x="180" y="165" width="32" height="35" rx="10"/>
        <rect x="213" y="163" width="31" height="34" rx="10"/>
        <rect x="245" y="160" width="31" height="32" rx="10"/>
      </g>

      ${
        isGleaming
          ? `
        <g fill="#FFD43B">
          <polygon points="108,76 112,84 120,86 113,90 115,98 108,93 101,98 103,90 96,86 104,84"/>
          <polygon points="258,74 261,81 268,82 262,86 264,93 258,89 252,93 254,86 248,82 255,81"/>
          <polygon points="180,145 184,151 190,152 185,156 186,162 180,159 174,162 175,156 170,152 176,151"/>
        </g>
      `
          : ''
      }
    </svg>
  `;
}

function renderHandsSvg(isGleaming = false) {
  return `
    <svg class="bs-scene-svg" viewBox="0 0 360 260" aria-hidden="true">
      <rect x="0" y="0" width="360" height="260" fill="#DFF5FF"/>
      <g stroke="#FFFFFF" stroke-width="2" opacity="0.6">
        <path d="M0 44H360M0 88H360M0 132H360M0 176H360M60 0V220M120 0V220M180 0V220M240 0V220M300 0V220"/>
      </g>
      <!-- Cozy Sink Faucet & Basin -->
      <path d="M156 0 V24 Q156 40 176 40 H184 Q196 40 196 26" fill="none" stroke="#94A3B8" stroke-width="12" stroke-linecap="round"/>
      <circle cx="180" cy="14" r="9" fill="#38BDF8"/>
      <ellipse cx="180" cy="215" rx="146" ry="38" fill="#FFFFFF" stroke="#74C0FC" stroke-width="5"/>
      <ellipse cx="180" cy="212" rx="122" ry="26" fill="#C5F6FA"/>
      <circle cx="180" cy="128" r="102" fill="#E6FCF5" opacity="0.65"/>

      <!-- Left cartoon hand -->
      <g fill="#FFD8BE" stroke="#E5A984" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="44" y="64" width="22" height="58" rx="11" transform="rotate(-14 55 93)"/>
        <rect x="68" y="42" width="23" height="68" rx="11.5" transform="rotate(-6 79 76)"/>
        <rect x="94" y="36" width="23" height="72" rx="11.5"/>
        <rect x="119" y="48" width="22" height="64" rx="11" transform="rotate(7 130 80)"/>
        <rect x="134" y="108" width="44" height="23" rx="11.5" transform="rotate(-24 148 120)"/>
        <path d="M52 108 C48 164 66 202 104 202 C138 202 154 170 152 122 C152 102 132 94 102 94 C72 94 54 98 52 108 Z"/>
      </g>

      <!-- Right cartoon hand -->
      <g fill="#FFD8BE" stroke="#E5A984" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="294" y="64" width="22" height="58" rx="11" transform="rotate(14 305 93)"/>
        <rect x="269" y="42" width="23" height="68" rx="11.5" transform="rotate(6 281 76)"/>
        <rect x="243" y="36" width="23" height="72" rx="11.5"/>
        <rect x="219" y="48" width="22" height="64" rx="11" transform="rotate(-7 230 80)"/>
        <rect x="182" y="108" width="44" height="23" rx="11.5" transform="rotate(24 212 120)"/>
        <path d="M308 108 C312 164 294 202 256 202 C222 202 206 170 208 122 C208 102 228 94 258 94 C288 94 306 98 308 108 Z"/>
      </g>

      ${
        isGleaming
          ? `
        <g fill="#FFD43B">
          <polygon points="104,132 108,140 116,141 110,146 112,154 104,150 96,154 98,146 92,141 100,140"/>
          <polygon points="256,132 260,140 268,141 262,146 264,154 256,150 248,154 250,146 244,141 252,140"/>
          <polygon points="180,58 184,67 193,68 186,74 188,83 180,78 172,83 174,74 167,68 176,67"/>
        </g>
      `
          : ''
      }
    </svg>
  `;
}

function renderSpotSvg(spot) {
  if (spot.kind === 'crumb') {
    return `
      <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true">
        <polygon points="20,4 31,9 36,21 29,33 17,36 7,28 5,15 13,6" fill="${spot.color}" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="15" cy="17" r="2.5" fill="#FFFFFF"/>
        <circle cx="25" cy="18" r="2.5" fill="#FFFFFF"/>
        <circle cx="15" cy="17" r="1.2" fill="#232042"/>
        <circle cx="25" cy="18" r="1.2" fill="#232042"/>
        <path d="M16 25 Q20 22 24 25" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true">
      <path d="M18 5 C28 5 35 12 34 21 C33 31 26 36 16 34 C8 32 4 24 7 15 C9 9 13 5 18 5 Z" fill="${spot.color}" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="15" cy="18" r="2.6" fill="#FFFFFF"/>
      <circle cx="24" cy="18" r="2.6" fill="#FFFFFF"/>
      <circle cx="15" cy="18" r="1.2" fill="#232042"/>
      <circle cx="24" cy="18" r="1.2" fill="#232042"/>
      <circle cx="20" cy="25" r="2.2" fill="#232042"/>
    </svg>
  `;
}

function renderSmudgeSvg(color) {
  return `
    <svg viewBox="0 0 44 44" width="100%" height="100%" aria-hidden="true">
      <path d="M19 6 C28 4 36 10 37 19 C39 28 32 37 22 38 C12 38 6 30 7 20 C8 12 12 7 19 6 Z" fill="${color}" opacity="0.88"/>
      <circle cx="10" cy="10" r="3.5" fill="${color}" opacity="0.75"/>
      <circle cx="35" cy="31" r="3" fill="${color}" opacity="0.75"/>
    </svg>
  `;
}

function renderToothbrushSvg() {
  return `
    <svg viewBox="0 0 110 46" width="100%" height="100%" aria-hidden="true">
      <rect x="34" y="21" width="70" height="13" rx="6.5" fill="#29B6FF" stroke="#0E8FD6" stroke-width="2.5"/>
      <rect x="6" y="19" width="32" height="16" rx="6" fill="#FFFFFF" stroke="#0CA678" stroke-width="2.5"/>
      <rect x="8" y="6" width="26" height="14" rx="4" fill="#E6FCF5" stroke="#20C997" stroke-width="2"/>
      <line x1="14" y1="6" x2="14" y2="20" stroke="#0CA678" stroke-width="2"/>
      <line x1="21" y1="6" x2="21" y2="20" stroke="#0CA678" stroke-width="2"/>
      <line x1="28" y1="6" x2="28" y2="20" stroke="#0CA678" stroke-width="2"/>
      <path d="M9 9 Q15 3 22 8 Q28 4 33 9" fill="#63E6BE" opacity="0.85"/>
    </svg>
  `;
}

function renderSparkleSvg() {
  return `
    <svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true">
      <polygon points="16,2 20,12 30,16 20,20 16,30 12,20 2,16 12,12" fill="#FFD43B" stroke="#F08C00" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>
  `;
}

export function mountGame(container, ctx) {
  const { el, randInt, clamp, confetti } = ctx.utils;
  const getStageRect = ctx.utils.getStageRect || ((n) => n.getBoundingClientRect());
  const toStagePointer = ctx.utils.toStagePointer || ((x, y) => ({ x, y }));
  const timers = new Set();
  const intervals = new Set();
  const cleanups = [];
  let unmounted = false;

  function addTimer(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!unmounted) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function addInterval(fn, ms) {
    const id = setInterval(() => {
      if (!unmounted) fn();
    }, ms);
    intervals.add(id);
    return id;
  }

  const root = el('div', { className: 'bs-root' });
  const styleEl = el('style', {}, STYLES);

  const stepPills = [
    el('div', { className: 'bs-step-pill' }, '1. Brush'),
    el('div', { className: 'bs-step-pill' }, '2. Rinse'),
    el('div', { className: 'bs-step-pill' }, '3. Wash Hands'),
  ];
  const meterFillEl = el('div', { className: 'bs-meter-fill' });
  const meterLabelEl = el('span', { className: 'bs-meter-label' }, '0 / 7');
  const topPanel = el(
    'div',
    { className: 'bs-top-panel' },
    el('div', { className: 'bs-steps-row' }, ...stepPills),
    el(
      'div',
      { className: 'bs-meter-row' },
      el('div', { className: 'bs-meter-track' }, meterFillEl),
      meterLabelEl
    )
  );

  const stageAreaEl = el('div', { className: 'bs-stage-area' });
  const dockEl = el('div', { className: 'bs-dock' });
  const layoutEl = el('div', { className: 'bs-layout' }, topPanel, stageAreaEl, dockEl);

  root.append(styleEl, layoutEl);
  container.innerHTML = '';
  container.appendChild(root);

  let stepCleanup = null;
  let lastBubbleSoundAt = 0;
  let lastSplashSoundAt = 0;

  function playThrottledBubble() {
    const now = Date.now();
    if (now - lastBubbleSoundAt >= 135) {
      lastBubbleSoundAt = now;
      ctx.audio.play('bubble');
    }
  }

  function playThrottledSplash() {
    const now = Date.now();
    if (now - lastSplashSoundAt >= 200) {
      lastSplashSoundAt = now;
      ctx.audio.play('splash');
    }
  }

  function updateStepPills(activeIdx) {
    stepPills.forEach((pill, i) => {
      pill.classList.toggle('active', i === activeIdx);
      pill.classList.toggle('done', i < activeIdx);
    });
  }

  function updateMeter(pct, label) {
    meterFillEl.style.width = `${clamp(pct, 0, 100)}%`;
    meterLabelEl.textContent = label;
  }

  function clearStep() {
    if (stepCleanup) {
      try {
        stepCleanup();
      } catch {
        // Ignore cleanup errors
      }
      stepCleanup = null;
    }
    stageAreaEl.innerHTML = '';
    dockEl.innerHTML = '';
  }

  function spawnSparkle(layer, xPct, yPct) {
    const star = el('div', {
      className: 'bs-sparkle-star',
      style: { left: `${xPct}%`, top: `${yPct}%` },
    });
    star.innerHTML = renderSparkleSvg();
    layer.appendChild(star);
    addTimer(() => star.remove(), 700);
  }

  function spawnWaterDrops(layer, count = 4) {
    for (let i = 0; i < count; i += 1) {
      const drop = el('div', {
        className: 'bs-water-drop',
        style: {
          left: `${randInt(20, 80)}%`,
          top: `${randInt(16, 56)}%`,
        },
      });
      layer.appendChild(drop);
      addTimer(() => drop.remove(), 560);
    }
  }

  // Persist foam count visually between Step 1 and Step 2
  let carriedFoamCoords = [];

  // STEP 1: BRUSH TEETH
  function startBrushStep() {
    clearStep();
    updateStepPills(0);
    updateMeter(0, '0 / 7 clean');
    ctx.setHud({
      title: GAME_META.title,
      hintText: 'Scrub the sugar spots off the teeth!',
      progressCurrent: 0,
      progressTotal: 3,
      speakText: 'Brush your teeth! Scrub all the sugar spots clean!',
    });
    ctx.audio.speak('Brush your teeth!');
    ctx.learnWord('toothbrush', 'habits', false);

    const sceneBox = el('div', { className: 'bs-scene-box' });
    sceneBox.innerHTML = renderMouthSvg(false);

    const foamLayer = el('div', { className: 'bs-overlay-layer' });
    const spotsLayer = el('div', { className: 'bs-overlay-layer' });
    const fxLayer = el('div', { className: 'bs-overlay-layer' });

    const brushEl = el('div', {
      className: 'bs-toothbrush idle',
      style: { left: '76%', top: '52%' },
    });
    brushEl.innerHTML = renderToothbrushSvg();

    sceneBox.append(foamLayer, spotsLayer, fxLayer, brushEl);
    stageAreaEl.appendChild(sceneBox);

    dockEl.appendChild(
      el('div', { className: 'bs-prompt-chip' }, '🪥 Drag or tap over the teeth to brush!')
    );

    const spots = SUGAR_SPOTS.map((cfg) => {
      const node = el('div', {
        className: 'bs-spot',
        style: { left: `${cfg.x}%`, top: `${cfg.y}%` },
      });
      node.innerHTML = renderSpotSvg(cfg);
      spotsLayer.appendChild(node);
      return { ...cfg, hp: 100, cleaned: false, el: node };
    });

    carriedFoamCoords = [];
    const foamNodes = [];
    let cleanedCount = 0;
    let spokeFoam = false;
    let isBrushing = false;
    let activePointerId = null;
    let lastPt = null;
    let lastFoamAt = 0;
    let stepDone = false;

    function addFoamAt(xPct, yPct) {
      if (xPct < 18 || xPct > 82 || yPct < 24 || yPct > 78) return;
      const now = Date.now();
      if (now - lastFoamAt < 65) return;
      lastFoamAt = now;

      const fx = clamp(xPct + randInt(-5, 5), 22, 78);
      const fy = clamp(yPct + randInt(-5, 5), 28, 72);
      const size = randInt(16, 26);

      const bubble = el('div', {
        className: 'bs-foam-bubble',
        style: { left: `${fx}%`, top: `${fy}%`, width: `${size}px`, height: `${size}px` },
      });
      foamLayer.appendChild(bubble);
      foamNodes.push({ el: bubble, x: fx, y: fy, size });
      if (foamNodes.length > 26) {
        const old = foamNodes.shift();
        old.el.remove();
      }
    }

    function applyScrub(clientX, clientY, isTap) {
      if (stepDone || unmounted) return;
      const rect = getStageRect(sceneBox);
      if (!rect.width || !rect.height) return;

      const pt = toStagePointer(clientX, clientY);
      const xPct = clamp(((pt.x - rect.left) / rect.width) * 100, 4, 96);
      const yPct = clamp(((pt.y - rect.top) / rect.height) * 100, 6, 94);

      brushEl.style.left = `${xPct}%`;
      brushEl.style.top = `${yPct}%`;

      let moveDist = 14;
      if (!isTap && lastPt) {
        moveDist = Math.hypot(xPct - lastPt.x, yPct - lastPt.y);
      }
      lastPt = { x: xPct, y: yPct };

      playThrottledBubble();
      addFoamAt(xPct, yPct);

      const power = isTap ? 55 : clamp(moveDist * 3.8, 12, 42);
      let newlyCleaned = false;

      spots.forEach((spot) => {
        if (spot.cleaned) return;
        const d = Math.hypot(xPct - spot.x, yPct - spot.y);
        if (d <= 15) {
          spot.hp = Math.max(0, spot.hp - power);
          const ratio = spot.hp / 100;
          spot.el.style.opacity = String(0.2 + ratio * 0.8);
          spot.el.style.transform = `translate(-50%, -50%) scale(${0.35 + ratio * 0.65})`;

          if (spot.hp <= 0) {
            spot.cleaned = true;
            spot.el.remove();
            cleanedCount += 1;
            newlyCleaned = true;
            ctx.audio.play('star');
            spawnSparkle(fxLayer, spot.x, spot.y);
          }
        }
      });

      if (newlyCleaned) {
        updateMeter((cleanedCount / spots.length) * 100, `${cleanedCount} / ${spots.length} clean`);
        if (cleanedCount >= 3 && !spokeFoam) {
          spokeFoam = true;
          ctx.audio.speak('Minty foam!');
          ctx.learnWord('foam', 'habits', true);
        }
        if (cleanedCount >= spots.length && !stepDone) {
          stepDone = true;
          isBrushing = false;
          brushEl.classList.remove('scrubbing');
          // Ensure plenty of foam bubbles carry into the Rinse step
          while (foamNodes.length < 14) {
            const fx = randInt(24, 76);
            const fy = randInt(32, 68);
            const size = randInt(18, 28);
            const bubble = el('div', {
              className: 'bs-foam-bubble',
              style: { left: `${fx}%`, top: `${fy}%`, width: `${size}px`, height: `${size}px` },
            });
            foamLayer.appendChild(bubble);
            foamNodes.push({ el: bubble, x: fx, y: fy, size });
          }
          carriedFoamCoords = foamNodes.map((f) => ({ x: f.x, y: f.y, size: f.size }));

          ctx.audio.play('success');
          ctx.setHud({
            title: GAME_META.title,
            hintText: 'Awesome brushing! Ready to rinse!',
            progressCurrent: 1,
            progressTotal: 3,
          });
          addTimer(startRinseStep, 780);
        }
      }
    }

    function onPointerDown(e) {
      if (stepDone || unmounted) return;
      ctx.audio.unlock();
      isBrushing = true;
      activePointerId = e.pointerId;
      lastPt = null;
      brushEl.classList.remove('idle');
      brushEl.classList.add('scrubbing');
      if (sceneBox.setPointerCapture) {
        try {
          sceneBox.setPointerCapture(e.pointerId);
        } catch {
          // Ignore pointer capture errors
        }
      }
      applyScrub(e.clientX, e.clientY, true);
    }

    function onPointerMove(e) {
      if (!isBrushing || e.pointerId !== activePointerId) return;
      applyScrub(e.clientX, e.clientY, false);
    }

    function onPointerUp(e) {
      if (e.pointerId !== activePointerId) return;
      isBrushing = false;
      activePointerId = null;
      lastPt = null;
      brushEl.classList.remove('scrubbing');
    }

    sceneBox.addEventListener('pointerdown', onPointerDown);
    sceneBox.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    stepCleanup = () => {
      sceneBox.removeEventListener('pointerdown', onPointerDown);
      sceneBox.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }

  // STEP 2: RINSE & SPARKLE
  function startRinseStep() {
    clearStep();
    updateStepPills(1);
    updateMeter(0, '0% rinsed');
    ctx.setHud({
      title: GAME_META.title,
      hintText: 'Tap or hold the Water Cup to rinse!',
      progressCurrent: 1,
      progressTotal: 3,
      speakText: 'Time to rinse! Hold the water cup!',
    });
    ctx.audio.speak('Rinse and sparkle!');
    ctx.learnWord('water', 'habits', true);

    const sceneBox = el('div', { className: 'bs-scene-box' });
    const mouthHost = el('div', { className: 'bs-overlay-layer' });
    mouthHost.innerHTML = renderMouthSvg(false);

    const foamLayer = el('div', { className: 'bs-overlay-layer' });
    const fxLayer = el('div', { className: 'bs-overlay-layer' });
    sceneBox.append(mouthHost, foamLayer, fxLayer);
    stageAreaEl.appendChild(sceneBox);

    const initialBubbles =
      carriedFoamCoords.length >= 12
        ? carriedFoamCoords
        : Array.from({ length: 16 }, () => ({
            x: randInt(24, 76),
            y: randInt(32, 68),
            size: randInt(18, 28),
          }));

    const foamEls = initialBubbles.map((b) => {
      const node = el('div', {
        className: 'bs-foam-bubble',
        style: { left: `${b.x}%`, top: `${b.y}%`, width: `${b.size}px`, height: `${b.size}px` },
      });
      foamLayer.appendChild(node);
      return { ...b, el: node, gone: false };
    });

    const waterBtn = el(
      'button',
      {
        type: 'button',
        className: 'bs-action-btn water pulse',
        ariaLabel: 'Hold or tap water cup to rinse teeth',
      },
      '🥤 Hold or Tap Water!'
    );
    dockEl.appendChild(waterBtn);

    let rinsePct = 0;
    let isHolding = false;
    let stepDone = false;

    function advanceRinse(amount) {
      if (stepDone || unmounted) return;
      rinsePct = clamp(rinsePct + amount, 0, 100);
      updateMeter(rinsePct, `${Math.round(rinsePct)}% rinsed`);
      playThrottledSplash();
      spawnWaterDrops(fxLayer, 3);

      const keepCount = Math.ceil(foamEls.length * (1 - rinsePct / 100));
      let removedThisTick = 0;
      for (let i = foamEls.length - 1; i >= keepCount; i -= 1) {
        const f = foamEls[i];
        if (!f.gone) {
          f.gone = true;
          f.el.style.opacity = '0';
          f.el.style.transform = 'translate(-50%, -50%) scale(0.2)';
          if (removedThisTick < 2) {
            spawnSparkle(fxLayer, f.x, f.y);
            removedThisTick += 1;
          }
        }
      }

      if (rinsePct >= 100 && !stepDone) {
        stepDone = true;
        isHolding = false;
        waterBtn.classList.remove('holding', 'pulse');
        waterBtn.disabled = true;
        mouthHost.innerHTML = renderMouthSvg(true);
        foamLayer.innerHTML = '';

        ctx.audio.play('success');
        ctx.audio.speak('So clean!');
        ctx.learnWord('sparkle', 'habits', true);
        confetti(14);
        ctx.setHud({
          title: GAME_META.title,
          hintText: 'Sparkling clean smile!',
          progressCurrent: 2,
          progressTotal: 3,
        });
        addTimer(startWashHandsStep, 1000);
      }
    }

    const holdInterval = addInterval(() => {
      if (isHolding && !stepDone) {
        advanceRinse(4.5);
      }
    }, 65);

    function startHold(e) {
      if (stepDone || unmounted) return;
      e.preventDefault();
      ctx.audio.unlock();
      isHolding = true;
      waterBtn.classList.add('holding');
      advanceRinse(18);
    }

    function stopHold() {
      isHolding = false;
      waterBtn.classList.remove('holding');
    }

    function onSceneTap(e) {
      if (stepDone || unmounted) return;
      ctx.audio.unlock();
      advanceRinse(20);
      const rect = getStageRect(sceneBox);
      if (rect.width && rect.height) {
        const pt = toStagePointer(e.clientX, e.clientY);
        const xPct = clamp(((pt.x - rect.left) / rect.width) * 100, 10, 90);
        const yPct = clamp(((pt.y - rect.top) / rect.height) * 100, 10, 90);
        spawnSparkle(fxLayer, xPct, yPct);
      }
    }

    function onWaterKeyboardClick(e) {
      if (e.detail === 0 && !stepDone && !unmounted) {
        ctx.audio.unlock();
        advanceRinse(20);
      }
    }

    waterBtn.addEventListener('pointerdown', startHold);
    waterBtn.addEventListener('click', onWaterKeyboardClick);
    window.addEventListener('pointerup', stopHold);
    window.addEventListener('pointercancel', stopHold);
    sceneBox.addEventListener('pointerdown', onSceneTap);

    stepCleanup = () => {
      clearInterval(holdInterval);
      intervals.delete(holdInterval);
      waterBtn.removeEventListener('pointerdown', startHold);
      waterBtn.removeEventListener('click', onWaterKeyboardClick);
      window.removeEventListener('pointerup', stopHold);
      window.removeEventListener('pointercancel', stopHold);
      sceneBox.removeEventListener('pointerdown', onSceneTap);
    };
  }

  // STEP 3: WASH HANDS
  function startWashHandsStep() {
    clearStep();
    updateStepPills(2);
    updateMeter(0, 'Tap Soap!');
    ctx.setHud({
      title: GAME_META.title,
      hintText: 'Tap the Soap Pump, then scrub & rinse!',
      progressCurrent: 2,
      progressTotal: 3,
      speakText: 'Wash your hands! Tap the soap pump!',
    });
    ctx.audio.speak('Wash your hands!');

    const sceneBox = el('div', { className: 'bs-scene-box' });
    const handsHost = el('div', { className: 'bs-overlay-layer' });
    handsHost.innerHTML = renderHandsSvg(false);

    const smudgeLayer = el('div', { className: 'bs-overlay-layer' });
    const bubbleLayer = el('div', { className: 'bs-overlay-layer' });
    const fxLayer = el('div', { className: 'bs-overlay-layer' });

    const spongeCursor = el('div', {
      className: 'bs-sponge-cursor',
      style: { display: 'none' },
    });
    spongeCursor.innerHTML = `
      <svg viewBox="0 0 60 60" aria-hidden="true">
        <circle cx="24" cy="30" r="14" fill="rgba(255,255,255,0.88)" stroke="#63E6BE" stroke-width="2.5"/>
        <circle cx="38" cy="24" r="11" fill="rgba(255,212,59,0.75)" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="34" cy="38" r="10" fill="rgba(116,192,252,0.8)" stroke="#FFFFFF" stroke-width="2"/>
      </svg>
    `;

    sceneBox.append(handsHost, smudgeLayer, bubbleLayer, fxLayer, spongeCursor);
    stageAreaEl.appendChild(sceneBox);

    const smudges = HAND_SMUDGES.map((cfg) => {
      const node = el('div', {
        className: 'bs-spot',
        style: { left: `${cfg.x}%`, top: `${cfg.y}%`, width: '13%' },
      });
      node.innerHTML = renderSmudgeSvg(cfg.color);
      smudgeLayer.appendChild(node);
      return { ...cfg, hp: 100, cleaned: false, el: node };
    });

    const soapBtn = el(
      'button',
      {
        type: 'button',
        className: 'bs-action-btn soap pulse',
        ariaLabel: 'Tap soap dispenser',
      },
      '🧴 Tap Soap!'
    );

    const rinseBtn = el(
      'button',
      {
        type: 'button',
        className: 'bs-action-btn water',
        style: { display: 'none' },
        ariaLabel: 'Hold or tap water to rinse hands',
      },
      '💧 Rinse Clean!'
    );

    const scrubHint = el(
      'div',
      { className: 'bs-prompt-chip', style: { display: 'none' } },
      '🫧 Rub across hands to scrub!'
    );

    dockEl.append(soapBtn, scrubHint, rinseBtn);

    let handPhase = 'soap'; // 'soap' -> 'scrub' -> 'rinse' -> 'done'
    let cleanedCount = 0;
    let rinsePct = 0;
    let isScrubbing = false;
    let isHoldingRinse = false;
    let activePointerId = null;
    let lastPt = null;
    let lastRainbowAt = 0;
    const rainbowBubbles = [];

    function spawnRainbowBubble(xPct, yPct) {
      const color = RAINBOW_BUBBLE_COLORS[randInt(0, RAINBOW_BUBBLE_COLORS.length - 1)];
      const size = randInt(18, 30);
      const bEl = el('div', {
        className: 'bs-rainbow-bubble',
        style: {
          left: `${xPct}%`,
          top: `${yPct}%`,
          width: `${size}px`,
          height: `${size}px`,
          background: color,
        },
      });
      bubbleLayer.appendChild(bEl);
      rainbowBubbles.push({ el: bEl, x: xPct, y: yPct, popped: false });
      if (rainbowBubbles.length > 28) {
        const old = rainbowBubbles.shift();
        old.el.remove();
      }
    }

    function latherSoap() {
      ctx.audio.unlock();
      ctx.audio.play('pop');
      playThrottledBubble();

      const targets = [
        [26, 44], [30, 56], [22, 58], [36, 48],
        [72, 44], [70, 56], [78, 58], [64, 48],
      ];
      targets.forEach(([tx, ty]) => {
        spawnRainbowBubble(tx + randInt(-4, 4), ty + randInt(-4, 4));
      });

      if (handPhase === 'soap') {
        handPhase = 'scrub';
        soapBtn.classList.remove('pulse');
        soapBtn.style.display = 'none';
        scrubHint.style.display = 'inline-flex';
        updateMeter(12, `0 / ${smudges.length} clean`);
        ctx.setHud({
          title: GAME_META.title,
          hintText: 'Rub across the hands to scrub!',
          progressCurrent: 2,
          progressTotal: 3,
          speakText: 'Rub your hands to scrub away the mud!',
        });
        ctx.audio.speak('Rub your hands!');
        ctx.learnWord('soap', 'habits', true);
      }
    }

    function scrubHands(clientX, clientY, isTap) {
      if (handPhase !== 'scrub' || unmounted) return;
      const rect = getStageRect(sceneBox);
      if (!rect.width || !rect.height) return;

      const pt = toStagePointer(clientX, clientY);
      const xPct = clamp(((pt.x - rect.left) / rect.width) * 100, 4, 96);
      const yPct = clamp(((pt.y - rect.top) / rect.height) * 100, 6, 94);

      spongeCursor.style.display = 'block';
      spongeCursor.style.left = `${xPct}%`;
      spongeCursor.style.top = `${yPct}%`;

      let moveDist = 14;
      if (!isTap && lastPt) {
        moveDist = Math.hypot(xPct - lastPt.x, yPct - lastPt.y);
      }
      lastPt = { x: xPct, y: yPct };

      playThrottledBubble();

      const now = Date.now();
      if (now - lastRainbowAt >= 70) {
        lastRainbowAt = now;
        spawnRainbowBubble(clamp(xPct + randInt(-5, 5), 10, 90), clamp(yPct + randInt(-5, 5), 12, 86));
      }

      // Pop nearby rainbow bubbles interactively
      rainbowBubbles.forEach((b) => {
        if (!b.popped && Math.hypot(xPct - b.x, yPct - b.y) <= 10) {
          b.popped = true;
          b.el.style.transform = 'translate(-50%, -50%) scale(1.3)';
          b.el.style.opacity = '0';
        }
      });

      const power = isTap ? 55 : clamp(moveDist * 3.8, 12, 42);
      let newlyCleaned = false;

      smudges.forEach((smudge) => {
        if (smudge.cleaned) return;
        if (Math.hypot(xPct - smudge.x, yPct - smudge.y) <= 16) {
          smudge.hp = Math.max(0, smudge.hp - power);
          const ratio = smudge.hp / 100;
          smudge.el.style.opacity = String(0.2 + ratio * 0.8);
          smudge.el.style.transform = `translate(-50%, -50%) scale(${0.35 + ratio * 0.65})`;
          if (smudge.hp <= 0) {
            smudge.cleaned = true;
            smudge.el.remove();
            cleanedCount += 1;
            newlyCleaned = true;
            ctx.audio.play('star');
            spawnSparkle(fxLayer, smudge.x, smudge.y);
          }
        }
      });

      if (newlyCleaned) {
        const pct = 12 + (cleanedCount / smudges.length) * 58;
        updateMeter(pct, `${cleanedCount} / ${smudges.length} clean`);

        if (cleanedCount >= smudges.length) {
          handPhase = 'rinse';
          isScrubbing = false;
          spongeCursor.style.display = 'none';
          scrubHint.style.display = 'none';
          rinseBtn.style.display = 'inline-flex';
          rinseBtn.classList.add('pulse');
          // Top up playful bubbles to rinse off
          for (let i = 0; i < 6; i += 1) {
            spawnRainbowBubble(randInt(18, 36), randInt(32, 66));
            spawnRainbowBubble(randInt(64, 82), randInt(32, 66));
          }
          ctx.setHud({
            title: GAME_META.title,
            hintText: 'Hold or tap Rinse Clean!',
            progressCurrent: 2,
            progressTotal: 3,
            speakText: 'Now rinse your hands with water!',
          });
          ctx.audio.play('ding');
          ctx.audio.speak('Now rinse your hands!');
          ctx.learnWord('hands', 'habits', true);
        }
      }
    }

    function advanceHandRinse(amount) {
      if (handPhase !== 'rinse' || unmounted) return;
      rinsePct = clamp(rinsePct + amount, 0, 100);
      updateMeter(70 + rinsePct * 0.3, `${Math.round(rinsePct)}% rinsed`);
      playThrottledSplash();
      spawnWaterDrops(fxLayer, 3);

      const keep = Math.ceil(rainbowBubbles.length * (1 - rinsePct / 100));
      for (let i = rainbowBubbles.length - 1; i >= keep; i -= 1) {
        const b = rainbowBubbles[i];
        if (!b.popped) {
          b.popped = true;
          b.el.style.opacity = '0';
          b.el.style.transform = 'translate(-50%, -50%) scale(0.2)';
        }
      }

      if (rinsePct >= 100 && handPhase !== 'done') {
        handPhase = 'done';
        isHoldingRinse = false;
        rinseBtn.classList.remove('holding', 'pulse');
        rinseBtn.disabled = true;
        bubbleLayer.innerHTML = '';
        handsHost.innerHTML = renderHandsSvg(true);

        ctx.audio.play('success');
        ctx.audio.speak('So clean!');
        ctx.learnWord('clean', 'habits', true);
        confetti(22);
        ctx.setHud({
          title: GAME_META.title,
          hintText: 'Squeaky clean hands!',
          progressCurrent: 3,
          progressTotal: 3,
        });

        addTimer(() => {
          ctx.completeRound({
            stars: 3,
            score: 300,
            words: ['toothbrush', 'foam', 'water', 'soap', 'hands', 'clean'],
            summary: 'Sparkling teeth and squeaky-clean hands!',
          });
        }, 950);
      }
    }

    const rinseInterval = addInterval(() => {
      if (isHoldingRinse && handPhase === 'rinse') {
        advanceHandRinse(5.5);
      }
    }, 65);

    function onSoapTap() {
      latherSoap();
    }

    function onSceneDown(e) {
      if (unmounted) return;
      ctx.audio.unlock();
      if (handPhase === 'soap') {
        // Kid tapped the hands directly before Soap — guide them gently with pulse + lather!
        latherSoap();
        return;
      }
      if (handPhase === 'scrub') {
        isScrubbing = true;
        activePointerId = e.pointerId;
        lastPt = null;
        if (sceneBox.setPointerCapture) {
          try {
            sceneBox.setPointerCapture(e.pointerId);
          } catch {
            // Ignore pointer capture errors
          }
        }
        scrubHands(e.clientX, e.clientY, true);
      } else if (handPhase === 'rinse') {
        advanceHandRinse(20);
      }
    }

    function onSceneMove(e) {
      if (!isScrubbing || e.pointerId !== activePointerId) return;
      scrubHands(e.clientX, e.clientY, false);
    }

    function onSceneUp(e) {
      if (e.pointerId !== activePointerId) return;
      isScrubbing = false;
      activePointerId = null;
      lastPt = null;
      spongeCursor.style.display = 'none';
    }

    function onRinseDown(e) {
      if (handPhase !== 'rinse' || unmounted) return;
      e.preventDefault();
      ctx.audio.unlock();
      isHoldingRinse = true;
      rinseBtn.classList.add('holding');
      advanceHandRinse(20);
    }

    function onRinseStop() {
      isHoldingRinse = false;
      rinseBtn.classList.remove('holding');
    }

    function onRinseKeyboardClick(e) {
      if (e.detail === 0 && handPhase === 'rinse' && !unmounted) {
        ctx.audio.unlock();
        advanceHandRinse(20);
      }
    }

    soapBtn.addEventListener('click', onSoapTap);
    sceneBox.addEventListener('pointerdown', onSceneDown);
    sceneBox.addEventListener('pointermove', onSceneMove);
    window.addEventListener('pointerup', onSceneUp);
    window.addEventListener('pointercancel', onSceneUp);
    rinseBtn.addEventListener('pointerdown', onRinseDown);
    rinseBtn.addEventListener('click', onRinseKeyboardClick);
    window.addEventListener('pointerup', onRinseStop);
    window.addEventListener('pointercancel', onRinseStop);

    stepCleanup = () => {
      clearInterval(rinseInterval);
      intervals.delete(rinseInterval);
      soapBtn.removeEventListener('click', onSoapTap);
      sceneBox.removeEventListener('pointerdown', onSceneDown);
      sceneBox.removeEventListener('pointermove', onSceneMove);
      window.removeEventListener('pointerup', onSceneUp);
      window.removeEventListener('pointercancel', onSceneUp);
      rinseBtn.removeEventListener('pointerdown', onRinseDown);
      rinseBtn.removeEventListener('click', onRinseKeyboardClick);
      window.removeEventListener('pointerup', onRinseStop);
      window.removeEventListener('pointercancel', onRinseStop);
    };
  }

  startBrushStep();

  return {
    unmount() {
      unmounted = true;
      if (stepCleanup) {
        try {
          stepCleanup();
        } catch {
          // Ignore cleanup errors
        }
      }
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
      intervals.forEach((id) => clearInterval(id));
      intervals.clear();
      cleanups.forEach((fn) => fn());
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
