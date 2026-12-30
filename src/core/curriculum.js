// Elementary English Education Curriculum Bank
// Aligned with Korean 2022 Revised Elementary English Curriculum & Lingokids Playlearning themes.

export const TOPICS = [
  { id: 'all', label: '전체', en: 'All', icon: '🌟' },
  { id: 'learned', label: '배운 단어', en: 'Learned', icon: '🎒' },
  { id: 'animals', label: '동물', en: 'Animals', icon: '🐾' },
  { id: 'food', label: '음식', en: 'Food', icon: '🍕' },
  { id: 'habits', label: '건강·생활', en: 'Habits', icon: '🪥' },
  { id: 'shapes', label: '색·모양', en: 'Shapes', icon: '🎨' },
  { id: 'music', label: '음악·놀이', en: 'Music & Play', icon: '🎵' },
  { id: 'daily', label: '기초·동작', en: 'Actions', icon: '⚡' },
];

export const LEARNING_LEVELS = [
  { id: 'starter', label: '기초 (1-2학년)', shortLabel: '초등 기초', description: '3-letter phonics & 3-word frames' },
  { id: 'elementary', label: '표준 (3-4학년)', shortLabel: '초등 표준', description: 'Core school words & 4-word sentences' },
  { id: 'plus', label: '심화 (5-6학년)', shortLabel: '초등 심화', description: 'Extended vocabulary & multi-clause frames' },
];

