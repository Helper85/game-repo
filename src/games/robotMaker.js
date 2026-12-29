// Robot Maker: 4 joyful workshop stages — Head & Body, Arms & Legs, Paint & Decals, Charge & Dance!

export const GAME_META = {
  id: 'robot-maker',
  title: 'Robot Maker',
  subtitle: 'Build, Paint & Dance',
  badge: 'CREATE',
  color: '#4C6EF5',
  accent: '#EDF2FF',
  shade: '#BAC8FF',
  iconSvg: `<svg viewBox="0 0 180 120" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="rb-card-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#DCE8FF"/>
        <stop offset="100%" stop-color="#EDF2FF"/>
      </linearGradient>
    </defs>
    <rect width="180" height="120" rx="14" fill="url(#rb-card-bg)"/>
    <path d="M0 30 H180 M0 60 H180 M0 90 H180 M36 0 V120 M72 0 V120 M108 0 V120 M144 0 V120" stroke="#BAC8FF" stroke-width="1" opacity="0.55"/>
    <!-- Spark Bolts -->
    <polygon points="34,20 24,36 33,36 28,50 42,32 33,32" fill="#FFD43B" stroke="#F08C00" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="148,18 140,31 147,31 143,43 155,28 147,28" fill="#FFD43B" stroke="#F08C00" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="44" cy="88" r="4" fill="#72EFDD"/>
    <circle cx="138" cy="86" r="5" fill="#FF85B3"/>
    <!-- Pedestal -->
    <ellipse cx="90" cy="106" rx="44" ry="8" fill="#91A7FF" opacity="0.5"/>
    <!-- Cute Colorful Robot -->
    <g transform="translate(90 58)">
      <!-- Antenna -->
      <line x1="0" y1="-37" x2="0" y2="-48" stroke="#364FC7" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="0" cy="-50" r="5.5" fill="#FFD43B" stroke="#F08C00" stroke-width="2"/>
      <!-- Arms -->
      <path d="M-24 -2 Q-38 -8 -36 -20" fill="none" stroke="#748FFC" stroke-width="7" stroke-linecap="round"/>
      <circle cx="-36" cy="-22" r="5.5" fill="#FF6B6B"/>
      <path d="M24 -2 Q38 -8 36 -20" fill="none" stroke="#748FFC" stroke-width="7" stroke-linecap="round"/>
      <circle cx="36" cy="-22" r="5.5" fill="#FF6B6B"/>
      <!-- Legs -->
      <rect x="-16" y="25" width="10" height="16" rx="4" fill="#5C7CFA" stroke="#364FC7" stroke-width="2"/>
      <rect x="6" y="25" width="10" height="16" rx="4" fill="#5C7CFA" stroke="#364FC7" stroke-width="2"/>
      <rect x="-20" y="38" width="15" height="8" rx="4" fill="#FFD43B" stroke="#F08C00" stroke-width="2"/>
      <rect x="5" y="38" width="15" height="8" rx="4" fill="#FFD43B" stroke="#F08C00" stroke-width="2"/>
      <!-- Body -->
      <rect x="-24" y="-8" width="48" height="36" rx="12" fill="#4C6EF5" stroke="#364FC7" stroke-width="2.5"/>
      <!-- Heart Screen -->
      <rect x="-15" y="0" width="30" height="21" rx="7" fill="#1D2B53"/>
      <path d="M0 16 C0 16 -9 10 -9 6.5 C-9 4.2 -7 2.8 -4.8 2.8 C-2.8 2.8 -1 4 0 5.5 C1 4 2.8 2.8 4.8 2.8 C7 2.8 9 4.2 9 6.5 C9 10 0 16 0 16 Z" fill="#FF66B3"/>
      <!-- Head -->
      <rect x="-22" y="-38" width="44" height="28" rx="11" fill="#748FFC" stroke="#364FC7" stroke-width="2.5"/>
      <rect x="-16" y="-33" width="32" height="18" rx="6" fill="#1D2B53"/>
      <circle cx="-7" cy="-24" r="3.6" fill="#72EFDD"/>
      <circle cx="7" cy="-24" r="3.6" fill="#72EFDD"/>
      <path d="M-5 -19 Q0 -15 5 -19" fill="none" stroke="#FFD43B" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  </svg>`,
};

const COLORS = [
  { id: 'blue', name: 'Blue', main: '#4C6EF5', light: '#91A7FF', dark: '#364FC7', glow: '#74C0FC' },
  { id: 'pink', name: 'Pink', main: '#F06595', light: '#FFADD2', dark: '#C2255C', glow: '#FCC2D7' },
  { id: 'gold', name: 'Gold', main: '#FCC419', light: '#FFE066', dark: '#D97706', glow: '#FFF3BF' },
  { id: 'mint', name: 'Green', main: '#20C997', light: '#63E6BE', dark: '#099268', glow: '#C3FAE8' },
  { id: 'purple', name: 'Purple', main: '#845EF7', light: '#B197FC', dark: '#5F3DC4', glow: '#E5DBFF' },
  { id: 'coral', name: 'Red', main: '#FF6B6B', light: '#FFA8A8', dark: '#C92A2A', glow: '#FFE3E3' },
];

const HEADS = [
  { id: 'tv', label: 'TV' },
  { id: 'dome', label: 'Dome' },
  { id: 'visor', label: 'Visor' },
  { id: 'cat', label: 'Cat' },
];

const BODIES = [
  { id: 'heart', label: 'Heart' },
  { id: 'jetpack', label: 'Jetpack' },
  { id: 'boombox', label: 'Music' },
  { id: 'gears', label: 'Gears' },
];

const ARMS = [
  { id: 'claws', label: 'Claws' },
  { id: 'music', label: 'Mitts' },
  { id: 'wavy', label: 'Wavy' },
  { id: 'rocket', label: 'Rocket' },
];

const LEGS = [
  { id: 'treads', label: 'Treads' },
  { id: 'springs', label: 'Springs' },
  { id: 'classic', label: 'Boots' },
  { id: 'hover', label: 'Hover' },
];

const DECALS = [
  { id: 'star', label: 'Star', word: 'star' },
  { id: 'heart', label: 'Heart', word: 'heart' },
  { id: 'bolt', label: 'Lightning', word: 'lightning' },
];

const DECAL_SLOTS = [
  { x: 96, y: 132, rot: -12 },
  { x: 164, y: 132, rot: 12 },
  { x: 130, y: 184, rot: 0 },
];

