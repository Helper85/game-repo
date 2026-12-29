import { el } from '../core/utils.js';

export function openParentGateModal({ store, audio, onReset }) {
  let unlocked = false;
  let confirmReset = false;

  const backdrop = el('div', {
    className: 'modal-backdrop',
    onClick: (e) => {
      if (e.target === backdrop) backdrop.remove();
    },
  });

  const card = el('div', { className: 'modal-card wide' });
  backdrop.appendChild(card);

  function renderGate() {
    card.innerHTML = '';
    const fill = el('div', { className: 'hold-gate-fill' });
    const holdBtn = el(
      'button',
      {
        className: 'kid-btn purple hold-gate-btn',
      },
      fill,
      el('span', { style: { position: 'relative', zIndex: 1 } }, 'Hold for 1.5s (Parents Only)')
    );

    let timer = null;
    let startAt = 0;
    let holdingPointerId = null;

    function cancelHold(pointerId = null) {
      if (pointerId !== null && holdingPointerId !== null && pointerId !== holdingPointerId) {
        return;
      }
      holdingPointerId = null;
      if (timer) {
        cancelAnimationFrame(timer);
        timer = null;
      }
      fill.style.width = '0%';
    }

    function tickHold() {
      if (holdingPointerId === null) return;
      const elapsed = performance.now() - startAt;
      const pct = Math.min(100, (elapsed / 1500) * 100);
      fill.style.width = `${pct}%`;
      if (pct >= 100) {
        cancelHold();
        unlocked = true;
        audio.play('success');
        renderDashboard();
        return;
      }
      timer = requestAnimationFrame(tickHold);
    }

    holdBtn.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      e.preventDefault();
      if (holdingPointerId !== null) {
        // Require a clean single continuous hold; multi-touch cancels instead of leaving orphan RAF loops.
        cancelHold();
        return;
      }
      holdingPointerId = e.pointerId;
      try {
        holdBtn.setPointerCapture(e.pointerId);
      } catch {
        // Safe to continue without pointer capture
      }
      startAt = performance.now();
      timer = requestAnimationFrame(tickHold);
    });
    holdBtn.addEventListener('pointerup', (e) => cancelHold(e.pointerId));
    holdBtn.addEventListener('pointerleave', (e) => cancelHold(e.pointerId));
    holdBtn.addEventListener('pointercancel', (e) => cancelHold(e.pointerId));
    holdBtn.addEventListener('lostpointercapture', (e) => cancelHold(e.pointerId));

    card.append(
      el('h2', { style: { marginTop: 0, fontFamily: 'var(--font-display)' } }, 'Parent Center'),
      el(
        'p',
        { style: { color: 'var(--ink-soft)', fontWeight: 700 } },
        'Press and hold the button below for 1.5 seconds to view learning progress and settings.'
      ),
      holdBtn,
      el(
        'div',
        { style: { marginTop: '12px' } },
        el(
          'button',
          {
            className: 'kid-btn white',
            onClick: () => backdrop.remove(),
          },
          'Back to Kids Zone'
        )
      )
    );
  }

  function renderDashboard() {
    const state = store.getState();
    const totalPlays = Object.values(state.gameStats).reduce((sum, g) => sum + (g.plays || 0), 0);

    card.innerHTML = '';

    const header = el(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      el('h2', { style: { margin: 0, fontFamily: 'var(--font-display)' } }, 'Parent Progress Center'),
      el(
        'button',
        {
          className: 'icon-btn',
          onClick: () => backdrop.remove(),
        },
        '✕'
      )
    );

    const stats = el(
      'div',
      { className: 'stats-grid' },
      el('div', { className: 'stat-box' }, el('strong', {}, state.totalStarsEarned), el('span', {}, 'Total Stars')),
      el('div', { className: 'stat-box' }, el('strong', {}, totalPlays), el('span', {}, 'Rounds Played')),
      el('div', { className: 'stat-box' }, el('strong', {}, state.unlockedStickers.length), el('span', {}, 'Stickers')),
      el('div', { className: 'stat-box' }, el('strong', {}, state.learnedWords.length), el('span', {}, 'English Words'))
    );

    const controls = el(
      'div',
      { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', margin: '14px 0' } },
      el(
        'button',
        {
          className: `kid-btn ${state.soundEnabled ? 'mint' : 'white'}`,
          onClick: () => {
            store.toggleSound();
            audio.play('pop');
            renderDashboard();
          },
        },
        `Sound FX: ${state.soundEnabled ? 'ON' : 'OFF'}`
      ),
      el(
        'button',
        {
          className: `kid-btn ${state.voiceEnabled ? 'mint' : 'white'}`,
          onClick: () => {
            store.toggleVoice();
            audio.play('pop');
            renderDashboard();
          },
        },
        `English Voice: ${state.voiceEnabled ? 'ON' : 'OFF'}`
      ),
      el(
        'button',
        {
          className: `kid-btn ${state.bgmEnabled ? 'mint' : 'white'}`,
          onClick: () => {
            store.toggleBgm();
            audio.play('pop');
            renderDashboard();
          },
        },
        `Music (BGM): ${state.bgmEnabled ? 'ON' : 'OFF'}`
      )
    );

    const wordsSection = el(
      'div',
      { style: { textAlign: 'left', marginTop: '12px' } },
      el('strong', { style: { fontFamily: 'var(--font-display)' } }, 'English Words Practiced:'),
      state.learnedWords.length === 0
        ? el('p', { style: { color: 'var(--ink-soft)', margin: '6px 0' } }, 'Play any mini-game to start collecting words!')
        : el(
            'div',
            { className: 'word-chip-row', style: { justifyContent: 'flex-start' } },
            ...state.learnedWords.slice(-24).map((item) => el('span', { className: 'word-chip' }, item.word))
          )
    );

    const resetArea = el(
      'div',
      { style: { marginTop: '16px', paddingTop: '12px', borderTop: '2px solid #F1F3F5' } },
      confirmReset
        ? el(
            'div',
            { style: { display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' } },
            el(
              'button',
              {
                className: 'kid-btn coral',
                onClick: () => {
                  store.resetAll();
                  backdrop.remove();
                  if (onReset) onReset();
                },
              },
              'Yes, Reset All Progress'
            ),
            el(
              'button',
              {
                className: 'kid-btn white',
                onClick: () => {
                  confirmReset = false;
                  renderDashboard();
                },
              },
              'Cancel'
            )
          )
        : el(
            'button',
            {
              className: 'kid-btn white',
              onClick: () => {
                confirmReset = true;
                renderDashboard();
              },
            },
            'Reset Child Progress'
          )
    );

    card.append(header, stats, controls, wordsSection, resetArea);
  }

  if (unlocked) {
    renderDashboard();
  } else {
    renderGate();
  }

  document.body.appendChild(backdrop);
}
