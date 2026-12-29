import { CHARACTERS, getCharacterById } from './characters.js';
import { STARS_PER_GIFT } from './store.js';
import { lookupWord } from './curriculum.js';
import { renderStickerBadgeSvg } from './stickers.js';
import {
  confettiBurst,
  clearTransientEffects,
  el,
  pick,
  randInt,
  clamp,
  shuffle,
  showWordToast,
  drawBuddyCanvas,
  setStageElement,
  setStageRotated,
  getStageRect,
  toStagePointer,
  getStageSize,
  getOverlayRoot,
} from './utils.js';
import { openStickerBookModal } from '../ui/stickerBook.js';
import { openWordBookModal } from '../ui/wordBook.js';
import { openParentGateModal } from '../ui/parentGate.js';

const GAME_DISPLAY = {
  'phonics-builder': { ko: '파닉스 스펠링', cat: 'english', buddies: ['pip', 'momo'] },
  'sentence-maker': { ko: '영어 문장', cat: 'english', buddies: ['bibi', 'poko'] },
  'dentist-visit': { ko: '치과 의사', cat: 'life', buddies: ['nori', 'poko'] },
  'animal-stack': { ko: '동물 쌓기', cat: 'action', buddies: ['momo', 'pip'] },
  'music-piano': { ko: '무지개 피아노', cat: 'create', buddies: ['bibi', 'nori'] },
  'robot-maker': { ko: '로봇 만들기', cat: 'create', buddies: ['pip', 'bibi'] },
  'pizza-maker': { ko: '피자 만들기', cat: 'life', buddies: ['poko', 'momo'] },
  'shape-sort': { ko: '도형 분류', cat: 'brain', buddies: ['bibi', 'nori'] },
  'fruit-runner': { ko: '과일 러너', cat: 'action', buddies: ['pip', 'momo'] },
  'catch-count': { ko: '과일 받기', cat: 'action', buddies: ['poko', 'pip'] },
  'memory-cards': { ko: '기억력 카드', cat: 'brain', buddies: ['nori', 'momo'] },
  'brush-shine': { ko: '양치 습관', cat: 'life', buddies: ['momo', 'poko'] },
};

const CATEGORIES = [
  { id: 'all', icon: '🎮', label: '전체' },
  { id: 'english', icon: '🔤', label: '영어' },
  { id: 'life', icon: '🦷', label: '생활' },
  { id: 'action', icon: '🐾', label: '액션' },
  { id: 'brain', icon: '🧩', label: '두뇌' },
  { id: 'create', icon: '🎹', label: '음악' },
];

