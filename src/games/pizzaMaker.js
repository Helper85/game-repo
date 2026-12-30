// Pizza Maker: roll dough, spread sauce and cheese, count toppings, bake, slice and serve.

const CENTER = 150;
const SAUCE_R = 108;
const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five'];

// Topping art is drawn around (0,0) at roughly 17 units radius so the same
// fragment works on the pizza, in the tray, in the order bubble and while dragging.
const TOPPINGS = [
  {
    id: 'pepperoni',
    word: 'pepperoni',
    one: 'pepperoni',
    many: 'pepperoni',
    label: 'Pepperoni',
    art: `<circle r="16.5" fill="#E5432F" stroke="#B02A1C" stroke-width="2.6"/>
      <circle cx="-6" cy="-5" r="2.8" fill="#FF8A70"/><circle cx="6" cy="-3" r="2.3" fill="#FF8A70"/>
      <circle cx="-2" cy="7" r="2.6" fill="#FF8A70"/><circle cx="8" cy="7" r="1.8" fill="#FF8A70"/>`,
  },
  {
    id: 'mushroom',
    word: 'mushroom',
    one: 'mushroom',
    many: 'mushrooms',
    label: 'Mushroom',
    art: `<path d="M-5 1 L-6 14 Q0 18 6 14 L5 1 Z" fill="#FFF6E5" stroke="#A9805B" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-17 3 Q-17 -15 0 -15 Q17 -15 17 3 Q9 7 0 4 Q-9 7 -17 3 Z" fill="#E9CDA8" stroke="#A9805B" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-10 -5 Q-6 -10 0 -10" fill="none" stroke="#FFF3DF" stroke-width="3" stroke-linecap="round"/>`,
  },
  {
    id: 'olive',
    word: 'olive',
    one: 'olive',
    many: 'olives',
    label: 'Olive',
    art: `<circle r="10.5" fill="none" stroke="#2F2A45" stroke-width="10"/>
      <path d="M-10 -7 Q-6 -12 0 -12.5" fill="none" stroke="#8078A6" stroke-width="3" stroke-linecap="round"/>`,
  },
  {
    id: 'pineapple',
    word: 'pineapple',
    one: 'pineapple piece',
    many: 'pineapple pieces',
    label: 'Pineapple',
    art: `<path d="M-16 -9 Q0 -18 16 -9 L6 14 Q0 17 -6 14 Z" fill="#FFC928" stroke="#DB8700" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-7 -11 L-2 13 M7 -11 L2 13 M-12 -2 Q0 -8 12 -2 M-9 6 Q0 1 9 6" fill="none" stroke="#F0A000" stroke-width="1.9" stroke-linecap="round"/>`,
  },
  {
    id: 'basil',
    word: 'basil',
    one: 'basil leaf',
    many: 'basil leaves',
    label: 'Basil',
    art: `<path d="M-16 11 Q-17 -12 14 -14 Q18 14 -9 13 Z" fill="#40C057" stroke="#237A36" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M-16 14 Q-5 5 9 -8 M-4 4 L-5 -5 M2 -1 L10 1" fill="none" stroke="#237A36" stroke-width="2" stroke-linecap="round"/>`,
  },
];

// Resting places that stay clear of the two slicing lines.
const SPOTS = [
  ...[45, 135, 225, 315].map((deg) => [deg, 46]),
  ...[22, 68, 112, 158, 202, 248, 292, 338].map((deg) => [deg, 88]),
].map(([deg, r]) => ({
  x: CENTER + Math.cos((deg * Math.PI) / 180) * r,
  y: CENTER + Math.sin((deg * Math.PI) / 180) * r,
}));

const ICON_PIN = `<svg viewBox="0 0 120 40" aria-hidden="true">
  <rect x="2" y="14" width="116" height="12" rx="6" fill="#C77B3B" stroke="#8F5222" stroke-width="2"/>
  <rect x="22" y="4" width="76" height="32" rx="12" fill="#EDB478" stroke="#A9672F" stroke-width="2.5"/>
  <path d="M32 12 H86" stroke="#FFDDB5" stroke-width="4" stroke-linecap="round"/></svg>`;

const ICON_SAUCE = `<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M58 46 L88 10" stroke="#9AA5B8" stroke-width="9" stroke-linecap="round"/>
  <path d="M10 46 H72 Q70 82 41 82 Q12 82 10 46 Z" fill="#CBD5E3" stroke="#7D8AA0" stroke-width="3"/>
  <ellipse cx="41" cy="46" rx="31" ry="11" fill="#E8452C" stroke="#B02A1C" stroke-width="3"/>
  <ellipse cx="33" cy="43" rx="9" ry="3" fill="#FF8A70"/></svg>`;

const ICON_CHEESE = `<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M8 58 L62 22 Q90 28 92 58 Z" fill="#FFE27A" stroke="#E09A00" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M8 58 H92 V82 H8 Z" fill="#FFC928" stroke="#E09A00" stroke-width="3.5" stroke-linejoin="round"/>
  <circle cx="30" cy="70" r="6" fill="#E9A500"/><circle cx="62" cy="68" r="7.5" fill="#E9A500"/><circle cx="66" cy="42" r="5" fill="#F2B61E"/></svg>`;