function renderDecalArt(id) {
  if (id === 'star') {
    return `<polygon points="0,-13 3.8,-4.5 13,-3.5 6.2,2.8 8,12 0,7.5 -8,12 -6.2,2.8 -13,-3.5 -3.8,-4.5" fill="#FFD43B" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>`;
  }
  if (id === 'heart') {
    return `<path d="M0 11 C0 11 -12 3 -12 -3.5 C-12 -8 -8.5 -10.5 -5 -10.5 C-2.2 -10.5 -0.4 -8.8 0 -6.8 C0.4 -8.8 2.2 -10.5 5 -10.5 C8.5 -10.5 12 -8 12 -3.5 C12 3 0 11 0 11 Z" fill="#FF66B3" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>`;
  }
  return `<polygon points="2,-13 -9,1 -1,1 -4,13 9,-2 1,-2" fill="#FFE066" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>`;
}

function renderHeadSvg(id, col, glowing) {
  const eyeFill = glowing ? '#FFE066' : '#72EFDD';
  const mouth = glowing
    ? `<path d="M120 82 Q130 92 140 82 Z" fill="#FF66B3" stroke="#FFFFFF" stroke-width="1.6"/>`
    : `<path d="M121 83 Q130 89 139 83" fill="none" stroke="${eyeFill}" stroke-width="2.8" stroke-linecap="round"/>`;

  if (id === 'tv') {
    return `
      <line x1="115" y1="44" x2="104" y2="23" stroke="${col.dark}" stroke-width="4" stroke-linecap="round"/>
      <line x1="145" y1="44" x2="156" y2="23" stroke="${col.dark}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="104" cy="21" r="5.5" fill="${glowing ? '#FFE066' : '#FF6B6B'}" stroke="${col.dark}" stroke-width="2"/>
      <circle cx="156" cy="21" r="5.5" fill="${glowing ? '#FFE066' : '#20C997'}" stroke="${col.dark}" stroke-width="2"/>
      <rect x="88" y="42" width="84" height="58" rx="16" fill="${col.main}" stroke="${col.dark}" stroke-width="3.5"/>
      <rect x="97" y="51" width="66" height="40" rx="10" fill="#1D2B53"/>
      <rect x="109" y="61" width="11" height="14" rx="5" fill="${eyeFill}"/>
      <rect x="140" y="61" width="11" height="14" rx="5" fill="${eyeFill}"/>
      ${mouth}
    `;
  }
  if (id === 'dome') {
    return `
      <line x1="130" y1="36" x2="130" y2="18" stroke="${col.dark}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="130" cy="15" r="7" fill="${glowing ? '#FFE066' : '#FF66B3'}" stroke="${col.dark}" stroke-width="2.5"/>
      <path d="M90 88 C90 48 104 35 130 35 C156 35 170 48 170 88 Z" fill="${col.light}" stroke="${col.dark}" stroke-width="3.5"/>
      <rect x="92" y="74" width="76" height="27" rx="12" fill="${col.main}" stroke="${col.dark}" stroke-width="3.5"/>
      <rect x="102" y="54" width="56" height="36" rx="14" fill="#1D2B53"/>
      <circle cx="116" cy="69" r="6" fill="${eyeFill}"/>
      <circle cx="144" cy="69" r="6" fill="${eyeFill}"/>
      <circle cx="114" cy="67" r="2" fill="#FFFFFF"/>
      <circle cx="142" cy="67" r="2" fill="#FFFFFF"/>
      ${mouth}
    `;
  }
  if (id === 'visor') {
    return `
      <rect x="79" y="62" width="12" height="20" rx="5" fill="#FFD43B" stroke="${col.dark}" stroke-width="2.5"/>
      <rect x="169" y="62" width="12" height="20" rx="5" fill="#FFD43B" stroke="${col.dark}" stroke-width="2.5"/>
      <rect x="90" y="42" width="80" height="58" rx="22" fill="${col.main}" stroke="${col.dark}" stroke-width="3.5"/>
      <rect x="96" y="55" width="68" height="22" rx="11" fill="#1D2B53" stroke="${col.light}" stroke-width="2.5"/>
      <rect x="105" y="61" width="50" height="10" rx="5" fill="${glowing ? '#FFE066' : '#38D9A9'}"/>
      <circle cx="130" cy="66" r="5" fill="#FFFFFF" opacity="0.85"/>
      <path d="M119 86 Q130 92 141 86" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
    `;
  }
  // Cat-Bot
  return `
    <polygon points="94,54 94,22 119,44" fill="${col.main}" stroke="${col.dark}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="166,54 166,22 141,44" fill="${col.main}" stroke="${col.dark}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="99,49 99,31 113,44" fill="#FFADD2"/>
    <polygon points="161,49 161,31 147,44" fill="#FFADD2"/>
    <rect x="89" y="44" width="82" height="56" rx="20" fill="${col.main}" stroke="${col.dark}" stroke-width="3.5"/>
    <rect x="99" y="54" width="62" height="36" rx="13" fill="#1D2B53"/>
    <circle cx="115" cy="68" r="5.5" fill="${eyeFill}"/>
    <circle cx="145" cy="68" r="5.5" fill="${eyeFill}"/>
    <polygon points="127,74 133,74 130,78" fill="#FF85B3"/>
    <path d="M121 81 Q125.5 86 130 81 Q134.5 86 139 81" fill="none" stroke="#FFE066" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="70" x2="96" y2="72" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="79" x2="96" y2="78" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="176" y1="70" x2="164" y2="72" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="176" y1="79" x2="164" y2="78" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
  `;
}

