// Dentist Visit — a five-stage clinic adventure
// 1. Brush dirty teeth  2. X-ray scan  3. Vacuum silly germs  4. Fill the cavity  5. Shape braces
//
// Every play surface is a 400x300 SVG stage fitted with "meet" and visible overflow, so one set of
// coordinates works in portrait, short landscape and desktop. Pointer input is converted to stage units.

const iconSvg = `
  <svg viewBox="0 0 180 120" width="100%" height="100%" aria-hidden="true">
    <rect width="180" height="120" rx="16" fill="#B9F3E2"/>
    <g stroke="#FFFFFF" stroke-width="2" opacity="0.7">
      <path d="M0 26H180M0 52H180M0 78H180M30 0V92M60 0V92M90 0V92M120 0V92M150 0V92"/>
    </g>
    <path d="M0 92H180V104Q180 120 164 120H16Q0 120 0 104Z" fill="#7FDCC6"/>
    <path d="M0 5Q45 21 90 7T180 6" fill="none" stroke="#8C7BE8" stroke-width="1.8"/>
    <path d="M24 13c-3-5-10 0 0 7c10-7 3-12 0-7Z" fill="#FF7FB2"/>
    <path d="M150 11l2 4 5 .6-3.600 3 1 5-4.400-2.500-4.400 2.500 1-5-3.600-3 5-.6Z" fill="#FFD54A"/>
    <rect x="28" y="26" width="92" height="104" rx="30" fill="#8C7BFF"/>
    <rect x="37" y="34" width="74" height="96" rx="24" fill="#A99CFF"/>
    <path d="M38 120Q40 94 74 94T110 120Z" fill="#FF9F45"/>
    <path d="M52 120Q52 97 74 97T96 120Z" fill="#E8F8FF"/>
    <path d="M36 54L38 20L64 36Z" fill="#FF9F45" stroke="#E87722" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M112 54L110 20L84 36Z" fill="#FF9F45" stroke="#E87722" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M42 42L43 28L55 36ZM106 42L105 28L93 36Z" fill="#FFC2D4"/>
    <ellipse cx="74" cy="66" rx="42" ry="37" fill="#FF9F45" stroke="#E87722" stroke-width="2.500"/>
    <path d="M74 31V42M64 33L66 42M84 33L82 42" stroke="#E87722" stroke-width="3.500" stroke-linecap="round"/>
    <ellipse cx="74" cy="80" rx="31" ry="20" fill="#FFEBD3"/>
    <circle cx="57" cy="57" r="6.500" fill="#2D2246"/><circle cx="55" cy="54.500" r="2.400" fill="#FFF"/>
    <circle cx="91" cy="57" r="6.500" fill="#2D2246"/><circle cx="89" cy="54.500" r="2.400" fill="#FFF"/>
    <circle cx="43" cy="71" r="5.500" fill="#FF7F9F" opacity="0.6"/><circle cx="105" cy="71" r="5.500" fill="#FF7F9F" opacity="0.6"/>
    <path d="M70 65H78L74 69.500Z" fill="#D9486E"/>
    <path d="M50 74Q74 79 98 74Q96 97 74 97T50 74Z" fill="#8E1D4A" stroke="#C2416B" stroke-width="2"/>
    <path d="M53.500 76Q74 80 94.500 76L93 84Q74 88 55 84Z" fill="#FFF"/>
    <path d="M64 78V86M74 79V87M84 78V86" stroke="#D5E3F0" stroke-width="1.500"/>
    <g transform="translate(88 84) rotate(-32)">
      <rect x="18" y="-6" width="82" height="14" rx="7" fill="#29A9FF" stroke="#0B76C4" stroke-width="2.500"/>
      <rect x="28" y="-3" width="50" height="4" rx="2" fill="#A6DEFF"/>
      <rect x="-14" y="-5" width="36" height="13" rx="6" fill="#29A9FF" stroke="#0B76C4" stroke-width="2.500"/>
      <path d="M-11 -5V-18H-4V-5M-3 -5V-18H4V-5M5 -5V-18H12V-5" fill="#FFF" stroke="#7CCBF5" stroke-width="2"/>
      <path d="M-13 -18Q-10 -28 -3 -23Q3 -31 8 -23Q17 -24 14 -17Z" fill="#7DF0CF" stroke="#2CBF9A" stroke-width="1.600"/>
    </g>
    <circle cx="60" cy="99" r="5" fill="#FFF" opacity="0.9"/><circle cx="69" cy="104" r="3.500" fill="#FFF" opacity="0.9"/>
    <path d="M147 74l4 9 9 4-9 4-4 9-4-9-9-4 9-4Z" fill="#FFD43B" stroke="#F08C00" stroke-width="1.500"/>
    <path d="M136 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#FFF"/>
    <path d="M166 100l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#FFF"/>
  </svg>
`;

export const GAME_META = {
  id: 'dentist-visit',
  title: 'Dentist Visit',
  subtitle: 'Brush, X-Ray & Braces',
  badge: 'CLINIC',
  color: '#FF70A6',
  accent: '#FFE8F3',
  shade: '#FFADCF',
  iconSvg,
};

const TOTAL_STAGES = 5;
const VIEW_W = 400;
const VIEW_H = 300;
const SVG_NS = 'http://www.w3.org/2000/svg';

// Camera presets for the patient drawing: scene = local * s + (x, y)
const CAMERAS = {
  brush: { x: 0, y: 12, s: 1 },
  xray: { x: 76, y: 14, s: 0.62 },
  dive: { x: -390, y: -290, s: 2.5 },
  braces: { x: -172, y: -172, s: 1.86 },
  finale: { x: 20, y: 24, s: 0.9 },
};

const STAINS = [
  { x: 130, y: 181, kind: 'yellow' },
  { x: 165, y: 177, kind: 'broccoli' },
  { x: 200, y: 180, kind: 'crumb' },
  { x: 271, y: 182, kind: 'broccoli' },
  { x: 236, y: 178, kind: 'yellow' },
  { x: 164, y: 240, kind: 'crumb' },
  { x: 200, y: 245, kind: 'broccoli' },
  { x: 237, y: 240, kind: 'yellow' },
];

const SORE_TOOTH = { x: 236, y: 178 };
const CAVITY = { x: 42, y: -62 };
const MONITOR_TOOTH = { x: 200, y: 162 };
const GERM_ZOOM = 1.18;
const FILL_ZOOM = 1.36;

const BRACES = [
  { kind: 'diamond', name: 'Orange diamond', color: '#FF922B', dark: '#D9480F' },
  { kind: 'rectangle', name: 'Blue rectangle', color: '#339AF0', dark: '#1864AB' },
  { kind: 'cross', name: 'Yellow cross', color: '#FFD43B', dark: '#E08E00' },
  { kind: 'triangle', name: 'Green triangle', color: '#40C057', dark: '#2B8A3E' },
  { kind: 'oval', name: 'Pink oval', color: '#FF6FB1', dark: '#C2255C' },
].map((brace, i) => {
  const x = 120 + i * 40;
  const t = (x - 96) / 208;
  return { ...brace, x, y: 186 + 64 * t * (1 - t) };
});

const RAINBOW = ['#FF6B6B', '#FFA94D', '#FFD43B', '#51CF66', '#4DABF7', '#B197FC'];

const STAR_PATH = 'M0 -12L3.200 -3.200L12 0L3.200 3.200L0 12L-3.200 3.200L-12 0L-3.200 -3.200Z';
const TOOTH_PATH =
  'M-78 -40C-82 -92 -40 -102 -4 -86C34 -104 84 -90 78 -38C76 0 62 26 56 62C52 94 30 98 22 66C16 40 -12 40 -20 66C-28 98 -52 92 -56 60C-62 26 -76 0 -78 -40Z';
const CAVITY_PATH = 'M-21 -13L-11 -21L-2 -16L9 -23L15 -12L24 -8L18 3L21 14L8 14L0 23L-9 14L-21 13L-17 1Z';