const OVEN_SVG = `<svg viewBox="0 0 320 260" width="100%" height="100%" aria-hidden="true">
  <rect x="46" y="238" width="34" height="18" rx="6" fill="#8C3A22"/><rect x="240" y="238" width="34" height="18" rx="6" fill="#8C3A22"/>
  <rect x="20" y="10" width="280" height="234" rx="34" fill="#FF7043" stroke="#C74B22" stroke-width="5"/>
  <rect x="34" y="20" width="252" height="50" rx="22" fill="#FF9670"/>
  <circle cx="64" cy="45" r="12" fill="#FFF3E0" stroke="#C74B22" stroke-width="4"/><path d="M64 45 V37" stroke="#C74B22" stroke-width="4" stroke-linecap="round"/>
  <circle cx="256" cy="45" r="12" fill="#FFF3E0" stroke="#C74B22" stroke-width="4"/><path d="M256 45 L262 39" stroke="#C74B22" stroke-width="4" stroke-linecap="round"/>
  <circle cx="137" cy="41" r="6" fill="#4A2418"/><circle cx="183" cy="41" r="6" fill="#4A2418"/>
  <path d="M148 50 Q160 62 172 50" fill="none" stroke="#4A2418" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="122" cy="52" r="6" fill="#FF5C4D" opacity=".55"/><circle cx="198" cy="52" r="6" fill="#FF5C4D" opacity=".55"/>
  <path d="M50 216 V150 Q50 84 160 84 Q270 84 270 150 V216 Q270 226 260 226 H60 Q50 226 50 216 Z" fill="#3A1E1A" stroke="#C74B22" stroke-width="6"/>
  <path class="pzm-glow" d="M58 214 V152 Q58 92 160 92 Q262 92 262 152 V214 Q262 219 256 219 H64 Q58 219 58 214 Z" fill="#FF9F1C"/>
  <path class="pzm-flames" d="M70 219 Q66 196 80 184 Q84 198 94 200 Q92 178 108 168 Q112 196 124 219 Z M196 219 Q206 196 212 170 Q228 180 226 200 Q236 198 240 184 Q254 196 250 219 Z" fill="#FFD43B"/>
  <path d="M62 192 H258 M62 206 H258" stroke="#8D7A78" stroke-width="3.5" opacity=".7"/>
</svg>`;