export const WORD_BANK = {
  // Animals
  cat: { ko: '고양이', phonics: 'c · a · t', topic: 'animals', grade: '초등 1-2', emoji: '🐱', sentence: 'The cat is on the box.', sentenceKo: '고양이가 상자 위에 있어요.' },
  dog: { ko: '강아지', phonics: 'd · o · g', topic: 'animals', grade: '초등 1-2', emoji: '🐶', sentence: 'The dog can run fast.', sentenceKo: '강아지가 빠르게 달릴 수 있어요.' },
  pig: { ko: '돼지', phonics: 'p · i · g', topic: 'animals', grade: '초등 1-2', emoji: '🐷', sentence: 'Look at the pink pig!', sentenceKo: '분홍색 돼지를 보세요!' },
  cow: { ko: '소', phonics: 'c · ow', topic: 'animals', grade: '초등 3-4', emoji: '🐮', sentence: 'The cow says moo!', sentenceKo: '소가 음메 하고 울어요.' },
  duck: { ko: '오리', phonics: 'd · u · ck', topic: 'animals', grade: '초등 3-4', emoji: '🦆', sentence: 'The duck can swim.', sentenceKo: '오리는 수영할 수 있어요.' },
  horse: { ko: '말', phonics: 'h · or · se', topic: 'animals', grade: '초등 3-4', emoji: '🐴', sentence: 'The brown horse is big.', sentenceKo: '갈색 말은 커요.' },
  sheep: { ko: '양', phonics: 'sh · ee · p', topic: 'animals', grade: '초등 3-4', emoji: '🐑', sentence: 'The sheep is white.', sentenceKo: '양은 하얀색이에요.' },
  lion: { ko: '사자', phonics: 'li · on', topic: 'animals', grade: '초등 3-4', emoji: '🦁', sentence: 'The lion is strong!', sentenceKo: '사자는 힘이 세요!' },
  rabbit: { ko: '토끼', phonics: 'rab · bit', topic: 'animals', grade: '초등 3-4', emoji: '🐰', sentence: 'The rabbit can jump high.', sentenceKo: '토끼는 높이 뛸 수 있어요.' },
  frog: { ko: '개구리', phonics: 'fr · o · g', topic: 'animals', grade: '초등 3-4', emoji: '🐸', sentence: 'The green frog can jump!', sentenceKo: '초록 개구리가 뛸 수 있어요!' },
  fish: { ko: '물고기', phonics: 'f · i · sh', topic: 'animals', grade: '초등 3-4', emoji: '🐟', sentence: 'I see a blue fish.', sentenceKo: '파란 물고기가 보여요.' },
  bee: { ko: '벌', phonics: 'b · ee', topic: 'animals', grade: '초등 1-2', emoji: '🐝', sentence: 'A yellow bee can fly.', sentenceKo: '노란 벌이 날 수 있어요.' },
  whale: { ko: '고래', phonics: 'wh · a · le', topic: 'animals', grade: '초등 5-6', emoji: '🐳', sentence: 'The big whale swims in the sea.', sentenceKo: '큰 고래가 바다에서 헤엄쳐요.' },
  bug: { ko: '벌레', phonics: 'b · u · g', topic: 'animals', grade: '초등 1-2', emoji: '🐞', sentence: 'I see a tiny red bug.', sentenceKo: '작은 빨간 벌레가 보여요.' },
  elephant: { ko: '코끼리', phonics: 'el · e · phant', topic: 'animals', grade: '초등 5-6', emoji: '🐘', sentence: 'The elephant has a long nose.', sentenceKo: '코끼리는 긴 코를 가지고 있어요.' },
  octopus: { ko: '문어', phonics: 'oc · to · pus', topic: 'animals', grade: '초등 5-6', emoji: '🐙', sentence: 'An octopus has eight arms.', sentenceKo: '문어는 다리가 여덟 개예요.' },
  butterfly: { ko: '나비', phonics: 'but · ter · fly', topic: 'animals', grade: '초등 5-6', emoji: '🦋', sentence: 'A colorful butterfly flies by.', sentenceKo: '알록달록한 나비가 날아가요.' },
  turtle: { ko: '거북이', phonics: 'tur · tle', topic: 'animals', grade: '초등 5-6', emoji: '🐢', sentence: 'The green turtle walks slowly.', sentenceKo: '초록 거북이가 천천히 걸어가요.' },
  unicorn: { ko: '유니콘', phonics: 'u · ni · corn', topic: 'animals', grade: '초등 5-6', emoji: '🦄', sentence: 'The unicorn has a shiny horn.', sentenceKo: '유니콘은 반짝이는 뿔이 있어요.' },

  // Food
  apple: { ko: '사과', phonics: 'ap · ple', topic: 'food', grade: '초등 3-4', emoji: '🍎', sentence: 'I like red apples.', sentenceKo: '저는 빨간 사과를 좋아해요.' },
  banana: { ko: '바나나', phonics: 'ba · na · na', topic: 'food', grade: '초등 3-4', emoji: '🍌', sentence: 'The banana is yellow.', sentenceKo: '바나나는 노란색이에요.' },
  pear: { ko: '배 (과일)', phonics: 'p · ear', topic: 'food', grade: '초등 3-4', emoji: '🍐', sentence: 'The green pear tastes sweet.', sentenceKo: '초록색 배는 달콤해요.' },
  grape: { ko: '포도', phonics: 'gr · a · pe', topic: 'food', grade: '초등 3-4', emoji: '🍇', sentence: 'I want sweet grapes.', sentenceKo: '달콤한 포도를 먹고 싶어요.' },
  grapes: { ko: '포도 (송이)', phonics: 'gr · a · pes', topic: 'food', grade: '초등 3-4', emoji: '🍇', sentence: 'Purple grapes are sweet!', sentenceKo: '보라색 포도가 달콤해요!' },
  watermelon: { ko: '수박', phonics: 'wa · ter · mel · on', topic: 'food', grade: '초등 5-6', emoji: '🍉', sentence: 'We eat cool watermelon in summer.', sentenceKo: '여름에 시원한 수박을 먹어요.' },
  carrot: { ko: '당근', phonics: 'car · rot', topic: 'food', grade: '초등 5-6', emoji: '🥕', sentence: 'Rabbits love orange carrots.', sentenceKo: '토끼들은 주황색 당근을 좋아해요.' },
  broccoli: { ko: '브로콜리', phonics: 'broc · co · li', topic: 'food', grade: '초등 5-6', emoji: '🥦', sentence: 'Broccoli helps us grow strong.', sentenceKo: '브로콜리는 우리를 튼튼하게 해 줘요.' },
  orange: { ko: '오렌지 / 주황색', phonics: 'or · ange', topic: 'food', grade: '초등 3-4', emoji: '🍊', sentence: 'This orange is juicy.', sentenceKo: '이 오렌지는 즙이 많아요.' },
  strawberry: { ko: '딸기', phonics: 'straw · ber · ry', topic: 'food', grade: '초등 5-6', emoji: '🍓', sentence: 'I like sweet strawberries.', sentenceKo: '달콤한 딸기를 좋아해요.' },
  kiwi: { ko: '키위', phonics: 'ki · wi', topic: 'food', grade: '초등 5-6', emoji: '🥝', sentence: 'The kiwi is green inside.', sentenceKo: '키위는 속이 초록색이에요.' },
  pizza: { ko: '피자', phonics: 'piz · za', topic: 'food', grade: '초등 3-4', emoji: '🍕', sentence: 'Let us make cheese pizza!', sentenceKo: '치즈 피자를 만들어요!' },
  dough: { ko: '피자 반죽', phonics: 'd · ough', topic: 'food', grade: '초등 5-6', emoji: '🥣', sentence: 'Roll the pizza dough flat!', sentenceKo: '피자 반죽을 둥글게 밀어요!' },
  sauce: { ko: '소스', phonics: 's · au · ce', topic: 'food', grade: '초등 5-6', emoji: '🥫', sentence: 'Spread red tomato sauce on the dough.', sentenceKo: '반죽 위에 빨간 토마토 소스를 발라요.' },
  'tomato sauce': { ko: '토마토 소스', phonics: 'to·ma·to sauce', topic: 'food', grade: '초등 3-4', emoji: '🍅', sentence: 'Spread tomato sauce on the pizza!', sentenceKo: '피자 위에 토마토 소스를 발라요!' },
  cheese: { ko: '치즈', phonics: 'ch · ee · se', topic: 'food', grade: '초등 3-4', emoji: '🧀', sentence: 'I put cheese on the pizza.', sentenceKo: '피자 위에 치즈를 올려요.' },
  tomato: { ko: '토마토', phonics: 'to · ma · to', topic: 'food', grade: '초등 3-4', emoji: '🍅', sentence: 'The tomato is red and round.', sentenceKo: '토마토는 빨갛고 둥글어요.' },
  pepperoni: { ko: '페퍼로니', phonics: 'pep · per · o · ni', topic: 'food', grade: '초등 5-6', emoji: '🍕', sentence: 'Add four pepperoni slices!', sentenceKo: '페퍼로니 네 조각을 올려요!' },
  basil: { ko: '바질 (허브)', phonics: 'ba · sil', topic: 'food', grade: '초등 5-6', emoji: '🌿', sentence: 'Green basil smells fresh.', sentenceKo: '초록 바질 향이 상쾌해요.' },
  mushroom: { ko: '버섯', phonics: 'mush · room', topic: 'food', grade: '초등 5-6', emoji: '🍄', sentence: 'Add three mushrooms, please.', sentenceKo: '버섯 세 개를 넣어 주세요.' },
  mushrooms: { ko: '버섯들', phonics: 'mush · rooms', topic: 'food', grade: '초등 5-6', emoji: '🍄', sentence: 'Two mushrooms are on the pizza.', sentenceKo: '피자 위에 버섯 두 개가 있어요.' },
  pepper: { ko: '피망 / 후추', phonics: 'pep · per', topic: 'food', grade: '초등 5-6', emoji: '🫑', sentence: 'The green pepper is fresh.', sentenceKo: '초록 피망이 신선해요.' },
  olive: { ko: '올리브', phonics: 'ol · ive', topic: 'food', grade: '초등 5-6', emoji: '🫒', sentence: 'Put black olives on top.', sentenceKo: '검은 올리브를 위에 올려요.' },
  olives: { ko: '올리브들', phonics: 'ol · ives', topic: 'food', grade: '초등 5-6', emoji: '🫒', sentence: 'Three olives make the pizza yummy.', sentenceKo: '올리브 세 개가 피자를 맛있게 해요.' },
  pineapple: { ko: '파인애플', phonics: 'pine · ap · ple', topic: 'food', grade: '초등 5-6', emoji: '🍍', sentence: 'Pineapple is sweet and yellow.', sentenceKo: '파인애플은 달콤하고 노랗습니다.' },
  oven: { ko: '오븐', phonics: 'ov · en', topic: 'food', grade: '초등 5-6', emoji: '🔥', sentence: 'Bake the pizza in the hot oven.', sentenceKo: '뜨거운 오븐에서 피자를 구워요.' },
  slice: { ko: '조각 (자르다)', phonics: 'sl · i · ce', topic: 'food', grade: '초등 5-6', emoji: '🍕', sentence: 'Cut the pizza into four slices!', sentenceKo: '피자를 네 조각으로 잘라요!' },
  cake: { ko: '케이크', phonics: 'c · a · ke', topic: 'food', grade: '초등 3-4', emoji: '🍰', sentence: 'Happy birthday cake!', sentenceKo: '생일 축하 케이크예요!' },
  water: { ko: '물', phonics: 'wa · ter', topic: 'food', grade: '초등 3-4', emoji: '💧', sentence: 'Drink clean water every day.', sentenceKo: '매일 깨끗한 물을 마셔요.' },
  cup: { ko: '컵', phonics: 'c · u · p', topic: 'food', grade: '초등 1-2', emoji: '🥤', sentence: 'Pass me the blue cup.', sentenceKo: '파란 컵을 건네주세요.' },

  // Habits & Health
  tooth: { ko: '치아 (이)', phonics: 't · oo · th', topic: 'habits', grade: '초등 3-4', emoji: '🦷', sentence: 'Brush every tooth carefully!', sentenceKo: '이 하나하나를 꼼꼼히 닦아요!' },
  teeth: { ko: '치아들', phonics: 't · ee · th', topic: 'habits', grade: '초등 3-4', emoji: '😁', sentence: 'Brush your teeth in the morning.', sentenceKo: '아침에 이를 닦아요.' },
  brush: { ko: '칫솔질하다 / 붓', phonics: 'br · u · sh', topic: 'habits', grade: '초등 3-4', emoji: '🪥', sentence: 'Brush up and down!', sentenceKo: '위아래로 칫솔질해요!' },
  toothbrush: { ko: '칫솔', phonics: 'tooth · brush', topic: 'habits', grade: '초등 5-6', emoji: '🪥', sentence: 'Use your toothbrush after meals.', sentenceKo: '식사 후에 칫솔을 사용해요.' },
  foam: { ko: '거품', phonics: 'f · oa · m', topic: 'habits', grade: '초등 3-4', emoji: '🫧', sentence: 'Make lots of white foam!', sentenceKo: '하얀 거품을 많이 만들어요!' },
  braces: { ko: '치아 교정기', phonics: 'br · a · ces', topic: 'habits', grade: '초등 5-6', emoji: '😁', sentence: 'Shiny braces make teeth straight.', sentenceKo: '반짝이는 교정기가 치아를 가지런하게 해요.' },
  xray: { ko: '엑스레이', phonics: 'x · ray', topic: 'habits', grade: '초등 5-6', emoji: '🩻', sentence: 'Check the teeth with an X-ray!', sentenceKo: '엑스레이로 치아를 살펴봐요!' },
  soap: { ko: '비누', phonics: 's · oa · p', topic: 'habits', grade: '초등 3-4', emoji: '🧼', sentence: 'Wash your hands with soap.', sentenceKo: '비누로 손을 씻어요.' },
  clean: { ko: '깨끗한 / 청소하다', phonics: 'cl · ea · n', topic: 'habits', grade: '초등 3-4', emoji: '✨', sentence: 'Keep your hands clean!', sentenceKo: '손을 깨끗하게 유지해요!' },
  hands: { ko: '손', phonics: 'h · a · nds', topic: 'habits', grade: '초등 3-4', emoji: '🙌', sentence: 'My hands are clean now.', sentenceKo: '이제 내 손이 깨끗해요.' },
  sparkle: { ko: '반짝이다', phonics: 'spar · kle', topic: 'habits', grade: '초등 5-6', emoji: '🌟', sentence: 'My smile sparkles brightly!', sentenceKo: '내 미소가 환하게 반짝여요!' },
  bubble: { ko: '거품 / 비눗방울', phonics: 'bub · ble', topic: 'habits', grade: '초등 5-6', emoji: '🫧', sentence: 'Pop the blue bubble!', sentenceKo: '파란 거품을 터뜨려요!' },
  smile: { ko: '미소 / 웃다', phonics: 'sm · i · le', topic: 'habits', grade: '초등 5-6', emoji: '😊', sentence: 'Give me a big smile!', sentenceKo: '환하게 웃어 보세요!' },
  clock: { ko: '시계', phonics: 'cl · o · ck', topic: 'habits', grade: '초등 3-4', emoji: '⏰', sentence: 'Look at the clock! What time is it?', sentenceKo: '시계를 보세요! 몇 시인가요?' },
  boot: { ko: '장화 (부츠)', phonics: 'b · oo · t', topic: 'habits', grade: '초등 3-4', emoji: '🥾', sentence: 'Wear boots on a rainy day.', sentenceKo: '비 오는 날에는 부츠를 신어요.' },
  mud: { ko: '진흙', phonics: 'm · u · d', topic: 'habits', grade: '초등 1-2', emoji: '🟫', sentence: 'Wash the mud off your hands.', sentenceKo: '손에 묻은 진흙을 씻어 내요.' },

  // Shapes & Colors
  red: { ko: '빨간색', phonics: 'r · e · d', topic: 'shapes', grade: '초등 1-2', emoji: '🔴', sentence: 'It is a red heart.', sentenceKo: '그것은 빨간 하트예요.' },
  blue: { ko: '파란색', phonics: 'bl · ue', topic: 'shapes', grade: '초등 1-2', emoji: '🔵', sentence: 'Look at the blue sky.', sentenceKo: '파란 하늘을 보세요.' },
  yellow: { ko: '노란색', phonics: 'yel · low', topic: 'shapes', grade: '초등 3-4', emoji: '🟡', sentence: 'The sun is bright yellow.', sentenceKo: '해는 밝은 노란색이에요.' },
  green: { ko: '초록색', phonics: 'gr · ee · n', topic: 'shapes', grade: '초등 3-4', emoji: '🟢', sentence: 'The leaf is green.', sentenceKo: '나뭇잎은 초록색이에요.' },
  pink: { ko: '분홍색', phonics: 'p · i · nk', topic: 'shapes', grade: '초등 3-4', emoji: '🩷', sentence: 'I like this pink hat.', sentenceKo: '나는 이 분홍 모자가 좋아요.' },
  purple: { ko: '보라색', phonics: 'pur · ple', topic: 'shapes', grade: '초등 3-4', emoji: '🟣', sentence: 'The grape is purple.', sentenceKo: '포도는 보라색이에요.' },
  circle: { ko: '동그라미 (원)', phonics: 'cir · cle', topic: 'shapes', grade: '초등 3-4', emoji: '⭕', sentence: 'A pizza is a big circle.', sentenceKo: '피자는 큰 동그라미 모양이에요.' },
  square: { ko: '네모 (정사각형)', phonics: 'squ · are', topic: 'shapes', grade: '초등 3-4', emoji: '🟦', sentence: 'This box is a square.', sentenceKo: '이 상자는 네모 모양이에요.' },
  triangle: { ko: '세모 (삼각형)', phonics: 'tri · an · gle', topic: 'shapes', grade: '초등 5-6', emoji: '🔺', sentence: 'A slice has a triangle shape.', sentenceKo: '피자 한 조각은 세모 모양이에요.' },
  star: { ko: '별', phonics: 'st · ar', topic: 'shapes', grade: '초등 3-4', emoji: '⭐', sentence: 'Twinkle, twinkle, little star!', sentenceKo: '반짝반짝 작은 별!' },
  heart: { ko: '하트 / 마음', phonics: 'h · ear · t', topic: 'shapes', grade: '초등 3-4', emoji: '❤️', sentence: 'Draw a red heart.', sentenceKo: '빨간 하트를 그려요.' },
  oval: { ko: '타원형', phonics: 'o · val', topic: 'shapes', grade: '초등 5-6', emoji: '🥚', sentence: 'An egg has an oval shape.', sentenceKo: '달걀은 타원형이에요.' },
  diamond: { ko: '마름모', phonics: 'di · a · mond', topic: 'shapes', grade: '초등 5-6', emoji: '🔶', sentence: 'This kite looks like a diamond.', sentenceKo: '이 연은 마름모 모양이에요.' },
  gold: { ko: '금색', phonics: 'g · o · ld', topic: 'shapes', grade: '초등 3-4', emoji: '🥇', sentence: 'The star is shiny gold.', sentenceKo: '별이 반짝이는 금색이에요.' },
  silver: { ko: '은색', phonics: 'sil · ver', topic: 'shapes', grade: '초등 5-6', emoji: '🥈', sentence: 'My robot has a silver body.', sentenceKo: '내 로봇은 은색 몸체를 가졌어요.' },
  sun: { ko: '태양 / 해', phonics: 's · u · n', topic: 'shapes', grade: '초등 1-2', emoji: '☀️', sentence: 'The sun is shining today.', sentenceKo: '오늘 해가 반짝여요.' },
  moon: { ko: '달', phonics: 'm · oo · n', topic: 'shapes', grade: '초등 3-4', emoji: '🌙', sentence: 'Look at the moon at night.', sentenceKo: '밤하늘의 달을 보세요.' },
  tree: { ko: '나무', phonics: 'tr · ee', topic: 'shapes', grade: '초등 3-4', emoji: '🌳', sentence: 'The dog is under the tree.', sentenceKo: '강아지가 나무 아래에 있어요.' },
  leaf: { ko: '나뭇잎', phonics: 'l · ea · f', topic: 'shapes', grade: '초등 3-4', emoji: '🍃', sentence: 'A green leaf falls down.', sentenceKo: '초록 나뭇잎이 떨어져요.' },
  flower: { ko: '꽃', phonics: 'flow · er', topic: 'shapes', grade: '초등 3-4', emoji: '🌸', sentence: 'What a pretty pink flower!', sentenceKo: '정말 예쁜 분홍 꽃이에요!' },
  rainbow: { ko: '무지개', phonics: 'rain · bow', topic: 'shapes', grade: '초등 5-6', emoji: '🌈', sentence: 'A rainbow appears after the rain.', sentenceKo: '비 온 뒤에 무지개가 떠요.' },

  // Music & School / World
  music: { ko: '음악', phonics: 'mu · sic', topic: 'music', grade: '초등 3-4', emoji: '🎶', sentence: 'Let us play music together!', sentenceKo: '함께 음악을 연주해요!' },
  piano: { ko: '피아노', phonics: 'pi · a · no', topic: 'music', grade: '초등 3-4', emoji: '🎹', sentence: 'I can play the piano.', sentenceKo: '나는 피아노를 칠 수 있어요.' },
  xylophone: { ko: '실로폰', phonics: 'xy · lo · phone', topic: 'music', grade: '초등 5-6', emoji: '🎼', sentence: 'Tap the colorful xylophone.', sentenceKo: '알록달록 실로폰을 쳐 봐요.' },
  drum: { ko: '드럼 (북)', phonics: 'dr · u · m', topic: 'music', grade: '초등 3-4', emoji: '🥁', sentence: 'Play the big drum!', sentenceKo: '큰 북을 쳐 봐요!' },
  guitar: { ko: '기타', phonics: 'gui · tar', topic: 'music', grade: '초등 5-6', emoji: '🎸', sentence: 'She plays the acoustic guitar.', sentenceKo: '그녀는 기타를 연주해요.' },
  song: { ko: '노래', phonics: 's · o · ng', topic: 'music', grade: '초등 3-4', emoji: '🎤', sentence: 'Let us sing a happy song!', sentenceKo: '신나는 노래를 불러요!' },
  bell: { ko: '종 / 방울', phonics: 'b · e · ll', topic: 'music', grade: '초등 3-4', emoji: '🔔', sentence: 'The bell rings softly.', sentenceKo: '종이 부드럽게 울려요.' },
  choir: { ko: '합창단', phonics: 'ch · oir', topic: 'music', grade: '초등 5-6', emoji: '🎤', sentence: 'Sing with the choir!', sentenceKo: '합창단과 함께 노래해요!' },
  lamb: { ko: '어린 양', phonics: 'l · a · mb', topic: 'music', grade: '초등 5-6', emoji: '🐑', sentence: 'Mary had a little lamb.', sentenceKo: '메리에게는 작은 양이 있었어요.' },
  birthday: { ko: '생일', phonics: 'birth · day', topic: 'music', grade: '초등 3-4', emoji: '🎂', sentence: 'Happy birthday to you!', sentenceKo: '생일 축하해요!' },
  robot: { ko: '로봇', phonics: 'ro · bot', topic: 'music', grade: '초등 3-4', emoji: '🤖', sentence: 'My robot can dance!', sentenceKo: '내 로봇은 춤출 수 있어요!' },
  rocket: { ko: '로켓', phonics: 'rock · et', topic: 'music', grade: '초등 5-6', emoji: '🚀', sentence: 'The rocket flies into space!', sentenceKo: '로켓이 우주로 날아가요!' },
  planet: { ko: '행성', phonics: 'plan · et', topic: 'music', grade: '초등 5-6', emoji: '🪐', sentence: 'Earth is a blue planet.', sentenceKo: '지구는 파란 행성이에요.' },
  space: { ko: '우주', phonics: 'sp · a · ce', topic: 'music', grade: '초등 5-6', emoji: '🌌', sentence: 'Stars shine in outer space.', sentenceKo: '우주에서 별들이 반짝여요.' },
  lightning: { ko: '번개', phonics: 'light · ning', topic: 'music', grade: '초등 5-6', emoji: '⚡', sentence: 'Put a yellow lightning sticker on the robot.', sentenceKo: '로봇에 노란 번개 스티커를 붙여요.' },
  soccer: { ko: '축구', phonics: 'soc · cer', topic: 'music', grade: '초등 5-6', emoji: '⚽', sentence: 'Let us play soccer after school.', sentenceKo: '방과 후에 축구를 해요.' },
  trophy: { ko: '트로피', phonics: 'tro · phy', topic: 'music', grade: '초등 5-6', emoji: '🏆', sentence: 'Our team won the gold trophy!', sentenceKo: '우리 팀이 금 트로피를 탔어요!' },
  paint: { ko: '물감 (그리다)', phonics: 'p · ai · nt', topic: 'music', grade: '초등 3-4', emoji: '🎨', sentence: 'Let us paint a sunny picture.', sentenceKo: '햇빛 가득한 그림을 그려요.' },
  car: { ko: '자동차', phonics: 'c · ar', topic: 'music', grade: '초등 1-2', emoji: '🚗', sentence: 'This is a small red car.', sentenceKo: '이것은 작은 빨간 자동차예요.' },
  bike: { ko: '자전거', phonics: 'b · i · ke', topic: 'music', grade: '초등 3-4', emoji: '🚲', sentence: 'I ride my bike in the park.', sentenceKo: '공원에서 자전거를 타요.' },
  book: { ko: '책', phonics: 'b · oo · k', topic: 'music', grade: '초등 3-4', emoji: '📖', sentence: 'Read an English book.', sentenceKo: '영어 책을 읽어요.' },
  bus: { ko: '버스', phonics: 'b · u · s', topic: 'music', grade: '초등 1-2', emoji: '🚌', sentence: 'The yellow bus goes to school.', sentenceKo: '노란 버스가 학교에 가요.' },
  ship: { ko: '배 (선박)', phonics: 'sh · i · p', topic: 'music', grade: '초등 3-4', emoji: '🚢', sentence: 'The big ship sails fast.', sentenceKo: '큰 배가 빠르게 나아가요.' },
  ball: { ko: '공', phonics: 'b · a · ll', topic: 'music', grade: '초등 1-2', emoji: '⚽', sentence: 'Kick the soccer ball!', sentenceKo: '축구공을 차 봐요!' },
  hat: { ko: '모자', phonics: 'h · a · t', topic: 'music', grade: '초등 1-2', emoji: '👒', sentence: 'Put on your yellow hat.', sentenceKo: '노란 모자를 쓰세요.' },
  box: { ko: '상자', phonics: 'b · o · x', topic: 'music', grade: '초등 1-2', emoji: '📦', sentence: 'What is in the box?', sentenceKo: '상자 안에 무엇이 있나요?' },
  bed: { ko: '침대', phonics: 'b · e · d', topic: 'music', grade: '초등 1-2', emoji: '🛏️', sentence: 'Go to bed early.', sentenceKo: '일찍 잠자리에 들어요.' },
  chair: { ko: '의자', phonics: 'ch · air', topic: 'music', grade: '초등 3-4', emoji: '🪑', sentence: 'Sit on the chair, please.', sentenceKo: '의자에 앉으세요.' },
  plant: { ko: '식물', phonics: 'pl · a · nt', topic: 'music', grade: '초등 5-6', emoji: '🪴', sentence: 'Water the green plant.', sentenceKo: '초록 식물에 물을 주세요.' },
  cloud: { ko: '구름', phonics: 'cl · ou · d', topic: 'music', grade: '초등 5-6', emoji: '☁️', sentence: 'The white cloud floats in the sky.', sentenceKo: '하얀 구름이 하늘에 떠 있어요.' },
  train: { ko: '기차', phonics: 'tr · ai · n', topic: 'music', grade: '초등 5-6', emoji: '🚂', sentence: 'The blue train is coming.', sentenceKo: '파란 기차가 오고 있어요.' },
  house: { ko: '집', phonics: 'h · ou · se', topic: 'music', grade: '초등 3-4', emoji: '🏠', sentence: 'Welcome to my cozy house.', sentenceKo: '아늑한 우리 집에 어서 와요.' },

  // Actions & Core Everyday Words
  jump: { ko: '점프하다 / 뛰다', phonics: 'j · u · mp', topic: 'daily', grade: '초등 3-4', emoji: '🦘', sentence: 'Jump over the rock!', sentenceKo: '바위 위로 점프해요!' },
  run: { ko: '달리다', phonics: 'r · u · n', topic: 'daily', grade: '초등 1-2', emoji: '🏃', sentence: 'I can run very fast.', sentenceKo: '나는 아주 빠르게 달릴 수 있어요.' },
  dance: { ko: '춤추다', phonics: 'd · an · ce', topic: 'daily', grade: '초등 3-4', emoji: '💃', sentence: 'Let us dance to the song.', sentenceKo: '노래에 맞춰 춤춰요.' },
  happy: { ko: '행복한 / 기쁜', phonics: 'hap · py', topic: 'daily', grade: '초등 3-4', emoji: '😄', sentence: 'I am so happy today!', sentenceKo: '오늘 정말 기분이 좋아요!' },
  open: { ko: '열다', phonics: 'o · pen', topic: 'daily', grade: '초등 3-4', emoji: '🎁', sentence: 'Open the gift box!', sentenceKo: '선물 상자를 열어 보세요!' },
  head: { ko: '머리', phonics: 'h · ea · d', topic: 'daily', grade: '초등 3-4', emoji: '🙂', sentence: 'Touch your head.', sentenceKo: '머리를 만져 보세요.' },
  arm: { ko: '팔', phonics: 'ar · m', topic: 'daily', grade: '초등 3-4', emoji: '💪', sentence: 'Raise your right arm.', sentenceKo: '오른팔을 들어 올려요.' },
  arms: { ko: '팔 (양팔)', phonics: 'ar · ms', topic: 'daily', grade: '초등 3-4', emoji: '🦾', sentence: 'The robot moves both arms.', sentenceKo: '로봇이 양팔을 움직여요.' },
  leg: { ko: '다리', phonics: 'l · e · g', topic: 'daily', grade: '초등 1-2', emoji: '🦵', sentence: 'Move your legs to run.', sentenceKo: '달리려면 다리를 움직여요.' },
  legs: { ko: '다리 (양다리)', phonics: 'l · e · gs', topic: 'daily', grade: '초등 3-4', emoji: '🦿', sentence: 'My legs help me jump.', sentenceKo: '내 다리는 점프하는 걸 도와줘요.' },
  body: { ko: '몸', phonics: 'bod · y', topic: 'daily', grade: '초등 3-4', emoji: '🧍', sentence: 'Build the robot body!', sentenceKo: '로봇 몸통을 조립해요!' },
  charge: { ko: '충전하다', phonics: 'ch · ar · ge', topic: 'daily', grade: '초등 5-6', emoji: '🔋', sentence: 'Charge the robot power!', sentenceKo: '로봇 에너지를 충전해요!' },
  one: { ko: '하나 (1)', phonics: 'w · u · n', topic: 'daily', grade: '초등 1-2', emoji: '1️⃣', sentence: 'I have one apple.', sentenceKo: '사과가 하나 있어요.' },
  two: { ko: '둘 (2)', phonics: 't · oo', topic: 'daily', grade: '초등 1-2', emoji: '2️⃣', sentence: 'Two yellow ducks swim.', sentenceKo: '노란 오리 두 마리가 헤엄쳐요.' },
  three: { ko: '셋 (3)', phonics: 'th · r · ee', topic: 'daily', grade: '초등 1-2', emoji: '3️⃣', sentence: 'Count to three: one, two, three!', sentenceKo: '셋까지 세어 봐요: 하나, 둘, 셋!' },
  four: { ko: '넷 (4)', phonics: 'f · our', topic: 'daily', grade: '초등 1-2', emoji: '4️⃣', sentence: 'There are four bright stars.', sentenceKo: '밝은 별이 네 개 있어요.' },
  five: { ko: '다섯 (5)', phonics: 'f · i · ve', topic: 'daily', grade: '초등 1-2', emoji: '5️⃣', sentence: 'Give me a high five!', sentenceKo: '하이파이브 해요!' },
  six: { ko: '여섯 (6)', phonics: 's · i · x', topic: 'daily', grade: '초등 1-2', emoji: '6️⃣', sentence: 'I see six green frogs.', sentenceKo: '초록 개구리 여섯 마리가 보여요.' },
  seven: { ko: '일곱 (7)', phonics: 'sev · en', topic: 'daily', grade: '초등 1-2', emoji: '7️⃣', sentence: 'Seven stars in the sky!', sentenceKo: '하늘에 별이 일곱 개 있어요!' },
};

export const ALL_WORDS = Object.keys(WORD_BANK);

export function lookupWord(word) {
  const clean = String(word || '').trim().toLowerCase();
  if (WORD_BANK[clean]) {
    return { word: clean, ...WORD_BANK[clean] };
  }
  return {
    word: clean,
    ko: clean,
    phonics: clean.split('').join(' · '),
    topic: 'daily',
    grade: '초등 기초',
    emoji: '📘',
    sentence: `Let us practice the word ${clean}!`,
    sentenceKo: `'${clean}' 단어를 소리 내어 따라 해 봐요!`,
  };
}

export function getWordsByTopic(topicId, learnedWordsList = []) {
  const learnedSet = new Set((learnedWordsList || []).map((item) => item.word));
  if (topicId === 'learned') {
    return [...learnedSet].map((w) => lookupWord(w));
  }
  const base = ALL_WORDS.map((w) => lookupWord(w));
  // Append any custom learned words not already in WORD_BANK
  learnedWordsList.forEach((item) => {
    if (item?.word && !WORD_BANK[item.word]) {
      base.push(lookupWord(item.word));
    }
  });
  if (!topicId || topicId === 'all') return base;
  return base.filter((entry) => entry.topic === topicId);
}