const STYLES = `
.dv-root {
  position: absolute; inset: 0; overflow: hidden;
  container: dv / size;
  font-family: var(--font-display); color: var(--ink);
  user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;
}
.dv-root [hidden] { display: none !important; }
.dv-root svg { display: block; }

/* Clinic room */
.dv-wall {
  position: absolute; inset: 0;
  background:
    linear-gradient(rgba(255,255,255,.75) 3px, transparent 3px) 0 0 / 54px 54px,
    linear-gradient(90deg, rgba(255,255,255,.75) 3px, transparent 3px) 0 0 / 54px 54px,
    linear-gradient(180deg, #C9F7E9 0%, #A8EEDB 100%);
}
.dv-floor {
  position: absolute; left: 0; right: 0; bottom: 0; height: 21%;
  background: linear-gradient(180deg, #FFFFFF 0 7px, #6FD3BD 7px 11px, #8CE3CF 11px, #74D6C0 100%);
}
.dv-lights { position: absolute; top: 0; left: 50%; width: 1120px; height: 52px; margin-left: -560px; }
.dv-bulb { animation: dvTwinkle 1.8s ease-in-out infinite; }

/* Layout: portrait first, side column when the stage is wide */
.dv-layout {
  position: absolute; inset: 0; padding: 26px 8px 10px;
  display: grid; gap: 6px;
  grid-template: "helper helper" auto "tray board" minmax(0, 1fr) "dock dock" auto / auto minmax(0, 1fr);
}
.dv-helper { grid-area: helper; z-index: 3; display: flex; align-items: center; gap: 4px; min-width: 0; pointer-events: none; }
.dv-doctor { position: relative; flex: 0 0 auto; height: 88px; aspect-ratio: 100 / 124; }
.dv-doctor > div { position: absolute; left: 0; top: 0; width: 100%; aspect-ratio: 1; }
.dv-doctor > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.dv-doctor.cheer { animation: dvJump .55s ease 2; }
.dv-doctor .dv-wave { transform-origin: 82px 104px; animation: dvWave 1.5s ease-in-out infinite; }
.dv-bubble {
  position: relative; flex: 1 1 auto; min-width: 0; padding: 8px 12px 9px;
  background: #FFFFFF; border: 3px solid #FFB3D3; border-radius: 20px; box-shadow: 0 4px 0 #FF8FBD;
  font-weight: 700; font-size: 1.02rem; line-height: 1.15; text-align: center;
}
.dv-say { text-wrap: balance; }
.dv-say span { white-space: nowrap; }
.dv-bubble::before {
  content: ''; position: absolute; left: -9px; top: 50%; width: 13px; height: 13px; margin-top: -8px;
  background: #FFFFFF; border: 3px solid #FFB3D3; border-top: 0; border-right: 0; transform: rotate(45deg);
}
.dv-meter { height: 11px; margin-top: 6px; border-radius: 99px; background: #E9EEF7; overflow: hidden; }
.dv-meter > i {
  display: block; height: 100%; width: 0; border-radius: 99px;
  background: linear-gradient(90deg, #FF70A6, #FFD43B 55%, #38D9A9); transition: width .25s ease;
}
.dv-board { grid-area: board; position: relative; z-index: 1; min-width: 0; min-height: 0; touch-action: none; cursor: pointer; }
.dv-scene { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.dv-poster { position: absolute; left: 0; top: 2px; width: 104px; transform: rotate(-4deg); }
.dv-sink { position: absolute; right: -4px; bottom: -8px; width: 112px; }
.dv-dock { grid-area: dock; z-index: 3; display: flex; justify-content: center; align-items: center; }
.dv-tool-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 60px; min-width: 172px; padding: 4px 22px 4px 12px; border-radius: 99px;
  background: linear-gradient(180deg, #FF8FBD, #FF5C9A); color: #FFFFFF;
  border: 3px solid #FFFFFF; box-shadow: 0 6px 0 #CF2F70, 0 10px 18px rgba(207, 47, 112, .3);
  font-weight: 700; font-size: 1.22rem; text-shadow: 0 2px 0 rgba(150, 20, 75, .4);
  transition: transform .1s ease, box-shadow .1s ease;
}
.dv-tool-btn svg { width: 46px; height: 46px; flex: 0 0 auto; }
.dv-tool-btn:active { transform: translateY(4px); box-shadow: 0 2px 0 #CF2F70; }
.dv-tool-btn:disabled { opacity: .55; }
.dv-tool-btn.nudge { animation: dvNudge .8s ease-in-out infinite; }

/* Brace tray */
.dv-tray {
  grid-area: tray; z-index: 3; align-self: center; display: grid; gap: 4px; padding: 5px;
  background: linear-gradient(180deg, #A78BFF, #7950F2); border: 3px solid #FFFFFF; border-radius: 22px;
  box-shadow: 0 6px 0 #5F3DC4, 0 10px 18px rgba(95, 61, 196, .3); animation: dvTrayIn .45s cubic-bezier(.22, 1.3, .36, 1);
}
.dv-tray:not([hidden]) + .dv-board { margin-right: -8px; }
.dv-brace-btn {
  width: 50px; height: 50px; padding: 5px; border-radius: 15px; background: rgba(255, 255, 255, .92);
  box-shadow: inset 0 -4px 0 #DCD2FF; touch-action: none; cursor: grab;
}
.dv-brace-btn svg { width: 100%; height: 100%; pointer-events: none; }
.dv-brace-btn.used { opacity: .3; pointer-events: none; }
.dv-brace-btn.held svg { opacity: .2; }
.dv-ghost { position: absolute; left: 0; top: 0; width: 62px; height: 62px; margin: -31px 0 0 -31px; z-index: 9; pointer-events: none; }
.dv-ghost svg { width: 100%; height: 100%; filter: drop-shadow(0 6px 5px rgba(40, 20, 80, .35)); }

/* Zoomed X-ray monitor */
.dv-monitor {
  position: absolute; inset: 0; margin: auto; max-width: 860px; overflow: hidden; z-index: 2;
  border: 9px solid #9775FA; border-radius: 28px;
  box-shadow: inset 0 0 0 3px #5F3DC4, inset 0 0 60px rgba(190, 150, 255, .55), 0 6px 0 #5F3DC4, 0 12px 26px rgba(60, 30, 140, .35);
  background:
    linear-gradient(rgba(180, 150, 255, .16) 2px, transparent 2px) 0 0 / 30px 30px,
    linear-gradient(90deg, rgba(180, 150, 255, .16) 2px, transparent 2px) 0 0 / 30px 30px,
    radial-gradient(circle at 50% 45%, #7A55E0 0%, #44289F 55%, #2B1770 100%);
  animation: dvMonitorIn .6s cubic-bezier(.22, 1.15, .36, 1) both;
}
.dv-monitor.leaving { animation: dvMonitorOut .4s ease both; }
.dv-scanline {
  position: absolute; left: 0; right: 0; top: 0; height: 26%; pointer-events: none;
  background: linear-gradient(180deg, transparent, rgba(120, 255, 210, .2) 92%, rgba(160, 255, 225, .75));
  animation: dvScan 3.4s linear infinite;
}

/* Shouts */
.dv-shout {
  position: absolute; left: 50%; bottom: 5%; z-index: 8; pointer-events: none; white-space: nowrap;
  padding: 6px 22px 8px; border-radius: 99px; background: #FFFFFF; border: 4px solid #FFD43B; box-shadow: 0 6px 0 #F59F00;
  font-weight: 700; font-size: clamp(1.45rem, 8cqmin, 3rem); color: #E64980; animation: dvShout 1.6s ease both;
}

/* Patient acting */
.dv-cam { transition: transform .95s cubic-bezier(.45, .05, .25, 1); }
.dv-eye { transform-box: fill-box; transform-origin: center; animation: dvBlink 4.2s infinite; }
.dv-brow { transform-box: fill-box; transform-origin: center; transition: transform .3s ease; }
.dv-ear { transform-box: fill-box; transform-origin: 50% 100%; animation: dvEar 3.7s ease-in-out infinite; }
.dv-tears, .dv-eyes-happy, .dv-ouch { opacity: 0; }
.dv-patient[data-mood="dirty"] .dv-head, .dv-patient[data-mood="sore"] .dv-head { animation: dvShiver .24s linear infinite; }
.dv-patient[data-mood="dirty"] .dv-brow.l, .dv-patient[data-mood="sore"] .dv-brow.l { transform: rotate(-20deg); }
.dv-patient[data-mood="dirty"] .dv-brow.r, .dv-patient[data-mood="sore"] .dv-brow.r { transform: rotate(20deg); }
.dv-patient[data-mood="dirty"] .dv-tears { opacity: 1; }
.dv-patient[data-mood="sore"] .dv-ouch { opacity: 1; animation: dvPulse .8s ease-in-out infinite; }
.dv-patient[data-mood="happy"] .dv-eyes-open { opacity: 0; }
.dv-patient[data-mood="happy"] .dv-eyes-happy { opacity: 1; }
.dv-patient[data-mood="happy"] .dv-brow { transform: translateY(-9px); }
.dv-patient[data-mood="happy"] .dv-head { animation: dvHappy .8s ease-in-out infinite; }
.dv-patient[data-mood="calm"] .dv-head { animation: dvBreathe 2.8s ease-in-out infinite; }
.dv-patient[data-mouth="open"] .dv-grin, .dv-patient[data-mouth="grin"] .dv-open { display: none; }
.dv-enamel { fill: #FFF3C9; transition: fill .8s ease; }
.dv-patient.clean .dv-enamel { fill: #FFFFFF; }
.dv-pop { transform-box: fill-box; transform-origin: center; animation: dvPop .3s cubic-bezier(.22, 1.6, .36, 1) both; }
.dv-foam.rinse { transition: transform 1s ease-in, opacity 1s ease-in; transform: translateY(-120px); opacity: 0; }
.dv-scrub { animation: dvScrub .16s linear infinite alternate; }
.dv-float { animation: dvFloat 1.3s ease-in-out infinite; }
.dv-ring { transform-box: fill-box; transform-origin: center; animation: dvRing 1.3s ease-out infinite; }
.dv-ribs { transform-box: fill-box; transform-origin: center; animation: dvBreathe2 1.9s ease-in-out infinite; }
.dv-heart { transform-box: fill-box; transform-origin: center; animation: dvPulse .75s ease-in-out infinite; }
.dv-spark { transform-box: fill-box; transform-origin: center; animation: dvSpark .85s ease-out both; }
.dv-soap { animation: dvSoap 3.2s ease-in infinite; }
.dv-lamp { transform-origin: 356px -60px; animation: dvLamp 4.5s ease-in-out infinite; }
.dv-lamp-rig { transition: transform .7s ease-in-out; }
.dv-main.close-up .dv-lamp-rig { transform: translate(260px, -260px); }
.dv-main { transition: opacity .35s ease; }
.dv-main.faded { opacity: 0; }

/* Tooth acting */
.dv-tooth-cam { transition: transform .8s cubic-bezier(.45, .05, .25, 1); }
.dv-tooth[data-mood="scared"] { animation: dvShiver .2s linear infinite; }
.dv-tooth[data-mood="happy"] { animation: dvToothJump .7s ease-in-out infinite; }
.dv-tooth[data-mood="calm"] { animation: dvBreathe 2.4s ease-in-out infinite; }
.dv-tooth[data-mood="happy"] .dv-t-sad, .dv-tooth[data-mood="calm"] .dv-t-sad,
.dv-tooth[data-mood="scared"] .dv-t-happy { display: none; }
.dv-germ-wiggle { animation: dvGerm .7s ease-in-out infinite; }
.dv-sucking { animation: dvGulp .22s ease-in-out infinite; }
.dv-paste { transition: fill .7s ease, opacity .7s ease; }
.dv-crack { transition: opacity .6s ease; }
.dv-gleam { animation: dvGleam .9s ease-in-out both; }
.dv-buffer { animation: dvSpin .35s linear infinite; }

/* Braces */
.dv-slot { animation: dvSlot 1.2s ease-in-out infinite; }
.dv-rainbow path { stroke-dasharray: 700; stroke-dashoffset: 700; }
.dv-rainbow.on path { transition: stroke-dashoffset 1.1s ease-out; stroke-dashoffset: 0; }

@keyframes dvTwinkle { 50% { opacity: .5; } }
@keyframes dvWave { 50% { transform: rotate(-22deg); } }
@keyframes dvJump { 40% { transform: translateY(-9px) rotate(-5deg); } 70% { transform: translateY(0) rotate(4deg); } }
@keyframes dvNudge { 50% { transform: scale(1.08); filter: brightness(1.12); } }
@keyframes dvTrayIn { from { transform: translateX(-120%); } }
@keyframes dvMonitorIn { from { opacity: 0; transform: scale(.25); border-radius: 60px; } }
@keyframes dvMonitorOut { to { opacity: 0; transform: scale(.4); } }
@keyframes dvScan { from { transform: translateY(-100%); } to { transform: translateY(420%); } }
@keyframes dvShout {
  0% { opacity: 0; transform: translateX(-50%) scale(.3) rotate(-10deg); }
  16% { opacity: 1; transform: translateX(-50%) scale(1.14) rotate(3deg); }
  26%, 82% { opacity: 1; transform: translateX(-50%) scale(1) rotate(-2deg); }
  100% { opacity: 0; transform: translateX(-50%) translateY(20px) scale(.9); }
}
@keyframes dvBlink { 0%, 93%, 100% { transform: scaleY(1); } 96% { transform: scaleY(.08); } }
@keyframes dvEar { 0%, 86%, 100% { transform: rotate(0); } 90% { transform: rotate(-7deg); } 95% { transform: rotate(5deg); } }
@keyframes dvShiver { 25% { transform: translate(-1.6px, .5px); } 75% { transform: translate(1.6px, -.5px); } }
@keyframes dvHappy { 50% { transform: translateY(-7px); } }
@keyframes dvBreathe { 50% { transform: translateY(2.5px); } }
@keyframes dvBreathe2 { 50% { transform: scale(1.05); } }
@keyframes dvPulse { 50% { transform: scale(1.18); } }
@keyframes dvPop { from { opacity: 0; transform: scale(.2); } }
@keyframes dvScrub { from { transform: translate(-7px, 2px) rotate(-3deg); } to { transform: translate(7px, -2px) rotate(3deg); } }
@keyframes dvFloat { 50% { transform: translateY(-6px); } }
@keyframes dvRing { from { opacity: 1; transform: scale(.4); } to { opacity: 0; transform: scale(1.5); } }
@keyframes dvSpark { 0% { opacity: 0; transform: scale(.2) rotate(0); } 35% { opacity: 1; transform: scale(1.25) rotate(50deg); } 100% { opacity: 0; transform: scale(.4) rotate(140deg); } }
@keyframes dvSoap { 0% { opacity: 0; transform: translateY(0) scale(.5); } 20% { opacity: 1; } 100% { opacity: 0; transform: translate(6px, -46px) scale(1.1); } }
@keyframes dvLamp { 50% { transform: rotate(1.8deg); } }
@keyframes dvToothJump { 0%, 100% { transform: translateY(0) scale(1.04, .96); } 50% { transform: translateY(-20px) scale(.98, 1.03); } }
@keyframes dvGerm { 0%, 100% { transform: scale(1.06, .94) rotate(-5deg); } 50% { transform: scale(.95, 1.06) rotate(5deg); } }
@keyframes dvGulp { 50% { transform: scale(1.12, .94); } }
@keyframes dvGleam { from { transform: translateX(-190px); } to { transform: translateX(210px); } }
@keyframes dvSpin { to { transform: rotate(360deg); } }
@keyframes dvSlot { 50% { opacity: .55; } }

@container dv (min-aspect-ratio: 11/10) {
  .dv-layout {
    padding: 8px 10px 8px 12px;
    gap: 6px 8px;
    grid-template: "helper tray board" minmax(0, 1fr) "dock tray board" auto / clamp(146px, 23cqw, 236px) auto minmax(0, 1fr);
  }
  .dv-helper { flex-direction: column-reverse; justify-content: flex-start; gap: 8px; min-height: 0; padding-top: 48px; }
  .dv-doctor { height: clamp(82px, 38cqh, 270px); }
  .dv-bubble { flex: 0 0 auto; width: 100%; font-size: clamp(.86rem, 2.3cqw, 1.3rem); padding: 5px 8px 7px; }
  .dv-bubble::before { left: 50%; top: auto; bottom: -9px; margin: 0 0 0 -7px; transform: rotate(-45deg); }
  .dv-meter { margin-top: 4px; }
  .dv-tool-btn { min-width: 0; width: 100%; padding: 2px 12px 2px 8px; }
  .dv-dock { padding-bottom: 6px; }
  .dv-poster { width: clamp(84px, 15cqw, 148px); top: 5%; left: -6px; }
  .dv-sink { width: clamp(92px, 18cqw, 190px); right: -8px; }
}
@container dv (min-aspect-ratio: 11/10) and (max-height: 340px) {
  .dv-tray { grid-template-columns: 1fr 1fr; }
  .dv-tool-btn { min-height: 52px; font-size: 1.05rem; }
  .dv-tool-btn svg { width: 38px; height: 38px; }
  .dv-monitor { border-width: 6px; border-radius: 20px; }
  .dv-lights { top: -8px; }
}
@container dv (min-width: 760px) and (min-height: 480px) {
  .dv-brace-btn { width: 78px; height: 78px; border-radius: 22px; padding: 8px; }
  .dv-tray { gap: 8px; padding: 9px; border-radius: 30px; }
  .dv-ghost { width: 96px; height: 96px; margin: -48px 0 0 -48px; }
  .dv-tool-btn { min-height: 72px; font-size: 1.4rem; }
  .dv-monitor { border-width: 14px; border-radius: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .dv-root *, .dv-root { animation-iteration-count: 1 !important; }
}
`;