export function createAppRouter({ root, store, audio, games, shuffleGame }) {
  const stageEl = el('div', { className: 'landscape-stage' });
  root.innerHTML = '';
  root.appendChild(stageEl);

  let activeCleanup = null;
  let activeGameEntry = null;
  let currentSpeakPrompt = '';
  let hudNodes = null;
  let celebrateTimer = null;
  let welcomeTimer = null;
  let viewUnsubscribe = null;
  let activeCategory = 'all';
  let carouselScrollLeft = 0;
  let buddyScrollLeft = 0;

  function syncOrientation() {
    if (typeof window === 'undefined') return;
    const shouldRotate = window.innerHeight > window.innerWidth && window.innerWidth <= 920;
    stageEl.classList.toggle('is-rotated', shouldRotate);
    setStageRotated(shouldRotate);
    setStageElement(stageEl, shouldRotate);
  }

  syncOrientation();
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', syncOrientation);
  }

  function clearActiveGame() {
    if (viewUnsubscribe) {
      viewUnsubscribe();
      viewUnsubscribe = null;
    }
    if (celebrateTimer) {
      clearTimeout(celebrateTimer);
      celebrateTimer = null;
    }
    if (welcomeTimer) {
      clearTimeout(welcomeTimer);
      welcomeTimer = null;
    }
    if (activeCleanup && typeof activeCleanup === 'function') {
      try {
        activeCleanup();
      } catch {
        // Ignore cleanup errors on rapid exit
      }
    }
    if (typeof audio.setBgmSuppressed === 'function') {
      audio.setBgmSuppressed(false);
    }
    if (typeof audio.stopSpeech === 'function') {
      audio.stopSpeech();
    }
    clearTransientEffects();
    activeCleanup = null;
    activeGameEntry = null;
    hudNodes = null;
  }

  function renderLogoMark(buddy) {
    const face = el('span', { className: 'logo-buddy-o', style: { background: buddy.bg } });
    face.innerHTML = buddy.svg('cheer');
    return el(
      'div',
      { className: 'lk-logo', 'aria-label': 'PlayJoy Arcade' },
      el('span', { className: 'lk-logo-text' }, 'Play'),
      face,
      el('span', { className: 'lk-logo-text' }, 'Joy')
    );
  }

  function renderHub() {
    clearActiveGame();
    syncOrientation();
    const state = store.getState();
    const buddy = getCharacterById(state.characterId);

    stageEl.classList.add('is-hub');
    stageEl.innerHTML = '';
    stageEl.appendChild(el('div', { className: 'hub-stars-layer', 'aria-hidden': 'true' }));

    const shell = el('div', { className: 'hub-landscape-shell' });

    // 1. Top Header (Avatar | PlayJoy Logo | Shuffle + Utility Circles)
    const avatarCircle = el('button', {
      className: 'lk-avatar-btn',
      'aria-label': `Buddy ${buddy.name}`,
      style: { background: buddy.bg },
      onClick: () => {
        audio.unlock();
        audio.play('pop');
        const cur = getCharacterById(store.getState().characterId);
        audio.speak(`Hi! I am ${cur.name}. Let's play!`);
      },
    });
    avatarCircle.innerHTML = buddy.svg('happy');

    const logoCenter = renderLogoMark(buddy);

    const shufflePill = el(
      'button',
      {
        className: 'lk-orange-pill',
        onClick: () => {
          audio.unlock();
          audio.play('fanfare');
          carouselScrollLeft = carousel.scrollLeft;
          buddyScrollLeft = worldRow.scrollLeft;
          launchGame(shuffleGame);
        },
      },
      el('span', {}, '⚡ 셔플 플레이'),
      el('span', { className: 'lk-pill-plus' }, '▶')
    );

    const starPill = el(
      'button',
      {
        className: 'lk-star-pill',
        title: 'Sticker Book',
        'aria-label': 'Open Sticker Book',
        onClick: () => {
          audio.unlock();
          audio.play('star');
          openStickerBookModal({ store, audio });
        },
      },
      `★ ${state.stars}`
    );

    const isAudioOn = (s) => !s.muted && (s.soundEnabled || s.voiceEnabled || s.bgmEnabled);
    const bgmBtn = el(
      'button',
      {
        className: 'lk-round-btn',
        'aria-label': 'Toggle Music',
        title: 'Background Music',
        style: { opacity: !state.muted && state.bgmEnabled ? '1' : '0.48' },
        onClick: () => {
          audio.unlock();
          store.toggleBgm({ unmuteIfMuted: true });
          audio.play('pop');
        },
      },
      '🎵'
    );

    const soundBtn = el(
      'button',
      {
        className: 'lk-round-btn',
        'aria-label': 'Toggle Sound',
        onClick: () => {
          audio.unlock();
          const on = store.toggleMuteAll();
          if (on) audio.play('pop');
          else audio.stopSpeech();
        },
      },
      isAudioOn(state) ? '🔊' : '🔇'
    );

    const parentBtn = el(
      'button',
      {
        className: 'lk-round-btn',
        'aria-label': 'Parents Area',
        onClick: () => {
          audio.unlock();
          audio.play('pop');
          openParentGateModal({ store, audio, onReset: renderHub });
        },
      },
      '⚙️'
    );

    const topBar = el(
      'header',
      { className: 'lk-header' },
      avatarCircle,
      logoCenter,
      el('div', { className: 'lk-header-right' }, shufflePill, starPill, bgmBtn, soundBtn, parentBtn)
    );

    // 2. Middle Row: Horizontal Carousel of 16:9 Scene Cards
    const hubAbort = new AbortController();
    const attachHorizontalScroll = (stripEl) => {
      let dragging = false;
      let moved = false;
      let startStageX = 0;
      let startScrollLeft = 0;
      let suppressClick = false;
      let clearSuppressTimer = 0;
      const { signal } = hubAbort;

      stripEl.addEventListener(
        'wheel',
        (e) => {
          if (stripEl.scrollWidth <= stripEl.clientWidth) return;
          const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
          if (delta !== 0) {
            stripEl.scrollLeft += delta;
            e.preventDefault();
          }
        },
        { passive: false, signal }
      );

      stripEl.addEventListener(
        'pointerdown',
        (e) => {
          if (e.pointerType !== 'mouse' || e.button !== 0) return;
          dragging = true;
          moved = false;
          startStageX = toStagePointer(e.clientX, e.clientY).x;
          startScrollLeft = stripEl.scrollLeft;
        },
        { signal }
      );

      if (typeof window !== 'undefined') {
        window.addEventListener(
          'pointermove',
          (e) => {
            if (!dragging) return;
            const dx = toStagePointer(e.clientX, e.clientY).x - startStageX;
            if (!moved && Math.abs(dx) > 6) moved = true;
            if (moved) {
              stripEl.scrollLeft = startScrollLeft - dx;
            }
          },
          { signal }
        );

        const endMouseDrag = () => {
          if (!dragging) return;
          dragging = false;
          if (moved) {
            suppressClick = true;
            clearTimeout(clearSuppressTimer);
            clearSuppressTimer = setTimeout(() => {
              suppressClick = false;
            }, 80);
          }
          moved = false;
        };
        window.addEventListener('pointerup', endMouseDrag, { signal });
        window.addEventListener('pointercancel', endMouseDrag, { signal });
      }

      stripEl.addEventListener(
        'click',
        (e) => {
          if (suppressClick) {
            e.preventDefault();
            e.stopPropagation();
            suppressClick = false;
          }
        },
        { capture: true, signal }
      );

      signal.addEventListener('abort', () => clearTimeout(clearSuppressTimer), { once: true });
    };

    const carousel = el('div', { className: 'lk-card-carousel', role: 'list' });

    function populateCards() {
      carousel.innerHTML = '';
      const filtered = activeCategory === 'all'
        ? games
        : games.filter((g) => GAME_DISPLAY[g.GAME_META.id]?.cat === activeCategory);

      filtered.forEach((entry) => {
        const meta = entry.GAME_META;
        const info = GAME_DISPLAY[meta.id] || { ko: meta.title, buddies: ['momo', 'poko'] };
        const stats = state.gameStats[meta.id] || { plays: 0, stars: 0 };

        const artBox = el('div', { className: 'lk-card-art', style: { background: meta.accent || '#E9F9FF' } });
        artBox.innerHTML = meta.iconSvg || '';

        const miniFaces = el('div', { className: 'lk-card-buddies', 'aria-hidden': 'true' });
        info.buddies.forEach((bid) => {
          const b = getCharacterById(bid);
          const dot = el('span', { className: 'lk-mini-face', style: { background: b.bg } });
          dot.innerHTML = b.svg('happy');
          miniFaces.appendChild(dot);
        });

        const labelPill = el('span', { className: 'lk-card-label' }, info.ko);

        const card = el(
          'button',
          {
            className: 'lk-game-card',
            'aria-label': `${meta.title} (${info.ko})`,
            onClick: () => {
              audio.unlock();
              audio.play('pop');
              carouselScrollLeft = carousel.scrollLeft;
              buddyScrollLeft = worldRow.scrollLeft;
              launchGame(entry);
            },
          },
          artBox,
          miniFaces,
          labelPill,
          stats.plays > 0 ? el('span', { className: 'lk-card-check', title: 'Completed!' }, '✓') : null
        );
        carousel.appendChild(card);
      });
    }

    // 3. Bottom Row: Circular Buddy/World Medallions + Floating Dark-Purple Dock
    const worldRow = el('div', { className: 'lk-world-row', role: 'list', 'aria-label': 'Buddies & Worlds' });
    const buddyNodes = CHARACTERS.map((char) => {
      const circle = el(
        'button',
        {
          className: `lk-world-circle ${char.id === state.characterId ? 'active' : ''}`,
          style: { '--ring-color': char.color, background: char.bg },
          'aria-label': `Select ${char.name}`,
          onClick: () => {
            audio.unlock();
            audio.play('pop');
            store.setCharacter(char.id);
            audio.speak(`Go ${char.name}!`);
            avatarCircle.style.background = char.bg;
            avatarCircle.innerHTML = char.svg('happy');
            const newLogo = renderLogoMark(char);
            logoCenter.replaceWith(newLogo);
            buddyNodes.forEach(({ c, node }) => {
              node.classList.toggle('active', c.id === char.id);
            });
          },
        }
      );
      circle.innerHTML = char.svg(char.id === state.characterId ? 'cheer' : 'happy');
      circle.appendChild(el('span', { className: 'lk-world-tag' }, char.name));
      worldRow.appendChild(circle);
      return { c: char, node: circle };
    });

    // Extra circular world shortcuts (Shuffle, Sticker Book) just like the video's bottom row
    const shuffleMedallion = el(
      'button',
      {
        className: 'lk-world-circle lk-world-special',
        style: { '--ring-color': '#845EF7', background: 'linear-gradient(135deg, #FF66B3, #845EF7)' },
        'aria-label': 'Mini-Games Shuffle',
        onClick: () => {
          audio.unlock();
          audio.play('fanfare');
          carouselScrollLeft = carousel.scrollLeft;
          buddyScrollLeft = worldRow.scrollLeft;
          launchGame(shuffleGame);
        },
      },
      el('span', { style: { fontSize: '1.9rem' } }, '⚡'),
      el('span', { className: 'lk-world-tag' }, '셔플')
    );

    const wordBookTagEl = el('span', { className: 'lk-world-tag' }, `단어장 ${state.learnedWords.length}`);
    const wordBookMedallion = el(
      'button',
      {
        className: 'lk-world-circle lk-world-special',
        style: { '--ring-color': '#20C997', background: 'linear-gradient(135deg, #20C997, #29B6FF)' },
        'aria-label': 'English Word Book and Quiz',
        onClick: () => {
          audio.unlock();
          audio.play('star');
          carouselScrollLeft = carousel.scrollLeft;
          buddyScrollLeft = worldRow.scrollLeft;
          openWordBookModal({ store, audio });
        },
      },
      el('span', { style: { fontSize: '1.85rem' } }, '📖'),
      wordBookTagEl
    );

    const stickerTagEl = el('span', { className: 'lk-world-tag' }, `스티커 ${state.unlockedStickers.length}`);
    const stickerMedallion = el(
      'button',
      {
        className: 'lk-world-circle lk-world-special',
        style: { '--ring-color': '#FFD43B', background: 'linear-gradient(135deg, #FF922B, #FFD43B)' },
        'aria-label': 'Sticker Book',
        onClick: () => {
          audio.unlock();
          audio.play('star');
          carouselScrollLeft = carousel.scrollLeft;
          buddyScrollLeft = worldRow.scrollLeft;
          openStickerBookModal({ store, audio });
        },
      },
      el('span', { style: { fontSize: '1.85rem' } }, '🎨'),
      stickerTagEl
    );

    worldRow.append(shuffleMedallion, wordBookMedallion, stickerMedallion);

    // Floating Purple Category Dock (matching bottom pill in video 00:53)
    const dockButtons = CATEGORIES.map((cat) => {
      const btn = el(
        'button',
        {
          className: `lk-dock-btn ${activeCategory === cat.id ? 'active' : ''}`,
          'aria-label': cat.label,
          title: cat.label,
          onClick: () => {
            audio.unlock();
            audio.play('pop');
            activeCategory = cat.id;
            carouselScrollLeft = 0;
            populateCards();
            carousel.scrollLeft = 0;
            dockButtons.forEach(({ id, el: bEl }) => bEl.classList.toggle('active', id === cat.id));
          },
        },
        el('span', { className: 'lk-dock-ico' }, cat.icon),
        el('span', { className: 'lk-dock-lbl' }, cat.label)
      );
      return { id: cat.id, el: btn };
    });

    const dockPill = el('nav', { className: 'lk-bottom-dock', 'aria-label': 'Game Categories' }, ...dockButtons.map((d) => d.el));
    const giftBadgeEl = el('span', { className: 'lk-gift-badge' }, `${state.giftStarsProgress}/${STARS_PER_GIFT}`);
    const giftCornerBtn = el(
      'button',
      {
        className: 'lk-gift-fab',
        'aria-label': 'Gift Sticker Progress',
        onClick: () => {
          audio.unlock();
          audio.play('star');
          openStickerBookModal({ store, audio });
        },
      },
      el('span', {}, '🎁'),
      giftBadgeEl
    );

    viewUnsubscribe = store.subscribe((s) => {
      soundBtn.textContent = isAudioOn(s) ? '🔊' : '🔇';
      bgmBtn.style.opacity = !s.muted && s.bgmEnabled ? '1' : '0.48';
      starPill.textContent = `★ ${s.stars}`;
      giftBadgeEl.textContent = `${s.giftStarsProgress}/${STARS_PER_GIFT}`;
      wordBookTagEl.textContent = `단어장 ${s.learnedWords.length}`;
      stickerTagEl.textContent = `스티커 ${s.unlockedStickers.length}`;
    });

    const footerBand = el('div', { className: 'lk-footer-band' }, dockPill, giftCornerBtn);

    populateCards();
    attachHorizontalScroll(carousel);
    attachHorizontalScroll(worldRow);
    activeCleanup = () => hubAbort.abort();
    shell.append(topBar, carousel, worldRow, footerBand);
    stageEl.appendChild(shell);

    if (carouselScrollLeft > 0) carousel.scrollLeft = carouselScrollLeft;
    if (buddyScrollLeft > 0) worldRow.scrollLeft = buddyScrollLeft;
  }

  function showCelebrationModal({ gameEntry, stars, score, words, summary }) {
    const result = store.recordRound({
      gameId: gameEntry.GAME_META.id,
      stars,
      score,
      words,
    });

    confettiBurst(34);
    audio.play('fanfare');
    celebrateTimer = setTimeout(() => {
      celebrateTimer = null;
      audio.celebratePhrase();
    }, 240);

    const state = store.getState();
    const buddy = getCharacterById(state.characterId);
    const buddyBox = el('div', { className: 'celebrate-buddy' });
    buddyBox.innerHTML = buddy.svg('cheer');

    const starsRow = el(
      'div',
      { className: 'stars-row' },
      ...[1, 2, 3].map((idx) =>
        el(
          'span',
          {
            className: `big-star ${idx <= result.earnedStars ? 'earned' : ''}`,
            style: { animationDelay: `${(idx - 1) * 140}ms` },
          },
          '★'
        )
      )
    );

    const previewNote = el(
      'div',
      { className: 'celebrate-word-preview' },
      words && words.length > 0 ? '👆 단어를 눌러 예문을 들어보세요!' : ''
    );

    const wordChips =
      words && words.length > 0
        ? el(
            'div',
            { className: 'word-chip-row celebrate-words' },
            ...[...new Set(words)].slice(0, 6).map((w) => {
              const info = lookupWord(w);
              const label = state.koreanHints ? `🔊 ${w} (${info.ko})` : `🔊 ${w}`;
              return el(
                'button',
                {
                  className: 'word-chip-btn',
                  ariaLabel: `Hear word ${w}`,
                  onClick: () => {
                    audio.unlock();
                    audio.play('pop');
                    audio.speak(`${w}! ${info.sentence}`);
                    previewNote.textContent = state.koreanHints
                      ? `“${info.sentence}” (${info.sentenceKo})`
                      : `“${info.sentence}”`;
                  },
                },
                label
              );
            })
          )
        : null;

    let giftSection = null;
    if (result.unlockedSticker) {
      const stickerEl = el('div', { className: 'sticker-reveal' });
      stickerEl.innerHTML = renderStickerBadgeSvg(result.unlockedSticker);
      giftSection = el(
        'div',
        { className: 'gift-box-card' },
        el('strong', { style: { fontFamily: 'var(--font-display)', fontSize: '0.96rem' } }, '🎁 New Sticker Unlocked!'),
        stickerEl,
        el('div', { style: { fontWeight: 800, color: '#9C5700', fontSize: '0.86rem' } }, result.unlockedSticker.name)
      );
    } else {
      giftSection = el(
        'div',
        { className: 'gift-progress-note' },
        `🎁 Next Gift Box: ${result.giftStarsProgress} / ${STARS_PER_GIFT} stars`
      );
    }

    const backdrop = el('div', { className: 'modal-backdrop' });
    const heroCol = el(
      'div',
      { className: 'celebrate-hero' },
      buddyBox,
      el('h2', { className: 'celebrate-title' }, 'Amazing Play!'),
      starsRow,
      summary ? el('p', { className: 'celebrate-summary' }, summary) : null,
      giftSection
    );
    const wordsCol = wordChips
      ? el('div', { className: 'celebrate-words-box' }, wordChips, previewNote)
      : null;

    const card = el(
      'div',
      { className: 'modal-card wide celebrate-card' },
      el('div', { className: 'celebrate-body' }, heroCol, wordsCol),
      el(
        'div',
        { className: 'celebrate-actions' },
        el(
          'button',
          {
            className: 'kid-btn mint',
            onClick: () => {
              audio.play('pop');
              backdrop.remove();
              launchGame(gameEntry);
            },
          },
          '↻ Play Again'
        ),
        el(
          'button',
          {
            className: 'kid-btn white',
            onClick: () => {
              audio.play('pop');
              backdrop.remove();
              renderHub();
            },
          },
          '🏠 All Games'
        )
      )
    );

    backdrop.appendChild(card);
    (getOverlayRoot() || document.body).appendChild(backdrop);
  }

  function launchGame(gameEntry) {
    clearActiveGame();
    syncOrientation();
    activeGameEntry = gameEntry;
    const state = store.getState();
    const buddy = getCharacterById(state.characterId);

    stageEl.classList.remove('is-hub');
    stageEl.innerHTML = '';

    const shell = el('div', { className: 'game-fullscreen-shell' });
    const stageMount = el('div', { className: 'game-fullscreen-mount' });

    const pipsEl = el('div', { className: 'hud-pips lk-float-pips', style: { display: 'none' } });
    hudNodes = { pipsEl };

    // Top-left floating dark-navy X close circle (exact Lingokids style!)
    const closeBtn = el(
      'button',
      {
        className: 'lk-float-close',
        'aria-label': 'Back to games',
        onClick: () => {
          audio.play('pop');
          renderHub();
        },
      },
      '✕'
    );

    // Compact discreet top-right utility pill (pips + repeat voice + mute)
    const speakBtn = el(
      'button',
      {
        className: 'lk-float-util',
        'aria-label': 'Repeat voice instruction',
        title: 'Hear instruction again',
        onClick: () => {
          audio.unlock();
          audio.play('pop');
          audio.speak(currentSpeakPrompt || gameEntry.GAME_META.title);
        },
      },
      '💬'
    );

    const soundBtn = el(
      'button',
      {
        className: 'lk-float-util',
        'aria-label': 'Toggle sound',
        onClick: () => {
          audio.unlock();
          const on = store.toggleMuteAll();
          if (on) audio.play('pop');
          else audio.stopSpeech();
        },
      },
      !state.muted && (state.soundEnabled || state.voiceEnabled || state.bgmEnabled) ? '🔊' : '🔇'
    );

    viewUnsubscribe = store.subscribe((s) => {
      soundBtn.textContent = !s.muted && (s.soundEnabled || s.voiceEnabled || s.bgmEnabled) ? '🔊' : '🔇';
    });

    const rightControls = el('div', { className: 'lk-float-right' }, pipsEl, speakBtn, soundBtn);

    shell.append(stageMount, closeBtn, rightControls);
    stageEl.appendChild(shell);

    let completed = false;
    const ctx = {
      character: buddy,
      audio,
      isShuffleMode: false,
      getLevel: () => store.getState().learningLevel || 'elementary',
      showKoreanHints: () => store.getState().koreanHints !== false,
      learnWord(word, category = gameEntry.GAME_META.id, showToast = false) {
        store.learnWord(word, category);
        if (showToast) {
          const info = lookupWord(word);
          const msg = store.getState().koreanHints && info.ko !== info.word
            ? `${String(word).toUpperCase()} · ${info.ko}`
            : String(word).toUpperCase();
          showWordToast(msg);
        }
      },
      practiceWord(word, mastered = false, category = gameEntry.GAME_META.id) {
        store.practiceWord(word, mastered, category);
      },
      setHud({ progressCurrent, progressTotal, speakText } = {}) {
        if (!hudNodes) return;
        if (speakText !== undefined) currentSpeakPrompt = speakText;
        if (progressTotal && progressTotal > 0) {
          hudNodes.pipsEl.style.display = 'flex';
          hudNodes.pipsEl.innerHTML = '';
          for (let i = 0; i < progressTotal; i += 1) {
            hudNodes.pipsEl.appendChild(
              el('span', { className: `hud-pip ${i < (progressCurrent || 0) ? 'done' : ''}` })
            );
          }
        } else {
          hudNodes.pipsEl.style.display = 'none';
        }
      },
      completeRound({ stars = 3, score = 100, words = [], summary = '' } = {}) {
        if (completed || activeGameEntry !== gameEntry) return;
        completed = true;
        showCelebrationModal({ gameEntry, stars, score, words, summary });
      },
      exit: renderHub,
      utils: {
        el,
        pick,
        randInt,
        shuffle,
        clamp,
        confetti: confettiBurst,
        showWordToast,
        drawBuddyCanvas,
        getStageRect,
        toStagePointer,
        getStageSize,
      },
    };

    currentSpeakPrompt = gameEntry.GAME_META.title;
    const mounted = gameEntry.mountGame(stageMount, ctx);

    // Cobalt-blue bouncing buddy splash matching 00:55 & 01:17 in the video
    const welcomeChar = el('div', { className: 'buddy-welcome-char' });
    welcomeChar.innerHTML = buddy.svg('cheer');
    const welcomeSplash = el('div', { className: 'buddy-welcome-flash', 'aria-hidden': 'true' }, welcomeChar);
    stageMount.appendChild(welcomeSplash);
    welcomeTimer = setTimeout(() => {
      welcomeTimer = null;
      welcomeSplash.remove();
    }, 520);

    if (mounted && typeof mounted.unmount === 'function') {
      activeCleanup = mounted.unmount;
    } else if (typeof mounted === 'function') {
      activeCleanup = mounted;
    }
  }

  return {
    start: renderHub,
    launchGame,
    destroy() {
      clearActiveGame();
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', syncOrientation);
      }
      setStageElement(null);
      setStageRotated(false);
    },
  };
}
