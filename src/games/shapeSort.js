// Shape & Color Sort: four short puzzles that alternate color-bin sorting and shape silhouettes.

const TOTAL_STAGES = 4;

const COLORS = {
  red: { fill: '#FF6B6B', dark: '#D94848', soft: '#FFE3E3' },
  blue: { fill: '#29B6FF', dark: '#0E8FD6', soft: '#DFF3FF' },
  yellow: { fill: '#FFD43B', dark: '#F08C00', soft: '#FFF6D1' },
  green: { fill: '#40C057', dark: '#2B8A3E', soft: '#DDF7E1' },
  purple: { fill: '#9775FA', dark: '#6741D9', soft: '#EBE3FF' },
};

// All art uses a 100 x 100 viewBox.
const TOYS = [
  {
    color: 'red',
    noun: 'apple',
    art: `<path d="M50 30 Q34 18 20 30 Q8 44 16 66 Q26 92 42 88 Q50 85 58 88 Q74 92 84 66 Q92 44 80 30 Q66 18 50 30 Z" fill="#FF5C5C" stroke="#C93A3A" stroke-width="4"/>
      <path d="M50 30 Q49 18 56 10" fill="none" stroke="#8A5A2B" stroke-width="6" stroke-linecap="round"/><path d="M57 20 Q68 6 82 13 Q74 27 57 20 Z" fill="#51CF66"/>
      <path d="M25 46 Q26 37 34 34" fill="none" stroke="#FFC9C9" stroke-width="6" stroke-linecap="round"/>`,
  },
  {
    color: 'red',
    noun: 'car',
    art: `<path d="M26 46 L36 26 Q38 22 43 22 H62 Q67 22 70 26 L80 46 Z" fill="#FF8787" stroke="#C93A3A" stroke-width="4" stroke-linejoin="round"/>
      <path d="M37 44 L43 30 H50 V44 Z M56 44 V30 H63 L70 44 Z" fill="#E7F5FF"/>
      <rect x="8" y="44" width="84" height="30" rx="13" fill="#FF5C5C" stroke="#C93A3A" stroke-width="4"/>
      <circle cx="29" cy="75" r="12" fill="#2D2246"/><circle cx="29" cy="75" r="5" fill="#fff"/><circle cx="71" cy="75" r="12" fill="#2D2246"/><circle cx="71" cy="75" r="5" fill="#fff"/><circle cx="84" cy="56" r="4" fill="#FFE066"/>`,
  },
  {
    color: 'blue',
    noun: 'star',
    art: `<path d="M50 9 L62 36 L92 39 L70 59 L76 89 L50 74 L24 89 L30 59 L8 39 L38 36 Z" fill="#29B6FF" stroke="#0E7FC0" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="42" cy="51" r="4" fill="#173B57"/><circle cx="58" cy="51" r="4" fill="#173B57"/><path d="M43 60 Q50 67 57 60" fill="none" stroke="#173B57" stroke-width="3.5" stroke-linecap="round"/>`,
  },
  {
    color: 'blue',
    noun: 'fish',
    art: `<path d="M68 50 L93 28 Q88 50 93 72 Z" fill="#1C9AE0" stroke="#0E7FC0" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="42" cy="50" rx="35" ry="27" fill="#4DC4FF" stroke="#0E7FC0" stroke-width="4"/><path d="M48 32 Q60 50 48 68" fill="none" stroke="#DFF3FF" stroke-width="5" stroke-linecap="round"/>
      <circle cx="27" cy="44" r="6.5" fill="#fff"/><circle cx="26" cy="45" r="3.5" fill="#173B57"/><path d="M17 58 Q23 63 29 59" fill="none" stroke="#173B57" stroke-width="3" stroke-linecap="round"/>`,
  },
  {
    color: 'yellow',
    noun: 'duck',
    art: `<path d="M14 56 Q24 62 36 54 H56 Q88 50 90 40 Q96 84 58 88 H42 Q14 86 14 56 Z" fill="#FFD43B" stroke="#E09A00" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="38" cy="36" r="22" fill="#FFD43B" stroke="#E09A00" stroke-width="4"/><path d="M18 36 Q4 36 6 45 Q14 49 22 45 Z" fill="#FF8A1F" stroke="#D9650A" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="33" cy="31" r="4.5" fill="#2D2246"/><path d="M50 66 Q62 78 74 62" fill="none" stroke="#E09A00" stroke-width="4.5" stroke-linecap="round"/>`,
  },
  {
    color: 'yellow',
    noun: 'sun',
    art: `<path d="M50 4 V18 M50 82 V96 M4 50 H18 M82 50 H96 M17 17 L27 27 M73 73 L83 83 M83 17 L73 27 M27 73 L17 83" stroke="#F5A800" stroke-width="8" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="27" fill="#FFD43B" stroke="#E09A00" stroke-width="4"/><circle cx="41" cy="47" r="3.8" fill="#2D2246"/><circle cx="59" cy="47" r="3.8" fill="#2D2246"/><path d="M41 56 Q50 65 59 56" fill="none" stroke="#2D2246" stroke-width="3.5" stroke-linecap="round"/>`,
  },
  {
    color: 'green',
    noun: 'leaf',
    art: `<path d="M18 80 Q4 22 88 12 Q94 88 34 84 Z" fill="#40C057" stroke="#237A36" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M12 92 Q36 58 70 32 M36 62 L34 42 M48 51 L68 56" fill="none" stroke="#237A36" stroke-width="4.5" stroke-linecap="round"/>`,
  },
  {
    color: 'green',
    noun: 'frog',
    art: `<ellipse cx="50" cy="60" rx="39" ry="29" fill="#51CF66" stroke="#237A36" stroke-width="4"/>
      <circle cx="29" cy="29" r="14" fill="#51CF66" stroke="#237A36" stroke-width="4"/><circle cx="71" cy="29" r="14" fill="#51CF66" stroke="#237A36" stroke-width="4"/>
      <circle cx="29" cy="29" r="7.5" fill="#fff"/><circle cx="71" cy="29" r="7.5" fill="#fff"/><circle cx="30" cy="30" r="4" fill="#2D2246"/><circle cx="70" cy="30" r="4" fill="#2D2246"/>
      <path d="M30 62 Q50 80 70 62" fill="none" stroke="#1D5C2A" stroke-width="4.5" stroke-linecap="round"/><circle cx="23" cy="60" r="5" fill="#B2F2BB"/><circle cx="77" cy="60" r="5" fill="#B2F2BB"/>`,
  },
  {
    color: 'purple',
    noun: 'grapes',
    art: `<path d="M50 24 Q48 12 56 6" fill="none" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/><path d="M52 20 Q70 4 84 18 Q70 30 52 20 Z" fill="#51CF66"/>
      <g fill="#9775FA" stroke="#6741D9" stroke-width="3.5"><circle cx="28" cy="38" r="13"/><circle cx="50" cy="36" r="13"/><circle cx="72" cy="38" r="13"/><circle cx="39" cy="57" r="13"/><circle cx="61" cy="57" r="13"/><circle cx="50" cy="77" r="13"/></g>
      <g fill="#E5DBFF"><circle cx="24" cy="34" r="3.5"/><circle cx="46" cy="32" r="3.5"/><circle cx="68" cy="34" r="3.5"/><circle cx="35" cy="53" r="3.5"/><circle cx="57" cy="53" r="3.5"/><circle cx="46" cy="73" r="3.5"/></g>`,
  },
  {
    color: 'purple',
    noun: 'butterfly',
    art: `<g fill="#9775FA" stroke="#6741D9" stroke-width="4"><ellipse cx="27" cy="36" rx="21" ry="23" transform="rotate(-18 27 36)"/><ellipse cx="73" cy="36" rx="21" ry="23" transform="rotate(18 73 36)"/><ellipse cx="32" cy="70" rx="16" ry="17"/><ellipse cx="68" cy="70" rx="16" ry="17"/></g>
      <g fill="#E5DBFF"><circle cx="25" cy="35" r="8"/><circle cx="75" cy="35" r="8"/><circle cx="31" cy="70" r="6"/><circle cx="69" cy="70" r="6"/></g>
      <rect x="44" y="26" width="12" height="58" rx="6" fill="#4B2E9E"/><path d="M48 27 Q44 12 36 9 M52 27 Q56 12 64 9" fill="none" stroke="#4B2E9E" stroke-width="3.5" stroke-linecap="round"/>`,
  },
];