function renderBodySvg(id, col, glowing) {
  const neck = `<rect x="118" y="96" width="24" height="14" rx="4" fill="#ADB5BD" stroke="${col.dark}" stroke-width="2.5"/>`;
  const shell = `<rect x="80" y="106" width="100" height="90" rx="24" fill="${col.main}" stroke="${col.dark}" stroke-width="3.8"/>
    <rect x="88" y="112" width="84" height="12" rx="6" fill="${col.light}" opacity="0.45"/>`;

  if (id === 'jetpack') {
    return `
      ${neck}
      <rect x="64" y="116" width="20" height="62" rx="10" fill="#FF922B" stroke="#D9480F" stroke-width="3"/>
      <rect x="176" y="116" width="20" height="62" rx="10" fill="#FF922B" stroke="#D9480F" stroke-width="3"/>
      <polygon points="69,178 79,178 74,${glowing ? 202 : 192}" fill="#FFD43B"/>
      <polygon points="181,178 191,178 186,${glowing ? 202 : 192}" fill="#FFD43B"/>
      ${shell}
      <rect x="103" y="124" width="54" height="48" rx="12" fill="#1D2B53" stroke="${col.light}" stroke-width="2.5"/>
      <rect x="112" y="152" width="36" height="10" rx="5" fill="#2B3E70"/>
      <rect x="112" y="152" width="${glowing ? 36 : 24}" height="10" rx="5" fill="#51CF66"/>
      <polygon points="130,129 122,143 129,143 126,151 139,138 132,138" fill="#FFD43B"/>
    `;
  }
  if (id === 'boombox') {
    return `
      ${neck}
      ${shell}
      <circle cx="107" cy="148" r="15" fill="#1D2B53" stroke="${col.light}" stroke-width="2.8"/>
      <circle cx="107" cy="148" r="7" fill="${glowing ? '#FFD43B' : '#72EFDD'}"/>
      <circle cx="153" cy="148" r="15" fill="#1D2B53" stroke="${col.light}" stroke-width="2.8"/>
      <circle cx="153" cy="148" r="7" fill="${glowing ? '#FFD43B' : '#72EFDD'}"/>
      <rect x="122" y="126" width="16" height="42" rx="6" fill="#1D2B53"/>
      <rect x="125" y="134" width="10" height="5" rx="2" fill="#FF66B3"/>
      <rect x="125" y="143" width="10" height="5" rx="2" fill="#FFD43B"/>
      <rect x="125" y="152" width="10" height="5" rx="2" fill="#51CF66"/>
    `;
  }
  if (id === 'gears') {
    return `
      ${neck}
      ${shell}
      <rect x="98" y="122" width="64" height="54" rx="14" fill="#1D2B53" stroke="${col.light}" stroke-width="2.8"/>
      <g class="rb-spin-a" style="transform-origin:118px 144px">
        <circle cx="118" cy="144" r="12" fill="#FFD43B" stroke="#F08C00" stroke-width="3" stroke-dasharray="6 4"/>
        <circle cx="118" cy="144" r="5" fill="#1D2B53"/>
      </g>
      <g class="rb-spin-b" style="transform-origin:142px 156px">
        <circle cx="142" cy="156" r="10" fill="#63E6BE" stroke="#0CA678" stroke-width="3" stroke-dasharray="5 3.5"/>
        <circle cx="142" cy="156" r="4" fill="#1D2B53"/>
      </g>
    `;
  }
  // Heart Core
  return `
    ${neck}
    ${shell}
    <rect x="102" y="123" width="56" height="48" rx="14" fill="#1D2B53" stroke="${col.light}" stroke-width="2.8"/>
    <path class="${glowing ? 'rb-heart-pulse' : ''}" style="transform-origin:130px 148px"
      d="M130 162 C130 162 112 150 112 140 C112 134 117 130 122 130 C126 130 129 133 130 136 C131 133 134 130 138 130 C143 130 148 134 148 140 C148 150 130 162 130 162 Z"
      fill="${glowing ? '#FF85B3' : '#FF66B3'}" stroke="#FFFFFF" stroke-width="2"/>
  `;
}

function renderArmsSvg(id, col) {
  if (id === 'claws') {
    return `
      <g class="rb-arm-l">
        <path d="M80 128 L66 136 L72 146 L56 154 L62 164 L44 166" fill="none" stroke="#ADB5BD" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M46 154 A12 12 0 1 0 46 178" fill="none" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g class="rb-arm-r">
        <path d="M180 128 L194 136 L188 146 L204 154 L198 164 L216 166" fill="none" stroke="#ADB5BD" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M214 154 A12 12 0 1 1 214 178" fill="none" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round"/>
      </g>
    `;
  }
  if (id === 'music') {
    return `
      <g class="rb-arm-l">
        <path d="M80 128 Q52 130 42 152" fill="none" stroke="${col.light}" stroke-width="12" stroke-linecap="round"/>
        <circle cx="40" cy="156" r="11" fill="#FFD43B" stroke="${col.dark}" stroke-width="3"/>
        <circle cx="38" cy="156" r="4" fill="#FF66B3"/>
      </g>
      <g class="rb-arm-r">
        <path d="M180 128 Q208 130 218 152" fill="none" stroke="${col.light}" stroke-width="12" stroke-linecap="round"/>
        <circle cx="220" cy="156" r="11" fill="#FFD43B" stroke="${col.dark}" stroke-width="3"/>
        <circle cx="222" cy="156" r="4" fill="#29B6FF"/>
      </g>
    `;
  }
  if (id === 'wavy') {
    return `
      <g class="rb-arm-l">
        <path d="M80 130 C64 118 56 154 38 142" fill="none" stroke="${col.main}" stroke-width="12" stroke-linecap="round"/>
        <circle cx="36" cy="141" r="9.5" fill="#FFFFFF" stroke="${col.dark}" stroke-width="3"/>
      </g>
      <g class="rb-arm-r">
        <path d="M180 130 C196 118 204 154 222 142" fill="none" stroke="${col.main}" stroke-width="12" stroke-linecap="round"/>
        <circle cx="224" cy="141" r="9.5" fill="#FFFFFF" stroke="${col.dark}" stroke-width="3"/>
      </g>
    `;
  }
  // Rocket arms
  return `
    <g class="rb-arm-l">
      <path d="M80 128 L52 140" stroke="${col.dark}" stroke-width="10" stroke-linecap="round"/>
      <rect x="30" y="133" width="28" height="22" rx="9" transform="rotate(-18 44 144)" fill="#FF922B" stroke="${col.dark}" stroke-width="3"/>
      <polygon points="30,148 18,154 33,157" fill="#FFD43B"/>
    </g>
    <g class="rb-arm-r">
      <path d="M180 128 L208 140" stroke="${col.dark}" stroke-width="10" stroke-linecap="round"/>
      <rect x="202" y="133" width="28" height="22" rx="9" transform="rotate(18 216 144)" fill="#FF922B" stroke="${col.dark}" stroke-width="3"/>
      <polygon points="230,148 242,154 227,157" fill="#FFD43B"/>
    </g>
  `;
}