/* ------------------------------------------------------------------ */
/* Artwork                                                             */
/* ------------------------------------------------------------------ */

function lightsSvg() {
  const colors = ['#FF8FBD', '#FFD54A', '#8FD3FF', '#C3A6FF', '#8CE99A', '#FFB077'];
  let bulbs = '';
  for (let i = 0; i < 20; i += 1) {
    const x = 28 + i * 56;
    const y = i % 2 ? 27 : 20;
    const fill = colors[i % colors.length];
    const shape =
      i % 2
        ? `<path d="M0 5C-5 -4 -17 2 0 17C17 2 5 -4 0 5Z" fill="${fill}"/>`
        : `<path d="M0 -3L3.500 5L12 6L5.500 11.500L7.500 20L0 15.500L-7.500 20L-5.500 11.500L-12 6L-3.500 5Z" fill="${fill}"/>`;
    bulbs += `<g transform="translate(${x} ${y})"><path d="M0 -10V0" stroke="#8E7CC3" stroke-width="2"/><g class="dv-bulb" style="animation-delay:${(i % 5) * -0.36}s"><circle cy="7" r="16" fill="${fill}" opacity=".25"/>${shape}</g></g>`;
  }
  let cord = 'M0 6';
  for (let i = 0; i < 10; i += 1) cord += `Q${56 + i * 112} 26 ${112 + i * 112} 6`;
  return `<svg class="dv-lights" viewBox="0 0 1120 52" aria-hidden="true"><path d="${cord}" fill="none" stroke="#8E7CC3" stroke-width="2.500"/>${bulbs}</svg>`;
}

function posterSvg() {
  const arcs = RAINBOW.slice(0, 5)
    .map((c, i) => `<path d="M${28 + i * 7} 74a${42 - i * 7} ${42 - i * 7} 0 0 1 ${84 - i * 14} 0" stroke="${c}"/>`)
    .join('');
  return `<svg class="dv-poster" viewBox="0 0 140 116" aria-hidden="true">
    <rect x="3" y="6" width="134" height="108" rx="12" fill="#5BBFA8" opacity=".35"/>
    <rect x="3" y="3" width="134" height="106" rx="12" fill="#FFFDF4" stroke="#FF9CC4" stroke-width="5"/>
    <g fill="none" stroke-width="7">${arcs}</g>
    <g fill="#FFFFFF" stroke="#CFE6FF" stroke-width="2"><path d="M14 80a9 9 0 0 1 9-13a10 10 0 0 1 19 2a7 7 0 0 1 1 11Z"/><path d="M97 80a9 9 0 0 1 9-13a10 10 0 0 1 19 2a7 7 0 0 1 1 11Z"/></g>
    <text x="70" y="100" text-anchor="middle" font-size="19" font-weight="700" fill="#7048E8" style="font-family:var(--font-display)">THANK YOU!</text>
    <circle cx="70" cy="5" r="5" fill="#FF6B6B"/>
  </svg>`;
}

function sinkSvg() {
  const soap = [
    [42, 58, 7, 0], [60, 54, 10, -0.8], [78, 58, 6, -1.5], [52, 50, 5, -2.1], [70, 48, 8, -2.7],
  ]
    .map(
      ([x, y, r, d]) =>
        `<g class="dv-soap" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" fill-opacity=".65" stroke="#8FD8FF" stroke-width="1.500"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.25}" fill="#FFF"/></g>`
    )
    .join('');
  return `<svg class="dv-sink" viewBox="0 0 130 160" aria-hidden="true">
    <path d="M52 88H82L88 156H46Z" fill="#FF9CC4" stroke="#E8689F" stroke-width="3"/>
    <path d="M96 66V38Q96 26 84 26T72 38V42" fill="none" stroke="#8FA6C9" stroke-width="9" stroke-linecap="round"/>
    <path d="M96 66V38Q96 26 84 26T72 38V42" fill="none" stroke="#DCE8F8" stroke-width="4" stroke-linecap="round"/>
    <circle cx="106" cy="54" r="7" fill="#FFD54A" stroke="#E8A200" stroke-width="2"/>
    <path d="M8 66H126Q124 104 88 106H46Q10 104 8 66Z" fill="#FFB8D6" stroke="#E8689F" stroke-width="3"/>
    <rect x="3" y="60" width="126" height="14" rx="7" fill="#FFD3E6" stroke="#E8689F" stroke-width="3"/>
    <path d="M22 84Q26 96 42 98" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <g fill="#FFF" stroke="#CDEBFF" stroke-width="1.500"><circle cx="40" cy="61" r="8"/><circle cx="54" cy="58" r="10"/><circle cx="70" cy="61" r="9"/><circle cx="83" cy="62" r="6"/></g>
    ${soap}
  </svg>`;
}

function doctorCoatSvg() {
  return `<svg viewBox="0 0 100 124" aria-hidden="true">
    <path d="M20 124Q18 86 50 82T80 124Z" fill="#FFFFFF" stroke="#BFD4EA" stroke-width="2.500"/>
    <path d="M42 84L50 99L58 84Z" fill="#63E6BE"/><path d="M50 99V124" stroke="#BFD4EA" stroke-width="2"/>
    <path d="M57 108h10m-5-5v10" stroke="#FF6B8B" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M22 106Q10 108 9 118" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>
    <g class="dv-wave"><path d="M80 106Q92 100 93 86" fill="none" stroke="#BFD4EA" stroke-width="12" stroke-linecap="round"/><path d="M80 106Q92 100 93 86" fill="none" stroke="#FFFFFF" stroke-width="8.500" stroke-linecap="round"/><circle cx="93" cy="83" r="6.500" fill="#8FE3FF" stroke="#4BB9E0" stroke-width="2"/></g>
  </svg>`;
}

function doctorGearSvg() {
  return `<svg viewBox="0 0 100 124" aria-hidden="true">
    <path d="M22 41Q50 22 78 41" fill="none" stroke="#5F7CA8" stroke-width="5" stroke-linecap="round"/>
    <circle cx="50" cy="28" r="10.500" fill="#E8F4FF" stroke="#7C97BF" stroke-width="3"/><circle cx="50" cy="28" r="3.200" fill="#5F7CA8"/>
    <path d="M43 25Q45 21 49 20.500" stroke="#FFF" stroke-width="2.500" stroke-linecap="round" fill="none"/>
    <path d="M22 56L32 61M78 56L68 61M23 74L33 74M77 74L67 74" stroke="#7CCFC0" stroke-width="2.200" stroke-linecap="round"/>
    <path d="M31 59Q50 53 69 59Q72 80 50 83Q28 80 31 59Z" fill="#A9F0E0" stroke="#4FC3AD" stroke-width="2.500"/>
    <path d="M36 65Q50 61 64 65" stroke="#FFF" stroke-width="2" fill="none" opacity=".9"/>
    <path d="M42 70Q50 78 58 70" fill="none" stroke="#2B9B86" stroke-width="2.800" stroke-linecap="round"/>
  </svg>`;
}

function patientSvg(uid) {
  const upper = [0, 1, 2, 3, 4]
    .map((i) => `<rect class="dv-enamel" x="${112.5 + i * 35.5}" y="${150 + [6, 1, 0, 1, 6][i]}" width="34" height="44" rx="10"/>`)
    .join('');
  const lower = [0, 1, 2, 3, 4]
    .map((i) => `<rect class="dv-enamel" x="${111 + i * 36.5}" y="${225 - [8, 1, 0, 1, 8][i]}" width="34" height="50" rx="10"/>`)
    .join('');
  const grinTeeth = [0, 1, 2, 3, 4, 5, 6]
    .map(
      (i) =>
        `<rect class="dv-enamel" x="${61 + i * 40}" y="150" width="38" height="70" rx="11"/><rect class="dv-enamel" x="${61 + i * 40}" y="223" width="38" height="44" rx="10"/>`
    )
    .join('');
  const rainbow = RAINBOW.map(
    (c, i) => `<path d="M${20 + i * 11} 190a${180 - i * 11} ${180 - i * 11} 0 0 1 ${360 - i * 22} 0" stroke="${c}"/>`
  ).join('');

  return `
    <defs>
      <clipPath id="${uid}-mouth"><path d="M104 164Q200 142 296 164C304 214 270 270 200 270S96 214 104 164Z"/></clipPath>
      <clipPath id="${uid}-grin"><path d="M93 164Q200 184 307 164Q300 240 200 246Q100 240 93 164Z"/></clipPath>
    </defs>
    <g class="dv-chair">
      <path d="M150 440H250V620H150Z" fill="#6C5BD6"/>
      <rect x="54" y="44" width="292" height="470" rx="86" fill="#7B68EE" stroke="#5A48C2" stroke-width="6"/>
      <rect x="76" y="66" width="248" height="430" rx="70" fill="#A79BFF"/>
      <rect x="112" y="14" width="176" height="70" rx="32" fill="#7B68EE" stroke="#5A48C2" stroke-width="6"/>
    </g>
    <g class="dv-rainbow" fill="none" stroke-width="12">${rainbow}</g>
    <g class="dv-body">
      <path d="M284 452Q346 440 338 384" fill="none" stroke="#E87722" stroke-width="26" stroke-linecap="round"/>
      <path d="M284 452Q346 440 338 384" fill="none" stroke="#FF9F45" stroke-width="19" stroke-linecap="round"/>
      <path d="M104 470Q88 262 200 256T296 470Q250 494 200 494T104 470Z" fill="#FF9F45" stroke="#E87722" stroke-width="5"/>
      <ellipse cx="156" cy="488" rx="36" ry="21" fill="#FFB366" stroke="#E87722" stroke-width="5"/>
      <ellipse cx="244" cy="488" rx="36" ry="21" fill="#FFB366" stroke="#E87722" stroke-width="5"/>
      <path d="M118 262Q200 306 282 262L274 376Q200 410 126 376Z" fill="#E3F6FF" stroke="#7CC8EE" stroke-width="5" stroke-linejoin="round"/>
      <path d="M200 334c-10-19-40-4 0 25c40-29 10-44 0-25Z" fill="#FF8FBD"/>
      <path d="M112 336Q82 378 124 404" fill="none" stroke="#E87722" stroke-width="36" stroke-linecap="round"/>
      <path d="M112 336Q82 378 124 404" fill="none" stroke="#FF9F45" stroke-width="27" stroke-linecap="round"/>
      <path d="M288 336Q318 378 276 404" fill="none" stroke="#E87722" stroke-width="36" stroke-linecap="round"/>
      <path d="M288 336Q318 378 276 404" fill="none" stroke="#FF9F45" stroke-width="27" stroke-linecap="round"/>
      <circle cx="126" cy="404" r="16" fill="#FFEBD3"/><circle cx="274" cy="404" r="16" fill="#FFEBD3"/>
    </g>
    <g class="dv-head">
      <g class="dv-ear"><path d="M80 104L84 -4L166 46Z" fill="#FF9F45" stroke="#E87722" stroke-width="6" stroke-linejoin="round"/><path d="M96 76L98 24L138 48Z" fill="#FFC2D4"/></g>
      <g class="dv-ear" style="animation-delay:-1.4s"><path d="M320 104L316 -4L234 46Z" fill="#FF9F45" stroke="#E87722" stroke-width="6" stroke-linejoin="round"/><path d="M304 76L302 24L262 48Z" fill="#FFC2D4"/></g>
      <ellipse cx="200" cy="152" rx="136" ry="124" fill="#FF9F45" stroke="#E87722" stroke-width="6"/>
      <path d="M200 32V64M172 37L178 64M228 37L222 64" stroke="#E87722" stroke-width="10" stroke-linecap="round"/>
      <path d="M68 146L92 150M70 174L93 172M332 146L308 150M330 174L307 172" stroke="#E87722" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="200" cy="203" rx="116" ry="68" fill="#FFEBD3"/>
      <ellipse cx="92" cy="156" rx="18" ry="13" fill="#FF7F9F" opacity=".55"/><ellipse cx="308" cy="156" rx="18" ry="13" fill="#FF7F9F" opacity=".55"/>
      <g fill="none" stroke="#8A4B1C" stroke-width="7" stroke-linecap="round"><path class="dv-brow l" d="M118 74Q136 62 154 70"/><path class="dv-brow r" d="M282 74Q264 62 246 70"/></g>
      <g class="dv-eyes-open">
        <g class="dv-eye"><ellipse cx="138" cy="107" rx="22" ry="25" fill="#FFF" stroke="#8A4B1C" stroke-width="3"/><g class="dv-pupil"><circle cx="138" cy="109" r="14" fill="#2D2246"/><circle cx="133" cy="103" r="5.500" fill="#FFF"/><circle cx="143" cy="114" r="2.500" fill="#FFF"/></g></g>
        <g class="dv-eye"><ellipse cx="262" cy="107" rx="22" ry="25" fill="#FFF" stroke="#8A4B1C" stroke-width="3"/><g class="dv-pupil"><circle cx="262" cy="109" r="14" fill="#2D2246"/><circle cx="257" cy="103" r="5.500" fill="#FFF"/><circle cx="267" cy="114" r="2.500" fill="#FFF"/></g></g>
      </g>
      <g class="dv-eyes-happy" fill="none" stroke="#2D2246" stroke-width="8" stroke-linecap="round"><path d="M117 114Q138 84 159 114"/><path d="M241 114Q262 84 283 114"/></g>
      <g class="dv-tears" fill="#74C7FF" stroke="#FFF" stroke-width="2"><path d="M64 78Q52 98 64 102T64 78Z"/><path d="M342 66Q330 86 342 90T342 66Z"/></g>
      <path d="M186 130Q200 124 214 130Q212 144 200 147Q188 144 186 130Z" fill="#E0547C"/>
      <g class="dv-open">
        <path d="M104 164Q200 142 296 164C304 214 270 270 200 270S96 214 104 164Z" fill="#8E1D4A"/>
        <g clip-path="url(#${uid}-mouth)">
          <ellipse cx="200" cy="232" rx="58" ry="28" fill="#FF7F9F"/><path d="M200 210V236" stroke="#E05A80" stroke-width="4" stroke-linecap="round"/>
          <g stroke="#DCD3C0" stroke-width="2.500">${upper}${lower}</g>
          <g class="dv-stains"></g>
          <g class="dv-foam"></g>
        </g>
        <path d="M104 164Q200 142 296 164C304 214 270 270 200 270S96 214 104 164Z" fill="none" stroke="#C2416B" stroke-width="7" stroke-linejoin="round"/>
      </g>
      <g class="dv-grin">
        <path d="M93 164Q200 184 307 164Q300 240 200 246Q100 240 93 164Z" fill="#8E1D4A"/>
        <g clip-path="url(#${uid}-grin)"><g stroke="#D5E3F0" stroke-width="2">${grinTeeth}</g></g>
        <path d="M93 164Q200 184 307 164Q300 240 200 246Q100 240 93 164Z" fill="none" stroke="#C2416B" stroke-width="6" stroke-linejoin="round"/>
        <path d="M82 170Q86 158 98 157M318 170Q314 158 302 157" fill="none" stroke="#C2416B" stroke-width="5" stroke-linecap="round"/>
        <path d="M96 186Q200 218 304 186" fill="none" stroke="#7F93B2" stroke-width="4"/><path d="M96 185Q200 217 304 185" fill="none" stroke="#E6EEFA" stroke-width="1.600"/>
        <g class="dv-slots"></g>
        <g class="dv-placed"></g>
      </g>
      <g class="dv-ouch" style="transform-origin:236px 178px" fill="none" stroke="#FF3B5C" stroke-width="5" stroke-linecap="round"><path d="M214 152L208 144M236 148V138M258 152L264 144"/></g>
    </g>`;
}