const SHAPES = {
  circle: { fill: '#FF6B6B', dark: '#D94848', d: 'M50 7 A43 43 0 1 1 49.9 7 Z' },
  triangle: { fill: '#20C997', dark: '#0CA678', d: 'M50 10 L93 90 H7 Z' },
  square: { fill: '#29B6FF', dark: '#0E8FD6', d: 'M10 10 H90 V90 H10 Z' },
  star: { fill: '#FFD43B', dark: '#F08C00', d: 'M50 6 L63 35 L95 38 L71 59 L78 91 L50 74 L22 91 L29 59 L5 38 L37 35 Z' },
  heart: { fill: '#FF66B3', dark: '#D63384', d: 'M50 90 Q6 58 7 34 Q9 11 30 11 Q44 12 50 26 Q56 12 70 11 Q91 11 93 34 Q94 58 50 90 Z' },
  hexagon: { fill: '#845EF7', dark: '#5F3DC4', d: 'M27 10 H73 L96 50 L73 90 H27 L4 50 Z' },
};
const SHAPE_NAMES = Object.keys(SHAPES);

// Tangram-style pictures for the last puzzle, on a 320 x 270 canvas. Slots are [shape, centerX, centerY, size].
const PICTURES = [
  {
    name: 'house',
    slots: [['triangle', 122, 74, 132], ['square', 122, 178, 122], ['circle', 264, 56, 84], ['heart', 264, 160, 80]],
    back: `<rect width="320" height="270" fill="#DDF4FF"/><path d="M0 224 Q80 206 160 222 T320 218 V270 H0 Z" fill="#8CE99A"/>
      <path d="M264 192 V240 M264 226 Q246 224 244 208 M264 232 Q282 228 284 212" fill="none" stroke="#2F9E44" stroke-width="7" stroke-linecap="round"/>`,
    front: `<rect x="106" y="184" width="32" height="42" rx="8" fill="#FFF3BF" stroke="#0E8FD6" stroke-width="4"/><circle cx="130" cy="206" r="3.5" fill="#0E8FD6"/>`,
  },
  {
    name: 'rocket',
    slots: [['triangle', 160, 62, 112], ['square', 160, 152, 112], ['star', 52, 78, 88], ['circle', 268, 92, 88]],
    back: `<rect width="320" height="270" fill="#E2E0FF"/><g fill="#fff"><circle cx="30" cy="180" r="5"/><circle cx="96" cy="26" r="5"/><circle cx="292" cy="196" r="6"/><circle cx="222" cy="28" r="4"/><circle cx="62" cy="234" r="4"/></g>
      <path d="M116 156 L86 206 L116 198 Z M204 156 L234 206 L204 198 Z" fill="#FF8787"/><path d="M126 200 Q130 240 144 228 Q152 264 160 264 Q168 264 176 228 Q190 240 194 200 Z" fill="#FFA94D"/><path d="M144 200 Q150 236 160 240 Q170 236 176 200 Z" fill="#FFE066"/>`,
    front: `<circle cx="160" cy="152" r="21" fill="#E7F5FF" stroke="#0E8FD6" stroke-width="6"/><path d="M150 146 Q154 140 161 140" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  },
  {
    name: 'turtle',
    slots: [['hexagon', 132, 158, 150], ['circle', 256, 158, 84], ['star', 264, 52, 80], ['heart', 52, 48, 78]],
    back: `<rect width="320" height="270" fill="#DDF7F0"/><path d="M0 232 Q90 218 170 230 T320 226 V270 H0 Z" fill="#FFE8A3"/>
      <rect x="78" y="206" width="34" height="40" rx="15" fill="#63E6BE"/><rect x="156" y="206" width="34" height="40" rx="15" fill="#63E6BE"/><path d="M62 168 L30 184 L62 192 Z" fill="#63E6BE"/><rect x="196" y="146" width="40" height="28" rx="10" fill="#63E6BE"/>`,
    front: `<circle cx="262" cy="150" r="6" fill="#2D2246"/><path d="M262 172 Q274 178 282 168" fill="none" stroke="#2D2246" stroke-width="5" stroke-linecap="round"/>
      <path d="M132 128 L158 143 V173 L132 188 L106 173 V143 Z" fill="none" stroke="#D0BFFF" stroke-width="6" stroke-linejoin="round"/>`,
  },
];

const shapeSvg = (name) => {
  const s = SHAPES[name];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${s.d}" fill="${s.fill}" stroke="${s.dark}" stroke-width="5" stroke-linejoin="round"/>
    <path d="${s.d}" transform="translate(16 16) scale(.68)" fill="#fff" opacity=".2"/></svg>`;
};
const outlineSvg = (name) =>
  `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="shs-outline" d="${SHAPES[name].d}" stroke-linejoin="round"/></svg>`;
const toySvg = (toy) => `<svg viewBox="0 0 100 100" aria-hidden="true">${toy.art}</svg>`;
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export const GAME_META = {
  id: 'shape-sort',
  title: 'Shape & Color Sort',
  subtitle: 'Match, Drag & Fit',
  badge: 'PUZZLE',
  color: '#845EF7',
  accent: '#F3EEFF',
  shade: '#D0BFFF',
  iconSvg: `<svg viewBox="0 0 140 110" width="100%" height="100%" aria-hidden="true">
    <ellipse cx="70" cy="98" rx="52" ry="6" fill="#CDBBFF" opacity=".55"/>
    <rect x="26" y="56" width="40" height="40" rx="7" fill="#29B6FF" stroke="#0E8FD6" stroke-width="3"/><rect x="33" y="63" width="15" height="7" rx="3.5" fill="#A5DEFF"/>
    <circle cx="94" cy="76" r="20.5" fill="#FF6B6B" stroke="#D94848" stroke-width="3"/><path d="M82 72 Q84 63 92 62" fill="none" stroke="#FFC9C9" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M46 14 L71 53 H21 Z" fill="#20C997" stroke="#0CA678" stroke-width="3.5" stroke-linejoin="round"/><path d="M45 27 L36 42" stroke="#96F2D7" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M94 12 L100.500 25.500 L115 27.500 L104.500 37.500 L107 52 L94 45 L81 52 L83.500 37.500 L73 27.500 L87.500 25.500 Z" fill="#FFD43B" stroke="#F08C00" stroke-width="3" stroke-linejoin="round"/>
    <path d="M118 64 q5 -9 11 -2 q5 7 -9 16 q-15 -8 -11 -16 q5 -7 9 2 Z" fill="#FF66B3"/>
  </svg>`,
};

const CSS = `
.shs-root { position: relative; flex: 1 1 auto; width: 100%; height: 100%; min-height: 0; overflow: hidden; container-type: size; container-name: shs;
  touch-action: none; user-select: none; -webkit-user-select: none; font-family: var(--font-display); color: var(--ink);
  background: radial-gradient(circle at 14px 14px, rgba(132,94,247,.1) 3px, transparent 3.5px) 0 0 / 34px 34px, linear-gradient(180deg, #F8F5FF, #EAF6FF); }
.shs-wrap { position: absolute; inset: 0; display: flex; flex-direction: column; gap: 8px; padding: 8px; }
.shs-coach { flex: 0 0 auto; display: flex; align-items: center; gap: 12px; width: auto; max-width: 580px; margin: 0 202px 0 56px; }
.shs-buddy { flex: 0 0 60px; width: 60px; height: 60px; border-radius: 50%; border: 4px solid #fff; overflow: hidden; box-shadow: 0 4px 0 #D0BFFF; }
.shs-buddy svg { display: block; }
.shs-bubble { position: relative; flex: 1 1 auto; min-width: 0; min-height: 52px; display: grid; place-items: center; padding: 6px 12px; border-radius: 18px; background: #fff; box-shadow: 0 4px 0 #D0BFFF;
  font-weight: 700; font-size: 1.15rem; line-height: 1.15; text-align: center; }
.shs-bubble::before { content: ''; position: absolute; left: -9px; top: 50%; margin-top: -9px; border: 9px solid transparent; border-left: 0; border-right-color: #fff; }

.shs-play { flex: 1 1 0; min-height: 0; display: flex; flex-direction: column; gap: 8px; }
.shs-items { position: relative; z-index: 3; min-height: 0; min-width: 0; container-type: size; }
.shs-items-in { position: absolute; inset: 0; display: flex; flex-wrap: wrap; align-items: center; align-content: space-evenly; justify-content: center; }
.shs-targets { position: relative; z-index: 1; min-height: 0; min-width: 0; }
.shs-item { flex: 0 0 auto; padding: 4px; min-width: 48px; min-height: 48px; aspect-ratio: 1; border-radius: 24px; touch-action: none; cursor: grab; position: relative;
  transform: translate(var(--dx, 0px), var(--dy, 0px)) scale(var(--s, 1)); transition: transform .35s cubic-bezier(.22,1.4,.36,1), background .15s; }
.shs-item > span { display: block; width: 100%; height: 100%; animation: shs-in .45s cubic-bezier(.22,1.4,.36,1) backwards; }
.shs-item svg { display: block; width: 100%; height: 100%; pointer-events: none; filter: drop-shadow(0 5px 3px rgba(45,34,70,.2)); }
.shs-item.selected { background: #fff; box-shadow: 0 0 0 5px var(--brand-yellow), 0 8px 18px rgba(45,34,70,.18); --s: 1.08; }
.shs-item.dragging { transition: none; z-index: 10; --s: 1.14; cursor: grabbing; }
.shs-item.placed { visibility: hidden; }
.shs-item.wobble > span { animation: shs-wobble .5s ease; }
.shs-item.hint > span { animation: shs-hint .8s ease 2; }

.shs-play.sort .shs-items { flex: 1 1 0; border-radius: 24px; background: rgba(255,255,255,.66); }
.shs-play.sort .shs-items-in { gap: 6px min(5cqw, 36px); }
.shs-play.sort .shs-item { width: min(28cqw, 43cqh, 150px); }
.shs-play.sort .shs-targets { flex: 0 0 clamp(118px, 31cqh, 200px); display: flex; gap: 8px; justify-content: center; }
.shs-bin { flex: 1 1 0; min-width: 48px; max-width: 190px; height: 100%; padding: 0 4px 10px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; position: relative; touch-action: none;
  border-radius: 16px 16px 30px 30px; background: var(--c); box-shadow: inset 0 14px 0 var(--d), inset 0 -8px 0 rgba(0,0,0,.08), 0 5px 0 var(--d); transition: transform .2s cubic-bezier(.22,1.4,.36,1); }
.shs-bin-in { flex: 1 1 0; min-height: 0; width: 100%; padding-top: 18px; display: flex; align-items: center; justify-content: center; }
.shs-bin-in svg { min-width: 0; flex: 0 1 62px; max-height: 100%; padding: 3px; border-radius: 14px; background: rgba(255,255,255,.75); margin: 0 -3px; animation: shs-snap .5s cubic-bezier(.22,1.6,.36,1) both; }
.shs-bin b { padding: 3px 11px; border-radius: 99px; background: #fff; color: var(--ink); font-size: .95rem; pointer-events: none; }
.shs-bin.near { transform: translateY(-8px) scale(1.05); outline: 5px solid #fff; }

.shs-play.fit .shs-targets { flex: 1 1 0; container-type: size; display: grid; place-items: center; }
.shs-play.fit .shs-items { flex: 0 0 clamp(92px, 21cqh, 150px); border-radius: 24px; background: rgba(255,255,255,.88); box-shadow: 0 4px 0 #D0BFFF; }
.shs-play.fit .shs-items-in { flex-wrap: nowrap; justify-content: space-evenly; }
.shs-play.fit .shs-item { width: min(22cqw, 88cqh, 130px); }
.shs-grid { display: grid; grid-template-columns: auto auto; gap: min(5cqw, 5cqh, 26px); }
.shs-grid .shs-slot { width: min(41cqw, 43cqh, 230px); }
.shs-picture { position: relative; width: min(100cqw, 118.5cqh); aspect-ratio: 320 / 270; border-radius: 24px; overflow: hidden; box-shadow: 0 0 0 4px #fff, 0 6px 16px rgba(45,34,70,.14); }
.shs-picture > svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.shs-front { opacity: 0; transition: opacity .4s; } .shs-picture.done .shs-front { opacity: 1; }
.shs-picture .shs-slot { position: absolute; transform: translate(-50%, -50%); }
.shs-picture.done { animation: shs-cheer .8s ease; }
.shs-slot { display: block; padding: 0; aspect-ratio: 1; min-width: 48px; touch-action: none; }
.shs-slot svg { display: block; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.shs-outline { fill: rgba(255,255,255,.72); stroke: #A79BC9; stroke-width: 4; stroke-dasharray: 8 7; transition: fill .15s, stroke .15s; }
.shs-slot.near .shs-outline { stroke: #845EF7; }
.shs-slot.match .shs-outline { fill: #FFF3BF; stroke: #F59F00; stroke-width: 7; }
.shs-slot.match svg { animation: shs-glow .5s ease infinite alternate; }
.shs-slot.filled svg { animation: shs-snap .5s cubic-bezier(.22,1.6,.36,1) both; }
.shs-slot.hint svg, .shs-bin.hint { animation: shs-hint .8s ease 2; }

@container shs (min-aspect-ratio: 3/2) {
  .shs-grid { grid-template-columns: repeat(4, auto); }
  .shs-grid .shs-slot { width: min(21cqw, 80cqh, 230px); }
}
@container shs (max-height: 400px) and (min-aspect-ratio: 5/4) {
  .shs-buddy { flex-basis: 44px; width: 44px; height: 44px; } .shs-bubble { min-height: 40px; font-size: 1rem; }
  .shs-play { flex-direction: row; }
  .shs-play.sort .shs-targets { flex: 0 0 50%; }
  .shs-play.fit .shs-items { flex: 0 0 42%; }
  .shs-play.fit .shs-items-in { flex-wrap: wrap; padding: 0 14%; }
  .shs-play.fit .shs-item { width: min(34cqw, 46cqh); }
  .shs-grid { grid-template-columns: auto auto; } .shs-grid .shs-slot { width: min(41cqw, 46cqh); }
}

@keyframes shs-in { from { opacity: 0; transform: scale(.3) translateY(30px); } }
@keyframes shs-snap { 0% { transform: scale(.55); } 55% { transform: scale(1.16); } 100% { transform: scale(1); } }
@keyframes shs-glow { to { transform: scale(1.06); } }
@keyframes shs-wobble { 0%, 100% { transform: rotate(0); } 20% { transform: rotate(-11deg); } 45% { transform: rotate(10deg); } 70% { transform: rotate(-6deg); } }
@keyframes shs-hint { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.13); } }
@keyframes shs-cheer { 0%, 100% { transform: none; } 30% { transform: scale(1.03) rotate(-1.5deg); } 65% { transform: scale(1.03) rotate(1.5deg); } }
`;

export function mountGame(container, ctx) {
  const { el, pick, shuffle, confetti } = ctx.utils;
  const getStageRect = ctx.utils.getStageRect || ((n) => n.getBoundingClientRect());
  const toStagePointer = ctx.utils.toStagePointer || ((x, y) => ({ x, y }));
  const { audio, character } = ctx;

  const timers = new Set();
  const listeners = new AbortController();
  let disposed = false;
  let stage = 0;
  let busy = true;
  let mistakes = 0;
  let matches = 0;
  let items = [];
  let targets = [];
  let selected = null;
  let drag = null;
  let picture = null;
  let hintTimer = null;
  const words = { shape: [], color: [], things: [] };

  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: listeners.signal });
  function later(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, ms);
    timers.add(id);
    return id;
  }
  function cancelTimer(id) {
    clearTimeout(id);
    timers.delete(id);
  }
  function learn(word, category) {
    if (!words[category].includes(word)) words[category].push(word);
    ctx.learnWord(word, category);
  }
  function replay(node, cls, ms) {
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
    later(() => node.classList.remove(cls), ms);
  }

  // ---------- DOM ----------
  const root = el('div', { className: 'shs-root' });
  const styleEl = el('style', {}, CSS);
  const buddyEl = el('div', { className: 'shs-buddy' });
  const bubble = el('div', { className: 'shs-bubble' });
  const play = el('div', { className: 'shs-play' });
  root.append(
    styleEl,
    el('div', { className: 'shs-wrap' }, el('div', { className: 'shs-coach' }, buddyEl, bubble), play)
  );
  container.appendChild(root);

  function setMood(mood) {
    buddyEl.innerHTML = character.svg(mood);
  }
  function say(text) {
    bubble.textContent = text;
    audio.speak(text);
  }

  // ---------- Stages ----------
  function sortStage(binCount, toyCount) {
    const colors = shuffle(Object.keys(COLORS)).slice(0, binCount);
    const pools = colors.map((c) => shuffle(TOYS.filter((t) => t.color === c)));
    // Every bin receives one toy first; leftovers double up on some colors.
    const toys = [...pools.map((p) => p[0]), ...pools.map((p) => p[1])].slice(0, toyCount);

    items = shuffle(toys).map((toy) => ({ key: toy.color, name: `${toy.color} ${toy.noun}`, art: toySvg(toy), words: [[toy.color, 'color'], [toy.noun, 'things']] }));
    targets = shuffle(colors).map((color) => {
      const c = COLORS[color];
      const node = el('button', { type: 'button', className: 'shs-bin', 'aria-label': `${color} box` });
      node.style.setProperty('--c', c.fill);
      node.style.setProperty('--d', c.dark);
      node.append(el('div', { className: 'shs-bin-in' }), el('b', {}, capitalize(color)));
      return { key: color, name: color, node, capacity: toys.filter((t) => t.color === color).length, count: 0 };
    });
    play.className = 'shs-play sort';
    play.replaceChildren(renderItems(), el('div', { className: 'shs-targets' }, ...targets.map((t) => t.node)));
    return 'Sort the toys by color!';
  }

  function fitStage(pictureSpec) {
    const names = pictureSpec ? pictureSpec.slots.map((s) => s[0]) : shuffle(SHAPE_NAMES).slice(0, 4);
    items = shuffle(names).map((name) => ({ key: name, name, art: shapeSvg(name), words: [[name, 'shape']] }));
    targets = names.map((name) => {
      const node = el('button', { type: 'button', className: 'shs-slot', 'aria-label': `${name} space` });
      node.innerHTML = outlineSvg(name);
      return { key: name, name, node, capacity: 1, count: 0 };
    });

    let boardEl;
    if (pictureSpec) {
      boardEl = el('div', { className: 'shs-picture' });
      boardEl.innerHTML = `<svg viewBox="0 0 320 270" aria-hidden="true">${pictureSpec.back}</svg>`;
      pictureSpec.slots.forEach(([, x, y, size], i) => {
        Object.assign(targets[i].node.style, { left: `${(x / 320) * 100}%`, top: `${(y / 270) * 100}%`, width: `${(size / 320) * 100}%` });
        boardEl.appendChild(targets[i].node);
      });
      const front = el('div');
      front.innerHTML = `<svg class="shs-front" viewBox="0 0 320 270" aria-hidden="true">${pictureSpec.front}</svg>`;
      boardEl.appendChild(front.firstChild);
    } else {
      boardEl = el('div', { className: 'shs-grid' }, ...targets.map((t) => t.node));
    }
    play.className = 'shs-play fit';
    play.replaceChildren(el('div', { className: 'shs-targets' }, boardEl), renderItems());
    return pictureSpec ? `Build the ${pictureSpec.name}!` : 'Match the shapes!';
  }

  function renderItems() {
    const inner = el('div', { className: 'shs-items-in' });
    items.forEach((item, i) => {
      item.placed = false;
      item.node = el('button', { type: 'button', className: 'shs-item', 'aria-label': item.name, 'aria-pressed': 'false' });
      item.node.innerHTML = `<span style="animation-delay:${i * 80}ms">${item.art}</span>`;
      bindItem(item);
      inner.appendChild(item.node);
    });
    return el('div', { className: 'shs-items' }, inner);
  }

  function startStage(n) {
    stage = n;
    selected = null;
    drag = null;
    picture = n === 4 ? pick(PICTURES) : null;
    let prompt;
    if (n === 1) prompt = sortStage(3, 4);
    else if (n === 2) prompt = fitStage(null);
    else if (n === 3) prompt = sortStage(4, 5);
    else prompt = fitStage(picture);

    targets.forEach((target) => listen(target.node, 'click', () => tapTarget(target)));
    busy = false;
    setMood('happy');
    ctx.setHud({ title: GAME_META.title, hintText: prompt, progressCurrent: n - 1, progressTotal: TOTAL_STAGES, speakText: prompt });
    say(prompt);
    armHint();
  }

  function finishStage() {
    busy = true;
    cancelTimer(hintTimer);
    later(() => {
      setMood('cheer');
      audio.play('success');
      confetti(20);
      if (picture) root.querySelector('.shs-picture').classList.add('done');
      const cheer = picture ? `You made a ${picture.name}!` : pick([stage === 2 ? 'All the shapes fit!' : 'All sorted!', 'You did it!']);
      say(cheer);
      ctx.setHud({ title: GAME_META.title, hintText: cheer, progressCurrent: stage, progressTotal: TOTAL_STAGES, speakText: cheer });
    }, 850);
    later(() => {
      if (stage < TOTAL_STAGES) startStage(stage + 1);
      else finishRound();
    }, stage < TOTAL_STAGES ? 2500 : 3100);
  }

  function finishRound() {
    // The results card shows only the first few words, so lead with a mix of shapes and colors.
    const headline = [0, 1, 2].flatMap((i) => [words.shape[i], words.color[i]]).filter(Boolean);
    const learned = [...new Set([...headline, ...words.shape, ...words.color, ...words.things])];
    ctx.completeRound({
      stars: mistakes <= 3 ? 3 : 2,
      score: Math.max(50, 100 - mistakes * 5),
      words: learned,
      summary: mistakes === 0 ? `${matches} perfect matches!` : `You matched ${matches} colors and shapes!`,
    });
  }

  // ---------- Matching ----------
  function select(item) {
    if (selected) {
      selected.node.classList.remove('selected');
      selected.node.setAttribute('aria-pressed', 'false');
    }
    selected = item;
    if (item) {
      item.node.classList.add('selected');
      item.node.setAttribute('aria-pressed', 'true');
    }
  }

  function tapItem(item) {
    if (busy || item.placed) return;
    audio.play('pop');
    if (selected === item) {
      select(null);
      return;
    }
    select(item);
    say(`${capitalize(item.name)}!`);
  }

  function tapTarget(target) {
    if (busy) return;
    armHint();
    audio.unlock();
    if (selected && target.count < target.capacity) {
      tryMatch(selected, target);
      return;
    }
    audio.play('pop');
    say(`${capitalize(target.name)}!`);
  }

  function tryMatch(item, target) {
    if (item.key !== target.key) {
      mistakes += 1;
      select(null);
      replay(item.node, 'wobble', 520);
      audio.play('oops');
      say('Try another one!');
      return;
    }
    select(null);
    item.placed = true;
    item.node.classList.add('placed');
    target.count += 1;
    matches += 1;
    if (target.node.classList.contains('shs-slot')) {
      target.node.innerHTML = item.art;
      target.node.classList.add('filled');
    } else {
      target.node.firstChild.insertAdjacentHTML('beforeend', item.art);
    }
    audio.play('coin');
    item.words.forEach(([word, category]) => learn(word, category));
    say(`${capitalize(item.name)}!`);
    if (items.every((i) => i.placed)) finishStage();
  }

  // After a quiet spell, pulse one item together with the place it belongs.
  function armHint() {
    cancelTimer(hintTimer);
    hintTimer = later(() => {
      const item = !busy && !drag ? selected || items.find((i) => !i.placed) : null;
      if (item) {
        replay(item.node, 'hint', 1650);
        replay(targets.find((t) => t.key === item.key).node, 'hint', 1650);
      }
      armHint();
    }, 9000);
  }

  // ---------- Dragging ----------
  function findTarget(item, x, y) {
    const open = drag.rects
      .filter(({ target }) => target.count < target.capacity)
      .map(({ target, rect }) => {
        const dx = Math.max(rect.left - x, 0, x - rect.right);
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);
        return { target, gap: Math.hypot(dx, dy) };
      });
    // Being close to the right home always wins over a neighbour that overlaps it.
    const own = open.find((o) => o.target.key === item.key && o.gap <= 26);
    if (own) return own.target;
    return open.find((o) => o.gap === 0)?.target || null;
  }

  function markNear(target, item) {
    targets.forEach((t) => {
      t.node.classList.toggle('near', t === target);
      t.node.classList.toggle('match', t === target && t.key === item?.key && t.node.classList.contains('shs-slot'));
    });
  }

  function endDrag() {
    const { item } = drag;
    item.node.classList.remove('dragging');
    item.node.style.removeProperty('--dx');
    item.node.style.removeProperty('--dy');
    markNear(null);
    drag = null;
  }

  function bindItem(item) {
    const { node } = item;
    const mine = (e) => drag && drag.item === item && drag.id === e.pointerId;

    listen(node, 'pointerdown', (e) => {
      if (busy || drag || item.placed || e.button > 0) return;
      audio.unlock();
      armHint();
      try {
        node.setPointerCapture(e.pointerId);
      } catch {
        // The pointer may already be gone on very quick taps
      }
      const pt = toStagePointer(e.clientX, e.clientY);
      drag = { item, id: e.pointerId, x: pt.x, y: pt.y, moved: false, rects: [] };
    });
    listen(node, 'pointermove', (e) => {
      if (!mine(e)) return;
      const pt = toStagePointer(e.clientX, e.clientY);
      const dx = pt.x - drag.x;
      const dy = pt.y - drag.y;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < 9) return;
        drag.moved = true;
        drag.rects = targets.map((target) => ({ target, rect: getStageRect(target.node) }));
        select(null);
        node.classList.add('dragging');
        audio.play('flip');
      }
      node.style.setProperty('--dx', `${dx}px`);
      node.style.setProperty('--dy', `${dy}px`);
      markNear(findTarget(item, pt.x, pt.y), item);
    });
    listen(node, 'pointerup', (e) => {
      if (!mine(e)) return;
      const pt = toStagePointer(e.clientX, e.clientY);
      const { moved } = drag;
      const target = moved ? findTarget(item, pt.x, pt.y) : null;
      endDrag();
      armHint();
      if (!moved) tapItem(item);
      else if (target) tryMatch(item, target);
    });
    const abort = (e) => {
      if (mine(e)) endDrag();
    };
    listen(node, 'pointercancel', abort);
    listen(node, 'lostpointercapture', abort);
    listen(window, 'pointerup', (e) => {
      if (mine(e)) endDrag();
    });
    listen(window, 'pointercancel', abort);
    // Keyboard and switch-access activation arrives as a click without a pointer.
    listen(node, 'click', (e) => {
      if (e.detail === 0) tapItem(item);
    });
  }

  startStage(1);

  return {
    unmount() {
      disposed = true;
      timers.forEach(clearTimeout);
      timers.clear();
      listeners.abort();
      drag = null;
      root.remove();
    },
  };
}
