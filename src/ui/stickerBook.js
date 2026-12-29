import { STICKER_SCENES, STICKERS, renderStickerBadgeSvg } from '../core/stickers.js';
import { clamp, el, getOverlayRoot, getStageRect, toStagePointer } from '../core/utils.js';

export function openStickerBookModal({ store, audio }) {
  let activeSceneId = STICKER_SCENES[0].id;

  const backdrop = el('div', {
    className: 'modal-backdrop',
    onClick: (e) => {
      if (e.target === backdrop) backdrop.remove();
    },
  });

  const card = el('div', { className: 'modal-card wide' });
  backdrop.appendChild(card);

  function render() {
    const prevTray = card.querySelector('.sticker-tray');
    const savedTrayScroll = prevTray ? prevTray.scrollTop : 0;

    const state = store.getState();
    const scene = STICKER_SCENES.find((s) => s.id === activeSceneId) || STICKER_SCENES[0];
    const placed = state.placedStickers[scene.id] || [];

    card.innerHTML = '';

    const header = el(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' } },
      el('h2', { style: { margin: 0, fontFamily: 'var(--font-display)' } }, 'Sticker Book'),
      el(
        'div',
        { style: { display: 'flex', gap: '8px', alignItems: 'center' } },
        el(
          'span',
          { className: 'word-chip' },
          `${state.unlockedStickers.length} / ${STICKERS.length} Stickers`
        ),
        el(
          'button',
          {
            className: 'icon-btn',
            'aria-label': 'Close sticker book',
            onClick: () => {
              audio.play('pop');
              backdrop.remove();
            },
          },
          '✕'
        )
      )
    );

    const tabs = el(
      'div',
      { className: 'sticker-scenes-tabs' },
      ...STICKER_SCENES.map((sc) =>
        el(
          'button',
          {
            className: `kid-btn ${sc.id === activeSceneId ? 'purple' : 'white'}`,
            style: { minHeight: '48px', padding: '8px 16px', fontSize: '0.92rem' },
            onClick: () => {
              audio.play('pop');
              activeSceneId = sc.id;
              audio.speak(sc.title);
              render();
            },
          },
          sc.title
        )
      )
    );

    const canvas = el('div', {
      className: 'sticker-canvas',
      style: { background: scene.bg },
    });

    placed.forEach((item) => {
      const sticker = STICKERS.find((s) => s.id === item.stickerId);
      if (!sticker) return;
      const node = el('div', {
        className: 'sticker-placed',
        style: { left: `${item.x}%`, top: `${item.y}%` },
        title: sticker.name,
      });
      node.innerHTML = renderStickerBadgeSvg(sticker);

      node.addEventListener('pointerdown', (ev) => {
        if (ev.button > 0) return;
        ev.preventDefault();
        audio.play('pop');
        try {
          node.setPointerCapture(ev.pointerId);
        } catch {
          // Continue safely if capture is rejected
        }
        const rect = getStageRect(canvas);
        if (!rect.width || !rect.height) return;

        const onMove = (moveEv) => {
          if (moveEv.pointerId !== ev.pointerId) return;
          const pt = toStagePointer(moveEv.clientX, moveEv.clientY);
          const x = clamp(((pt.x - rect.left) / rect.width) * 100, 8, 92);
          const y = clamp(((pt.y - rect.top) / rect.height) * 100, 10, 90);
          node.style.left = `${x}%`;
          node.style.top = `${y}%`;
        };

        const cleanup = () => {
          node.removeEventListener('pointermove', onMove);
          node.removeEventListener('pointerup', onUp);
          node.removeEventListener('pointercancel', onCancel);
          node.removeEventListener('lostpointercapture', onCancel);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onCancel);
        };

        const onUp = (upEv) => {
          if (upEv.pointerId !== ev.pointerId) return;
          cleanup();
          const pt = toStagePointer(upEv.clientX, upEv.clientY);
          const x = clamp(((pt.x - rect.left) / rect.width) * 100, 8, 92);
          const y = clamp(((pt.y - rect.top) / rect.height) * 100, 10, 90);
          store.movePlacedSticker(scene.id, item.uid, Number(x.toFixed(1)), Number(y.toFixed(1)));
        };

        const onCancel = (cancelEv) => {
          if (cancelEv.pointerId !== ev.pointerId) return;
          cleanup();
        };

        node.addEventListener('pointermove', onMove);
        node.addEventListener('pointerup', onUp);
        node.addEventListener('pointercancel', onCancel);
        node.addEventListener('lostpointercapture', onCancel);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onCancel);
      });

      canvas.appendChild(node);
    });

    const hintRow = el(
      'div',
      {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '8px',
          fontSize: '0.86rem',
          fontWeight: '800',
          color: 'var(--ink-soft)',
        },
      },
      el('span', { style: { textAlign: 'left' } }, 'Tap a sticker to place it, then drag it anywhere!'),
      el(
        'button',
        {
          className: 'kid-btn white',
          style: { minHeight: '48px', padding: '8px 16px', fontSize: '0.88rem', flexShrink: 0 },
          onClick: () => {
            audio.play('oops');
            store.clearScene(scene.id);
            render();
          },
        },
        'Clear Scene'
      )
    );

    const tray = el(
      'div',
      { className: 'sticker-tray' },
      ...STICKERS.map((sticker) => {
        const unlocked = state.unlockedStickers.includes(sticker.id);
        const slot = el('button', {
          className: `sticker-slot ${unlocked ? '' : 'locked'}`,
          disabled: !unlocked,
          title: unlocked ? `Add ${sticker.name}` : 'Earn 5 stars to unlock!',
          onClick: () => {
            if (!unlocked) return;
            audio.play('star');
            audio.speak(sticker.name);
            store.addPlacedSticker(
              scene.id,
              sticker.id,
              25 + Math.round(Math.random() * 50),
              25 + Math.round(Math.random() * 50)
            );
            render();
          },
        });
        slot.innerHTML = renderStickerBadgeSvg(sticker);
        return slot;
      })
    );

    const traySide = el('div', { className: 'sticker-tray-side' }, hintRow, tray);
    const workspace = el('div', { className: 'sticker-workspace' }, canvas, traySide);

    card.append(header, tabs, workspace);
    if (savedTrayScroll > 0) {
      tray.scrollTop = savedTrayScroll;
    }
  }

  render();
  (getOverlayRoot() || document.body).appendChild(backdrop);
}
