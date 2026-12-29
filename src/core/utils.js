// Shared DOM, math, confetti, landscape-stage coordinate helpers, and Canvas character helpers

let stageNode = null;
let stageRotated = false;
let overlayNode = null;

export function setStageElement(node, rotated = false) {
  stageNode = node || null;
  stageRotated = Boolean(rotated);
  overlayNode = node || null;
}

export function setStageRotated(rotated) {
  stageRotated = Boolean(rotated);
}

export function isStageRotated() {
  return stageRotated;
}

export function getOverlayRoot() {
  if (overlayNode && overlayNode.isConnected) return overlayNode;
  if (stageNode && stageNode.isConnected) return stageNode;
  return typeof document !== 'undefined' ? document.body : null;
}

export function getStageSize() {
  if (stageNode) {
    return {
      width: Math.max(1, stageNode.clientWidth || window.innerWidth),
      height: Math.max(1, stageNode.clientHeight || window.innerHeight),
    };
  }
  if (typeof window === 'undefined') return { width: 800, height: 450 };
  return stageRotated
    ? { width: window.innerHeight, height: window.innerWidth }
    : { width: window.innerWidth, height: window.innerHeight };
}

export function toStagePointer(clientX, clientY) {
  if (!stageRotated || typeof window === 'undefined') {
    return { x: clientX, y: clientY };
  }
  return {
    x: clientY,
    y: window.innerWidth - clientX,
  };
}

export function getStageRect(node) {
  const r = node.getBoundingClientRect();
  if (!stageRotated || typeof window === 'undefined') {
    return r;
  }
  const W = window.innerWidth;
  return {
    left: r.top,
    right: r.bottom,
    top: W - r.right,
    bottom: W - r.left,
    width: r.height,
    height: r.width,
  };
}

export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const [key, val] of Object.entries(attrs)) {
      if (val === null || val === undefined || val === false) continue;
      if (key === 'className') {
        node.className = val;
      } else if (key === 'style' && typeof val === 'object') {
        for (const [styleKey, styleVal] of Object.entries(val)) {
          if (styleVal === null || styleVal === undefined) continue;
          if (styleKey.startsWith('--')) {
            node.style.setProperty(styleKey, String(styleVal));
          } else {
            node.style[styleKey] = styleVal;
          }
        }
      } else if (key.startsWith('on') && typeof val === 'function') {
        node.addEventListener(key.slice(2).toLowerCase(), val);
      } else if (key === 'dataset' && typeof val === 'object') {
        Object.assign(node.dataset, val);
      } else if (key.startsWith('aria') && key.length > 4 && key[4] !== '-') {
        const attr = `aria-${key.slice(4).toLowerCase()}`;
        node.setAttribute(attr, val === true ? '' : String(val));
      } else {
        node.setAttribute(key, val === true ? '' : String(val));
      }
    }
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.appendChild(typeof child === 'string' || typeof child === 'number'
      ? document.createTextNode(String(child))
      : child);
  }
  return node;
}

const CONFETTI_COLORS = ['#FF6B6B', '#FFD43B', '#20C997', '#29B6FF', '#845EF7', '#FF66B3'];
const activeTransientTimers = new Set();
const activeTransientNodes = new Set();

export function confettiBurst(count = 28) {
  const host = getOverlayRoot();
  if (!host) return;
  const layer = document.createElement('div');
  layer.className = 'confetti-layer';

  const { width, height } = getStageSize();
  const originX = width * 0.5;
  const originY = height * 0.35;

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
    const dist = 90 + Math.random() * 200;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist + 140;
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    piece.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    piece.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    piece.style.setProperty('--rot', `${Math.round(Math.random() * 720 - 360)}deg`);
    layer.appendChild(piece);
  }

  host.appendChild(layer);
  activeTransientNodes.add(layer);
  const tid = setTimeout(() => {
    activeTransientTimers.delete(tid);
    activeTransientNodes.delete(layer);
    layer.remove();
  }, 1500);
  activeTransientTimers.add(tid);
}

let activeToastTimer = null;
let activeToastNode = null;
export function showWordToast(text) {
  const host = getOverlayRoot();
  if (!host || !text) return;
  if (activeToastNode) {
    activeToastNode.remove();
    activeToastNode = null;
  }
  if (activeToastTimer) {
    clearTimeout(activeToastTimer);
    activeTransientTimers.delete(activeToastTimer);
    activeToastTimer = null;
  }

  const toast = document.createElement('div');
  toast.className = 'word-toast';
  toast.textContent = text;
  host.appendChild(toast);
  activeToastNode = toast;
  activeToastTimer = setTimeout(() => {
    activeTransientTimers.delete(activeToastTimer);
    toast.remove();
    if (activeToastNode === toast) activeToastNode = null;
    activeToastTimer = null;
  }, 1850);
  activeTransientTimers.add(activeToastTimer);
}

export function clearTransientEffects() {
  activeTransientTimers.forEach((tid) => clearTimeout(tid));
  activeTransientTimers.clear();
  activeTransientNodes.forEach((node) => node.remove());
  activeTransientNodes.clear();
  if (activeToastNode) {
    activeToastNode.remove();
    activeToastNode = null;
  }
  activeToastTimer = null;
}

