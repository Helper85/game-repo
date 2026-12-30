const iconSvg = `<svg viewBox="0 0 180 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#4FE6FB"/><stop offset="1" stop-color="#B9F9FF"/></linearGradient><linearGradient id="hay" x2="0" y2="1"><stop stop-color="#FFD85A"/><stop offset="1" stop-color="#F2B830"/></linearGradient></defs><rect width="180" height="120" rx="15" fill="url(#sky)"/><rect x="16" y="24" width="22" height="22" rx="4" fill="#FBE06E" stroke="#E5B031" stroke-width="1.5"/><rect x="142" y="18" width="24" height="24" rx="4" fill="#FBE06E" stroke="#E5B031" stroke-width="1.5"/><path d="M18 86v-15m12 15V71m12 15V71m96 15V71m12 15V71m12 15V71" stroke="#7A4528" stroke-width="4" stroke-linecap="round"/><path d="M12 76h36M12 82h36M132 76h36M132 82h36" stroke="#9D5D38" stroke-width="3"/><rect x="0" y="84" width="180" height="36" fill="url(#hay)"/><path d="M12 94h28M56 105h44M116 93h36M26 112h30M130 110h34" stroke="#E29A1E" stroke-width="2.5" stroke-linecap="round"/><g stroke="#7B4D55" stroke-width="1.5"><path d="M68 57q-8-10-8 1t8 3" fill="#FFA4BC"/><path d="M68 53q-7-10-8 1t8 3" fill="#FFD8E2"/><ellipse cx="68" cy="64" rx="12" ry="10" fill="#FF9FBA"/><ellipse cx="63" cy="62" rx="1.5" ry="2" fill="#342B45"/><ellipse cx="72" cy="62" rx="1.5" ry="2" fill="#342B45"/><ellipse cx="94" cy="49" rx="15" ry="12" fill="#FFF"/><path d="M82 45q4-9 8-1t8-4q8 0 9 8l-6 4q-4-8-9 0l-10-2z" fill="#3E3541"/><ellipse cx="116" cy="64" rx="11" ry="9" fill="#FFF2C0"/><circle cx="108" cy="56" r="6" fill="#FFF2C0"/><path d="M112 57l7 2-7 3z" fill="#FF9844"/></g></svg>`;

export const GAME_META = {
  id: 'animal-stack',
  title: 'Animal Stack',
  subtitle: 'Balance & Build High',
  badge: 'PHYSICS',
  color: '#FF922B',
  accent: '#FFF4E6',
  shade: '#FFD8A8',
  iconSvg,
};

const ANIMALS = [
  { name: 'Rabbit', sfx: 'pop', body: '#FF9EB5', light: '#FFD5DF', ear: '#F57798', kind: 'rabbit' },
  { name: 'Horse', sfx: 'neigh', body: '#B87545', light: '#E6B17A', mane: '#59382F', kind: 'horse' },
  { name: 'Cow', sfx: 'moo', body: '#F7F5EF', light: '#F7C9B5', kind: 'cow' },
  { name: 'Pig', sfx: 'oink', body: '#F48DA6', light: '#FFC0CE', kind: 'pig' },
  { name: 'Sheep', sfx: 'baa', body: '#FFF8E9', light: '#D6C5A7', kind: 'sheep' },
  { name: 'Duck', sfx: 'quack', body: '#FFD34E', light: '#FFF0A6', kind: 'duck' },
  { name: 'Lion', sfx: 'roar', body: '#F5B52F', light: '#FFE093', mane: '#D97726', kind: 'lion' },
];
const GOAL = 5;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function roundedRect(c, x, y, w, h, r) {
  const cw = Math.max(0, w);
  const ch = Math.max(0, h);
  if (cw <= 0 || ch <= 0) return;
  const radius = Math.max(0, Math.min(r, cw / 2, ch / 2));
  c.beginPath();
  if (typeof c.roundRect === 'function') c.roundRect(x, y, cw, ch, radius);
  else {
    c.moveTo(x + radius, y); c.arcTo(x + cw, y, x + cw, y + ch, radius);
    c.arcTo(x + cw, y + ch, x, y + ch, radius); c.arcTo(x, y + ch, x, y, radius);
    c.arcTo(x, y, x + cw, y, radius);
  }
  c.closePath();
}