export const GAME_META = {
  id: 'pizza-maker',
  title: 'Pizza Maker',
  subtitle: 'Cook, Count & Serve',
  badge: 'COOKING',
  color: '#FF7043',
  accent: '#FFF0E6',
  shade: '#FFBC9A',
  iconSvg: `<svg viewBox="0 0 140 110" width="100%" height="100%" aria-hidden="true">
    <ellipse cx="70" cy="97" rx="46" ry="7" fill="#E9B48F" opacity=".5"/>
    <circle cx="70" cy="55" r="44" fill="#E9A052" stroke="#C4742B" stroke-width="3"/>
    <circle cx="70" cy="55" r="36" fill="#E8452C"/>
    <path d="M70 22 Q84 19 93 31 Q107 39 102 54 Q107 69 94 77 Q85 91 70 87 Q55 92 46 78 Q33 70 38 55 Q33 40 46 31 Q56 19 70 22 Z" fill="#FFD75E"/>
    <g transform="translate(55 39) scale(.58)">${TOPPINGS[0].art}</g>
    <g transform="translate(87 47) scale(.58)">${TOPPINGS[0].art}</g>
    <g transform="translate(66 72) scale(.58)">${TOPPINGS[0].art}</g>
    <g transform="translate(72 33) scale(.42) rotate(20)">${TOPPINGS[4].art}</g>
    <g transform="translate(47 60) scale(.44)">${TOPPINGS[2].art}</g>
    <g transform="translate(87 68) scale(.5) rotate(-14)">${TOPPINGS[1].art}</g>
    <path d="M42 26 Q50 17 62 15" fill="none" stroke="#FFD9A6" stroke-width="4" stroke-linecap="round"/>
    <path d="M108 15 q5 -5 0 -10 M119 22 q5 -5 0 -10" fill="none" stroke="#FFBC9A" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,
};

const CSS = `
.pzm-root { position: relative; flex: 1 1 auto; width: 100%; height: 100%; min-height: 0; overflow: hidden;
  container-type: size; container-name: pzm; touch-action: none; user-select: none; -webkit-user-select: none;
  background: linear-gradient(180deg, #FFF6EC 0%, #FFE9D6 62%, #F6CFA6 62.2%, #EDBD8C 100%); font-family: var(--font-display); color: var(--ink); }
.pzm-wrap { position: absolute; inset: 0; display: flex; flex-direction: column; gap: 6px; padding: 8px; }
.pzm-top { flex: 0 0 auto; display: flex; align-items: center; gap: 12px; min-height: 76px; width: auto; max-width: 620px; margin: 0 202px 0 56px; }
.pzm-buddy { flex: 0 0 auto; width: 66px; aspect-ratio: 1; border-radius: 50%; border: 4px solid #fff; overflow: hidden;
  box-shadow: 0 4px 0 #EBC7A6; transition: width .4s cubic-bezier(.22,1.3,.36,1); }
.pzm-buddy svg { display: block; }
.pzm-buddy.munch { animation: pzm-munch .3s ease; }
.pzm-bubble { position: relative; flex: 1 1 auto; min-width: 0; min-height: 66px; display: flex; align-items: center; justify-content: center; gap: 6px;
  padding: 6px 8px; border-radius: 20px; background: #fff; box-shadow: 0 4px 0 #EBC7A6; font-weight: 700; font-size: 1.15rem; line-height: 1.15; text-align: center; }
.pzm-bubble::before { content: ''; position: absolute; left: -9px; top: 50%; margin-top: -9px; border: 9px solid transparent; border-left: 0; border-right-color: #fff; }
.pzm-chip { flex: 1 1 0; min-width: 0; max-width: 120px; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 4px 2px; border-radius: 14px;
  background: #FFF3E8; border: 3px solid transparent; transition: background .2s, border-color .2s; }
.pzm-chip.done { background: #E6FCF5; border-color: #20C997; }
.pzm-chip-main { display: flex; align-items: center; gap: 4px; font-size: 1.35rem; }
.pzm-chip-main svg { width: 32px; height: 32px; }
.pzm-dots { display: flex; gap: 4px; }
.pzm-dots i { width: 10px; height: 10px; border-radius: 50%; background: #fff; box-shadow: inset 0 0 0 2px #F0B48E; }
.pzm-dots i.on { background: #20C997; box-shadow: none; }

.pzm-board { position: relative; flex: 1 1 0; min-height: 0; min-width: 0; container-type: size; touch-action: none; cursor: pointer; }
.pzm-pizza { position: absolute; left: 50%; top: 50%; width: min(94cqw, 97cqh); aspect-ratio: 1; z-index: 2;
  transform: translate(calc(-50% + var(--dx, 0px)), calc(-50% + var(--dy, 0px))) scale(var(--sx, 1), var(--sy, 1));
  transition: transform .5s cubic-bezier(.3,1.2,.4,1), top .5s cubic-bezier(.3,1,.4,1); }
.pzm-pizza.dragging { transition: none; }
.pzm-pizza.wait { top: 82%; --sx: .36; --sy: .36; }
.pzm-pizza.in { top: 44%; --sx: .5; --sy: .3; }
.pzm-pizza.target .pzm-crust { stroke: #20C997; stroke-width: 7; }
.pzm-pizza > svg { display: block; width: 100%; height: 100%; overflow: visible; }
.pzm-pizza.wait > svg { animation: pzm-hop 1.1s ease-in-out infinite; }
.pzm-fade { opacity: 0; transition: opacity .5s ease; }
.pzm-fade.on { opacity: 1; }
.pzm-browned { opacity: 0; transition: opacity 3s linear; }
.pzm-browned.on { opacity: .62; }
.pzm-drop { animation: pzm-drop .38s cubic-bezier(.22,1.5,.36,1) both; }
.pzm-shred { animation: pzm-drop .22s ease-out both; }
.pzm-cut { stroke-dasharray: 270; animation: pzm-cut .28s ease-out both; }
.pzm-guide { stroke-dasharray: 9 9; animation: pzm-guide .8s linear infinite; }
.pzm-slice { transform-box: view-box; transform-origin: 150px 150px; transition: transform .4s cubic-bezier(.22,1.3,.36,1), opacity .3s ease; }
.pzm-count { position: absolute; z-index: 5; pointer-events: none; font-weight: 700; font-size: 2.3rem; color: #fff; -webkit-text-stroke: 7px #FF7043; paint-order: stroke fill;
  animation: pzm-count .95s ease-out both; }
.pzm-tool { position: absolute; z-index: 4; pointer-events: none; width: min(62cqw, 64cqh); transform: translate(-50%, -50%); filter: drop-shadow(0 7px 5px rgba(90,45,15,.28)); }
.pzm-tool.small { width: min(26cqw, 26cqh); transform: translate(-32%, -88%); }
.pzm-tool svg { display: block; width: 100%; }
.pzm-tool.idle svg { animation: pzm-roll 1.5s ease-in-out infinite; }
.pzm-tool.hidden { display: none; }

.pzm-oven { position: absolute; left: 0; right: 0; top: 0; height: 72%; z-index: 1; opacity: 0; transform: translateY(-24px) scale(.92); pointer-events: none;
  transition: opacity .35s ease, transform .45s cubic-bezier(.22,1.3,.36,1); }
.pzm-oven.on { opacity: 1; transform: none; }
.pzm-glow { opacity: .28; } .pzm-flames { opacity: .7; transform-box: fill-box; transform-origin: bottom; animation: pzm-flame .5s ease-in-out infinite alternate; }
.pzm-oven.hot .pzm-glow { animation: pzm-glow .7s ease-in-out infinite alternate; }
.pzm-oven.hot svg { animation: pzm-wobble .5s ease-in-out infinite; transform-origin: bottom; }
.pzm-steam { position: absolute; left: 50%; top: 40%; z-index: 6; width: min(50cqw, 50cqh); height: 34%; transform: translate(-50%, -100%); pointer-events: none; opacity: 0; transition: opacity .4s; display: flex; justify-content: space-around; }
.pzm-steam.on { opacity: 1; }
.pzm-steam i { width: 14px; height: 60%; align-self: flex-end; border-radius: 99px; background: rgba(255,255,255,.9); filter: blur(4px); animation: pzm-steam 1.6s ease-in infinite; }
.pzm-steam i:nth-child(2) { animation-delay: .5s; } .pzm-steam i:nth-child(3) { animation-delay: 1s; }

.pzm-tray { flex: 0 0 auto; min-height: 92px; width: 100%; max-width: 620px; margin: 0 auto; padding: 8px; display: flex; align-items: center; justify-content: center; gap: 6px;
  border-radius: 22px; background: rgba(255,255,255,.93); box-shadow: 0 4px 0 #D9A877; }
.pzm-top-btn { position: relative; flex: 1 1 0; min-width: 48px; max-width: 108px; height: 76px; padding: 4px 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
  border-radius: 18px; background: #FFF3E8; box-shadow: 0 4px 0 #FFBC9A; touch-action: none; font-weight: 700; font-size: .88rem; transition: opacity .2s; }
.pzm-top-btn svg { width: 46px; height: 46px; pointer-events: none; }
.pzm-top-btn:active { transform: translateY(3px); box-shadow: 0 1px 0 #FFBC9A; }
.pzm-top-btn.full { opacity: .5; }
.pzm-top-btn.full::after { content: '✓'; position: absolute; top: -4px; right: -2px; width: 24px; height: 24px; line-height: 24px; border-radius: 50%; background: #20C997; color: #fff; font-size: 1rem; }
.pzm-ghost { position: absolute; z-index: 20; width: 78px; height: 78px; margin: -39px 0 0 -39px; pointer-events: none; filter: drop-shadow(0 8px 6px rgba(60,30,10,.3)); }
.pzm-ghost svg { width: 100%; height: 100%; }
.pzm-action { min-height: 64px; min-width: 150px; font-size: 1.3rem; touch-action: none; }
.pzm-action svg { height: 40px; width: auto; max-width: 74px; }
.pzm-action.pulse { animation: pzm-pulse 1.2s ease-in-out infinite; }
.pzm-meter { margin-left: 8px; flex: 0 1 150px; min-width: 60px; height: 22px; border-radius: 99px; background: #FFE3D0; overflow: hidden; box-shadow: inset 0 0 0 3px #fff, 0 0 0 2px #FFBC9A; }
.pzm-meter i { display: block; height: 100%; width: 100%; transform-origin: left; transform: scaleX(0); border-radius: 99px; background: linear-gradient(90deg, #FFB347, #FF7043); transition: transform .15s linear; }
.pzm-timer { width: 72px; height: 72px; border-radius: 50%; display: grid; place-items: center; font-size: 2.4rem; font-weight: 700; color: #fff; background: #FF7043; box-shadow: 0 0 0 6px #FFD9C2; animation: pzm-drop .3s ease both; }
.pzm-bounce { animation: pzm-bounce .5s ease; }
.pzm-wiggle { animation: pzm-wiggle .42s ease; }

@container pzm (max-height: 400px) and (min-aspect-ratio: 5/4) {
  .pzm-wrap { flex-direction: row; padding-top: 8px; }
  .pzm-top { flex: 0 1 25%; width: auto; margin: 0; flex-direction: column; justify-content: center; padding-top: 52px; }
  .pzm-buddy { width: 58px; }
  .pzm-bubble { flex: 0 1 auto; width: 100%; font-size: 1.06rem; flex-direction: column; }
  .pzm-bubble::before { display: none; }
  .pzm-chip { width: 100%; max-width: none; flex: 0 0 auto; flex-direction: row; justify-content: center; }
  .pzm-chip-main { font-size: 1.1rem; } .pzm-chip-main svg { width: 24px; height: 24px; }
  .pzm-tray { flex: 0 0 172px; width: 172px; margin: 0; flex-wrap: wrap; align-content: center; padding-top: 52px; }
  .pzm-top-btn { flex: 0 0 72px; height: 62px; } .pzm-top-btn svg { width: 36px; height: 36px; }
  .pzm-action { min-width: 0; padding: 8px 14px; } .pzm-meter { flex: 0 0 130px; }
}
.pzm-root.serving .pzm-buddy { width: min(150px, 30cqh); }

@keyframes pzm-drop { 0% { transform: scale(0); } 70% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes pzm-count { 0% { opacity: 0; transform: translate(-50%, -20%) scale(.4); } 25% { opacity: 1; transform: translate(-50%, -70%) scale(1.15); } 70% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, -140%) scale(1); } }
@keyframes pzm-cut { from { stroke-dashoffset: 270; } to { stroke-dashoffset: 0; } }
@keyframes pzm-guide { to { stroke-dashoffset: -18; } }
@keyframes pzm-roll { 0%, 100% { transform: translateY(-34%); } 50% { transform: translateY(34%); } }
@keyframes pzm-hop { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14%); } }
@keyframes pzm-flame { from { transform: scaleY(.8); } to { transform: scaleY(1.12); } }
@keyframes pzm-glow { from { opacity: .55; } to { opacity: 1; } }
@keyframes pzm-wobble { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.012, .985); } }
@keyframes pzm-steam { 0% { opacity: 0; transform: translateY(20%) scaleY(.6); } 40% { opacity: .9; } 100% { opacity: 0; transform: translateY(-80%) translateX(8px) scaleY(1.2); } }
@keyframes pzm-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes pzm-munch { 50% { transform: scale(1.12, .92); } }
@keyframes pzm-bounce { 0%, 100% { transform: translateY(0); } 30% { transform: translateY(-10px); } 60% { transform: translateY(3px); } }
@keyframes pzm-wiggle { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-8deg); } 75% { transform: rotate(8deg); } }
`;

const toppingSvg = (t) => `<svg viewBox="-21 -21 42 42" aria-hidden="true">${t.art}</svg>`;
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const countPhrase = (n, t) => `${NUMBER_WORDS[n]} ${n === 1 ? t.one : t.many}`;

let instanceCount = 0;

export function mountGame(container, ctx) {
  const { el, randInt, shuffle, clamp, confetti } = ctx.utils;
  const getStageRect = ctx.utils.getStageRect || ((n) => n.getBoundingClientRect());
  const toStagePointer = ctx.utils.toStagePointer || ((x, y) => ({ x, y }));
  const { audio, character } = ctx;
  instanceCount += 1;
  const uid = `pzm${instanceCount}`;

  const timers = new Set();
  const listeners = new AbortController();
  let disposed = false;
  let step = 'roll';
  let busy = false;
  const words = [];

  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: listeners.signal });
  function later(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, ms);
    timers.add(id);
  }
  function learn(word, category = 'food') {
    if (!words.includes(word)) words.push(word);
    ctx.learnWord(word, category);
  }
  function replay(node, cls) {
    node.classList.remove(cls);
    void node.getBoundingClientRect();
    node.classList.add(cls);
  }

  // ---------- DOM ----------
  const root = el('div', { className: 'pzm-root' });
  root.innerHTML = `
    <style>${CSS}</style>
    <div class="pzm-wrap">
      <div class="pzm-top"><div class="pzm-buddy"></div><div class="pzm-bubble"></div></div>
      <div class="pzm-board">
        <div class="pzm-oven">${OVEN_SVG}</div>
        <div class="pzm-pizza">
          <svg viewBox="0 0 300 300" aria-hidden="true">
            <defs>
              <clipPath id="${uid}-sauce"><circle cx="150" cy="150" r="${SAUCE_R}"/></clipPath>
              <clipPath id="${uid}-q0"><rect x="0" y="0" width="150" height="150"/></clipPath>
              <clipPath id="${uid}-q1"><rect x="150" y="0" width="150" height="150"/></clipPath>
              <clipPath id="${uid}-q2"><rect x="150" y="150" width="150" height="150"/></clipPath>
              <clipPath id="${uid}-q3"><rect x="0" y="150" width="150" height="150"/></clipPath>
              <radialGradient id="${uid}-dough"><stop offset="0" stop-color="#FFF3DA"/><stop offset=".8" stop-color="#F9DDAE"/><stop offset="1" stop-color="#EDBE7E"/></radialGradient>
              <radialGradient id="${uid}-brown"><stop offset="0" stop-color="#D9822B" stop-opacity=".12"/><stop offset=".72" stop-color="#C96A1E" stop-opacity=".3"/><stop offset="1" stop-color="#A34C10"/></radialGradient>
            </defs>
            <g data-el="layers">
              <g data-el="dough">
                <circle class="pzm-crust" cx="150" cy="150" r="136" fill="url(#${uid}-dough)" stroke="#D99A52" stroke-width="5"/>
                <path d="M52 102 Q70 58 112 40" fill="none" stroke="#FFF8E8" stroke-width="9" stroke-linecap="round" opacity=".85"/>
                <circle class="pzm-fade" data-el="crustRing" cx="150" cy="150" r="114" fill="#FBE6BE" stroke="#E3AC67" stroke-width="3"/>
              </g>
              <g clip-path="url(#${uid}-sauce)">
                <g data-el="sauce"></g>
                <circle class="pzm-fade" data-el="sauceFull" cx="150" cy="150" r="${SAUCE_R}" fill="#E8452C"/>
              </g>
              <path class="pzm-fade" data-el="cheeseFull" d="M150 48 Q180 42 204 62 Q238 72 244 108 Q262 140 248 172 Q250 208 216 224 Q192 252 156 246 Q120 258 94 230 Q58 220 54 184 Q38 152 54 122 Q54 82 90 68 Q116 42 150 48 Z" fill="#FFDB6B" opacity=".9"/>
              <g data-el="cheese"></g>
              <g data-el="toppings"></g>
              <circle class="pzm-browned" data-el="browned" cx="150" cy="150" r="137" fill="url(#${uid}-brown)"/>
            </g>
            <g data-el="cuts" stroke-linecap="round"></g>
            <g data-el="slices"></g>
          </svg>
        </div>
        <div class="pzm-steam"><i></i><i></i><i></i></div>
        <div class="pzm-tool idle"></div>
      </div>
      <div class="pzm-tray"></div>
    </div>`;
  const $ = (sel) => root.querySelector(sel);
  const layer = (name) => root.querySelector(`[data-el="${name}"]`);
  const buddyEl = $('.pzm-buddy');
  const bubble = $('.pzm-bubble');
  const board = $('.pzm-board');
  const pizza = $('.pzm-pizza');
  const pizzaSvg = $('.pzm-pizza > svg');
  const oven = $('.pzm-oven');
  const steam = $('.pzm-steam');
  const tool = $('.pzm-tool');
  const tray = $('.pzm-tray');
  container.appendChild(root);

  function setMood(mood) {
    buddyEl.innerHTML = character.svg(mood);
  }
  function say(text, spoken = text) {
    bubble.textContent = text;
    audio.speak(spoken);
  }
  function hud(done, hintText, speakText) {
    ctx.setHud({ title: GAME_META.title, hintText, progressCurrent: done, progressTotal: 3, speakText });
  }

  // One big tray button per step. It performs the step too, so nothing depends on dragging.
  function actionTray({ label, icon = '', color = 'coral', meter = false, onPress }) {
    const btn = el('button', { type: 'button', className: `kid-btn ${color} pzm-action pulse`, 'aria-label': label });
    btn.innerHTML = `${icon}<span>${label}</span>`;
    listen(btn, 'click', () => {
      if (busy) return;
      audio.unlock();
      onPress();
    });
    tray.replaceChildren(btn);
    if (meter) {
      const bar = el('div', { className: 'pzm-meter' }, el('i'));
      tray.appendChild(bar);
      return (p) => {
        bar.firstChild.style.transform = `scaleX(${clamp(p, 0, 1)})`;
      };
    }
    return () => {};
  }

  // ---------- Stage 1: dough, sauce, cheese ----------
  let setMeter = () => {};
  let rolled = 0;

  function drawDough() {
    const s = 0.5 + rolled * 0.5;
    layer('dough').setAttribute('transform', `translate(150 150) scale(${s}) translate(-150 -150)`);
  }

  function startRoll() {
    step = 'roll';
    drawDough();
    tool.className = 'pzm-tool idle';
    tool.innerHTML = ICON_PIN;
    tool.style.left = '50%';
    tool.style.top = '50%';
    setMeter = actionTray({ label: 'Roll!', icon: ICON_PIN, meter: true, onPress: () => roll(0.17) });
    hud(0, 'Roll the dough flat', 'Roll the dough!');
    say('Roll the dough!');
  }

  function roll(amount) {
    if (busy || step !== 'roll') return;
    const before = Math.floor(rolled * 6);
    rolled = Math.min(1, rolled + amount);
    if (Math.floor(rolled * 6) !== before) audio.play('flip');
    drawDough();
    setMeter(rolled);
    if (rolled < 1) return;
    busy = true;
    layer('crustRing').classList.add('on');
    tool.classList.add('hidden');
    replay(pizzaSvg, 'pzm-bounce');
    audio.play('success');
    learn('dough');
    say('Great dough!');
    later(() => startSpread('sauce'), 1100);
  }

  const SPREADS = {
    sauce: { label: 'Sauce!', prompt: 'Tomato sauce!', hint: 'Spread the red sauce', word: 'tomato sauce', icon: ICON_SAUCE, gap: 14 },
    cheese: { label: 'Cheese!', prompt: 'Cheese!', hint: 'Sprinkle the yellow cheese', word: 'cheese', icon: ICON_CHEESE, gap: 18 },
  };
  let cells = [];
  let cellTotal = 1;
  let shredCount = 0;
  let spreadTicks = 0;

  function startSpread(kind) {
    busy = false;
    step = kind;
    const info = SPREADS[kind];
    cells = [];
    for (let x = CENTER - 88; x <= CENTER + 88; x += 22) {
      for (let y = CENTER - 88; y <= CENTER + 88; y += 22) {
        if (Math.hypot(x - CENTER, y - CENTER) <= 96) cells.push({ x, y });
      }
    }
    cellTotal = cells.length;
    tool.className = 'pzm-tool small idle';
    tool.innerHTML = info.icon;
    tool.style.left = '50%';
    tool.style.top = '50%';
    setMeter = actionTray({
      label: info.label,
      icon: info.icon,
      meter: true,
      onPress: () => {
        const cell = ctx.utils.pick(cells);
        if (cell) spread(cell.x, cell.y, 48);
      },
    });
    hud(0, info.hint, info.prompt);
    say(info.prompt);
  }

  const svgNode = (tag, attrs) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  };

  function addShreds(x, y, r, amount) {
    for (let i = 0; i < amount && shredCount < 260; i += 1) {
      shredCount += 1;
      const a = Math.random() * Math.PI * 2;
      const d = Math.sqrt(Math.random()) * r;
      let sx = x + Math.cos(a) * d - CENTER;
      let sy = y + Math.sin(a) * d - CENTER;
      const far = Math.hypot(sx, sy);
      if (far > 98) {
        sx *= 98 / far;
        sy *= 98 / far;
      }
      const g = svgNode('g', { transform: `translate(${sx + CENTER} ${sy + CENTER}) rotate(${randInt(0, 179)})` });
      g.appendChild(
        svgNode('rect', { class: 'pzm-shred', x: -11, y: -3, width: 22, height: 6, rx: 3, fill: ['#FFE27A', '#FFD43B', '#FFF0A8'][i % 3], stroke: '#F2B61E', 'stroke-width': 0.8 })
      );
      layer('cheese').appendChild(g);
    }
  }

  function spread(x, y, r) {
    if (busy || !SPREADS[step]) return;
    if (Math.hypot(x - CENTER, y - CENTER) > 138) return;
    const kind = step;
    if (kind === 'sauce') {
      layer('sauce').appendChild(svgNode('circle', { cx: x, cy: y, r, fill: '#E8452C' }));
    } else {
      addShreds(x, y, r, r > 40 ? 9 : 3);
    }
    spreadTicks += 1;
    if (spreadTicks % 4 === 1) audio.play(kind === 'sauce' ? 'bubble' : 'pop');
    cells = cells.filter((c) => Math.hypot(c.x - x, c.y - y) > r);
    const progress = (1 - cells.length / cellTotal) / 0.8;
    setMeter(progress);
    if (progress >= 1) finishSpread(kind);
  }

  function finishSpread(kind) {
    busy = true;
    setMeter(1);
    layer(`${kind}Full`).classList.add('on');
    tool.classList.add('hidden');
    if (kind === 'cheese') cells.forEach((c) => addShreds(c.x, c.y, 16, 4));
    learn(SPREADS[kind].word);
    if (kind === 'sauce') {
      audio.play('success');
      say('So saucy!');
      later(() => startSpread('cheese'), 1100);
      return;
    }
    audio.play('fanfare');
    setMood('cheer');
    say('Super cheesy!');
    hud(1, 'Great cooking!', 'Super cheesy!');
    later(startOrder, 1400);
  }

  // ---------- Stage 2: toppings order ----------
  let order = [];
  let extras = 0;
  const placed = [];
  let drag = null;

  function orderText() {
    const parts = order.map(({ topping, need }) => countPhrase(need, topping));
    return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0];
  }

  function startOrder() {
    busy = false;
    step = 'order';
    setMood('excited');
    const kinds = randInt(2, 3);
    order = shuffle(TOPPINGS)
      .slice(0, kinds)
      .map((topping) => ({ topping, need: kinds === 2 ? randInt(2, 4) : randInt(1, 3), have: 0 }));

    bubble.replaceChildren(
      ...order.map((line) => {
        const chip = el('div', { className: 'pzm-chip', role: 'img', 'aria-label': countPhrase(line.need, line.topping) });
        chip.innerHTML = `<div class="pzm-chip-main"><span>${line.need}</span>${toppingSvg(line.topping)}</div>
          <div class="pzm-dots">${'<i></i>'.repeat(line.need)}</div>`;
        line.chip = chip;
        return chip;
      })
    );

    tray.replaceChildren(
      ...shuffle(TOPPINGS).map((topping) => {
        const btn = el('button', { type: 'button', className: 'pzm-top-btn', 'aria-label': `Add ${topping.one}` });
        btn.innerHTML = `${toppingSvg(topping)}<span>${topping.label}</span>`;
        bindTopping(btn, topping);
        return btn;
      })
    );
    const prompt = `I want ${orderText()}, please!`;
    hud(1, 'Count the toppings', prompt);
    audio.speak(prompt);
  }

  function overPizza(e) {
    const r = getStageRect(pizza);
    const pt = toStagePointer(e.clientX, e.clientY);
    return Math.hypot(pt.x - (r.left + r.width / 2), pt.y - (r.top + r.height / 2)) <= r.width * 0.52;
  }

  function endDrag() {
    if (!drag) return;
    drag.ghost?.remove();
    pizza.classList.remove('target');
    drag = null;
  }

  function bindTopping(btn, topping) {
    listen(btn, 'pointerdown', (e) => {
      if (busy || drag || step !== 'order' || e.button > 0) return;
      audio.unlock();
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {
        // The pointer may already be gone on very quick taps
      }
      const pt = toStagePointer(e.clientX, e.clientY);
      drag = { btn, id: e.pointerId, x: pt.x, y: pt.y, ghost: null };
    });
    listen(btn, 'pointermove', (e) => {
      if (!drag || drag.btn !== btn || drag.id !== e.pointerId) return;
      const pt = toStagePointer(e.clientX, e.clientY);
      if (!drag.ghost) {
        if (Math.hypot(pt.x - drag.x, pt.y - drag.y) < 10) return;
        drag.ghost = el('div', { className: 'pzm-ghost' });
        drag.ghost.innerHTML = toppingSvg(topping);
        root.appendChild(drag.ghost);
      }
      const r = getStageRect(root);
      drag.ghost.style.left = `${pt.x - r.left}px`;
      drag.ghost.style.top = `${pt.y - r.top}px`;
      pizza.classList.toggle('target', overPizza(e));
    });
    listen(btn, 'pointerup', (e) => {
      if (!drag || drag.btn !== btn || drag.id !== e.pointerId) return;
      const dragged = Boolean(drag.ghost);
      endDrag();
      if (!dragged) addTopping(topping, btn);
      else if (overPizza(e)) addTopping(topping, btn, toPizza(e));
    });
    const abort = (e) => {
      if (drag && drag.btn === btn && drag.id === e.pointerId) endDrag();
    };
    listen(btn, 'pointercancel', abort);
    listen(btn, 'lostpointercapture', abort);
    listen(window, 'pointerup', abort);
    listen(window, 'pointercancel', abort);
    // Keyboard and switch-access activation arrives as a click without a pointer.
    listen(btn, 'click', (e) => {
      if (e.detail === 0) addTopping(topping, btn);
    });
  }

  function chooseSpot(wanted) {
    const clearance = (p) => Math.min(999, ...placed.map((q) => Math.hypot(p.x - q.x, p.y - q.y)));
    if (wanted) {
      const dx = wanted.x - CENTER;
      const dy = wanted.y - CENTER;
      const k = Math.min(1, 90 / (Math.hypot(dx, dy) || 1));
      const p = { x: CENTER + dx * k, y: CENTER + dy * k };
      if (clearance(p) >= 30) return p;
      const free = SPOTS.filter((s) => clearance(s) >= 30);
      if (free.length) {
        return free.reduce((a, b) => (Math.hypot(a.x - p.x, a.y - p.y) <= Math.hypot(b.x - p.x, b.y - p.y) ? a : b));
      }
    }
    return shuffle(SPOTS).reduce((a, b) => (clearance(b) > clearance(a) ? b : a));
  }

  function addTopping(topping, btn, wanted) {
    if (busy || step !== 'order') return;
    const line = order.find((o) => o.topping === topping);
    if (!line) {
      extras += 1;
      replay(btn, 'pzm-wiggle');
      audio.play('oops');
      const next = order.find((o) => o.have < o.need);
      replay(next.chip, 'pzm-bounce');
      audio.speak(`Look! We need ${next.topping.many}!`);
      return;
    }
    if (line.have >= line.need) {
      extras += 1;
      replay(btn, 'pzm-bounce');
      replay(line.chip, 'pzm-bounce');
      audio.play('flip');
      audio.speak(`We have enough ${topping.many}!`);
      return;
    }

    const spot = chooseSpot(wanted);
    placed.push(spot);
    line.have += 1;
    const g = svgNode('g', { transform: `translate(${spot.x} ${spot.y}) rotate(${randInt(-25, 25)}) scale(1.22)` });
    g.innerHTML = `<g class="pzm-drop">${topping.art}</g>`;
    layer('toppings').appendChild(g);
    popCount(line.have, spot);
    line.chip.querySelectorAll('i')[line.have - 1].classList.add('on');
    audio.play('pop');
    audio.speak(`${capitalize(countPhrase(line.have, topping))}!`);
    learn(topping.word);
    if (line.have === line.need) {
      line.chip.classList.add('done');
      btn.classList.add('full');
    }
    if (order.every((o) => o.have === o.need)) finishOrder();
  }

  function popCount(n, spot) {
    const b = getStageRect(board);
    const r = getStageRect(pizza);
    const tag = el('div', { className: 'pzm-count' }, String(n));
    tag.style.left = `${r.left - b.left + (spot.x / 300) * r.width}px`;
    tag.style.top = `${r.top - b.top + (spot.y / 300) * r.height}px`;
    board.appendChild(tag);
    later(() => tag.remove(), 950);
  }

  function finishOrder() {
    busy = true;
    later(() => {
      audio.play('fanfare');
      confetti(22);
      setMood('cheer');
      say('Perfect! That is my order!');
      hud(2, 'Perfect order!', 'Perfect! That is my order!');
      later(startBake, 1900);
    }, 900);
  }

  // ---------- Stage 3: bake, slice, serve ----------
  function startBake() {
    busy = false;
    step = 'bake';
    setMood('happy');
    oven.classList.add('on');
    pizza.classList.add('wait');
    actionTray({ label: 'Bake!', icon: '🔥', onPress: bake });
    hud(2, 'Slide the pizza into the oven', 'Put the pizza in the oven!');
    say('Put the pizza in the oven!');
  }

  function bake() {
    if (busy || step !== 'bake') return;
    busy = true;
    step = 'baking';
    learn('oven', 'kitchen');
    pizza.classList.remove('wait', 'dragging');
    pizza.classList.add('in');
    pizza.style.removeProperty('--dx');
    pizza.style.removeProperty('--dy');
    audio.play('jump');
    tray.replaceChildren();
    later(() => {
      oven.classList.add('hot');
      steam.classList.add('on');
      layer('browned').classList.add('on');
      bubble.textContent = 'Baking... mmm!';
      [3, 2, 1].forEach((n, i) => {
        later(() => {
          tray.replaceChildren(el('div', { className: 'pzm-timer' }, String(n)));
          audio.play('bubble');
          audio.speak(`${capitalize(NUMBER_WORDS[n])}!`);
        }, i * 1000);
      });
      later(baked, 3000);
    }, 550);
  }

  function baked() {
    audio.play('ding');
    oven.classList.remove('hot', 'on');
    pizza.classList.remove('in');
    setMood('excited');
    say('Ding! It is ready!');
    later(startSlice, 1300);
  }

  const cutsLeft = ['v', 'h'];
  const cutLine = (dir) => (dir === 'v' ? { x1: 150, y1: 14, x2: 150, y2: 286 } : { x1: 14, y1: 150, x2: 286, y2: 150 });

  function drawGuide() {
    const cuts = layer('cuts');
    cuts.querySelector('.pzm-guide')?.remove();
    if (!cutsLeft.length) return;
    cuts.appendChild(svgNode('line', { class: 'pzm-guide', ...cutLine(cutsLeft[0]), stroke: '#FFFFFF', 'stroke-width': 5 }));
  }

  function startSlice() {
    busy = false;
    step = 'slice';
    steam.classList.remove('on');
    drawGuide();
    actionTray({ label: 'Slice!', icon: '🔪', color: 'yellow', onPress: () => slice() });
    hud(2, 'Slice the pizza', 'Slice the pizza!');
    say('Slice the pizza!');
  }

  function slice(dir) {
    if (busy || step !== 'slice') return;
    const cut = cutsLeft.includes(dir) ? dir : cutsLeft[0];
    cutsLeft.splice(cutsLeft.indexOf(cut), 1);
    layer('cuts').appendChild(svgNode('line', { class: 'pzm-cut', ...cutLine(cut), stroke: '#9A4B16', 'stroke-width': 5 }));
    drawGuide();
    audio.play('slice');
    if (cutsLeft.length) {
      say('Two slices!');
      return;
    }
    busy = true;
    learn('slice', 'kitchen');
    say('Four slices!');
    later(splitSlices, 380);
    later(startServe, 1400);
  }

  function splitSlices() {
    const slices = layer('slices');
    const layers = layer('layers');
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((d, i) => {
      const piece = svgNode('g', { class: 'pzm-slice' });
      const clip = svgNode('g', { 'clip-path': `url(#${uid}-q${i})` });
      const copy = layers.cloneNode(true);
      // Copies must not answer layer() lookups or replay their entrance animations.
      copy.removeAttribute('data-el');
      copy.querySelectorAll('[data-el]').forEach((n) => n.removeAttribute('data-el'));
      copy.querySelectorAll('.pzm-drop, .pzm-shred').forEach((n) => n.classList.remove('pzm-drop', 'pzm-shred'));
      clip.appendChild(copy);
      piece.appendChild(clip);
      slices.appendChild(piece);
      void piece.getBoundingClientRect();
      piece.style.transform = `translate(${d[0] * 7}px, ${d[1] * 7}px)`;
    });
    layers.style.display = 'none';
    layer('cuts').style.display = 'none';
  }

  function startServe() {
    busy = false;
    step = 'serve';
    actionTray({ label: 'Serve!', icon: '🍽️', color: 'mint', onPress: serve });
    hud(2, 'Serve your pizza', `Serve the pizza to ${character.name}!`);
    say(`${character.name} is hungry!`, `Serve the pizza to ${character.name}!`);
  }

  function serve() {
    if (busy || step !== 'serve') return;
    busy = true;
    step = 'done';
    tray.replaceChildren();
    root.classList.add('serving');
    setMood('cheer');
    audio.play('jump');
    say('Yum yum yum!');
    [...layer('slices').children].forEach((piece, i) => {
      later(() => {
        piece.style.transform = 'translate(0px, -170px) scale(.15)';
        piece.style.opacity = '0';
        replay(buddyEl, 'munch');
        audio.play('pop');
      }, 700 + i * 480);
    });
    later(() => {
      hud(3, 'All done!', 'Yummy! Thank you!');
      say('Yummy! Thank you!');
      audio.play('success');
      confetti(26);
    }, 2750);
    later(() => {
      ctx.completeRound({
        stars: 3,
        score: Math.max(70, 100 - extras * 5),
        words,
        summary: `You made a pizza with ${orderText()}!`,
      });
    }, 4300);
  }

  // ---------- Board input (tap or swipe) ----------
  let stroke = null;

  function toPizza(e) {
    const r = getStageRect(pizza);
    const pt = toStagePointer(e.clientX, e.clientY);
    const w = Math.max(1, r.width);
    const h = Math.max(1, r.height);
    return { x: ((pt.x - r.left) / w) * 300, y: ((pt.y - r.top) / h) * 300 };
  }
  function moveTool(e) {
    const b = getStageRect(board);
    const pt = toStagePointer(e.clientX, e.clientY);
    tool.classList.remove('idle');
    tool.style.left = `${clamp(pt.x - b.left, 0, b.width)}px`;
    tool.style.top = `${clamp(pt.y - b.top, 0, b.height)}px`;
  }

  listen(board, 'pointerdown', (e) => {
    if (busy || stroke || e.button > 0) return;
    audio.unlock();
    try {
      board.setPointerCapture(e.pointerId);
    } catch {
      // Safe to continue without capture
    }
    const pt = toStagePointer(e.clientX, e.clientY);
    stroke = { id: e.pointerId, step, x: pt.x, y: pt.y, lastX: pt.x, lastY: pt.y, at: toPizza(e), far: 0 };
    if (step === 'roll') {
      moveTool(e);
      roll(0.08);
    } else if (SPREADS[step]) {
      moveTool(e);
      spread(stroke.at.x, stroke.at.y, 46);
    } else if (step === 'bake') {
      pizza.classList.add('dragging');
    }
  });

  listen(board, 'pointermove', (e) => {
    if (!stroke || stroke.id !== e.pointerId) return;
    const pt = toStagePointer(e.clientX, e.clientY);
    const dist = Math.hypot(pt.x - stroke.lastX, pt.y - stroke.lastY);
    stroke.lastX = pt.x;
    stroke.lastY = pt.y;
    stroke.far = Math.max(stroke.far, Math.hypot(pt.x - stroke.x, pt.y - stroke.y));
    // A stroke belongs to the step it began in, so one long swipe cannot skip ahead.
    if (busy || stroke.step !== step) return;
    if (step === 'roll') {
      moveTool(e);
      roll((dist / Math.max(1, getStageRect(board).height)) * 0.4);
    } else if (SPREADS[step]) {
      moveTool(e);
      const to = toPizza(e);
      const from = stroke.at;
      const span = Math.hypot(to.x - from.x, to.y - from.y);
      const gap = SPREADS[step].gap;
      if (span < gap || !Number.isFinite(span)) return;
      const hops = Math.min(24, Math.ceil(span / 24));
      for (let i = 1; i <= hops; i += 1) {
        spread(from.x + ((to.x - from.x) * i) / hops, from.y + ((to.y - from.y) * i) / hops, 32);
      }
      stroke.at = to;
    } else if (step === 'bake') {
      pizza.style.setProperty('--dx', `${pt.x - stroke.x}px`);
      pizza.style.setProperty('--dy', `${pt.y - stroke.y}px`);
    }
  });

  function endStroke(e, cancelled) {
    if (!stroke || stroke.id !== e.pointerId) return;
    const s = stroke;
    stroke = null;
    pizza.classList.remove('dragging');
    const pt = toStagePointer(e.clientX, e.clientY);
    const dx = pt.x - s.x;
    const dy = pt.y - s.y;
    if (s.step === 'bake') {
      pizza.style.removeProperty('--dx');
      pizza.style.removeProperty('--dy');
    }
    if (cancelled || busy || s.step !== step) return;
    if (step === 'roll' && s.far < 10) roll(0.1);
    else if (step === 'bake' && (s.far < 12 || dy < -30)) bake();
    else if (step === 'slice') slice(s.far < 30 ? undefined : Math.abs(dx) > Math.abs(dy) ? 'h' : 'v');
    else if (step === 'serve') serve();
  }
  listen(board, 'pointerup', (e) => endStroke(e, false));
  listen(board, 'pointercancel', (e) => endStroke(e, true));
  listen(board, 'lostpointercapture', (e) => endStroke(e, true));
  listen(window, 'pointerup', (e) => endStroke(e, false));
  listen(window, 'pointercancel', (e) => endStroke(e, true));

  setMood('happy');
  startRoll();

  return {
    unmount() {
      disposed = true;
      timers.forEach(clearTimeout);
      timers.clear();
      listeners.abort();
      drag = null;
      stroke = null;
      root.remove();
    },
  };
}
