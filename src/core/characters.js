// Original Playlearning mascot characters (SVG vector buddies)

function renderMouth(mood, cx = 50, cy = 62) {
  if (mood === 'excited' || mood === 'cheer') {
    return `<path d="M${cx - 10} ${cy - 2} Q${cx} ${cy + 12} ${cx + 10} ${cy - 2} Z" fill="#FF6B8B" stroke="#2D2246" stroke-width="2.5" stroke-linejoin="round"/>`;
  }
  if (mood === 'thinking') {
    return `<circle cx="${cx + 3}" cy="${cy + 2}" r="3.5" fill="#2D2246"/>`;
  }
  return `<path d="M${cx - 9} ${cy} Q${cx} ${cy + 9} ${cx + 9} ${cy}" fill="none" stroke="#2D2246" stroke-width="3" stroke-linecap="round"/>`;
}

function renderEyes(mood, leftX = 38, rightX = 62, y = 47) {
  if (mood === 'cheer') {
    return `
      <path d="M${leftX - 5} ${y + 2} Q${leftX} ${y - 6} ${leftX + 5} ${y + 2}" fill="none" stroke="#2D2246" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M${rightX - 5} ${y + 2} Q${rightX} ${y - 6} ${rightX + 5} ${y + 2}" fill="none" stroke="#2D2246" stroke-width="3.2" stroke-linecap="round"/>
    `;
  }
  return `
    <circle cx="${leftX}" cy="${y}" r="4.8" fill="#2D2246"/>
    <circle cx="${leftX - 1.5}" cy="${y - 1.8}" r="1.7" fill="#FFFFFF"/>
    <circle cx="${rightX}" cy="${y}" r="4.8" fill="#2D2246"/>
    <circle cx="${rightX - 1.5}" cy="${y - 1.8}" r="1.7" fill="#FFFFFF"/>
  `;
}