function lampSvg(uid) {
  return `
    <defs><linearGradient id="${uid}-beam" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6C2" stop-opacity=".75"/><stop offset="1" stop-color="#FFF6C2" stop-opacity="0"/></linearGradient></defs>
    <g class="dv-lamp">
      <path d="M322 42L28 210Q120 390 300 330L372 78Z" fill="url(#${uid}-beam)" opacity=".5"/>
      <path d="M356 -420V-40L372 20" fill="none" stroke="#6A4BC9" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M356 -420V-40L372 20" fill="none" stroke="#A78BFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(360 40) rotate(38)">
        <path d="M-46 14Q-44 -34 0 -36T46 14Z" fill="#8C5BF0" stroke="#5F3DC4" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-30 -2Q-24 -22 -6 -25" fill="none" stroke="#D0BFFF" stroke-width="6" stroke-linecap="round"/>
        <ellipse cy="15" rx="45" ry="12" fill="#FFF3A8" stroke="#5F3DC4" stroke-width="4"/><ellipse cy="15" rx="26" ry="6" fill="#FFF"/>
      </g>
    </g>`;
}

function stainSvg(kind) {
  if (kind === 'broccoli') {
    return `<path d="M-3 2L-5 14H5L3 2Z" fill="#94D82D" stroke="#5C940D" stroke-width="2"/><g fill="#40A02B" stroke="#2B7A1B" stroke-width="2"><circle cx="-8" cy="-1" r="7"/><circle cx="8" cy="-1" r="7"/><circle cy="-7" r="8.500"/></g><circle cx="-3" cy="-9" r="2" fill="#A9E34B"/><circle cx="7" cy="-2" r="1.600" fill="#A9E34B"/>`;
  }
  if (kind === 'crumb') {
    return `<path d="M-13 -3L-5 -12L6 -10L13 -1L8 10L-5 12L-12 6Z" fill="#A5642B" stroke="#6F3D12" stroke-width="2.500" stroke-linejoin="round"/><circle cx="-4" cy="-3" r="2.500" fill="#5C300C"/><circle cx="5" cy="3" r="2.500" fill="#5C300C"/><circle cx="3" cy="-6" r="1.700" fill="#D99B5C"/><circle cx="-14" cy="12" r="3" fill="#A5642B"/><circle cx="14" cy="10" r="2.400" fill="#A5642B"/>`;
  }
  return `<path d="M-13 -5C-12 -16 8 -16 13 -6C17 4 9 14 -1 13C-13 13 -16 4 -13 -5Z" fill="#F2B705" stroke="#C98A00" stroke-width="2"/><ellipse cx="-3" cy="-3" rx="6" ry="4" fill="#FFE066"/><circle cx="6" cy="6" r="3" fill="#D99A00"/>`;
}

const BRUSH_SVG = `
  <g transform="rotate(34)">
    <rect x="26" y="8" width="176" height="25" rx="12.500" fill="#29A9FF" stroke="#0B76C4" stroke-width="4"/>
    <rect x="60" y="13" width="92" height="7" rx="3.500" fill="#A6DEFF"/>
    <path d="M160 9V32M172 9V32M184 10V31" stroke="#0B76C4" stroke-width="3" opacity=".55"/>
    <rect x="-28" y="10" width="66" height="21" rx="10" fill="#29A9FF" stroke="#0B76C4" stroke-width="4"/>
    <g fill="#FFFFFF" stroke="#7CCBF5" stroke-width="2.500"><rect x="-25" y="-9" width="13" height="21" rx="4"/><rect x="-11" y="-9" width="13" height="21" rx="4"/><rect x="3" y="-9" width="13" height="21" rx="4"/><rect x="17" y="-9" width="13" height="21" rx="4"/></g>
    <path d="M-27 -8Q-26 -22 -13 -18Q-6 -30 4 -20Q14 -29 21 -18Q34 -19 31 -7Q2 -2 -27 -8Z" fill="#7DF0CF" stroke="#2CBF9A" stroke-width="2.500"/>
    <path d="M-17 -12Q-8 -20 2 -12T21 -12" fill="none" stroke="#FFF" stroke-width="3.500" stroke-linecap="round"/>
  </g>`;

function skeletonSvg() {
  const teeth = (y, h, dir) =>
    [0, 1, 2, 3, 4]
      .map((i) => {
        const x = 130 + i * 35.3;
        const sore = dir < 0 && i === 3;
        return `<path d="M${x - 14} ${y}q0 ${-dir * h * 0.5} 14 ${-dir * h * 0.5}t14 ${dir * h * 0.5}l-5 ${dir * h}l-9 ${-dir * h * 0.45}l-9 ${dir * h * 0.45}Z" fill="${sore ? '#FF6B9A' : '#CFFFE9'}" stroke="${sore ? '#FFD0DF' : '#4DF0AE'}" stroke-width="3" stroke-linejoin="round"/>`;
      })
      .join('');
  const ribs = [0, 1, 2, 3, 4]
    .map((i) => {
      const y = 310 + i * 22;
      const w = [54, 66, 70, 64, 50][i];
      return `<path d="M194 ${y}C${200 - w} ${y - 14} ${200 - w - 12} ${y + 14} ${200 - w + 14} ${y + 24}M206 ${y}C${200 + w} ${y - 14} ${200 + w + 12} ${y + 14} ${200 + w - 14} ${y + 24}"/>`;
    })
    .join('');
  const spine = Array.from({ length: 10 }, (_, i) => `<rect x="190" y="${282 + i * 18}" width="20" height="13" rx="5"/>`).join('');
  return `
    <rect x="-600" y="-600" width="1600" height="1700" fill="#1E1250"/>
    <g fill="#45E0A8" fill-opacity=".14" stroke="#45E0A8" stroke-opacity=".6" stroke-width="4">
      <path d="M104 470Q88 262 200 256T296 470Q250 494 200 494T104 470Z"/><path d="M80 104L84 -4L166 46ZM320 104L316 -4L234 46Z"/><ellipse cx="200" cy="152" rx="136" ry="124"/>
    </g>
    <path d="M88 120Q88 44 200 44T312 120Q314 160 290 168V236Q268 272 200 272T110 236V168Q86 160 88 120Z" fill="#7DFFCB" fill-opacity=".22" stroke="#7DFFCB" stroke-width="5"/>
    <ellipse cx="140" cy="108" rx="27" ry="30" fill="#1E1250" stroke="#7DFFCB" stroke-width="4"/><ellipse cx="260" cy="108" rx="27" ry="30" fill="#1E1250" stroke="#7DFFCB" stroke-width="4"/>
    <path d="M200 124L188 144H212Z" fill="#1E1250" stroke="#7DFFCB" stroke-width="3"/>
    ${teeth(186, 26, -1)}${teeth(232, 24, 1)}
    <g fill="#CFFFE9" stroke="#4DF0AE" stroke-width="2">${spine}</g>
    <g class="dv-ribs" fill="none" stroke="#9CFFD8" stroke-width="8" stroke-linecap="round">${ribs}<path d="M200 298Q160 284 124 306M200 298Q240 284 276 306"/></g>
    <path class="dv-heart" d="M226 352c-6-13-28-3 0 18c28-21 6-31 0-18Z" fill="#FF7FB2" stroke="#FFD0E3" stroke-width="3"/>
    <g fill="none" stroke="#9CFFD8" stroke-width="9" stroke-linecap="round"><path d="M112 326L92 364M94 376L122 402M288 326L308 364M306 376L278 402"/></g>
    <g fill="none" stroke="#FFE066" stroke-width="4" stroke-linecap="round"><path d="M150 450H188M160 441V459M169 442V458M178 444V456M150 450L140 441V459Z"/><circle cx="196" cy="450" r="8"/></g>
    <g fill="none" stroke="#FF8FB5" stroke-width="5"><circle class="dv-ring" cx="${SORE_TOOTH.x}" cy="${SORE_TOOTH.y}" r="34"/><circle class="dv-ring" style="animation-delay:-.65s" cx="${SORE_TOOTH.x}" cy="${SORE_TOOTH.y}" r="34"/></g>`;
}

const TABLET_SVG = `
  <path d="M-86 -62H86V62H-86ZM-66 -48V44H66V-48Z" fill="none"/>
  <rect x="-15" y="56" width="30" height="46" rx="12" fill="#7048E8" stroke="#4A2BB0" stroke-width="4"/>
  <path fill-rule="evenodd" d="M-68 -62H68Q84 -62 84 -46V46Q84 64 68 64H-68Q-84 64 -84 46V-46Q-84 -62 -68 -62ZM-62 -50Q-70 -50 -70 -42V34Q-70 42 -62 42H62Q70 42 70 34V-42Q70 -50 62 -50Z" fill="#9775FA" stroke="#5F3DC4" stroke-width="4"/>
  <path d="M-70 -56H10" stroke="#D0BFFF" stroke-width="4" stroke-linecap="round"/>
  <circle cx="-12" cy="53" r="5" fill="#FFD43B"/><circle cx="4" cy="53" r="5" fill="#63E6BE"/><circle cx="20" cy="53" r="5" fill="#FF8FBD"/>
  <rect x="-70" y="-50" width="140" height="92" rx="8" fill="none" stroke="#B9FFE4" stroke-width="3" opacity=".8"/>
  <g class="dv-aim" fill="none" stroke="#FFE066" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M-30 -20V-30H-20M20 -30H30V-20M30 14V24H20M-20 24H-30V14"/></g>`;