function drawHayBlock(c, x, y, s, rot = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.fillStyle = '#E5AC2A';
  roundedRect(c, -s / 2, -s / 2, s, s, 8);
  c.fill();
  c.fillStyle = '#FBE26F';
  roundedRect(c, -s / 2 + 2, -s / 2 + 2, s - 4, s - 5, 6);
  c.fill();
  c.strokeStyle = '#D9931A';
  c.lineWidth = 2;
  c.lineCap = 'round';
  for (let i = -1; i <= 1; i += 1) {
    c.beginPath();
    c.moveTo(-s * 0.25 + i * 5, i * 8);
    c.lineTo(s * 0.25 + i * 4, i * 8 + 4);
    c.stroke();
  }
  c.restore();
}

function drawAnimal(c, animal, x, y, w, h, tilt = 0, squash = 1, blink = false) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.scale(1 / squash, squash);
  const sx = -w / 2;
  const top = -h;
  c.lineJoin = 'round';
  c.lineCap = 'round';

  if (animal.kind === 'rabbit') {
    c.fillStyle = animal.ear;
    roundedRect(c, -w * .32, top - h * .43, w * .2, h * .78, 10); c.fill();
    roundedRect(c, w * .08, top - h * .5, w * .2, h * .85, 10); c.fill();
    c.fillStyle = '#FFD5DF';
    roundedRect(c, -w * .27, top - h * .39, w * .1, h * .64, 6); c.fill();
    roundedRect(c, w * .13, top - h * .45, w * .1, h * .71, 6); c.fill();
  }
  if (animal.kind === 'horse') {
    c.fillStyle = animal.mane;
    c.beginPath(); c.moveTo(-w * .3, top + 4); c.lineTo(-w * .18, top - h * .24); c.lineTo(-w * .02, top + 3); c.lineTo(w * .12, top - h * .2); c.lineTo(w * .3, top + 4); c.fill();
  }
  if (animal.kind === 'lion') {
    c.fillStyle = animal.mane;
    c.beginPath(); c.ellipse(0, top + h * .54, w * .53, h * .58, 0, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      c.beginPath(); c.arc(Math.cos(a) * w * .48, top + h * .54 + Math.sin(a) * h * .5, w * .12, 0, Math.PI * 2); c.fill();
    }
  }
  if (animal.kind === 'sheep') {
    c.fillStyle = animal.body;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + i * Math.PI / 6;
      c.beginPath(); c.arc(Math.cos(a) * w * .35, top + h * .42 + Math.sin(a) * h * .27, h * .2, 0, Math.PI * 2); c.fill();
    }
  }

  const bodyX = animal.kind === 'lion' ? -w * .34 : sx;
  const bodyW = animal.kind === 'lion' ? w * .68 : w;
  c.fillStyle = animal.body;
  roundedRect(c, bodyX, top + h * .28, bodyW, h * .72, animal.kind === 'sheep' ? 12 : 13); c.fill();
  if (animal.kind === 'cow') {
    c.fillStyle = '#353744';
    c.beginPath(); c.ellipse(-w * .23, top + h * .53, w * .13, h * .17, -.5, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(w * .24, top + h * .74, w * .1, h * .12, .4, 0, Math.PI * 2); c.fill();
  }
  if (animal.kind === 'duck') {
    c.fillStyle = '#FF9E42'; c.beginPath(); c.moveTo(w * .28, top + h * .48); c.lineTo(w * .52, top + h * .55); c.lineTo(w * .28, top + h * .62); c.closePath(); c.fill();
  }
  if (animal.kind === 'pig') {
    c.fillStyle = animal.light; c.beginPath(); c.ellipse(w * .12, top + h * .65, w * .2, h * .13, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#C65A73'; c.beginPath(); c.ellipse(w * .05, top + h * .65, 2.2, 3, 0, 0, Math.PI * 2); c.ellipse(w * .19, top + h * .65, 2.2, 3, 0, 0, Math.PI * 2); c.fill();
  }
  if (animal.kind === 'horse') {
    c.fillStyle = animal.mane; c.beginPath(); c.moveTo(w * .3, top + h * .4); c.quadraticCurveTo(w * .58, top + h * .65, w * .42, top + h * .85); c.lineTo(w * .3, top + h * .7); c.fill();
  }
  if (animal.kind === 'rabbit') {
    c.fillStyle = '#FFF'; c.beginPath(); c.arc(-w * .33, top + h * .85, h * .12, 0, Math.PI * 2); c.fill();
  }

  c.fillStyle = animal.light;
  roundedRect(c, -w * .3, top + h * .77, w * .6, h * .2, 8); c.fill();
  c.fillStyle = animal.kind === 'horse' ? '#F8ECE0' : '#352D3B';
  if (blink) c.fillRect(-w * .23, top + h * .47, 5, 1.6);
  else { c.beginPath(); c.ellipse(-w * .23, top + h * .48, 2.6, 3.5, 0, 0, Math.PI * 2); c.fill(); }
  if (animal.kind !== 'duck') {
    c.beginPath(); c.ellipse(w * .16, top + h * .48, 2.6, 3.5, 0, 0, Math.PI * 2); c.fill();
  }
  c.strokeStyle = '#864D54'; c.lineWidth = 1.5;
  c.beginPath(); c.arc(-w * .02, top + h * .61, 4, .15, Math.PI - .15); c.stroke();
  c.restore();
}

export function mountGame(container, ctx) {
  const { getStageRect, toStagePointer } = ctx.utils;
  const canvas = document.createElement('canvas');
  const root = document.createElement('div');
  root.style.cssText = 'position:relative;flex:1;min-height:0;width:100%;overflow:hidden;touch-action:none;background:#4EE5FA;';
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;';
  canvas.setAttribute('aria-label', 'Animal Stack game. Drag to move, then drop the animal.');
  root.appendChild(canvas);

  // Big glossy circular arcade buttons sitting ON TOP of the golden haystack (matching video 01:00)
  const controls = document.createElement('div');
  controls.style.cssText = 'position:absolute;left:0;right:0;bottom:max(10px, env(safe-area-inset-bottom));display:flex;justify-content:center;align-items:center;gap:clamp(14px,4vw,26px);padding:0 16px;pointer-events:none;';
  const circleBtn = (label, size, bg, shade, action, aria) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.setAttribute('aria-label', aria);
    b.style.cssText = `pointer-events:auto;width:${size}px;height:${size}px;min-width:52px;min-height:52px;border-radius:50%;border:4px solid rgba(255,255,255,0.8);background:${bg};box-shadow:0 6px 0 ${shade},0 10px 18px rgba(70,40,0,0.28);color:#fff;font:900 ${Math.round(size * 0.4)}px system-ui;display:grid;place-items:center;touch-action:manipulation;cursor:pointer;`;
    b.addEventListener('pointerdown', (e) => e.stopPropagation());
    b.addEventListener('click', action);
    controls.appendChild(b);
    return b;
  };
  circleBtn('◀', 58, 'linear-gradient(180deg, #FF7EC3, #F04299)', '#B6226D', () => move(-1), 'Move left');
  circleBtn('▼', 72, 'linear-gradient(180deg, #3BE382, #18B458)', '#0E7B3B', drop, 'Drop animal');
  circleBtn('▶', 58, 'linear-gradient(180deg, #FFE066, #F5A623)', '#BA7200', () => move(1), 'Move right');

  root.appendChild(controls);
  container.appendChild(root);

  const c = canvas.getContext('2d');
  let width = 1, height = 1, dpr = 1, raf = 0, frame = 0, camera = 0, targetCamera = 0;
  let score = 0, activeIndex = 0, active = null, falling = false, settled = [], particles = [], done = false, disposed = false;
  let pointerDown = false, lastSpeak = '', lastTime = 0, spawnTimer = 0;
  let prevWidth = 0, prevFloor = 0;
  const listeners = [];
  const on = (target, name, fn, opts) => { target.addEventListener(name, fn, opts); listeners.push(() => target.removeEventListener(name, fn, opts)); };
  const rect = () => getStageRect(canvas);
  const animalSize = (a) => ({ w: a.kind === 'lion' ? 76 : 70, h: a.kind === 'rabbit' ? 60 : a.kind === 'horse' ? 54 : 48 });
  const visualTopOffset = (a, sz) => (a.kind === 'rabbit' ? sz.h * 1.5 : a.kind === 'horse' ? sz.h * 1.24 : a.kind === 'lion' ? sz.h * 1.08 : sz.h);
  const worldFloor = () => Math.max(120, height * 0.72);
  const hudSafeBottom = () => 52;

  const spawn = () => {
    if (done || disposed) return;
    activeIndex = score % ANIMALS.length;
    const animal = ANIMALS[activeIndex], size = animalSize(animal);
    const floor = worldFloor();
    const stackScreenTop = settled.length ? settled[settled.length - 1].y - settled[settled.length - 1].h + camera : floor;
    const minScreenY = hudSafeBottom() + visualTopOffset(animal, size);
    const maxScreenY = Math.max(minScreenY, stackScreenTop - 36);
    const hoverScreenY = clamp(maxScreenY - 10, minScreenY, maxScreenY);
    active = { animal, x: width / 2, y: hoverScreenY - camera, vy: 0, w: size.w, h: size.h, tilt: 0, bounce: 0 };
    falling = false;
    ctx.setHud({ title: 'Animal Stack', hintText: `Stack ${GOAL}!`, progressCurrent: score, progressTotal: GOAL, speakText: `${animal.name}! Stack ${GOAL} animals!` });
    if (lastSpeak !== `${score}:${animal.name}`) {
      lastSpeak = `${score}:${animal.name}`;
      ctx.audio.speak(`${animal.name}!`);
      ctx.learnWord(animal.name.toLowerCase());
    }
  };

  const makePuff = (x, y, color = '#FFF2B2', n = 12) => {
    for (let i = 0; i < n; i++) particles.push({ x, y, vx: (Math.random() - .5) * 170, vy: -35 - Math.random() * 130, life: .5 + Math.random() * .35, max: .85, r: 2 + Math.random() * 4, color, star: i % 3 === 0 });
  };

  function move(dir) { if (active && !falling && !done) { active.x = clamp(active.x + dir * width * .09, active.w / 2 + 12, width - active.w / 2 - 12); ctx.audio.play('pop'); } }
  function drop() { if (active && !falling && !done) { falling = true; active.vy = 85; ctx.audio.play('jump'); } }

  function placeFromPointer(e) {
    if (!active || falling || done) return;
    const r = rect();
    const pt = toStagePointer(e.clientX, e.clientY);
    active.x = clamp(pt.x - r.left, active.w / 2 + 12, width - active.w / 2 - 12);
  }

  on(canvas, 'pointerdown', (e) => {
    if (e.target.closest && e.target.closest('button')) return;
    pointerDown = true;
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    placeFromPointer(e);
  });
  on(canvas, 'pointermove', (e) => { if (pointerDown) placeFromPointer(e); });
  on(canvas, 'pointerup', () => { pointerDown = false; });
  on(canvas, 'pointercancel', () => { pointerDown = false; });
  on(window, 'pointerup', () => { pointerDown = false; });
  on(window, 'pointercancel', () => { pointerDown = false; });
  on(window, 'keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.code === 'Space') {
      e.preventDefault();
      if (e.key === 'ArrowLeft') move(-1);
      else if (e.key === 'ArrowRight') move(1);
      else drop();
    }
  });

  function resize() {
    const r = rect();
    if (!r.width || !r.height) return;
    const oldW = prevWidth || r.width;
    const oldFloor = prevFloor || Math.max(120, r.height * 0.71);
    width = r.width;
    height = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    const newFloor = worldFloor();
    if (prevWidth && prevFloor && (oldW !== width || oldFloor !== newFloor)) {
      const dy = newFloor - oldFloor;
      settled.forEach((item) => {
        const offset = item.x - oldW / 2;
        item.x = clamp(width / 2 + offset, width * .2, width * .8);
        item.y += dy;
      });
      if (active) {
        const offset = active.x - oldW / 2;
        active.x = clamp(width / 2 + offset, active.w / 2 + 12, width - active.w / 2 - 12);
        if (falling) active.y += dy;
      }
    }
    prevWidth = width;
    prevFloor = newFloor;
  }

  const observer = new ResizeObserver(resize);
  observer.observe(root);
  resize();

  function landOrMiss() {
    const animal = active;
    let surfaceY = worldFloor(), support = { x: width / 2, w: width * .62 };
    for (let i = settled.length - 1; i >= 0; i--) {
      const item = settled[i];
      const top = item.y - item.h;
      if (animal.y >= top - 2 && animal.y <= item.y + 12) {
        surfaceY = top; support = item; break;
      }
    }
    const overlap = Math.max(0, Math.min(animal.x + animal.w / 2, support.x + support.w / 2) - Math.max(animal.x - animal.w / 2, support.x - support.w / 2));
    if (overlap < animal.w * .55) {
      ctx.audio.play('oops');
      ctx.audio.speak('Whoa! Try again!');
      makePuff(animal.x, worldFloor(), '#FFD1D1', 16);
      active = null;
      clearTimeout(spawnTimer);
      spawnTimer = setTimeout(() => { if (!done && !disposed) spawn(); }, 600);
      return;
    }
    const overhang = (animal.x - support.x) / Math.max(1, support.w / 2);
    animal.y = surfaceY - 1;
    animal.vy = 0;
    animal.tilt = clamp(overhang * .2, -.18, .18);
    animal.bounce = 1;
    settled.push({ x: animal.x, y: animal.y, w: animal.w, h: animal.h, animal: animal.animal, tilt: animal.tilt, bounce: 1 });
    score += 1;
    ctx.audio.play(animal.animal.sfx);
    ctx.audio.play('boing');
    makePuff(animal.x, surfaceY, '#FFF2B2', 15);
    if (score >= GOAL) { finish(); return; }
    active = null;
    clearTimeout(spawnTimer);
    spawnTimer = setTimeout(() => { if (!done && !disposed) spawn(); }, 380);
  }

  function finish() {
    if (done || disposed) return;
    done = true;
    active = null;
    falling = false;
    clearTimeout(spawnTimer);
    ctx.setHud({ title: 'Animal Stack', hintText: 'Awesome stack!', progressCurrent: GOAL, progressTotal: GOAL });
    for (let i = 0; i < 6; i++) {
      const x = width * (.12 + Math.random() * .76), y = 50 + Math.random() * height * .45;
      makePuff(x, y, ['#FF6B6B', '#FFD43B', '#20C997', '#845EF7'][i % 4], 18);
    }
    ctx.completeRound({ stars: 3, score: 500 + score * 100, words: settled.map((item) => item.animal.name.toLowerCase()), summary: 'Five farm friends found their balance!' });
  }

  function draw() {
    frame += 1;
    const dt = Math.min(.04, (performance.now() - (lastTime || performance.now())) / 1000);
    lastTime = performance.now();

    const floor = worldFloor();
    const topStackY = settled.length ? settled[settled.length - 1].y - settled[settled.length - 1].h : floor;
    const desiredTop = clamp(height * 0.56, 186, 320);
    targetCamera = settled.length ? Math.max(0, desiredTop - topStackY) : 0;
    camera += (targetCamera - camera) * .08;

    // Bright Lingokids Cyan Sky
    const sky = c.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#4EE6FB');
    sky.addColorStop(0.7, '#A7F6FF');
    sky.addColorStop(1, '#E2FCFF');
    c.fillStyle = sky;
    c.fillRect(0, 0, width, height);

    // Floating square golden hay blocks in sky (01:00 in video)
    drawHayBlock(c, width * 0.16, height * 0.31 + Math.sin(frame * 0.03) * 5, 42, 0.04);
    drawHayBlock(c, width * 0.84, height * 0.25 + Math.cos(frame * 0.025) * 5, 46, -0.05);

    const hayY = floor + camera;

    // Brown wooden farm fences along top of haystack
    c.fillStyle = '#7A4528';
    for (let side of [-1, 1]) {
      const startX = side < 0 ? width * 0.08 : width * 0.66;
      const fw = width * 0.26;
      c.fillRect(startX, hayY - 22, fw, 6);
      c.fillRect(startX, hayY - 11, fw, 6);
      for (let k = 0; k < 4; k += 1) {
        const px = startX + (k + 0.3) * (fw / 4);
        roundedRect(c, px, hayY - 30, 11, 34, 4);
        c.fill();
      }
    }

    // Tall Golden Haystack Platform covering bottom foreground
    const hayH = Math.max(0, height - hayY + 60);
    if (hayH > 0) {
      c.fillStyle = '#E5A322';
      roundedRect(c, -10, hayY - 2, width + 20, hayH, 18);
      c.fill();
      const hayGrad = c.createLinearGradient(0, hayY, 0, Math.max(height, hayY + 1));
      hayGrad.addColorStop(0, '#FBE26F');
      hayGrad.addColorStop(1, '#F3BC36');
      c.fillStyle = hayGrad;
      roundedRect(c, -10, hayY + 2, width + 20, Math.max(0, hayH - 4), 16);
      c.fill();
    }
    c.strokeStyle = 'rgba(205, 134, 18, 0.48)';
    c.lineWidth = 3;
    c.lineCap = 'round';
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 9; col += 1) {
        const hx = ((col + (row % 2) * 0.5) / 9) * width;
        const hy = hayY + 18 + row * 24;
        if (hy < height) {
          c.beginPath();
          c.moveTo(hx - 10, hy);
          c.lineTo(hx + 12, hy + ((col + row) % 2 ? 4 : -4));
          c.stroke();
        }
      }
    }

    // Stacked Animals
    settled.forEach((item, i) => {
      const screenY = item.y + camera;
      item.bounce = Math.max(0, item.bounce - dt * 2.8);
      const squash = 1 - Math.sin(item.bounce * Math.PI) * .12;
      drawAnimal(c, item.animal, item.x, screenY, item.w, item.h, item.tilt, squash, frame % (180 + i * 9) < 5);
    });

    if (active && !done) {
      if (falling) {
        active.vy += 1050 * dt;
        active.y += active.vy * dt;
        const topStack = settled.length ? settled[settled.length - 1].y - settled[settled.length - 1].h : floor;
        if (active.y >= topStack) { active.y = topStack; landOrMiss(); }
      } else {
        const minScreenY = hudSafeBottom() + visualTopOffset(active.animal, active);
        const stackScreenTop = settled.length ? settled[settled.length - 1].y - settled[settled.length - 1].h + camera : floor;
        const maxScreenY = Math.max(minScreenY, stackScreenTop - 36);
        const hoverScreenY = clamp(maxScreenY - 10, minScreenY, maxScreenY);
        active.y = hoverScreenY - camera;
      }
      if (active) {
        c.setLineDash([5, 6]);
        c.strokeStyle = 'rgba(255,255,255,.78)';
        c.lineWidth = 2.5;
        c.beginPath();
        c.moveTo(active.x, active.y + camera + 4);
        c.lineTo(active.x, hayY - 4);
        c.stroke();
        c.setLineDash([]);
        drawAnimal(c, active.animal, active.x, active.y + camera, active.w, active.h, Math.sin(frame * .06) * .025, 1, frame % 150 < 5);
      }
    }

    particles = particles.filter((p) => p.life > 0);
    particles.forEach((p) => {
      p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 210 * dt;
      c.globalAlpha = Math.max(0, p.life / p.max);
      c.fillStyle = p.color;
      if (p.star) { c.font = `${p.r * 3}px system-ui`; c.fillText('✦', p.x, p.y); }
      else { c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill(); }
    });
    c.globalAlpha = 1;

    // Top centered Lingokids-style compact side-by-side white score oval + coral English word pill
    c.save();
    c.shadowColor = 'rgba(24, 98, 128, 0.25)';
    c.shadowBlur = 10;
    c.shadowOffsetY = 3;
    const scoreW = Math.min(74, Math.max(60, width * 0.11));
    const pillW = Math.min(144, Math.max(96, width * 0.27));
    const hudGap = 8;
    const hudStartX = (width - (scoreW + hudGap + pillW)) / 2;
    const scoreCenterX = hudStartX + scoreW / 2;
    const wordCenterX = hudStartX + scoreW + hudGap + pillW / 2;
    c.fillStyle = '#FFFFFF';
    roundedRect(c, hudStartX, 10, scoreW, 34, 17);
    c.fill();
    c.fillStyle = '#FF6B6B';
    roundedRect(c, hudStartX + scoreW + hudGap, 10, pillW, 34, 17);
    c.fill();
    c.restore();

    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#B44028';
    c.font = '900 21px system-ui';
    c.fillText(`${score}`, scoreCenterX, 27);
    c.fillStyle = '#FFFFFF';
    c.font = '900 17px system-ui';
    c.fillText(active ? active.animal.name.toLowerCase() : done ? 'hooray!' : ANIMALS[score % ANIMALS.length].name.toLowerCase(), wordCenterX, 27);

    raf = requestAnimationFrame(draw);
  }

  spawn();
  raf = requestAnimationFrame(draw);
  return {
    unmount() {
      disposed = true;
      clearTimeout(spawnTimer);
      cancelAnimationFrame(raf);
      observer.disconnect();
      listeners.splice(0).forEach((remove) => remove());
      root.remove();
    },
  };
}