export const CHARACTERS = [
  {
    id: 'momo',
    name: 'Momo',
    species: 'Moo Buddy',
    role: 'Music & Bakery',
    color: '#9C6BFF',
    bg: '#F3EBFF',
    svg(mood = 'happy') {
      return `
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label="Momo">
          <circle cx="50" cy="50" r="48" fill="${this.bg}"/>
          <ellipse cx="22" cy="40" rx="11" ry="8" transform="rotate(-20 22 40)" fill="#B894FF"/>
          <ellipse cx="78" cy="40" rx="11" ry="8" transform="rotate(20 78 40)" fill="#B894FF"/>
          <path d="M31 28 Q29 14 38 19 Q41 25 38 30 Z" fill="#FFE066"/>
          <path d="M69 28 Q71 14 62 19 Q59 25 62 30 Z" fill="#FFE066"/>
          <circle cx="50" cy="53" r="31" fill="#FFFFFF" stroke="#B894FF" stroke-width="3"/>
          <circle cx="34" cy="34" r="9" fill="#9C6BFF" opacity="0.85"/>
          <circle cx="67" cy="36" r="7" fill="#9C6BFF" opacity="0.85"/>
          <ellipse cx="50" cy="63" rx="18" ry="12" fill="#FFD6E7"/>
          <circle cx="43" cy="61" r="2.2" fill="#D66B95"/>
          <circle cx="57" cy="61" r="2.2" fill="#D66B95"/>
          ${renderEyes(mood, 38, 62, 46)}
          ${renderMouth(mood, 50, 67)}
        </svg>
      `;
    },
  },
  {
    id: 'poko',
    name: 'Poko',
    species: 'Panda Chef',
    role: 'Pizza & Kindness',
    color: '#20C997',
    bg: '#E6FCF5',
    svg(mood = 'happy') {
      return `
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label="Poko">
          <circle cx="50" cy="50" r="48" fill="${this.bg}"/>
          <circle cx="26" cy="27" r="12" fill="#2B2D42"/>
          <circle cx="74" cy="27" r="12" fill="#2B2D42"/>
          <circle cx="50" cy="54" r="31" fill="#FFFFFF" stroke="#20C997" stroke-width="3"/>
          <ellipse cx="37" cy="48" rx="9" ry="11" transform="rotate(-18 37 48)" fill="#2B2D42"/>
          <ellipse cx="63" cy="48" rx="9" ry="11" transform="rotate(18 63 48)" fill="#2B2D42"/>
          <circle cx="37" cy="48" r="3.4" fill="#FFFFFF"/>
          <circle cx="63" cy="48" r="3.4" fill="#FFFFFF"/>
          <ellipse cx="50" cy="58" rx="4.5" ry="3.2" fill="#2B2D42"/>
          <circle cx="30" cy="60" r="5" fill="#FF8FA3" opacity="0.65"/>
          <circle cx="70" cy="60" r="5" fill="#FF8FA3" opacity="0.65"/>
          ${renderMouth(mood, 50, 65)}
        </svg>
      `;
    },
  },
  {
    id: 'pip',
    name: 'Pip',
    species: 'Chick Builder',
    role: 'Puzzles & Speed',
    color: '#FFB703',
    bg: '#FFF9DB',
    svg(mood = 'happy') {
      return `
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label="Pip">
          <circle cx="50" cy="50" r="48" fill="${this.bg}"/>
          <path d="M46 21 Q50 8 56 20 Q64 13 60 25 Z" fill="#FF9F1C"/>
          <circle cx="50" cy="55" r="31" fill="#FFD43B" stroke="#F59F00" stroke-width="3"/>
          <circle cx="29" cy="58" r="6" fill="#FF8FA3" opacity="0.55"/>
          <circle cx="71" cy="58" r="6" fill="#FF8FA3" opacity="0.55"/>
          ${renderEyes(mood, 38, 62, 49)}
          <polygon points="44,58 56,58 50,67" fill="#FF6B00" stroke="#D9480F" stroke-width="1.5" stroke-linejoin="round"/>
          ${mood === 'excited' || mood === 'cheer' ? `<circle cx="50" cy="70" r="4" fill="#FF6B8B"/>` : ''}
        </svg>
      `;
    },
  },
  {
    id: 'bibi',
    name: 'Bibi',
    species: 'Mini Bot',
    role: 'Space & Math',
    color: '#29B6FF',
    bg: '#E7F5FF',
    svg(mood = 'happy') {
      return `
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label="Bibi">
          <circle cx="50" cy="50" r="48" fill="${this.bg}"/>
          <line x1="50" y1="14" x2="50" y2="27" stroke="#29B6FF" stroke-width="4" stroke-linecap="round"/>
          <circle cx="50" cy="13" r="6" fill="#FF6B6B"/>
          <rect x="20" y="28" width="60" height="52" rx="18" fill="#54C8FF" stroke="#0E8FD6" stroke-width="3"/>
          <rect x="28" y="38" width="44" height="28" rx="11" fill="#1D2B53"/>
          <circle cx="39" cy="50" r="4.5" fill="#72EFDD"/>
          <circle cx="61" cy="50" r="4.5" fill="#72EFDD"/>
          ${mood === 'cheer' ? `<path d="M41 58 Q50 64 59 58" fill="none" stroke="#FFE066" stroke-width="3" stroke-linecap="round"/>` : `<path d="M43 58 Q50 63 57 58" fill="none" stroke="#72EFDD" stroke-width="2.6" stroke-linecap="round"/>`}
          <circle cx="17" cy="53" r="5" fill="#FFD43B"/>
          <circle cx="83" cy="53" r="5" fill="#FFD43B"/>
        </svg>
      `;
    },
  },
  {
    id: 'nori',
    name: 'Nori',
    species: 'Kitty Explorer',
    role: 'Colors & Habits',
    color: '#FF70A6',
    bg: '#FFF0F6',
    svg(mood = 'happy') {
      return `
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label="Nori">
          <circle cx="50" cy="50" r="48" fill="${this.bg}"/>
          <polygon points="24,44 26,18 44,32" fill="#FF85B3"/>
          <polygon points="76,44 74,18 56,32" fill="#FF85B3"/>
          <polygon points="28,40 30,24 41,33" fill="#FFD6E7"/>
          <polygon points="72,40 70,24 59,33" fill="#FFD6E7"/>
          <circle cx="50" cy="55" r="30" fill="#FFA6C9" stroke="#F06595" stroke-width="3"/>
          <line x1="20" y1="54" x2="31" y2="56" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="20" y1="62" x2="31" y2="61" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="80" y1="54" x2="69" y2="56" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="80" y1="62" x2="69" y2="61" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
          ${renderEyes(mood, 39, 61, 49)}
          <polygon points="47,56 53,56 50,60" fill="#D6336C"/>
          ${renderMouth(mood, 50, 64)}
        </svg>
      `;
    },
  },
];

export function getCharacterById(id) {
  return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
}