const GERMS = [
  {
    id: 'spiky',
    word: 'Yellow germ!',
    svg: `<path d="M0 -36L8 -24L21 -30L22 -16L36 -13L27 0L36 13L22 16L21 30L8 24L0 36L-8 24L-21 30L-22 16L-36 13L-27 0L-36 -13L-22 -16L-21 -30L-8 -24Z" fill="#FFD43B" stroke="#E08E00" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="-9" cy="-6" r="8" fill="#FFF"/><circle cx="10" cy="-6" r="8" fill="#FFF"/><circle cx="-7" cy="-5" r="4" fill="#2D2246"/><circle cx="8" cy="-5" r="4" fill="#2D2246"/>
      <path d="M-18 -17L-5 -13M19 -17L6 -13" stroke="#8A5200" stroke-width="4" stroke-linecap="round"/>
      <path d="M-12 8Q0 22 12 8Z" fill="#8E1D4A" stroke="#8A5200" stroke-width="2.500" stroke-linejoin="round"/><path d="M-5 9L-2 14L1 9Z" fill="#FFF"/>`,
  },
  {
    id: 'slime',
    word: 'Green germ!',
    svg: `<path d="M-32 6C-36 -24 -14 -36 2 -34C24 -33 36 -14 32 8C31 16 31 30 25 30S19 20 14 21S9 36 2 36S-4 22 -10 22S-15 32 -22 31S-31 18 -32 6Z" fill="#69DB4C" stroke="#2F9E2F" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="-14" cy="-20" rx="7" ry="4.500" fill="#D8FFB8" transform="rotate(-28 -14 -20)"/>
      <circle cy="-6" r="13" fill="#FFF" stroke="#2F9E2F" stroke-width="2.500"/><circle cx="2" cy="-4" r="6.500" fill="#2D2246"/><circle cx="0" cy="-7" r="2.200" fill="#FFF"/>
      <path d="M-13 13Q0 20 13 11" fill="none" stroke="#1F6E1F" stroke-width="4" stroke-linecap="round"/><path d="M3 16Q10 30 14 12Z" fill="#FF7F9F" stroke="#1F6E1F" stroke-width="2"/>`,
  },
  {
    id: 'monster',
    word: 'Pink germ!',
    svg: `<path d="M-20 -24L-28 -40L-8 -30ZM20 -24L28 -40L8 -30Z" fill="#B197FC" stroke="#7048E8" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-30 30V-4Q-30 -33 0 -33T30 -4V30L20 23L10 32L0 23L-10 32L-20 23Z" fill="#FF7FC0" stroke="#D6338A" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="-11" cy="-10" r="8.500" fill="#FFF"/><circle cx="12" cy="-12" r="6.500" fill="#FFF"/><circle cx="-9" cy="-9" r="4.200" fill="#2D2246"/><circle cx="11" cy="-10" r="3.400" fill="#2D2246"/>
      <path d="M-15 5H15Q13 19 0 19T-15 5Z" fill="#7A1246"/><path d="M-10 5V11H-4V5M4 5V11H10V5" fill="#FFF"/>
      <circle cx="-22" cy="4" r="3.500" fill="#FFB8DC"/><circle cx="22" cy="2" r="3.500" fill="#FFB8DC"/>`,
  },
];

const WAND_SVG = `
  <g transform="rotate(-42)">
    <rect x="-13" y="26" width="26" height="76" rx="11" fill="#4DABF7" stroke="#1864AB" stroke-width="4"/>
    <rect x="-7" y="34" width="6" height="52" rx="3" fill="#B8E0FF"/>
    <circle cx="4" cy="60" r="6" fill="#FFD43B" stroke="#E08E00" stroke-width="2"/>
    <g class="dv-nozzle"><path d="M-28 -10H28L15 30H-15Z" fill="#FFD43B" stroke="#E08E00" stroke-width="4" stroke-linejoin="round"/><ellipse cy="-10" rx="28" ry="9" fill="#4A2B00" stroke="#E08E00" stroke-width="4"/></g>
  </g>`;

const DISPENSER_SVG = `
  <g transform="rotate(-46)">
    <path d="M-5 0H5L10 24H-10Z" fill="#FFFFFF" stroke="#C2255C" stroke-width="3.500" stroke-linejoin="round"/>
    <rect x="-20" y="22" width="40" height="82" rx="13" fill="#FF8CC6" stroke="#C2255C" stroke-width="4"/>
    <rect x="-12" y="32" width="8" height="58" rx="4" fill="#FFD3EA"/>
    <path d="M3 52c-4-8-15-2 0 9c15-11 4-17 0-9Z" fill="#FFF"/>
    <rect x="-27" y="100" width="54" height="13" rx="6.500" fill="#E64980" stroke="#A61E4D" stroke-width="3.500"/><rect x="-7" y="112" width="14" height="24" fill="#FFB3D9" stroke="#A61E4D" stroke-width="3"/><rect x="-20" y="133" width="40" height="13" rx="6.500" fill="#E64980" stroke="#A61E4D" stroke-width="3.500"/>
  </g>`;

function monitorArt(uid) {
  return `
    <defs>
      <clipPath id="${uid}-tooth"><path d="${TOOTH_PATH}"/></clipPath>
      <linearGradient id="${uid}-enamel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#E9F1FF"/><stop offset="1" stop-color="#B9A7F5"/></linearGradient>
    </defs>
    <path d="M-500 90H40L52 66L66 122L80 78L90 90H320L332 58L348 120L360 90H900" fill="none" stroke="#6CFFCB" stroke-width="3" opacity=".35"/>
    <path d="M-600 244Q-500 214 -400 244T-200 244T0 244T200 244T400 244T600 244T800 244T1000 244V900H-600Z" fill="#FF8FC2" opacity=".34"/>
    <g class="dv-tooth-cam">
      <g class="dv-tooth" data-mood="scared">
        <circle r="112" cy="-6" fill="#C9B6FF" opacity=".2"/>
        <path d="${TOOTH_PATH}" fill="url(#${uid}-enamel)" stroke="#8E72EE" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-60 -46Q-60 -76 -34 -78" fill="none" stroke="#FFF" stroke-width="9" stroke-linecap="round"/>
        <g transform="translate(${CAVITY.x} ${CAVITY.y})">
          <g class="dv-crack"><path d="M-18 10L-30 20L-26 30M6 20L12 34L4 42" fill="none" stroke="#6B3A5B" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/><path d="${CAVITY_PATH}" fill="#4A2440" stroke="#8B5A2B" stroke-width="4" stroke-linejoin="round"/><path d="M-11 -8L-3 -10L4 -5" fill="none" stroke="#7D4A66" stroke-width="3" stroke-linecap="round"/></g>
          <g class="dv-fill"></g>
        </g>
        <g class="dv-t-sad"><g fill="none" stroke="#5B3E8C" stroke-width="4" stroke-linecap="round"><path d="M-40 -36L-24 -42M36 -30L22 -38"/><path d="M-13 17Q-6 9 0 15T13 13"/></g><circle cx="-26" cy="-18" r="9" fill="#2D2246"/><circle cx="24" cy="-18" r="9" fill="#2D2246"/><circle cx="-29" cy="-22" r="3.500" fill="#FFF"/><circle cx="21" cy="-22" r="3.500" fill="#FFF"/><path d="M-60 -20Q-70 -4 -60 0T-60 -20Z" fill="#74C7FF"/></g>
        <g class="dv-t-happy"><path d="M-37 -14Q-26 -30 -15 -14M13 -14Q24 -30 35 -14" fill="none" stroke="#2D2246" stroke-width="6" stroke-linecap="round"/><path d="M-15 2H15Q13 22 0 22T-15 2Z" fill="#C2255C" stroke="#2D2246" stroke-width="3" stroke-linejoin="round"/></g>
        <circle cx="-42" cy="2" r="9" fill="#FF8FB5" opacity=".6"/><circle cx="41" cy="2" r="9" fill="#FF8FB5" opacity=".6"/>
        <g class="dv-gleam-host" clip-path="url(#${uid}-tooth)"></g>
      </g>
    </g>
    <g class="dv-germs"></g>
    <path class="dv-hose" fill="none" stroke="#1864AB" stroke-width="20" stroke-linecap="round"/>
    <path class="dv-hose" fill="none" stroke="#74C0FC" stroke-width="12" stroke-linecap="round" stroke-dasharray="7 5"/>
    <g class="dv-tools"></g>
    <g class="dv-fx"></g>`;
}

function braceShape(kind, attrs) {
  switch (kind) {
    case 'diamond':
      return `<path d="M0 -15L15 0L0 15L-15 0Z" ${attrs}/>`;
    case 'rectangle':
      return `<rect x="-15" y="-10" width="30" height="20" rx="3" ${attrs}/>`;
    case 'cross':
      return `<path d="M-14 -8L-8 -14L0 -6L8 -14L14 -8L6 0L14 8L8 14L0 6L-8 14L-14 8L-6 0Z" ${attrs}/>`;
    case 'triangle':
      return `<path d="M0 -14L15 12H-15Z" ${attrs}/>`;
    default:
      return `<ellipse rx="15.500" ry="11" ${attrs}/>`;
  }
}

function braceSvg(brace) {
  const cy = brace.kind === 'triangle' ? 4 : 0;
  return `${braceShape(brace.kind, `fill="${brace.color}" stroke="${brace.dark}" stroke-width="2.800" stroke-linejoin="round"`)}
    <circle cy="${cy}" r="3.600" fill="#FFF" stroke="${brace.dark}" stroke-width="1.400"/><circle cx="-5" cy="${cy - 4}" r="1.800" fill="#FFF" opacity=".85"/>`;
}

