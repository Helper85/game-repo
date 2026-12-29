import { CHARACTERS, getCharacterById } from './characters.js';
import { STARS_PER_GIFT } from './store.js';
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
} from './utils.js';
import { openStickerBookModal } from '../ui/stickerBook.js';
import { openParentGateModal } from '../ui/parentGate.js';

export function createAppRouter({ root, store, audio, games, shuffleGame }) {
  let activeCleanup = null;
  let activeGameEntry = null;
  let currentSpeakPrompt = '';
  let hudNodes = null;
  let celebrateTimer = null;
  let welcomeTimer = null;
  let viewUnsubscribe = null;
  let hubScrollTop = 0;
  let buddyScrollLeft = 0;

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

  function renderClouds() {
    return el(
      'div',
      { className: 'sky-clouds', 'aria-hidden': 'true' },
      el('div', { className: 'sky-cloud c1' }),
      el('div', { className: 'sky-cloud c2' })
    );
  }

  function renderHub() {
    clearActiveGame();
    const state = store.getState();
    const buddy = getCharacterById(state.characterId);

    root.classList.add('is-hub');
    root.innerHTML = '';
    root.appendChild(el('div', { className: 'hub-stars-layer', 'aria-hidden': 'true' }));

    const shell = el('div', { className: 'hub-shell' });

    // Header
    const avatarBox = el('div', { className: 'buddy-chip', style: { background: buddy.bg } });
    avatarBox.innerHTML = buddy.svg('happy');
    const playingWithSpan = el('span', {}, `Playing with ${buddy.name}`);

    const brandPill = el(
      'button',
      {
        className: 'brand-pill',
        onClick: () => {
          audio.unlock();
          audio.play('pop');
          const cur = getCharacterById(store.getState().characterId);
          audio.speak(`Hi! I am ${cur.name}. Let's play and learn!`);
        },
      },
      avatarBox,
      el(
        'div',
        { className: 'brand-title' },
        el('strong', {}, 'PlayJoy Arcade'),
        playingWithSpan
      )
    );

    const starBtn = el(
      'button',
      {
        className: 'star-jar-btn',
        title: 'Open Sticker Book',
        onClick: () => {
          audio.unlock();
          audio.play('star');
          openStickerBookModal({ store, audio });
        },
      },
      el('span', {}, '★'),
      el('span', {}, String(state.stars)),
      el('span', { className: 'star-jar-progress' }, `🎁 ${state.giftStarsProgress}/${STARS_PER_GIFT}`)
    );

    const isAudioOn = (s) => !s.muted && (s.soundEnabled || s.voiceEnabled || s.bgmEnabled);
    const soundBtn = el(
      'button',
      {
        className: 'icon-btn',
        'aria-label': 'Toggle Sound',
        onClick: () => {
          audio.unlock();
          const on = store.toggleMuteAll();
          if (on) {
            audio.play('pop');
          } else {
            audio.stopSpeech();
          }
        },
      },
      isAudioOn(state) ? '🔊' : '🔇'
    );

    const bgmBtn = el(
      'button',
      {
        className: 'icon-btn',
        'aria-label': 'Toggle Music',
        title: 'Background Music',
        style: { opacity: !state.muted && state.bgmEnabled ? '1' : '0.45' },
        onClick: () => {
          audio.unlock();
          store.toggleBgm({ unmuteIfMuted: true });
          audio.play('pop');
        },
      },
      '🎵'
    );

    viewUnsubscribe = store.subscribe((s) => {
      soundBtn.textContent = isAudioOn(s) ? '🔊' : '🔇';
      bgmBtn.style.opacity = !s.muted && s.bgmEnabled ? '1' : '0.45';
    });

    const stickerBtn = el(
      'button',
      {
        className: 'icon-btn',
        'aria-label': 'Sticker Book',
        onClick: () => {
          audio.unlock();
          audio.play('pop');
          openStickerBookModal({ store, audio });
        },
      },
      '🎨'
    );

    const parentBtn = el(
      'button',
      {
        className: 'icon-btn',
        'aria-label': 'Parents Area',
        onClick: () => {
          audio.unlock();
          audio.play('pop');
          openParentGateModal({ store, audio, onReset: renderHub });
        },
      },
      '⚙️'
    );

    const header = el(
      'header',
      { className: 'hub-header' },
      brandPill,
      el('div', { className: 'hub-actions' }, starBtn, stickerBtn, bgmBtn, soundBtn, parentBtn)
    );

    // Shuffle Hero Banner
    const shuffleBanner = el(
      'section',
      { className: 'shuffle-banner' },
      el(
        'div',
        { className: 'shuffle-copy' },
        el('span', { className: 'shuffle-tag' }, 'MINI-GAMES SHUFFLE'),
        el('h1', {}, 'Play, Tap & Learn Together!'),
        el('p', {}, '3 rapid-fire surprises with English voice & bonus stars')
      ),
      el(
        'button',
        {
          className: 'kid-btn yellow',
          style: { zIndex: 1, flexShrink: 0, fontSize: '1.08rem', padding: '12px 22px' },
          onClick: () => {
            audio.unlock();
            audio.play('fanfare');
            hubScrollTop = shell.scrollTop;
            buddyScrollLeft = buddyStrip.scrollLeft;
            launchGame(shuffleGame);
          },
        },
        '⚡ Play Shuffle!'
      )
    );

    // Buddy Strip (updates in place so scroll and voice stay intact)
    const buddyStrip = el('div', { className: 'buddy-strip', role: 'list', 'aria-label': 'Choose your buddy' });
    const buddyButtons = CHARACTERS.map((char) => {
      const av = el('div', { className: 'avatar-sm', style: { background: char.bg } });
      av.innerHTML = char.svg(char.id === state.characterId ? 'cheer' : 'happy');
      const pill = el(
        'button',
        {
          className: `buddy-pill ${char.id === state.characterId ? 'active' : ''}`,
          onClick: () => {
            audio.unlock();
            audio.play('pop');
            store.setCharacter(char.id);
            audio.speak(`Go ${char.name}!`);
            avatarBox.style.background = char.bg;
            avatarBox.innerHTML = char.svg('happy');
            playingWithSpan.textContent = `Playing with ${char.name}`;
            buddyButtons.forEach(({ c, el: btnEl, avEl }) => {
              const active = c.id === char.id;
              btnEl.classList.toggle('active', active);
              avEl.innerHTML = c.svg(active ? 'cheer' : 'happy');
            });
          },
        },
        av,
        el('span', {}, char.name)
      );
      buddyStrip.appendChild(pill);
      return { c: char, el: pill, avEl: av };
    });

    // Mini-Game Cards Grid
    const grid = el(
      'main',
      { className: 'games-grid' },
      ...games.map((entry) => {
        const meta = entry.GAME_META;
        const stats = state.gameStats[meta.id] || { stars: 0 };
        const stage = el('div', {
          className: 'game-card-stage',
          style: { '--card-bg': meta.accent || '#E9F9FF' },
        });
        stage.innerHTML = meta.iconSvg || '<span style="font-size:3rem">🎮</span>';
        stage.appendChild(
          el(
            'span',
            { className: 'game-card-badge', style: { '--card-accent': meta.color || '#29B6FF' } },
            meta.badge || 'PLAY'
          )
        );
        if (stats.stars > 0) {
          stage.appendChild(el('span', { className: 'game-card-stars' }, `★ ${stats.stars}`));
        }
        if (stats.plays > 0) {
          stage.appendChild(el('span', { className: 'game-card-done', title: 'Completed!' }, '✓'));
        }

        return el(
          'button',
          {
            className: 'game-card',
            style: { '--card-shade': meta.shade || '#D8E2F0' },
            onClick: () => {
              audio.unlock();
              audio.play('pop');
              hubScrollTop = shell.scrollTop;
              buddyScrollLeft = buddyStrip.scrollLeft;
              launchGame(entry);
            },
          },
          stage,
          el('h2', { className: 'game-card-title' }, meta.title),
          el('p', { className: 'game-card-sub' }, meta.subtitle)
        );
      })
    );

    shell.append(header, shuffleBanner, buddyStrip, grid);
    root.appendChild(shell);
    if (hubScrollTop > 0) {
      shell.scrollTop = hubScrollTop;
    }
    if (buddyScrollLeft > 0) {
      buddyStrip.scrollLeft = buddyScrollLeft;
    }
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
    const buddyBox = el('div', {
      className: 'celebrate-buddy',
    });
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

    const wordChips =
      words && words.length > 0
        ? el(
            'div',
            { className: 'word-chip-row celebrate-words' },
            ...[...new Set(words)].slice(0, 6).map((w) => el('span', { className: 'word-chip' }, w))
          )
        : null;

    let giftSection = null;
    if (result.unlockedSticker) {
      const stickerEl = el('div', { className: 'sticker-reveal' });
      stickerEl.innerHTML = renderStickerBadgeSvg(result.unlockedSticker);
      giftSection = el(
        'div',
        { className: 'gift-box-card' },
        el('strong', { style: { fontFamily: 'var(--font-display)', fontSize: '1.05rem' } }, '🎁 New Sticker Unlocked!'),
        stickerEl,
        el('div', { style: { fontWeight: 800, color: '#9C5700' } }, result.unlockedSticker.name)
      );
    } else {
      giftSection = el(
        'div',
        { className: 'gift-progress-note' },
        `🎁 Next Gift Box: ${result.giftStarsProgress} / ${STARS_PER_GIFT} stars`
      );
    }

    const backdrop = el('div', { className: 'modal-backdrop' });
    const card = el(
      'div',
      { className: 'modal-card celebrate-card' },
      el(
        'div',
        { className: 'celebrate-body' },
        buddyBox,
        el('h2', { className: 'celebrate-title' }, 'Amazing Play!'),
        starsRow,
        summary ? el('p', { className: 'celebrate-summary' }, summary) : null,
        wordChips,
        giftSection
      ),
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
    document.body.appendChild(backdrop);
  }

  function launchGame(gameEntry) {
    clearActiveGame();
    activeGameEntry = gameEntry;
    const state = store.getState();
    const buddy = getCharacterById(state.characterId);

    root.classList.remove('is-hub');
    root.innerHTML = '';
    root.appendChild(renderClouds());

    const shell = el('div', { className: 'game-shell' });

    const avatarEl = el('div', { className: 'game-hud-avatar', style: { background: buddy.bg } });
    avatarEl.innerHTML = buddy.svg('happy');

    const titleEl = el('span', { className: 'game-hud-title' }, gameEntry.GAME_META.title);
    const hintEl = el('span', { className: 'game-hud-hint' }, gameEntry.GAME_META.subtitle || '');
    const pipsEl = el('div', { className: 'hud-pips', style: { display: 'none' } });

    hudNodes = { titleEl, hintEl, pipsEl };

    const backBtn = el(
      'button',
      {
        className: 'icon-btn',
        'aria-label': 'Back to games',
        onClick: () => {
          audio.play('pop');
          renderHub();
        },
      },
      '←'
    );

    const speakBtn = el(
      'button',
      {
        className: 'icon-btn',
        'aria-label': 'Repeat voice instruction',
        title: 'Hear instruction again',
        onClick: () => {
          audio.unlock();
          audio.play('pop');
          if (currentSpeakPrompt) {
            audio.speak(currentSpeakPrompt);
          } else {
            audio.speak(gameEntry.GAME_META.title);
          }
        },
      },
      '💬'
    );

    const soundBtn = el(
      'button',
      {
        className: 'icon-btn',
        'aria-label': 'Toggle sound',
        onClick: () => {
          audio.unlock();
          const on = store.toggleMuteAll();
          soundBtn.textContent = on ? '🔊' : '🔇';
          if (on) {
            audio.play('pop');
          } else {
            audio.stopSpeech();
          }
        },
      },
      !state.muted && (state.soundEnabled || state.voiceEnabled || state.bgmEnabled) ? '🔊' : '🔇'
    );

    viewUnsubscribe = store.subscribe((s) => {
      soundBtn.textContent = !s.muted && (s.soundEnabled || s.voiceEnabled || s.bgmEnabled) ? '🔊' : '🔇';
    });

    const topbar = el(
      'header',
      { className: 'game-topbar' },
      el(
        'div',
        { className: 'game-topbar-left' },
        backBtn,
        el(
          'div',
          { className: 'game-hud-pill' },
          avatarEl,
          el('div', { className: 'game-hud-text' }, titleEl, hintEl)
        )
      ),
      el('div', { className: 'game-topbar-right' }, pipsEl, speakBtn, soundBtn)
    );

    const stageMount = el('div', { className: 'game-stage-mount' });
    shell.append(topbar, stageMount);
    root.appendChild(shell);

    let completed = false;
    const ctx = {
      character: buddy,
      audio,
      isShuffleMode: false,
      learnWord(word, category = gameEntry.GAME_META.id, showToast = false) {
        store.learnWord(word, category);
        if (showToast) showWordToast(String(word).toUpperCase());
      },
      setHud({ title, hintText, progressCurrent, progressTotal, speakText } = {}) {
        if (!hudNodes) return;
        if (title !== undefined) hudNodes.titleEl.textContent = title;
        if (hintText !== undefined) hudNodes.hintEl.textContent = hintText;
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
      },
    };

    currentSpeakPrompt = gameEntry.GAME_META.title;
    const mounted = gameEntry.mountGame(stageMount, ctx);
    const welcomeChar = el('div', { className: 'buddy-welcome-char' });
    welcomeChar.innerHTML = buddy.svg('cheer');
    const welcomeSplash = el('div', { className: 'buddy-welcome-flash', 'aria-hidden': 'true' }, welcomeChar);
    stageMount.appendChild(welcomeSplash);
    welcomeTimer = setTimeout(() => {
      welcomeTimer = null;
      welcomeSplash.remove();
    }, 600);
    if (mounted && typeof mounted.unmount === 'function') {
      activeCleanup = mounted.unmount;
    } else if (typeof mounted === 'function') {
      activeCleanup = mounted;
    }
  }

  return {
    start: renderHub,
    launchGame,
  };
}