function renderLegsSvg(id, col, glowing) {
  if (id === 'treads') {
    return `
      <rect x="96" y="192" width="18" height="24" rx="4" fill="#ADB5BD" stroke="${col.dark}" stroke-width="3"/>
      <rect x="146" y="192" width="18" height="24" rx="4" fill="#ADB5BD" stroke="${col.dark}" stroke-width="3"/>
      <rect x="76" y="212" width="44" height="24" rx="12" fill="#343A40" stroke="${col.dark}" stroke-width="3"/>
      <rect x="140" y="212" width="44" height="24" rx="12" fill="#343A40" stroke="${col.dark}" stroke-width="3"/>
      <circle cx="88" cy="224" r="5" fill="#FFD43B"/><circle cx="108" cy="224" r="5" fill="#FFD43B"/>
      <circle cx="152" cy="224" r="5" fill="#FFD43B"/><circle cx="172" cy="224" r="5" fill="#FFD43B"/>
    `;
  }
  if (id === 'springs') {
    return `
      <path d="M105 194 L98 202 L112 208 L98 214 L112 220 L105 224" fill="none" stroke="#ADB5BD" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M155 194 L148 202 L162 208 L148 214 L162 220 L155 224" fill="none" stroke="#ADB5BD" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="86" y="222" width="32" height="16" rx="8" fill="#20C997" stroke="${col.dark}" stroke-width="3"/>
      <rect x="142" y="222" width="32" height="16" rx="8" fill="#20C997" stroke="${col.dark}" stroke-width="3"/>
    `;
  }
  if (id === 'hover') {
    return `
      <rect x="96" y="194" width="68" height="14" rx="7" fill="${col.light}" stroke="${col.dark}" stroke-width="3"/>
      <polygon points="104,208 118,208 111,${glowing ? 238 : 228}" fill="#72EFDD" opacity="0.9"/>
      <polygon points="123,208 137,208 130,${glowing ? 242 : 232}" fill="#FFD43B" opacity="0.95"/>
      <polygon points="142,208 156,208 149,${glowing ? 238 : 228}" fill="#72EFDD" opacity="0.9"/>
    `;
  }
  // Classic boots
  return `
    <rect x="98" y="193" width="18" height="30" rx="6" fill="${col.light}" stroke="${col.dark}" stroke-width="3"/>
    <rect x="144" y="193" width="18" height="30" rx="6" fill="${col.light}" stroke="${col.dark}" stroke-width="3"/>
    <rect x="88" y="220" width="32" height="18" rx="9" fill="#FFD43B" stroke="${col.dark}" stroke-width="3"/>
    <rect x="140" y="220" width="32" height="18" rx="9" fill="#FFD43B" stroke="${col.dark}" stroke-width="3"/>
  `;
}

// Mini preview icon helper for workshop selector buttons
function renderPartThumb(kind, id) {
  const previewCol = { main: '#4C6EF5', light: '#91A7FF', dark: '#364FC7' };
  if (kind === 'head') {
    return `<svg viewBox="74 6 112 100" aria-hidden="true">${renderHeadSvg(id, previewCol, false)}</svg>`;
  }
  if (kind === 'body') {
    return `<svg viewBox="58 96 144 106" aria-hidden="true">${renderBodySvg(id, previewCol, false)}</svg>`;
  }
  if (kind === 'arms') {
    return `<svg viewBox="16 112 68 74" aria-hidden="true">${renderArmsSvg(id, previewCol)}</svg>`;
  }
  if (kind === 'legs') {
    return `<svg viewBox="72 190 116 54" aria-hidden="true">${renderLegsSvg(id, previewCol, false)}</svg>`;
  }
  return `<svg viewBox="-16 -16 32 32" aria-hidden="true">${renderDecalArt(id)}</svg>`;
}

