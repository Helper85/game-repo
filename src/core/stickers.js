// Collectible SVG sticker catalog and interactive sticker book scenes

export const STICKER_SCENES = [
  {
    id: 'park',
    title: 'Sunny Park',
    bg: 'linear-gradient(180deg, #8CE8FF 0%, #D9F7FF 58%, #9BE564 58%, #6BD447 100%)',
  },
  {
    id: 'kitchen',
    title: 'Yummy Kitchen',
    bg: 'linear-gradient(180deg, #FFF3E0 0%, #FFE0B2 64%, #FFCC80 64%, #F5B041 100%)',
  },
  {
    id: 'space',
    title: 'Starry Space',
    bg: 'linear-gradient(180deg, #1E1B4B 0%, #3730A3 62%, #6D28D9 100%)',
  },
];

export const STICKERS = [
  { id: 'pizza', name: 'Pizza', category: 'food', emoji: '🍕', color: '#FF7043' },
  { id: 'apple', name: 'Apple', category: 'food', emoji: '🍎', color: '#FF5252' },
  { id: 'banana', name: 'Banana', category: 'food', emoji: '🍌', color: '#FFD600' },
  { id: 'cake', name: 'Cupcake', category: 'food', emoji: '🧁', color: '#FF80AB' },
  { id: 'strawberry', name: 'Berry', category: 'food', emoji: '🍓', color: '#F50057' },
  { id: 'donut', name: 'Donut', category: 'food', emoji: '🍩', color: '#FF9E80' },

  { id: 'rocket', name: 'Rocket', category: 'space', emoji: '🚀', color: '#448AFF' },
  { id: 'planet', name: 'Saturn', category: 'space', emoji: '🪐', color: '#B388FF' },
  { id: 'star', name: 'Gold Star', category: 'space', emoji: '🌟', color: '#FFD740' },
  { id: 'moon', name: 'Moon', category: 'space', emoji: '🌙', color: '#FFF59D' },
  { id: 'alien', name: 'Space Pal', category: 'space', emoji: '👾', color: '#7C4DFF' },
  { id: 'rainbow', name: 'Rainbow', category: 'space', emoji: '🌈', color: '#40C4FF' },

  { id: 'lion', name: 'Lion', category: 'animals', emoji: '🦁', color: '#FFB300' },
  { id: 'whale', name: 'Whale', category: 'animals', emoji: '🐳', color: '#29B6F6' },
  { id: 'frog', name: 'Frog', category: 'animals', emoji: '🐸', color: '#66BB6A' },
  { id: 'unicorn', name: 'Unicorn', category: 'animals', emoji: '🦄', color: '#F06292' },
  { id: 'butterfly', name: 'Butterfly', category: 'animals', emoji: '🦋', color: '#4FC3F7' },
  { id: 'octopus', name: 'Octopus', category: 'animals', emoji: '🐙', color: '#FF7043' },

  { id: 'guitar', name: 'Guitar', category: 'play', emoji: '🎸', color: '#EF5350' },
  { id: 'soccer', name: 'Soccer', category: 'play', emoji: '⚽', color: '#26A69A' },
  { id: 'trophy', name: 'Trophy', category: 'play', emoji: '🏆', color: '#FFCA28' },
  { id: 'paint', name: 'Palette', category: 'play', emoji: '🎨', color: '#AB47BC' },
  { id: 'crown', name: 'Crown', category: 'play', emoji: '👑', color: '#FFC107' },
  { id: 'sparkles', name: 'Sparkles', category: 'play', emoji: '✨', color: '#26C6DA' },
];

export function renderStickerBadgeSvg(sticker) {
  return `
    <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="${sticker.name}">
      <circle cx="40" cy="40" r="35" fill="#FFFFFF" stroke="${sticker.color}" stroke-width="5"/>
      <circle cx="40" cy="40" r="28" fill="${sticker.color}" opacity="0.16"/>
      <text x="40" y="51" text-anchor="middle" font-size="34">${sticker.emoji}</text>
    </svg>
  `;
}
