import { createStore } from './core/store.js';
import { createAudioEngine } from './core/audio.js';
import { createAppRouter } from './core/router.js';
import { GAMES, SHUFFLE_GAME } from './games/registry.js';

function installCanvasRoundRectPolyfill() {
  if (typeof CanvasRenderingContext2D === 'undefined') return;
  if (typeof CanvasRenderingContext2D.prototype.roundRect === 'function') return;

  CanvasRenderingContext2D.prototype.roundRect = function roundRect(x, y, width, height, radii = 0) {
    let w = width;
    let h = height;
    let rx = x;
    let ry = y;
    if (w < 0) {
      rx += w;
      w = -w;
    }
    if (h < 0) {
      ry += h;
      h = -h;
    }
    const raw = Array.isArray(radii) ? radii[0] : radii;
    const r = Math.max(0, Math.min(Number(raw) || 0, w / 2, h / 2));
    this.moveTo(rx + r, ry);
    this.arcTo(rx + w, ry, rx + w, ry + h, r);
    this.arcTo(rx + w, ry + h, rx, ry + h, r);
    this.arcTo(rx, ry + h, rx, ry, r);
    this.arcTo(rx, ry, rx + w, ry, r);
    this.closePath();
  };
}

function boot() {
  installCanvasRoundRectPolyfill();
  const root = document.getElementById('app');
  if (!root) return;

  const store = createStore();
  const audio = createAudioEngine(store);

  const unlockOnce = () => {
    audio.unlock();
    window.removeEventListener('pointerdown', unlockOnce);
    window.removeEventListener('keydown', unlockOnce);
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('keydown', unlockOnce, { passive: true });

  const router = createAppRouter({
    root,
    store,
    audio,
    games: GAMES,
    shuffleGame: SHUFFLE_GAME,
  });

  router.start();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