// Draws any of the 5 Playlearning buddies directly on a 2D Canvas
export function drawBuddyCanvas(c, characterId, x, y, r, mood = 'happy') {
  c.save();
  c.translate(x, y);

  if (characterId === 'poko') {
    // Panda Chef
    c.fillStyle = '#2B2D42';
    c.beginPath();
    c.arc(-r * 0.65, -r * 0.7, r * 0.32, 0, Math.PI * 2);
    c.arc(r * 0.65, -r * 0.7, r * 0.32, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#FFFFFF';
    c.strokeStyle = '#20C997';
    c.lineWidth = Math.max(2, r * 0.08);
    c.beginPath();
    c.arc(0, 0, r * 0.88, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.fillStyle = '#2B2D42';
    c.beginPath();
    c.ellipse(-r * 0.34, -r * 0.12, r * 0.24, r * 0.28, -0.25, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.ellipse(r * 0.34, -r * 0.12, r * 0.24, r * 0.28, 0.25, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#FFFFFF';
    c.beginPath();
    c.arc(-r * 0.34, -r * 0.12, r * 0.1, 0, Math.PI * 2);
    c.arc(r * 0.34, -r * 0.12, r * 0.1, 0, Math.PI * 2);
    c.fill();
  } else if (characterId === 'pip') {
    // Chick Builder
    c.fillStyle = '#FFD43B';
    c.strokeStyle = '#F59F00';
    c.lineWidth = Math.max(2, r * 0.08);
    c.beginPath();
    c.arc(0, 0, r * 0.88, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.fillStyle = '#2D2246';
    c.beginPath();
    c.arc(-r * 0.32, -r * 0.14, r * 0.12, 0, Math.PI * 2);
    c.arc(r * 0.32, -r * 0.14, r * 0.12, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#FF6B00';
    c.beginPath();
    c.moveTo(-r * 0.18, r * 0.08);
    c.lineTo(r * 0.18, r * 0.08);
    c.lineTo(0, r * 0.32);
    c.closePath();
    c.fill();
  } else if (characterId === 'bibi') {
    // Mini Bot
    c.strokeStyle = '#29B6FF';
    c.lineWidth = Math.max(2, r * 0.1);
    c.beginPath();
    c.moveTo(0, -r * 0.8);
    c.lineTo(0, -r * 1.08);
    c.stroke();
    c.fillStyle = '#FF6B6B';
    c.beginPath();
    c.arc(0, -r * 1.12, r * 0.15, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#54C8FF';
    c.strokeStyle = '#0E8FD6';
    c.lineWidth = Math.max(2, r * 0.08);
    c.beginPath();
    c.roundRect(-r * 0.82, -r * 0.78, r * 1.64, r * 1.56, r * 0.45);
    c.fill();
    c.stroke();

    c.fillStyle = '#1D2B53';
    c.beginPath();
    c.roundRect(-r * 0.62, -r * 0.46, r * 1.24, r * 0.78, r * 0.25);
    c.fill();

    c.fillStyle = '#72EFDD';
    c.beginPath();
    c.arc(-r * 0.28, -r * 0.1, r * 0.12, 0, Math.PI * 2);
    c.arc(r * 0.28, -r * 0.1, r * 0.12, 0, Math.PI * 2);
    c.fill();
  } else if (characterId === 'nori') {
    // Kitty
    c.fillStyle = '#FF85B3';
    c.beginPath();
    c.moveTo(-r * 0.7, -r * 0.35);
    c.lineTo(-r * 0.68, -r * 1.02);
    c.lineTo(-r * 0.16, -r * 0.68);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(r * 0.7, -r * 0.35);
    c.lineTo(r * 0.68, -r * 1.02);
    c.lineTo(r * 0.16, -r * 0.68);
    c.closePath();
    c.fill();

    c.fillStyle = '#FFA6C9';
    c.strokeStyle = '#F06595';
    c.lineWidth = Math.max(2, r * 0.08);
    c.beginPath();
    c.arc(0, 0, r * 0.86, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.fillStyle = '#2D2246';
    c.beginPath();
    c.arc(-r * 0.3, -r * 0.12, r * 0.11, 0, Math.PI * 2);
    c.arc(r * 0.3, -r * 0.12, r * 0.11, 0, Math.PI * 2);
    c.fill();
  } else {
    // Default Momo Cow Buddy
    c.fillStyle = '#B894FF';
    c.beginPath();
    c.ellipse(-r * 0.76, -r * 0.28, r * 0.3, r * 0.2, -0.35, 0, Math.PI * 2);
    c.ellipse(r * 0.76, -r * 0.28, r * 0.3, r * 0.2, 0.35, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#FFFFFF';
    c.strokeStyle = '#9C6BFF';
    c.lineWidth = Math.max(2, r * 0.08);
    c.beginPath();
    c.arc(0, 0, r * 0.88, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.fillStyle = '#9C6BFF';
    c.beginPath();
    c.arc(-r * 0.42, -r * 0.46, r * 0.24, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#FFD6E7';
    c.beginPath();
    c.ellipse(0, r * 0.28, r * 0.48, r * 0.3, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#2D2246';
    c.beginPath();
    c.arc(-r * 0.32, -r * 0.14, r * 0.11, 0, Math.PI * 2);
    c.arc(r * 0.32, -r * 0.14, r * 0.11, 0, Math.PI * 2);
    c.fill();
  }

  // Cheer smile overlay for non-beak characters
  if (characterId !== 'pip' && characterId !== 'bibi') {
    c.strokeStyle = '#2D2246';
    c.lineWidth = Math.max(2, r * 0.07);
    c.lineCap = 'round';
    c.beginPath();
    if (mood === 'cheer' || mood === 'excited') {
      c.arc(0, r * 0.28, r * 0.24, 0.15, Math.PI - 0.15);
    } else {
      c.arc(0, r * 0.26, r * 0.18, 0.2, Math.PI - 0.2);
    }
    c.stroke();
  }

  c.restore();
}