const STYLES = `
.rb-root {
  position: relative;
  flex: 1 1 auto;
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  background-color: #E7F0FF;
  background-image:
    linear-gradient(rgba(76, 110, 245, 0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(76, 110, 245, 0.09) 1px, transparent 1px);
  background-size: 24px 24px;
  container-type: size;
  container-name: rb;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

.rb-main {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rb-stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 140px;
  border-radius: 24px;
  background: radial-gradient(circle at 50% 42%, #FFFFFF 0%, #EDF2FF 62%, #D7E3FC 100%);
  border: 3px solid #FFFFFF;
  box-shadow: 0 8px 22px rgba(54, 79, 199, 0.14);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rb-stage.party {
  background: radial-gradient(circle at 50% 42%, #33226E 0%, #1F124A 75%, #120833 100%);
  border-color: #FFE066;
}

.rb-disco-beams {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.rb-stage.party .rb-disco-beams {
  opacity: 1;
}

.rb-beam {
  position: absolute;
  top: -12%;
  width: 48%;
  height: 130%;
  transform-origin: top center;
  clip-path: polygon(36% 0%, 64% 0%, 100% 100%, 0% 100%);
}

.rb-beam.b1 {
  left: 6%;
  background: linear-gradient(180deg, rgba(255, 212, 59, 0.45) 0%, transparent 90%);
  animation: rbSweepL 1.1s ease-in-out infinite;
}

.rb-beam.b2 {
  right: 6%;
  background: linear-gradient(180deg, rgba(255, 102, 179, 0.45) 0%, transparent 90%);
  animation: rbSweepR 1.1s ease-in-out infinite;
}

.rb-beam.b3 {
  left: 26%;
  background: linear-gradient(180deg, rgba(114, 239, 221, 0.35) 0%, transparent 90%);
  animation: rbSweepL 1.4s ease-in-out infinite reverse;
}

.rb-stage-pill {
  position: absolute;
  top: 10px;
  left: 64px;
  z-index: 4;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  border: 2px solid #BAC8FF;
  font-family: var(--font-display);
  font-size: clamp(0.76rem, 2.3vw, 0.92rem);
  font-weight: 700;
  color: #364FC7;
  box-shadow: 0 3px 0 #BAC8FF;
}

.rb-buddy {
  position: absolute;
  top: 8px;
  right: 10px;
  z-index: 4;
  width: clamp(48px, 12cqh, 68px);
  height: clamp(48px, 12cqh, 68px);
  border-radius: 50%;
  border: 3px solid #FFFFFF;
  box-shadow: 0 4px 10px rgba(35, 32, 66, 0.18);
  overflow: hidden;
  transition: transform 0.18s cubic-bezier(0.22, 1.4, 0.36, 1);
}

.rb-buddy svg {
  display: block;
  width: 100%;
  height: 100%;
}

.rb-pedestal {
  position: relative;
  z-index: 2;
  width: min(74%, 260px);
  height: 88%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.rb-pedestal-base {
  position: absolute;
  bottom: 4%;
  width: 82%;
  height: 22px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, #748FFC 0%, #4C6EF5 62%, #364FC7 100%);
  border: 3px solid #FFFFFF;
  box-shadow: 0 6px 16px rgba(76, 110, 245, 0.35);
}

.rb-robot-svg-wrap {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 92%;
  display: grid;
  place-items: center;
  transition: transform 0.16s cubic-bezier(0.22, 1.4, 0.36, 1);
}

.rb-robot-svg-wrap.pop {
  animation: rbPartPop 0.28s cubic-bezier(0.22, 1.4, 0.36, 1);
}

.rb-robot-svg-wrap.dance {
  animation: rbRobotDance 0.52s ease-in-out infinite;
}

.rb-robot-svg-wrap.dance .rb-arm-l {
  transform-box: fill-box;
  transform-origin: right top;
  animation: rbWaveL 0.44s ease-in-out infinite;
}

.rb-robot-svg-wrap.dance .rb-arm-r {
  transform-box: fill-box;
  transform-origin: left top;
  animation: rbWaveR 0.44s ease-in-out infinite;
}

.rb-spin-a { animation: rbSpin 3.6s linear infinite; }
.rb-spin-b { animation: rbSpin 3.6s linear infinite reverse; }
.rb-heart-pulse { animation: rbHeartBeat 0.7s ease-in-out infinite; }

.rb-robot-svg {
  width: 100%;
  height: 100%;
  max-height: 260px;
  overflow: visible;
}

.rb-decal-hit {
  cursor: pointer;
}

.rb-zap-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 5;
}

.rb-zap-bolt {
  position: absolute;
  width: 34px;
  height: 44px;
  transform: translate(-50%, -50%);
  animation: rbZapIn 0.42s ease-out forwards;
  pointer-events: none;
}

/* Workshop Controls Panel */
.rb-panel {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.96);
  border: 3px solid #FFFFFF;
  box-shadow: 0 6px 0 #BAC8FF, 0 10px 24px rgba(54, 79, 199, 0.14);
}

.rb-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rb-group-label {
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 700;
  color: #5E5B7D;
  padding-left: 4px;
}

.rb-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}

.rb-grid-6 {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 6px;
}

.rb-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.rb-opt-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 48px;
  min-height: 54px;
  padding: 4px;
  border-radius: 16px;
  background: #F4F7FF;
  border: 3px solid #DBE4FF;
  box-shadow: 0 4px 0 #BAC8FF;
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  color: #232042;
  transition: transform 0.08s ease, border-color 0.14s ease, background 0.14s ease;
}

.rb-opt-btn svg {
  width: 30px;
  height: 28px;
  pointer-events: none;
}

.rb-opt-btn.active {
  background: #EDF2FF;
  border-color: #4C6EF5;
  box-shadow: 0 4px 0 #364FC7;
  transform: translateY(-2px);
}

.rb-opt-btn:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #BAC8FF;
}

.rb-color-btn {
  min-width: 48px;
  min-height: 48px;
  border-radius: 16px;
  border: 3.5px solid #FFFFFF;
  box-shadow: 0 4px 0 #BAC8FF, inset 0 3px 6px rgba(255, 255, 255, 0.4);
  display: grid;
  place-items: center;
  color: #FFFFFF;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  transition: transform 0.1s ease;
}

.rb-color-btn.active {
  border-color: #232042;
  transform: scale(1.06) translateY(-2px);
  box-shadow: 0 5px 0 #232042;
}

.rb-color-btn:active {
  transform: translateY(2px);
}

.rb-decal-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 48px;
  min-height: 48px;
  padding: 6px 8px;
  border-radius: 16px;
  background: #FFF9DB;
  border: 3px solid #FFE066;
  box-shadow: 0 4px 0 #F59F00;
  font-family: var(--font-display);
  font-size: 0.84rem;
  font-weight: 700;
  color: #5C3400;
}

.rb-decal-btn svg {
  width: 24px;
  height: 24px;
  pointer-events: none;
}

.rb-decal-btn:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #F59F00;
}

.rb-nav-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.rb-nav-btn {
  flex: 1 1 0;
  min-width: 48px;
  min-height: 48px;
  padding: 8px 14px;
  border-radius: 999px;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.rb-nav-btn.back {
  flex: 0 0 auto;
  min-width: 90px;
  background: #F1F5F9;
  color: #475569;
  box-shadow: 0 4px 0 #CBD5E1;
}

.rb-nav-btn.next {
  background: #4C6EF5;
  color: #FFFFFF;
  box-shadow: 0 5px 0 #364FC7;
}

.rb-nav-btn:active {
  transform: translateY(3px);
}

/* Stage 4 Charge Panel */
.rb-charge-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.rb-battery-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rb-battery {
  position: relative;
  flex: 1 1 auto;
  height: 36px;
  padding: 4px;
  border-radius: 14px;
  background: #1D2B53;
  border: 3px solid #4C6EF5;
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 3px;
}

.rb-battery::after {
  content: '';
  position: absolute;
  right: -9px;
  top: 50%;
  transform: translateY(-50%);
  width: 6px;
  height: 16px;
  border-radius: 0 4px 4px 0;
  background: #4C6EF5;
}

.rb-bat-cell {
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.14);
  transition: background 0.14s ease, box-shadow 0.14s ease;
}

.rb-bat-cell.on {
  background: linear-gradient(180deg, #FFE066 0%, #51CF66 100%);
  box-shadow: 0 0 8px rgba(81, 207, 102, 0.7);
}

.rb-charge-pct {
  min-width: 54px;
  text-align: right;
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: #364FC7;
}

.rb-charge-btn {
  min-width: 48px;
  min-height: 62px;
  padding: 10px 20px;
  border-radius: 999px;
  background: linear-gradient(180deg, #FFE066 0%, #FCC419 100%);
  border: 3px solid #FFFFFF;
  box-shadow: 0 6px 0 #E67700, 0 0 20px rgba(252, 196, 25, 0.55);
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 3.6vw, 1.4rem);
  font-weight: 700;
  color: #462D00;
  touch-action: none;
  animation: rbPulse 1.1s ease-in-out infinite;
}

.rb-charge-btn:active,
.rb-charge-btn.charging {
  transform: translateY(4px) scale(0.98);
  box-shadow: 0 2px 0 #E67700, 0 0 26px rgba(255, 212, 59, 0.9);
  animation: none;
}

.rb-charge-btn.done {
  background: linear-gradient(180deg, #63E6BE 0%, #20C997 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #099268;
  animation: none;
}

/* Portrait (375x667) polish */
@container rb (max-width: 430px) {
  .rb-root {
    padding: 6px;
    gap: 6px;
  }
  .rb-panel {
    padding: 8px;
    gap: 6px;
  }
  .rb-opt-btn {
    min-height: 48px;
    padding: 3px;
    font-size: 0.68rem;
  }
  .rb-opt-btn svg {
    width: 26px;
    height: 24px;
  }
  .rb-grid-6 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* Landscape / Desktop 2-column layout (works cleanly on 667x331 AND 1280x800) */
@container rb (min-width: 540px) {
  .rb-main {
    flex-direction: row;
    align-items: stretch;
  }
  .rb-stage {
    flex: 1 1 46%;
    min-height: 0;
  }
  .rb-panel {
    flex: 1 1 54%;
    justify-content: center;
    padding-top: 56px;
  }
}

/* Extra-tight short landscape (667x331) */
@container rb (max-height: 360px) and (min-width: 540px) {
  .rb-root {
    padding: 6px;
  }
  .rb-main {
    gap: 8px;
  }
  .rb-stage {
    flex: 0 0 40%;
  }
  .rb-panel {
    flex: 1 1 60%;
    padding: 50px 8px 6px;
    gap: 5px;
    justify-content: space-between;
  }
  .rb-group {
    gap: 2px;
  }
  .rb-group-label {
    font-size: 0.7rem;
  }
  .rb-opt-btn {
    min-height: 48px;
    padding: 2px;
    border-radius: 12px;
    font-size: 0.65rem;
  }
  .rb-opt-btn svg {
    width: 24px;
    height: 22px;
  }
  .rb-color-btn {
    min-height: 48px;
    border-radius: 12px;
  }
  .rb-decal-btn {
    min-height: 48px;
    padding: 4px;
    font-size: 0.74rem;
    border-radius: 12px;
  }
  .rb-nav-btn {
    min-height: 48px;
    padding: 4px 10px;
    font-size: 0.88rem;
  }
  .rb-charge-btn {
    min-height: 54px;
    font-size: 1.05rem;
  }
  .rb-buddy {
    width: 48px;
    height: 48px;
  }
  .rb-stage-pill {
    font-size: 0.72rem;
    padding: 3px 9px;
  }
}

@keyframes rbPartPop {
  0% { transform: scale(0.92); }
  55% { transform: scale(1.06); }
  100% { transform: scale(1); }
}

@keyframes rbRobotDance {
  0%, 100% { transform: translateY(0) rotate(-4deg); }
  25% { transform: translateY(-10px) rotate(0deg); }
  50% { transform: translateY(0) rotate(4deg); }
  75% { transform: translateY(-10px) rotate(0deg); }
}

@keyframes rbWaveL {
  0%, 100% { transform: rotate(-18deg); }
  50% { transform: rotate(22deg); }
}

@keyframes rbWaveR {
  0%, 100% { transform: rotate(18deg); }
  50% { transform: rotate(-22deg); }
}

@keyframes rbSpin {
  to { transform: rotate(360deg); }
}

@keyframes rbHeartBeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.14); }
}

@keyframes rbSweepL {
  0%, 100% { transform: rotate(-16deg); }
  50% { transform: rotate(12deg); }
}

@keyframes rbSweepR {
  0%, 100% { transform: rotate(16deg); }
  50% { transform: rotate(-12deg); }
}

@keyframes rbZapIn {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
  35% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
}

@keyframes rbPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04); }
}
`;