const icon = (box, body) => `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;

const TOOL_ICONS = {
  brush: icon('-40 -45 130 130', BRUSH_SVG),
  xray: icon(
    '-92 -84 184 192',
    `<rect x="-70" y="-50" width="140" height="92" fill="#1E1250"/><g transform="translate(-4 2) scale(.38)"><path d="${TOOTH_PATH}" fill="#9CFFD8"/></g>${TABLET_SVG}`
  ),
  vacuum: icon('-42 -42 132 132', WAND_SVG),
  fill: icon('-32 -18 150 150', DISPENSER_SVG),
  braces: icon('-20 -20 40 40', braceSvg(BRACES[0])),
};

/* ------------------------------------------------------------------ */
/* Game                                                                */
/* ------------------------------------------------------------------ */

let mountCount = 0;

export function mountGame(container, ctx) {
  const { el, clamp, shuffle, confetti } = ctx.utils;
  const getStageRect = ctx.utils.getStageRect || ((n) => n.getBoundingClientRect());
  const toStagePointer = ctx.utils.toStagePointer || ((x, y) => ({ x, y }));
  const { audio } = ctx;
  mountCount += 1;
  const uid = `dv${mountCount}`;

  let unmounted = false;
  let rafId = 0;
  let lastFrame = 0;
  let onFrame = null;
  let dockAction = null;
  let nudgeTimer = null;
  let doctorTimer = null;
  const timers = new Set();
  const stageCleanups = [];
  const lastSoundAt = {};

  /* ---------- small utilities ---------- */

  function later(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!unmounted) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function cancelLater(id) {
    clearTimeout(id);
    timers.delete(id);
  }

  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, options);
    stageCleanups.push(() => target.removeEventListener(type, handler, options));
  }

  function sound(name, gap = 0) {
    const now = performance.now();
    if (gap && now - (lastSoundAt[name] || 0) < gap) return;
    lastSoundAt[name] = now;
    audio.play(name);
  }

  function svgNode(tag, attrs = {}, html = '') {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
    if (html) node.innerHTML = html;
    return node;
  }

  const place = (node, x, y, extra = '') =>
    node.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) ${extra}`);

  // Screen rect + scale of a 400x300 stage fitted with "xMidYMid meet".
  function stageMetrics(svg) {
    const rect = getStageRect(svg);
    const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H) || 1;
    return {
      scale,
      left: rect.left + (rect.width - VIEW_W * scale) / 2,
      top: rect.top + (rect.height - VIEW_H * scale) / 2,
      padX: (rect.width / scale - VIEW_W) / 2,
      padY: (rect.height / scale - VIEW_H) / 2,
    };
  }

  function toStage(svg, clientX, clientY) {
    const m = stageMetrics(svg);
    const pt = toStagePointer(clientX, clientY);
    return { x: (pt.x - m.left) / m.scale, y: (pt.y - m.top) / m.scale, scale: m.scale };
  }

  // Never let a target shrink below a comfortable finger size.
  const reach = (units, scale, px = 30) => Math.max(units, px / scale);

  // One-finger pad over the whole board with capture + window-level release.
  function bindPad(svg, { down, move, up, hover }) {
    let pointerId = null;
    listen(board, 'pointerdown', (e) => {
      if (pointerId !== null || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();
      pointerId = e.pointerId;
      audio.unlock();
      wakeUp();
      try {
        board.setPointerCapture(e.pointerId);
      } catch {
        // Capture is optional: window listeners below still end the drag
      }
      down?.(toStage(svg, e.clientX, e.clientY));
    });
    listen(board, 'pointermove', (e) => {
      if (e.pointerId === pointerId) {
        wakeUp();
        move?.(toStage(svg, e.clientX, e.clientY));
      } else if (pointerId === null && e.pointerType === 'mouse') {
        hover?.(toStage(svg, e.clientX, e.clientY));
      }
    });
    const release = (e) => {
      if (pointerId === null || (e.pointerId !== undefined && e.pointerId !== pointerId)) return;
      pointerId = null;
      up?.();
    };
    listen(window, 'pointerup', release);
    listen(window, 'pointercancel', release);
    listen(window, 'blur', release);
  }

  /* ---------- DOM ---------- */

  const root = el('div', { className: 'dv-root' });
  root.innerHTML = `
    <style>${STYLES}</style>
    <div class="dv-wall"></div><div class="dv-floor"></div>${lightsSvg()}
    <div class="dv-layout">
      <div class="dv-helper">
        <div class="dv-doctor" aria-hidden="true">${doctorCoatSvg()}<div class="dv-doctor-face"></div>${doctorGearSvg()}</div>
        <div class="dv-bubble"><div class="dv-say" role="status" aria-live="polite"></div><div class="dv-meter"><i></i></div></div>
      </div>
      <div class="dv-tray" hidden></div>
      <div class="dv-board">
        ${posterSvg()}${sinkSvg()}
        <svg class="dv-scene dv-main" viewBox="0 0 ${VIEW_W} ${VIEW_H}" aria-hidden="true">
          <g class="dv-cam"><g class="dv-patient" data-mood="dirty" data-mouth="open">${patientSvg(uid)}</g></g>
          <g class="dv-lamp-rig">${lampSvg(uid)}</g>
          <g class="dv-xray"></g><g class="dv-tools"></g><g class="dv-fx"></g>
        </svg>
      </div>
      <div class="dv-dock"><button type="button" class="dv-tool-btn"></button></div>
    </div>`;
  container.innerHTML = '';
  container.appendChild(root);

  const $ = (selector, from = root) => from.querySelector(selector);
  const board = $('.dv-board');
  const scene = $('.dv-main');
  const cam = $('.dv-cam');
  const patient = $('.dv-patient');
  const pupils = [...root.querySelectorAll('.dv-pupil')];
  const sceneTools = $('.dv-tools', scene);
  const sceneFx = $('.dv-fx', scene);
  const xrayLayer = $('.dv-xray', scene);
  const sayEl = $('.dv-say');
  const meterEl = $('.dv-meter > i');
  const doctor = $('.dv-doctor');
  const doctorFace = $('.dv-doctor-face');
  const tray = $('.dv-tray');
  const dockBtn = $('.dv-tool-btn');

  let monitor = null;
  let monitorSvg = null;
  let camera = CAMERAS.brush;

  function setCamera(next, animate = true) {
    camera = next;
    cam.style.transition = animate ? '' : 'none';
    cam.style.transform = `translate(${next.x}px, ${next.y}px) scale(${next.s})`;
  }

  const camToScene = (p) => ({ x: p.x * camera.s + camera.x, y: p.y * camera.s + camera.y });

  function lookAt(point) {
    const center = camToScene({ x: 200, y: 107 });
    const dx = point.x - center.x;
    const dy = point.y - center.y;
    const len = Math.hypot(dx, dy) || 1;
    const pull = Math.min(7, len / 14);
    pupils.forEach((p) => place(p, (dx / len) * pull, (dy / len) * pull));
  }

  function setDoctorMood(mood) {
    // Drop the round avatar backdrop so the buddy can wear a full doctor coat.
    doctorFace.innerHTML = ctx.character
      .svg(mood)
      .replace(/<circle cx="50" cy="50" r="48"[^>]*\/>/, '');
  }

  function cheerDoctor() {
    setDoctorMood('cheer');
    doctor.classList.add('cheer');
    if (doctorTimer) cancelLater(doctorTimer);
    doctorTimer = later(() => {
      doctorTimer = null;
      doctor.classList.remove('cheer');
      setDoctorMood('happy');
    }, 1500);
  }

  function say(text) {
    // Keep hyphenated words such as "X-ray" on one line.
    sayEl.replaceChildren(...text.split(' ').flatMap((word, i) => [i ? ' ' : '', el('span', {}, word)]));
  }

  function setMeter(done, total) {
    meterEl.style.width = `${clamp((done / total) * 100, 0, 100)}%`;
  }

  function sparkle(layer, x, y, count = 5, spread = 26) {
    const colors = ['#FFD43B', '#FFFFFF', '#7DF0CF', '#FF9CC4', '#8FD3FF'];
    const group = svgNode('g');
    for (let i = 0; i < count; i += 1) {
      const a = (Math.PI * 2 * i) / count + Math.random();
      const d = count === 1 ? 0 : spread * (0.45 + Math.random() * 0.7);
      const size = 0.7 + Math.random() * 0.8;
      group.appendChild(
        svgNode(
          'g',
          { transform: `translate(${(x + Math.cos(a) * d).toFixed(1)} ${(y + Math.sin(a) * d).toFixed(1)}) scale(${size.toFixed(2)})` },
          `<path class="dv-spark" style="animation-delay:${(Math.random() * 0.15).toFixed(2)}s" d="${STAR_PATH}" fill="${colors[i % colors.length]}" stroke="#F0A000" stroke-width="1"/>`
        )
      );
    }
    layer.appendChild(group);
    later(() => group.remove(), 1050);
  }

  function shout(text) {
    const node = el('div', { className: 'dv-shout' }, text);
    board.appendChild(node);
    later(() => node.remove(), 1600);
  }

  function wakeUp() {
    dockBtn.classList.remove('nudge');
    if (nudgeTimer) cancelLater(nudgeTimer);
    nudgeTimer = later(() => {
      nudgeTimer = null;
      if (!dockBtn.disabled) dockBtn.classList.add('nudge');
    }, 5000);
  }

  function setDock(iconKey, label, action) {
    dockBtn.innerHTML = `${TOOL_ICONS[iconKey]}<span>${label}</span>`;
    dockBtn.disabled = false;
    dockAction = action;
  }

  function onDockClick() {
    if (!dockAction || unmounted) return;
    audio.unlock();
    wakeUp();
    dockAction();
  }
  dockBtn.addEventListener('click', onDockClick);

  function beginStage({ index, text, speech = text }) {
    stageCleanups.splice(0).forEach((fn) => fn());
    onFrame = null;
    say(text);
    setMeter(0, 1);
    ctx.setHud({
      title: GAME_META.title,
      hintText: text,
      progressCurrent: index,
      progressTotal: TOTAL_STAGES,
      speakText: speech,
    });
    audio.speak(speech);
    wakeUp();
  }

  // Shared "hooray" beat, then hand over to the next stage.
  function finishStage({ index, text, word, next, wait = 1900 }) {
    onFrame = null;
    dockAction = null;
    dockBtn.disabled = true;
    dockBtn.classList.remove('nudge');
    setMeter(1, 1);
    say(text);
    shout(text);
    cheerDoctor();
    audio.play('success');
    audio.speak(text);
    if (word) ctx.learnWord(word, 'clinic', true);
    ctx.setHud({ hintText: text, progressCurrent: index, progressTotal: TOTAL_STAGES });
    later(next, wait);
  }

  // A tool that glides toward its target instead of teleporting.
  function makeTool(layer, html, x, y, className = 'dv-float') {
    const node = svgNode('g', {}, `<g class="${className}">${html}</g>`);
    layer.appendChild(node);
    const tool = {
      node,
      inner: node.firstElementChild,
      x,
      y,
      tx: x,
      ty: y,
      aim(px, py) {
        tool.tx = px;
        tool.ty = py;
      },
      glide(dt, speed = 20) {
        const k = 1 - Math.exp(-dt * speed);
        tool.x += (tool.tx - tool.x) * k;
        tool.y += (tool.ty - tool.y) * k;
        place(node, tool.x, tool.y);
      },
      near(point, radius) {
        return Math.hypot(tool.x - point.x, tool.y - point.y) <= radius;
      },
    };
    place(node, x, y);
    return tool;
  }

  /* ---------- Stage 1: brush ---------- */

  function startBrushing() {
    setCamera(CAMERAS.brush, false);
    beginStage({ index: 0, text: 'Open wide! Brush the teeth!', speech: "Let's brush the dirty teeth! Scrub, scrub, scrub!" });

    const stainLayer = $('.dv-stains');
    const foamLayer = $('.dv-foam');
    const foam = [];
    const stains = STAINS.map((cfg) => {
      const node = svgNode('g', {}, stainSvg(cfg.kind));
      place(node, cfg.x, cfg.y, 'scale(1.12)');
      stainLayer.appendChild(node);
      return { ...cfg, node, hp: 100, busy: false };
    });
    const brush = makeTool(sceneTools, BRUSH_SVG, 306, 236);
    let pressed = false;
    let last = null;
    let cleaned = 0;
    let done = false;
    let lastFoam = 0;

    const toLocal = (p) => ({ x: p.x - camera.x, y: p.y - camera.y });

    function addFoam(x, y, count = 1) {
      for (let i = 0; i < count; i += 1) {
        const r = 6 + Math.random() * 8;
        const cx = clamp(x + (Math.random() - 0.5) * 34, 108, 292);
        const cy = clamp(y + (Math.random() - 0.5) * 30, 160, 262);
        const bubble = svgNode(
          'g',
          { class: 'dv-pop' },
          `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#DFFFF4" fill-opacity=".92" stroke="#7DE8CB" stroke-width="1.800"/><circle cx="${cx - r * 0.3}" cy="${cy - r * 0.35}" r="${r * 0.25}" fill="#FFF"/>`
        );
        foamLayer.appendChild(bubble);
        foam.push(bubble);
      }
      while (foam.length > 34) foam.shift().remove();
    }

    function hit(stain, power) {
      if (done || stain.hp <= 0) return;
      stain.hp -= power;
      const k = Math.max(0, stain.hp) / 100;
      stain.node.style.opacity = String(0.3 + k * 0.7);
      place(stain.node, stain.x, stain.y, `scale(${(0.45 + k * 0.67).toFixed(2)})`);
      if (stain.hp > 0) return;
      stain.node.remove();
      cleaned += 1;
      setMeter(cleaned, stains.length);
      sound('star');
      const p = camToScene(stain);
      sparkle(sceneFx, p.x, p.y, 4, 20);
      addFoam(stain.x, stain.y, 3);
      if (cleaned === 4) {
        say('Bubbly! Keep going!');
        audio.speak('Bubbly! Keep going!');
        cheerDoctor();
      }
      if (cleaned === stains.length) complete();
    }

    function scrub(p, power, isTap) {
      if (done) return;
      const spot = toLocal(p);
      const inMouth = spot.x > 88 && spot.x < 312 && spot.y > 140 && spot.y < 286;
      if (inMouth) {
        sound('bubble', 120);
        const now = performance.now();
        if (isTap || now - lastFoam > 70) {
          lastFoam = now;
          addFoam(spot.x, spot.y, isTap ? 3 : 1);
        }
      }
      const live = stains.filter((s) => s.hp > 0);
      const ranked = live
        .map((s) => ({ s, d: Math.hypot(s.x - spot.x, s.y - spot.y) }))
        .sort((a, b) => a.d - b.d);
      if (isTap) {
        if (ranked[0] && ranked[0].d <= reach(36, p.scale, 34)) hit(ranked[0].s, power);
      } else {
        const radius = reach(27, p.scale, 24);
        ranked.filter((entry) => entry.d <= radius).forEach((entry) => hit(entry.s, power));
      }
    }

    function complete() {
      done = true;
      brush.aim(330, 250);
      brush.inner.setAttribute('class', 'dv-float');
      foamLayer.classList.add('rinse');
      sound('splash');
      patient.classList.add('clean');
      patient.dataset.mood = 'happy';
      [[132, 176], [200, 172], [268, 176], [166, 240], [236, 240]].forEach(([x, y], i) =>
        later(() => {
          const p = camToScene({ x, y });
          sparkle(sceneFx, p.x, p.y, 3, 14);
        }, 150 + i * 190)
      );
      finishStage({
        index: 1,
        text: 'Tooth-tastic!',
        word: 'teeth',
        next: () => {
          brush.node.remove();
          foamLayer.innerHTML = '';
          foamLayer.classList.remove('rinse');
          startXray();
        },
      });
      onFrame = (dt) => brush.glide(dt, 6);
    }

    bindPad(scene, {
      down(p) {
        if (done) return;
        pressed = true;
        last = p;
        brush.aim(p.x, p.y);
        brush.inner.setAttribute('class', 'dv-scrub');
        scrub(p, 52, true);
      },
      move(p) {
        if (done || !pressed) return;
        const dist = Math.hypot(p.x - last.x, p.y - last.y);
        // Fill in fast swipes so quick little hands never skip a stain.
        const steps = clamp(Math.ceil(dist / 22), 1, 8);
        for (let i = 1; i <= steps; i += 1) {
          const t = i / steps;
          scrub(
            { x: last.x + (p.x - last.x) * t, y: last.y + (p.y - last.y) * t, scale: p.scale },
            clamp((dist / steps) * 1.7, 1, 30),
            false
          );
        }
        last = p;
        brush.aim(p.x, p.y);
      },
      up() {
        pressed = false;
        if (!done) brush.inner.setAttribute('class', 'dv-float');
      },
      hover(p) {
        if (!done) brush.aim(p.x, p.y);
      },
    });

    setDock('brush', 'Brush!', () => {
      const next = stains.find((s) => s.hp > 0 && !s.busy);
      if (done || !next) return;
      next.busy = true;
      const p = camToScene(next);
      brush.aim(p.x, p.y);
      brush.inner.setAttribute('class', 'dv-scrub');
      sound('bubble');
      addFoam(next.x, next.y, 4);
      later(() => {
        hit(next, 100);
        if (!pressed && !done) brush.inner.setAttribute('class', 'dv-float');
      }, 300);
    });

    onFrame = (dt) => {
      brush.glide(dt, 26);
      lookAt(brush);
    };
  }

  /* ---------- Stage 2: X-ray ---------- */

  function startXray() {
    patient.dataset.mood = 'sore';
    setCamera(CAMERAS.xray);
    beginStage({
      index: 1,
      text: 'Check with the X-ray!',
      speech: 'Check with the X-ray! Slide the screen up to the sore tooth!',
    });

    const target = camToScene(SORE_TOOTH);
    const { x, y, s } = CAMERAS.xray;
    xrayLayer.innerHTML = `
      <defs><clipPath id="${uid}-lens"><rect class="dv-lens" x="-70" y="-50" width="140" height="92" rx="8"/></clipPath></defs>
      <g clip-path="url(#${uid}-lens)"><g transform="translate(${x} ${y}) scale(${s})">${skeletonSvg()}</g></g>
      <circle class="dv-dwell" cx="${target.x}" cy="${target.y}" r="25" fill="none" stroke="#FFE066" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 158" transform="rotate(-90 ${target.x} ${target.y})"/>`;
    xrayLayer.classList.add('dv-pop');
    const lens = $('.dv-lens', xrayLayer);
    const dwellRing = $('.dv-dwell', xrayLayer);
    const tablet = makeTool(sceneTools, TABLET_SVG, 200, 246, '');
    const aimBox = $('.dv-aim', tablet.node);
    let grab = null;
    let dwell = 0;
    let locked = false;
    let auto = false;

    const moveTo = (px, py) => tablet.aim(clamp(px, 40, 360), clamp(py, 40, 270));

    function lockOn() {
      locked = true;
      tablet.aim(target.x, target.y + 4);
      sparkle(sceneFx, target.x, target.y, 8, 46);
      sound('ding');
      patient.dataset.mood = 'happy';
      finishStage({
        index: 2,
        text: 'Bright smile!',
        word: 'xray',
        wait: 2100,
        next: () => {
          tablet.node.remove();
          xrayLayer.innerHTML = '';
          xrayLayer.classList.remove('dv-pop');
          startGerms();
        },
      });
      onFrame = follow;
      // Dive toward the tooth just before the monitor opens.
      later(() => {
        xrayLayer.innerHTML = '';
        tablet.node.style.display = 'none';
        patient.dataset.mood = 'sore';
        setCamera(CAMERAS.dive);
      }, 1550);
    }

    function follow(dt) {
      tablet.glide(dt, auto ? 5 : 18);
      if (lens.isConnected) place(lens, tablet.x, tablet.y);
      lookAt(tablet);
      if (locked) return;
      const { scale } = stageMetrics(scene);
      const close = tablet.near(target, reach(30, scale, 28));
      dwell = clamp(dwell + (close ? dt : -dt * 1.5), 0, 0.7);
      const pct = dwell / 0.7;
      setMeter(pct, 1);
      dwellRing.setAttribute('stroke-dasharray', `${(pct * 157).toFixed(1)} 158`);
      dwellRing.style.opacity = pct > 0 ? '1' : '0';
      aimBox.setAttribute('stroke', close ? '#FF6B9A' : '#FFE066');
      if (close) sound('xray', 300);
      if (pct >= 1) lockOn();
    }

    bindPad(scene, {
      down(p) {
        if (locked) return;
        auto = false;
        const onTablet = Math.abs(p.x - tablet.x) < 90 && p.y > tablet.y - 68 && p.y < tablet.y + 108;
        const onSore = Math.hypot(p.x - target.x, p.y - target.y) < reach(34, p.scale, 30);
        grab = onTablet && !onSore ? { x: tablet.x - p.x, y: tablet.y - p.y } : { x: 0, y: 0 };
        moveTo(p.x + grab.x, p.y + grab.y);
        sound('xray');
      },
      move(p) {
        if (locked || !grab) return;
        moveTo(p.x + grab.x, p.y + grab.y);
        sound('xray', 480);
      },
      up() {
        grab = null;
      },
    });

    setDock('xray', 'Scan!', () => {
      if (locked) return;
      auto = true;
      sound('xray');
      tablet.aim(target.x, target.y);
    });

    onFrame = follow;
  }

  /* ---------- Stage 3: germs ---------- */

  function openMonitor() {
    monitor = el('div', { className: 'dv-monitor' });
    monitor.innerHTML = `<div class="dv-scanline"></div><svg class="dv-scene" viewBox="0 0 ${VIEW_W} ${VIEW_H}" aria-hidden="true">${monitorArt(uid)}</svg>`;
    board.appendChild(monitor);
    monitorSvg = $('svg', monitor);
    setToothView(GERM_ZOOM);
    later(() => scene.classList.add('faded'), 300);
    later(() => {
      scene.style.display = 'none';
    }, 700);
  }

  function setToothView(zoom) {
    $('.dv-tooth-cam', monitorSvg).style.transform =
      `translate(${MONITOR_TOOTH.x}px, ${MONITOR_TOOTH.y}px) scale(${zoom})`;
  }

  function startGerms() {
    openMonitor();
    beginStage({
      index: 2,
      text: 'Vacuum the silly germs!',
      speech: 'Uh oh! Silly germs! Vacuum them all up!',
    });

    const fx = $('.dv-fx', monitorSvg);
    const tooth = $('.dv-tooth', monitorSvg);
    const germLayer = $('.dv-germs', monitorSvg);
    const hoses = [...monitorSvg.querySelectorAll('.dv-hose')];
    const wand = makeTool($('.dv-tools', monitorSvg), WAND_SVG, 300, 214, '');
    const nozzle = $('.dv-nozzle', wand.node);
    const starts = [
      { x: 72, y: 76, vx: 56, vy: -24 },
      { x: 330, y: 84, vx: -26, vy: 50 },
      { x: 92, y: 226, vx: -34, vy: -48 },
    ];
    const germs = GERMS.map((cfg, i) => {
      const node = svgNode('g', {}, `<g class="dv-germ-wiggle" style="animation-delay:${i * -0.23}s">${cfg.svg}</g>`);
      germLayer.appendChild(node);
      return { ...cfg, ...starts[i], node, state: 'free', t: 0, phase: i * 2 };
    });
    let pressed = false;
    let chase = null;
    let caught = 0;
    let time = 0;

    function catchGerm(germ) {
      germ.state = 'caught';
      germ.t = 0;
      germ.fromX = germ.x;
      germ.fromY = germ.y;
      if (chase === germ) chase = null;
      nozzle.classList.add('dv-sucking');
      sound('slurp');
      audio.speak(germ.word);
    }

    function swallow(germ) {
      germ.state = 'gone';
      germ.node.remove();
      caught += 1;
      setMeter(caught, germs.length);
      sound('pop');
      sparkle(fx, wand.x, wand.y, 6, 30);
      if (!germs.some((g) => g.state === 'caught')) nozzle.classList.remove('dv-sucking');
      if (caught === germs.length) {
        tooth.dataset.mood = 'happy';
        sparkle(fx, 200, 120, 10, 100);
        finishStage({
          index: 3,
          text: 'Yay! Sparkling!',
          word: 'clean',
          next: () => {
            wand.node.remove();
            hoses.forEach((h) => h.removeAttribute('d'));
            startFilling();
          },
        });
        wand.aim(340, 250);
        onFrame = moveWand;
      }
    }

    function moveWand(dt) {
      wand.glide(dt, chase ? 9 : 22);
      const hx = wand.x + 68;
      const hy = wand.y + 74;
      const d = `M${hx.toFixed(1)} ${hy.toFixed(1)}Q${(hx + 40).toFixed(1)} ${(hy + 70).toFixed(1)} 460 ${(hy + 60).toFixed(1)}`;
      hoses.forEach((h) => h.setAttribute('d', d));
    }

    const nearestGerm = (p, radius) =>
      germs
        .filter((g) => g.state === 'free')
        .map((g) => ({ g, d: Math.hypot(g.x - p.x, g.y - p.y) }))
        .filter((entry) => entry.d <= radius)
        .sort((a, b) => a.d - b.d)[0]?.g;

    bindPad(monitorSvg, {
      down(p) {
        pressed = true;
        chase = nearestGerm(p, reach(46, p.scale, 40)) || null;
        wand.aim(p.x, p.y);
        sound('pop');
      },
      move(p) {
        if (!pressed) return;
        chase = null;
        wand.aim(p.x, p.y);
      },
      up() {
        pressed = false;
      },
      hover(p) {
        if (!chase) wand.aim(p.x, p.y);
      },
    });

    setDock('vacuum', 'Vacuum!', () => {
      if (!chase) chase = germs.find((g) => g.state === 'free') || null;
      sound('pop');
    });

    onFrame = (dt) => {
      time += dt;
      const m = stageMetrics(monitorSvg);
      const minX = 38 - m.padX;
      const maxX = 362 + m.padX;
      const minY = 40 - m.padY;
      const maxY = 258 + m.padY;
      if (chase) wand.aim(chase.x, chase.y);
      moveWand(dt);

      germs.forEach((germ) => {
        if (germ.state === 'free') {
          const calm = chase === germ ? 0.3 : 1;
          germ.x += germ.vx * dt * calm;
          germ.y += (germ.vy + Math.sin(time * 3 + germ.phase) * 34) * dt * calm;
          if (germ.x < minX) germ.vx = Math.abs(germ.vx);
          if (germ.x > maxX) germ.vx = -Math.abs(germ.vx);
          if (germ.y < minY) germ.vy = Math.abs(germ.vy);
          if (germ.y > maxY) germ.vy = -Math.abs(germ.vy);
          germ.x = clamp(germ.x, minX, maxX);
          germ.y = clamp(germ.y, minY, maxY);
          place(germ.node, germ.x, germ.y);
          if ((pressed || chase === germ) && wand.near(germ, reach(34, m.scale, 28))) catchGerm(germ);
        } else if (germ.state === 'caught') {
          germ.t = Math.min(1, germ.t + dt / 0.5);
          const k = germ.t * germ.t;
          germ.x = germ.fromX + (wand.x - germ.fromX) * k;
          germ.y = germ.fromY + (wand.y - germ.fromY) * k;
          place(germ.node, germ.x, germ.y, `rotate(${(k * 540).toFixed(0)}) scale(${(1 - k * 0.92).toFixed(3)})`);
          if (germ.t >= 1) swallow(germ);
        }
      });
    };
  }

  /* ---------- Stage 4: cavity ---------- */

  function startFilling() {
    const tooth = $('.dv-tooth', monitorSvg);
    const fx = $('.dv-fx', monitorSvg);
    const fillLayer = $('.dv-fill', monitorSvg);
    tooth.dataset.mood = 'scared';
    setToothView(FILL_ZOOM);
    beginStage({
      index: 3,
      text: "Let's fix that tooth!",
      speech: "Let's fix that tooth! Squeeze the pink paste into the hole!",
    });

    const target = {
      x: MONITOR_TOOTH.x + CAVITY.x * FILL_ZOOM,
      y: MONITOR_TOOTH.y + CAVITY.y * FILL_ZOOM,
    };
    const guide = svgNode(
      'g',
      { fill: 'none', stroke: '#FFE066', 'stroke-width': 5 },
      `<circle class="dv-ring" cx="${target.x}" cy="${target.y}" r="42"/><circle class="dv-ring" style="animation-delay:-.65s" cx="${target.x}" cy="${target.y}" r="42"/>`
    );
    monitorSvg.insertBefore(guide, $('.dv-tools', monitorSvg));
    fillLayer.innerHTML = `<path class="dv-paste" d="${CAVITY_PATH}" fill="#FF8CC6" stroke="#FF8CC6" stroke-width="6" stroke-linejoin="round" transform="scale(0)"/>`;
    const paste = fillLayer.firstElementChild;
    const tool = makeTool($('.dv-tools', monitorSvg), DISPENSER_SVG, 292, 190, '');
    let pressed = false;
    let squeeze = 0;
    let filled = 0;
    let done = false;
    let halfway = false;

    function polish() {
      done = true;
      guide.remove();
      tool.aim(520, 330);
      say('Polish, polish!');
      dockAction = null;
      dockBtn.disabled = true;
      const buffer = svgNode(
        'g',
        {},
        `<g class="dv-buffer"><path d="M0 -26L7 -9L25 -9L11 3L16 22L0 11L-16 22L-11 3L-25 -9L-7 -9Z" fill="#8FD3FF" stroke="#2F87C8" stroke-width="3" stroke-linejoin="round"/><circle r="7" fill="#FFF"/></g>`
      );
      $('.dv-tools', monitorSvg).appendChild(buffer);
      let spin = 0;
      onFrame = (dt) => {
        spin += dt;
        tool.glide(dt, 5);
        place(buffer, target.x + Math.cos(spin * 9) * 17, target.y + Math.sin(spin * 9) * 13);
        sound('bubble', 170);
      };
      paste.setAttribute('fill', '#FFFFFF');
      paste.setAttribute('stroke', '#FFFFFF');
      $('.dv-crack', monitorSvg).style.opacity = '0';
      later(() => {
        buffer.remove();
        tool.node.remove();
        paste.style.opacity = '0';
        tooth.dataset.mood = 'happy';
        $('.dv-gleam-host', monitorSvg).innerHTML =
          '<g class="dv-gleam"><path d="M-30 -120H6L-34 120H-70Z" fill="#FFF" opacity=".95"/><path d="M18 -120H28L-12 120H-22Z" fill="#FFF" opacity=".8"/></g>';
        sparkle(fx, target.x, target.y, 9, 46);
        later(() => sparkle(fx, 140, 120, 6, 40), 350);
        finishStage({ index: 4, text: 'Well done!', word: 'tooth', next: closeMonitor });
      }, 1100);
    }

    bindPad(monitorSvg, {
      down(p) {
        if (done) return;
        pressed = true;
        if (Math.hypot(p.x - target.x, p.y - target.y) <= reach(50, p.scale, 34)) {
          tool.aim(target.x, target.y);
          squeeze = Math.max(squeeze, 0.5);
        } else {
          tool.aim(p.x, p.y);
        }
        sound('pop');
      },
      move(p) {
        if (!done && pressed) tool.aim(p.x, p.y);
      },
      up() {
        pressed = false;
      },
      hover(p) {
        if (!done && squeeze <= 0) tool.aim(p.x, p.y);
      },
    });

    setDock('fill', 'Fill it!', () => {
      if (done) return;
      tool.aim(target.x, target.y);
      squeeze = Math.max(squeeze, 0.6);
    });

    onFrame = (dt) => {
      tool.glide(dt, 16);
      const { scale } = stageMetrics(monitorSvg);
      const close = tool.near(target, reach(34, scale, 26));
      const active = close && (pressed || squeeze > 0);
      tool.inner.setAttribute('class', active ? 'dv-sucking' : '');
      if (!active) return;
      squeeze = Math.max(0, squeeze - dt);
      filled = Math.min(1, filled + dt * 0.72);
      setMeter(filled, 1);
      const wobble = 1 + Math.sin(filled * 40) * 0.05;
      paste.setAttribute('transform', `scale(${(filled * wobble).toFixed(3)} ${(filled / wobble).toFixed(3)})`);
      sound('bubble', 150);
      if (!halfway && filled > 0.5) {
        halfway = true;
        tooth.dataset.mood = 'calm';
        cheerDoctor();
      }
      if (filled >= 1) polish();
    };
  }

  function closeMonitor() {
    const old = monitor;
    monitor = null;
    monitorSvg = null;
    old.classList.add('leaving');
    later(() => old.remove(), 420);
    scene.style.display = '';
    scene.classList.remove('faded');
    startBraces();
  }

  /* ---------- Stage 5: braces ---------- */

  function startBraces() {
    patient.dataset.mood = 'calm';
    patient.dataset.mouth = 'grin';
    pupils.forEach((p) => p.removeAttribute('transform'));
    setCamera(CAMERAS.finale, false);
    beginStage({
      index: 4,
      text: 'Put the braces on!',
      speech: 'Put the braces on! Match the shapes!',
    });
    // Commit the wide shot first so the camera visibly pushes in.
    later(() => {
      setCamera(CAMERAS.braces);
      scene.classList.add('close-up');
    }, 60);

    const slotLayer = $('.dv-slots');
    const placedLayer = $('.dv-placed');
    const pieces = BRACES.map((brace) => {
      const slot = svgNode(
        'g',
        { class: 'dv-slot' },
        braceShape(
          brace.kind,
          `fill="#FFFFFF" fill-opacity=".85" stroke="${brace.dark}" stroke-width="2.800" stroke-dasharray="4.500 3" stroke-linejoin="round"`
        )
      );
      slot.setAttribute('transform', `translate(${brace.x} ${brace.y.toFixed(1)}) scale(.92)`);
      slotLayer.appendChild(slot);
      const btn = el('button', { type: 'button', className: 'dv-brace-btn', 'aria-label': brace.name });
      btn.innerHTML = icon('-19 -19 38 38', braceSvg(brace));
      return { ...brace, slot, btn, state: 'tray' };
    });
    tray.innerHTML = '';
    tray.append(...shuffle(pieces).map((p) => p.btn));
    tray.hidden = false;

    let drag = null;
    let count = 0;

    function rootPoint(clientX, clientY) {
      const rect = getStageRect(root);
      const pt = toStagePointer(clientX, clientY);
      return { x: pt.x - rect.left, y: pt.y - rect.top };
    }

    function slotClient(piece) {
      const m = stageMetrics(scene);
      const p = camToScene(piece);
      return { x: m.left + p.x * m.scale, y: m.top + p.y * m.scale };
    }

    function moveGhost(ghost, clientX, clientY) {
      const p = rootPoint(clientX, clientY);
      ghost.style.transform = `translate(${p.x}px, ${p.y}px)`;
    }

    function makeGhost(piece) {
      const ghost = el('div', { className: 'dv-ghost' });
      ghost.innerHTML = icon('-19 -19 38 38', braceSvg(piece));
      root.appendChild(ghost);
      stageCleanups.push(() => ghost.remove());
      return ghost;
    }

    function flyGhost(ghost, toStagePt, ms, done) {
      ghost.style.transition = `transform ${ms}ms cubic-bezier(.3, .1, .3, 1.15)`;
      // Force the starting position to be committed before transitioning.
      void ghost.offsetWidth;
      const rect = getStageRect(root);
      ghost.style.transform = `translate(${toStagePt.x - rect.left}px, ${toStagePt.y - rect.top}px)`;
      later(() => {
        ghost.remove();
        done();
      }, ms);
    }

    function snap(piece, ghost) {
      piece.state = 'flying';
      piece.btn.classList.remove('held');
      piece.btn.classList.add('used');
      piece.btn.disabled = true;
      flyGhost(ghost, slotClient(piece), ghost.dataset.near ? 90 : 340, () => {
        piece.state = 'placed';
        piece.slot.remove();
        const node = svgNode('g', {}, `<g class="dv-pop">${braceSvg(piece)}</g>`);
        place(node, piece.x, piece.y);
        placedLayer.appendChild(node);
        count += 1;
        setMeter(count, pieces.length);
        sound('clink');
        const p = camToScene(piece);
        sparkle(sceneFx, p.x, p.y, 9, 42);
        if (count === pieces.length) {
          celebrate();
        } else {
          say(`${piece.name}!`);
          audio.speak(`${piece.name}!`);
        }
      });
    }

    function autoPlace(piece) {
      if (!piece || piece.state !== 'tray') return;
      const rect = getStageRect(piece.btn);
      const ghost = makeGhost(piece);
      const rRoot = getStageRect(root);
      ghost.style.transform = `translate(${rect.left + rect.width / 2 - rRoot.left}px, ${rect.top + rect.height / 2 - rRoot.top}px)`;
      sound('pop');
      snap(piece, ghost);
    }

    // Closest open slot to a stage point, within a forgiving finger radius.
    function slotUnder(clientX, clientY) {
      const pt = toStagePointer(clientX, clientY);
      const radius = Math.max(36, stageMetrics(scene).scale * 48);
      return pieces
        .filter((p) => p.state !== 'placed' && p.state !== 'flying')
        .map((piece) => {
          const c = slotClient(piece);
          return { piece, d: Math.hypot(c.x - pt.x, c.y - pt.y) };
        })
        .filter((entry) => entry.d <= radius)
        .sort((a, b) => a.d - b.d)[0]?.piece;
    }

    function dropDrag(clientX, clientY, cancelled) {
      const { piece, ghost, moved } = drag;
      drag = null;
      if (!moved && !cancelled) {
        snap(piece, ghost);
        return;
      }
      const over = cancelled ? null : slotUnder(clientX, clientY);
      if (over === piece) {
        ghost.dataset.near = '1';
        snap(piece, ghost);
        return;
      }
      if (over) {
        sound('boing');
        say(`Find the ${piece.name.toLowerCase()}!`);
        audio.speak(`Find the ${piece.name.toLowerCase()}!`);
      }
      piece.state = 'returning';
      const rect = getStageRect(piece.btn);
      flyGhost(ghost, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }, 260, () => {
        piece.state = 'tray';
        piece.btn.classList.remove('held');
      });
    }

    pieces.forEach((piece) => {
      listen(piece.btn, 'pointerdown', (e) => {
        if (drag || piece.state !== 'tray' || (e.pointerType === 'mouse' && e.button !== 0)) return;
        e.preventDefault();
        audio.unlock();
        wakeUp();
        try {
          piece.btn.setPointerCapture(e.pointerId);
        } catch {
          // Window listeners keep the drag alive without capture
        }
        piece.state = 'held';
        piece.btn.classList.add('held');
        const ghost = makeGhost(piece);
        drag = { piece, ghost, id: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false };
        moveGhost(ghost, e.clientX, e.clientY);
        sound('pop');
      });
      // Keyboard and assistive-tech activation (pointer taps are handled above).
      listen(piece.btn, 'click', (e) => {
        if (e.detail === 0) autoPlace(piece);
      });
    });

    listen(window, 'pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 10) drag.moved = true;
      moveGhost(drag.ghost, e.clientX, e.clientY);
      wakeUp();
    });
    listen(window, 'pointerup', (e) => {
      if (drag && e.pointerId === drag.id) dropDrag(e.clientX, e.clientY, false);
    });
    listen(window, 'pointercancel', (e) => {
      if (drag && e.pointerId === drag.id) dropDrag(e.clientX, e.clientY, true);
    });
    listen(window, 'blur', () => {
      if (drag) dropDrag(0, 0, true);
    });

    // Tapping a dashed slot also calls its brace over.
    listen(board, 'pointerdown', (e) => {
      if (drag) return;
      audio.unlock();
      wakeUp();
      autoPlace(slotUnder(e.clientX, e.clientY));
    });

    setDock('braces', 'Help me!', () => autoPlace(pieces.find((p) => p.state === 'tray')));
  }

  function celebrate() {
    dockAction = null;
    dockBtn.disabled = true;
    dockBtn.classList.remove('nudge');
    tray.hidden = true;
    patient.dataset.mood = 'happy';
    setCamera(CAMERAS.finale);
    scene.classList.remove('close-up');
    $('.dv-rainbow').classList.add('on');
    const text = 'Rainbow smile!';
    say(text);
    shout(text);
    cheerDoctor();
    audio.play('success');
    audio.speak('Wow! A sparkling rainbow smile!');
    ctx.learnWord('braces', 'clinic', true);
    ctx.learnWord('smile', 'clinic');
    ctx.setHud({ hintText: 'Sparkling rainbow smile!', progressCurrent: 5, progressTotal: TOTAL_STAGES });
    confetti(30);
    for (let i = 0; i < 7; i += 1) {
      later(() => {
        const p = camToScene({ x: 110 + Math.random() * 180, y: 175 + Math.random() * 50 });
        sparkle(sceneFx, p.x, p.y, 5, 30);
        if (i % 2 === 0) sound('star');
      }, 500 + i * 260);
    }
    later(() => {
      ctx.completeRound({
        stars: 3,
        score: 100,
        words: ['teeth', 'xray', 'clean', 'tooth', 'braces', 'smile'],
        summary: 'Brushed, scanned, fixed and sparkling. What a rainbow smile!',
      });
    }, 2900);
  }

  /* ---------- run ---------- */

  function frame(now) {
    if (unmounted) return;
    const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0);
    lastFrame = now;
    if (onFrame) onFrame(dt);
    rafId = requestAnimationFrame(frame);
  }

  setDoctorMood('happy');
  startBrushing();
  rafId = requestAnimationFrame(frame);

  return {
    unmount() {
      if (unmounted) return;
      unmounted = true;
      cancelAnimationFrame(rafId);
      onFrame = null;
      dockAction = null;
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
      stageCleanups.splice(0).forEach((fn) => fn());
      dockBtn.removeEventListener('click', onDockClick);
      audio.stopSpeech?.();
      root.remove();
    },
  };
}