const STAGE_META = [
  { label: '1/4 Head & Body', hint: 'Pick Head & Body!', speak: 'Pick a head and body for your robot!' },
  { label: '2/4 Arms & Legs', hint: 'Pick Arms & Legs!', speak: 'Now pick cool arms and legs!' },
  { label: '3/4 Paint & Stickers', hint: 'Paint & Add Stickers!', speak: 'Pick a color and slap on stickers!' },
  { label: '4/4 Charge & Dance', hint: 'Tap or Hold Charge!', speak: 'Tap and hold charge to power up!' },
];

const GROOVE_NOTES = [
  [523.25, 'piano'],
  [659.25, 'bell'],
  [783.99, 'piano'],
  [659.25, 'xylophone'],
  [587.33, 'piano'],
  [698.46, 'bell'],
  [783.99, 'piano'],
  [880.0, 'bell'],
  [783.99, 'piano'],
  [659.25, 'xylophone'],
  [523.25, 'piano'],
  [783.99, 'bell'],
  [659.25, 'piano'],
  [880.0, 'bell'],
  [987.77, 'piano'],
  [1046.5, 'bell'],
];

export function mountGame(container, ctx) {
  const { el, confetti, randInt } = ctx.utils;
  const { audio, character } = ctx;

  const timers = new Set();
  const intervals = new Set();
  const listeners = new AbortController();
  const { signal } = listeners;
  let disposed = false;

  let stage = 0; // 0..3
  let selectedHead = 'tv';
  let selectedBody = 'heart';
  let selectedArms = 'claws';
  let selectedLegs = 'classic';
  let selectedColor = COLORS[0];
  const decals = []; // up to 3 ids
  let charge = 0; // 0..100
  let partyActive = false;
  let holdInterval = null;
  let buddyResetTimer = null;
  const learnedWords = ['robot'];

  function addTimer(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function learn(word) {
    const w = String(word).toLowerCase();
    if (!learnedWords.includes(w)) learnedWords.push(w);
    ctx.learnWord(w, 'robot-maker', false);
  }

  let stageTransitionUntil = 0;
  function bindFastTap(node, handler) {
    // Standard click (fast with touch-action: manipulation) + short stage-transition guard so rapid double-taps cannot skip 2 stages.
    node.addEventListener(
      'click',
      (e) => {
        if (performance.now() < stageTransitionUntil) return;
        handler(e);
      },
      { signal }
    );
  }

  const root = el('div', { className: 'rb-root' });
  const styleEl = el('style', {}, STYLES);

  const stagePillEl = el('div', { className: 'rb-stage-pill' });
  const buddyEl = el('div', { className: 'rb-buddy', style: { background: character.bg } });
  buddyEl.innerHTML = character.svg('happy');

  const discoBeams = el(
    'div',
    { className: 'rb-disco-beams', 'aria-hidden': 'true' },
    el('div', { className: 'rb-beam b1' }),
    el('div', { className: 'rb-beam b2' }),
    el('div', { className: 'rb-beam b3' })
  );

  const robotWrap = el('div', { className: 'rb-robot-svg-wrap' });
  const zapLayer = el('div', { className: 'rb-zap-layer', 'aria-hidden': 'true' });

  const pedestal = el(
    'div',
    { className: 'rb-pedestal' },
    el('div', { className: 'rb-pedestal-base' }),
    robotWrap
  );

  const stageBox = el(
    'section',
    { className: 'rb-stage' },
    discoBeams,
    stagePillEl,
    buddyEl,
    pedestal,
    zapLayer
  );

  const panelEl = el('section', { className: 'rb-panel' });
  const mainEl = el('div', { className: 'rb-main' }, stageBox, panelEl);

  root.append(styleEl, mainEl);
  container.innerHTML = '';
  container.appendChild(root);

  function cheerBuddy() {
    buddyEl.innerHTML = character.svg('cheer');
    buddyEl.style.transform = 'translateY(-6px) scale(1.08)';
    if (buddyResetTimer) {
      clearTimeout(buddyResetTimer);
      timers.delete(buddyResetTimer);
    }
    buddyResetTimer = addTimer(() => {
      buddyEl.style.transform = 'none';
      if (!partyActive) buddyEl.innerHTML = character.svg('happy');
    }, 550);
  }

  function renderRobot(pop = false) {
    const glowing = charge >= 100 || partyActive;
    const decalsMarkup = decals
      .map((id, i) => {
        const slot = DECAL_SLOTS[i];
        return `<g class="rb-decal-hit" data-decal-idx="${i}" transform="translate(${slot.x} ${slot.y}) rotate(${slot.rot})">
          ${renderDecalArt(id)}
        </g>`;
      })
      .join('');

    robotWrap.innerHTML = `
      <svg class="rb-robot-svg" viewBox="10 6 240 242" aria-label="Your custom robot">
        ${renderLegsSvg(selectedLegs, selectedColor, glowing)}
        ${renderArmsSvg(selectedArms, selectedColor)}
        ${renderBodySvg(selectedBody, selectedColor, glowing)}
        ${renderHeadSvg(selectedHead, selectedColor, glowing)}
        ${decalsMarkup}
      </svg>
    `;

    // Allow tapping a placed chest decal to pop it off
    robotWrap.querySelectorAll('.rb-decal-hit').forEach((g) => {
      bindFastTap(g, (e) => {
        e.stopPropagation();
        if (partyActive) return;
        const idx = Number(g.getAttribute('data-decal-idx'));
        if (!Number.isNaN(idx) && idx >= 0 && idx < decals.length) {
          audio.unlock();
          audio.play('pop');
          decals.splice(idx, 1);
          renderRobot(true);
        }
      });
    });

    if (pop) {
      robotWrap.classList.remove('pop');
      void robotWrap.offsetWidth;
      robotWrap.classList.add('pop');
    }
    robotWrap.classList.toggle('dance', partyActive);
  }

  function spawnZapBolt() {
    if (zapLayer.childElementCount > 10) {
      zapLayer.firstElementChild?.remove();
    }
    const bolt = el('div', {
      className: 'rb-zap-bolt',
      style: {
        left: `${randInt(25, 75)}%`,
        top: `${randInt(22, 74)}%`,
      },
    });
    bolt.innerHTML = `<svg viewBox="0 0 32 42" width="100%" height="100%" aria-hidden="true">
      <polygon points="18,2 4,23 15,23 11,40 28,17 17,17" fill="#FFE066" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`;
    zapLayer.appendChild(bolt);
    addTimer(() => bolt.remove(), 420);
  }

  function makeOptGroup(title, kind, items, currentVal, onSelect) {
    return el(
      'div',
      { className: 'rb-group' },
      el('div', { className: 'rb-group-label' }, title),
      el(
        'div',
        { className: 'rb-grid-4' },
        ...items.map((item) => {
          const btn = el(
            'button',
            {
              className: `rb-opt-btn ${item.id === currentVal ? 'active' : ''}`,
              'aria-label': `${title}: ${item.label}`,
            },
            el('span', { innerHTML: undefined }),
            el('span', {}, item.label)
          );
          btn.firstElementChild.innerHTML = renderPartThumb(kind, item.id);
          bindFastTap(btn, () => {
            if (partyActive) return;
            onSelect(item);
          });
          return btn;
        })
      )
    );
  }

  function stopChargingHold() {
    if (holdInterval !== null) {
      clearInterval(holdInterval);
      intervals.delete(holdInterval);
      holdInterval = null;
    }
  }

  function startDanceParty() {
    if (partyActive) return;
    partyActive = true;
    stopChargingHold();
    stageBox.classList.add('party');
    buddyEl.innerHTML = character.svg('cheer');
    ctx.setHud({ progressCurrent: 4, progressTotal: 4, hintText: 'Dance Party!' });
    renderRobot(true);
    renderStagePanel();

    confetti(36);
    learn('charge');
    learn('dance');
    audio.play('fanfare');
    addTimer(() => audio.speak('Awesome robot!'), 220);

    // 4-second cheerful synth dance groove
    GROOVE_NOTES.forEach(([freq, inst], idx) => {
      addTimer(() => {
        audio.playNote(freq, inst);
        if (idx % 4 === 0) spawnZapBolt();
      }, idx * 240);
    });

    addTimer(() => {
      ctx.completeRound({
        stars: 3,
        score: 160,
        words: learnedWords,
        summary: 'You built, painted, and charged an awesome dancing robot!',
      });
    }, 4050);
  }

  function pumpCharge(amount, batCells, pctEl, chargeBtn) {
    if (partyActive || charge >= 100) return;
    audio.unlock();
    charge = Math.min(100, charge + amount);
    audio.play('zap');
    audio.playNote(260 + charge * 5.2, 'bell');
    spawnZapBolt();
    cheerBuddy();

    const litCount = Math.ceil((charge / 100) * 10);
    batCells.forEach((cell, i) => cell.classList.toggle('on', i < litCount));
    pctEl.textContent = `${charge}%`;

    robotWrap.classList.remove('pop');
    void robotWrap.offsetWidth;
    robotWrap.classList.add('pop');

    if (charge >= 100) {
      chargeBtn.classList.remove('charging');
      chargeBtn.classList.add('done');
      chargeBtn.textContent = '🎉 100% POWER!';
      startDanceParty();
    }
  }

  function renderStagePanel() {
    const meta = STAGE_META[stage];
    stagePillEl.textContent = partyActive ? '🎉 Dance Party!' : meta.label;
    ctx.setHud({
      title: 'Robot Maker',
      hintText: partyActive ? 'Dance Party!' : meta.hint,
      progressCurrent: partyActive ? 4 : stage,
      progressTotal: 4,
      speakText: meta.speak,
    });

    panelEl.innerHTML = '';

    if (stage === 0) {
      const headGroup = makeOptGroup('🤖 Head', 'head', HEADS, selectedHead, (item) => {
        audio.unlock();
        audio.play('clink');
        audio.speak('Head!');
        learn('head');
        selectedHead = item.id;
        renderRobot(true);
        cheerBuddy();
        renderStagePanel();
      });
      const bodyGroup = makeOptGroup('⚙️ Body', 'body', BODIES, selectedBody, (item) => {
        audio.unlock();
        audio.play('clink');
        audio.speak('Body!');
        learn('body');
        selectedBody = item.id;
        renderRobot(true);
        cheerBuddy();
        renderStagePanel();
      });
      const nextBtn = el('button', { className: 'rb-nav-btn next' }, 'Next: Arms & Legs →');
      bindFastTap(nextBtn, () => {
        stageTransitionUntil = performance.now() + 260;
        audio.unlock();
        audio.play('pop');
        learn('head');
        learn('body');
        stage = 1;
        renderStagePanel();
        audio.speak(STAGE_META[1].speak);
      });
      panelEl.append(headGroup, bodyGroup, el('div', { className: 'rb-nav-row' }, nextBtn));
      return;
    }

    if (stage === 1) {
      const armsGroup = makeOptGroup('🦾 Arms', 'arms', ARMS, selectedArms, (item) => {
        audio.unlock();
        audio.play('clink');
        audio.speak('Arms!');
        learn('arms');
        selectedArms = item.id;
        renderRobot(true);
        cheerBuddy();
        renderStagePanel();
      });
      const legsGroup = makeOptGroup('🦿 Legs', 'legs', LEGS, selectedLegs, (item) => {
        audio.unlock();
        audio.play('boing');
        audio.speak('Legs!');
        learn('legs');
        selectedLegs = item.id;
        renderRobot(true);
        cheerBuddy();
        renderStagePanel();
      });
      const backBtn = el('button', { className: 'rb-nav-btn back' }, '← Back');
      const nextBtn = el('button', { className: 'rb-nav-btn next' }, 'Next: Paint →');
      bindFastTap(backBtn, () => {
        stageTransitionUntil = performance.now() + 260;
        audio.unlock();
        audio.play('pop');
        stage = 0;
        renderStagePanel();
      });
      bindFastTap(nextBtn, () => {
        stageTransitionUntil = performance.now() + 260;
        audio.unlock();
        audio.play('pop');
        learn('arms');
        learn('legs');
        stage = 2;
        renderStagePanel();
        audio.speak(STAGE_META[2].speak);
      });
      panelEl.append(armsGroup, legsGroup, el('div', { className: 'rb-nav-row' }, backBtn, nextBtn));
      return;
    }

    if (stage === 2) {
      const colorGroup = el(
        'div',
        { className: 'rb-group' },
        el('div', { className: 'rb-group-label' }, '🎨 Paint Color'),
        el(
          'div',
          { className: 'rb-grid-6' },
          ...COLORS.map((col) => {
            const btn = el(
              'button',
              {
                className: `rb-color-btn ${col.id === selectedColor.id ? 'active' : ''}`,
                style: { background: col.main },
                'aria-label': `Paint robot ${col.name}`,
              },
              col.id === selectedColor.id ? '✓' : ''
            );
            bindFastTap(btn, () => {
              audio.unlock();
              audio.play('pop');
              audio.speak(`${col.name}!`);
              learn(col.name);
              selectedColor = col;
              renderRobot(true);
              cheerBuddy();
              renderStagePanel();
            });
            return btn;
          })
        )
      );

      const decalGroup = el(
        'div',
        { className: 'rb-group' },
        el('div', { className: 'rb-group-label' }, `✨ Chest Stickers (${decals.length}/3)`),
        el(
          'div',
          { className: 'rb-grid-3' },
          ...DECALS.map((d) => {
            const btn = el(
              'button',
              { className: 'rb-decal-btn', 'aria-label': `Add ${d.label} sticker` },
              el('span'),
              el('span', {}, d.label)
            );
            btn.firstElementChild.innerHTML = renderPartThumb('decal', d.id);
            bindFastTap(btn, () => {
              audio.unlock();
              audio.play('star');
              audio.speak(`${d.label}!`);
              learn(d.word);
              if (decals.length >= 3) {
                decals.shift();
              }
              decals.push(d.id);
              renderRobot(true);
              cheerBuddy();
              renderStagePanel();
            });
            return btn;
          })
        )
      );

      const backBtn = el('button', { className: 'rb-nav-btn back' }, '← Back');
      const nextBtn = el('button', { className: 'rb-nav-btn next' }, 'Next: Charge ⚡');
      bindFastTap(backBtn, () => {
        stageTransitionUntil = performance.now() + 260;
        audio.unlock();
        audio.play('pop');
        stage = 1;
        renderStagePanel();
      });
      bindFastTap(nextBtn, () => {
        stageTransitionUntil = performance.now() + 260;
        audio.unlock();
        audio.play('pop');
        learn(selectedColor.name);
        stage = 3;
        renderStagePanel();
        audio.speak(STAGE_META[3].speak);
      });
      panelEl.append(colorGroup, decalGroup, el('div', { className: 'rb-nav-row' }, backBtn, nextBtn));
      return;
    }

    // Stage 3 (4/4): Charge & Dance Party!
    const batCells = Array.from({ length: 10 }, (_, i) =>
      el('div', { className: `rb-bat-cell ${i < Math.ceil((charge / 100) * 10) ? 'on' : ''}` })
    );
    const pctEl = el('div', { className: 'rb-charge-pct' }, `${charge}%`);
    const batteryRow = el('div', { className: 'rb-battery-row' }, el('div', { className: 'rb-battery' }, ...batCells), pctEl);

    const chargeBtn = el(
      'button',
      {
        className: `rb-charge-btn ${partyActive ? 'done' : ''}`,
        disabled: partyActive,
        'aria-label': 'Charge Robot',
      },
      partyActive ? '💃 DANCE PARTY! 🎉' : '⚡ CHARGE!'
    );

    if (!partyActive) {
      chargeBtn.addEventListener(
        'pointerdown',
        (e) => {
          if (e.button !== undefined && e.button !== 0) return;
          e.preventDefault();
          if (partyActive || charge >= 100) return;
          chargeBtn.classList.add('charging');
          pumpCharge(14, batCells, pctEl, chargeBtn);
          stopChargingHold();
          holdInterval = setInterval(() => {
            if (disposed || partyActive || charge >= 100) {
              stopChargingHold();
              return;
            }
            pumpCharge(10, batCells, pctEl, chargeBtn);
          }, 210);
          intervals.add(holdInterval);
        },
        { signal }
      );
      chargeBtn.addEventListener(
        'click',
        (e) => {
          if (e.detail === 0) {
            pumpCharge(15, batCells, pctEl, chargeBtn);
          }
        },
        { signal }
      );
      const stopHold = () => {
        chargeBtn.classList.remove('charging');
        stopChargingHold();
      };
      chargeBtn.addEventListener('pointerup', stopHold, { signal });
      chargeBtn.addEventListener('pointercancel', stopHold, { signal });
      chargeBtn.addEventListener('lostpointercapture', stopHold, { signal });
      window.addEventListener('pointerup', stopHold, { signal });
    }

    const backBtn = el('button', { className: 'rb-nav-btn back', disabled: partyActive }, '← Back');
    if (!partyActive) {
      bindFastTap(backBtn, () => {
        stageTransitionUntil = performance.now() + 260;
        stopChargingHold();
        audio.unlock();
        audio.play('pop');
        stage = 2;
        renderStagePanel();
      });
    }

    const chargeBox = el(
      'div',
      { className: 'rb-charge-box' },
      el('div', { className: 'rb-group-label' }, partyActive ? '🎶 Your robot is dancing!' : '⚡ Tap or Hold to Power Up!'),
      batteryRow,
      chargeBtn,
      !partyActive ? el('div', { className: 'rb-nav-row' }, backBtn) : null
    );
    panelEl.append(chargeBox);
  }

  renderRobot(false);
  renderStagePanel();
  addTimer(() => audio.speak(STAGE_META[0].speak), 240);

  return {
    unmount() {
      disposed = true;
      stopChargingHold();
      timers.forEach(clearTimeout);
      timers.clear();
      intervals.forEach(clearInterval);
      intervals.clear();
      listeners.abort();
      root.remove();
    },
  };
}
