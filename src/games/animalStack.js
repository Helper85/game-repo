const iconSvg = `<svg viewBox="0 0 180 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#62D5FF"/><stop offset="1" stop-color="#C9F4FF"/></linearGradient><linearGradient id="hay" x2="0" y2="1"><stop stop-color="#FFD65A"/><stop offset="1" stop-color="#F39B24"/></linearGradient></defs><rect width="180" height="120" rx="15" fill="url(#sky)"/><circle cx="150" cy="23" r="12" fill="#FFE66D"/><path d="M0 72Q38 49 75 72T180 67V120H0Z" fill="#79D85D"/><path d="M0 91Q52 70 96 95T180 88V120H0Z" fill="#42BB5C"/><path d="M42 104h96l-10-19H51z" fill="url(#hay)"/><path d="M49 96h84M54 102h72M61 89l6 15m23-15 6 15m20-15 4 15" stroke="#DB861A" stroke-width="2" opacity=".7"/><g stroke="#75452A" stroke-width="2" stroke-linejoin="round"><path d="M61 84v-8h58v8" fill="#B8753F"/><path d="M68 74V48l28-19 29 19v26" fill="#F7B64B"/><path d="M76 73V51l20-14 21 14v22" fill="#FFF0CF"/><path d="M79 73V55h34v18" fill="#7A4930"/></g><g stroke="#7B4D55" stroke-width="1.5"><path d="M72 63q-8-10-8 1t8 3" fill="#FFA4BC"/><path d="M72 59q-7-10-8 1t8 3" fill="#FFD8E2"/><ellipse cx="72" cy="70" rx="12" ry="10" fill="#FF9FBA"/><ellipse cx="67" cy="68" rx="1.5" ry="2" fill="#342B45"/><ellipse cx="76" cy="68" rx="1.5" ry="2" fill="#342B45"/><path d="M70 73q2 2 4 0" fill="none"/><ellipse cx="96" cy="55" rx="15" ry="12" fill="#FFF"/><path d="M84 51q4-9 8-1t8-4q8 0 9 8l-6 4q-4-8-9 0l-10-2z" fill="#3E3541"/><path d="M90 54v-4l4-3 4 3v4" fill="#F7C55A"/><circle cx="92" cy="56" r="1.4" fill="#342B45"/><circle cx="101" cy="56" r="1.4" fill="#342B45"/><ellipse cx="116" cy="70" rx="11" ry="9" fill="#FFF2C0"/><circle cx="108" cy="62" r="6" fill="#FFF2C0"/><path d="M105 59q-6-10-1-8 6 1 4 8" fill="#FFF2C0"/><circle cx="107" cy="62" r="1" fill="#342B45"/><path d="M112 63l7 2-7 3z" fill="#FF9844"/></g><g fill="#fff" opacity=".9"><ellipse cx="28" cy="29" rx="13" ry="5"/><circle cx="20" cy="27" r="5"/><circle cx="31" cy="25" r="6"/></g><path d="M14 108v-13m13 13V97m129 11V95m12 13V99" stroke="#FFF4C7" stroke-width="3"/></svg>`;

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
  const radius = Math.min(r, w / 2, h / 2);
  c.beginPath();
  if (typeof c.roundRect === 'function') c.roundRect(x, y, w, h, radius);
  else {
    c.moveTo(x + radius, y); c.arcTo(x + w, y, x + w, y + h, radius);
    c.arcTo(x + w, y + h, x, y + h, radius); c.arcTo(x, y + h, x, y, radius);
    c.arcTo(x, y, x + w, y, radius);
  }
  c.closePath();
}

function drawAnimal(c, animal, x, y, w, h, tilt = 0, squash = 1, blink = false) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.scale(1 / squash, squash);
  const sx = -w / 2;
  const top = -h;
  const cx = 0;
  c.lineJoin = 'round';
  c.lineCap = 'round';

  if (animal.kind === 'rabbit') {
    c.fillStyle = animal.ear;
    roundedRect(c, -w * .32, top - h * .43, w * .2, h * .48, 10); c.fill();
    roundedRect(c, w * .08, top - h * .5, w * .2, h * .55, 10); c.fill();
    c.fillStyle = '#FFD5DF';
    roundedRect(c, -w * .27, top - h * .39, w * .1, h * .36, 6); c.fill();
    roundedRect(c, w * .13, top - h * .45, w * .1, h * .42, 6); c.fill();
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
  const canvas = document.createElement('canvas');
  const root = document.createElement('div');
  root.style.cssText = 'position:relative;flex:1;min-height:0;width:100%;overflow:hidden;border-radius:inherit;touch-action:none;background:#8de4ff;';
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;';
  canvas.setAttribute('aria-label', 'Animal Stack game. Drag to move, then drop the animal.');
  root.appendChild(canvas);

  const controls = document.createElement('div');
  controls.style.cssText = 'position:absolute;left:0;right:0;bottom:max(8px, env(safe-area-inset-bottom));display:flex;justify-content:center;align-items:center;gap:clamp(8px,3vw,18px);padding:0 10px;pointer-events:none;';
  const button = (label, color, shadow, action, aria) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.setAttribute('aria-label', aria);
    b.style.cssText = `pointer-events:auto;min-width:52px;min-height:50px;padding:0 13px;border:0;border-radius:17px;background:${color};box-shadow:0 5px 0 ${shadow},0 7px 14px #24476635;color:#fff;font:900 18px system-ui;touch-action:manipulation;cursor:pointer;`;
    b.addEventListener('pointerdown', (e) => e.stopPropagation());
    b.addEventListener('click', action);
    controls.appendChild(b); return b;
  };
  const leftBtn = button('◀', '#4C9FFF', '#2673D2', () => move(-1), 'Move left');
  const dropBtn = button('▼ DROP', '#25C979', '#12864F', drop, 'Drop animal');
  dropBtn.style.minWidth = '118px'; dropBtn.style.fontSize = '17px';
  const rightBtn = button('▶', '#4C9FFF', '#2673D2', () => move(1), 'Move right');
  const sideArrows = document.createElement('div');
  sideArrows.style.cssText = 'display:contents;';
  controls.insertBefore(sideArrows, dropBtn);
  sideArrows.append(leftBtn, rightBtn);
  root.appendChild(controls); container.appendChild(root);
  const c = canvas.getContext('2d');
  let width = 1, height = 1, dpr = 1, raf = 0, frame = 0, camera = 0, targetCamera = 0;
  let score = 0, activeIndex = 0, active = null, falling = false, settled = [], particles = [], fireworks = [], done = false, disposed = false;
  let pointerDown = false, lastSpeak = '', lastTime = 0, spawnTimer = 0;
  let prevWidth = 0, prevFloor = 0;
  const listeners = [];
  const on = (target, name, fn, opts) => { target.addEventListener(name, fn, opts); listeners.push(() => target.removeEventListener(name, fn, opts)); };
  const rect = () => canvas.getBoundingClientRect();
  const isCompactLandscape = () => height < 310 && width > height * 1.45;
  const animalSize = (a) => ({ w: a.kind === 'lion' ? 82 : 76, h: a.kind === 'rabbit' ? 66 : a.kind === 'horse' ? 58 : 52 });
  const worldFloor = () => (isCompactLandscape() ? height - 46 : height - 92);
  const spawn = () => {
    if (done || disposed) return;
    activeIndex = score % ANIMALS.length;
    const animal = ANIMALS[activeIndex], size = animalSize(animal);
    const topWorld = settled.length ? settled[settled.length - 1].y - settled[settled.length - 1].h : worldFloor();
    const hoverY = Math.min(topWorld - 68, 84 - camera);
    active = { animal, x: width / 2, y: hoverY, vy: 0, w: size.w, h: size.h, tilt: 0, bounce: 0 };
    falling = false;
    ctx.setHud({ title: 'Animal Stack', hintText: `Stack ${GOAL}!`, progressCurrent: score, progressTotal: GOAL, speakText: `${animal.name}! Stack ${GOAL} animals!` });
    if (lastSpeak !== `${score}:${animal.name}`) {
      lastSpeak = `${score}:${animal.name}`; ctx.audio.speak(`${animal.name}!`); ctx.learnWord(animal.name.toLowerCase());
    }
  };
  const makePuff = (x, y, color = '#FFF2B2', n = 12) => {
    for (let i = 0; i < n; i++) particles.push({ x, y, vx: (Math.random() - .5) * 170, vy: -35 - Math.random() * 130, life: .5 + Math.random() * .35, max: .85, r: 2 + Math.random() * 4, color, star: i % 3 === 0 });
  };
  function move(dir) { if (active && !falling && !done) { active.x = clamp(active.x + dir * width * .095, active.w / 2 + 6, width - active.w / 2 - 6); ctx.audio.play('pop'); } }
  function drop() { if (active && !falling && !done) { falling = true; active.vy = 80; ctx.audio.play('jump'); } }
  function onPointerDown(e) {
    if (e.target.closest && e.target.closest('button')) return;
    pointerDown = true; try { canvas.setPointerCapture(e.pointerId); } catch {}
    placeFromPointer(e);
  }
  function placeFromPointer(e) {
    if (!active || falling || done) return;
    const r = rect(); active.x = clamp(e.clientX - r.left, active.w / 2 + 6, width - active.w / 2 - 6);
  }
  on(canvas, 'pointerdown', onPointerDown);
  on(canvas, 'pointermove', (e) => { if (pointerDown) placeFromPointer(e); });
  on(canvas, 'pointerup', () => { pointerDown = false; });
  on(canvas, 'pointercancel', () => { pointerDown = false; });
  on(window, 'pointerup', () => { pointerDown = false; });
  on(window, 'pointercancel', () => { pointerDown = false; });
  on(canvas, 'click', (e) => { if (e.target.closest && e.target.closest('button')) return; });
  on(window, 'keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.code === 'Space') {
      e.preventDefault(); if (e.key === 'ArrowLeft') move(-1); else if (e.key === 'ArrowRight') move(1); else drop();
    }
  });

  function resize() {
    const r = rect(); if (!r.width || !r.height) return;
    const oldW = prevWidth || r.width;
    const oldFloor = prevFloor || (r.height - 92);
    width = r.width; height = r.height; dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Keep controls at bottom-left & bottom-right in short landscape so the central stack stays completely clear
    if (isCompactLandscape()) {
      controls.style.justifyContent = 'space-between';
      controls.style.padding = '0 14px';
      sideArrows.style.display = 'flex';
      sideArrows.style.gap = '8px';
      dropBtn.style.minWidth = '104px';
    } else {
      controls.style.justifyContent = 'center';
      controls.style.padding = '0 10px';
      sideArrows.style.display = 'contents';
      dropBtn.style.minWidth = '118px';
    }
    const newFloor = worldFloor();
    if (prevWidth && prevFloor && (oldW !== width || oldFloor !== newFloor)) {
      const dy = newFloor - oldFloor;
      settled.forEach((item) => {
        const offsetFromCenter = item.x - oldW / 2;
        item.x = clamp(width / 2 + offsetFromCenter, width * .22, width * .78);
        item.y += dy;
      });
      if (active) {
        const activeOffset = active.x - oldW / 2;
        active.x = clamp(width / 2 + activeOffset, active.w / 2 + 6, width - active.w / 2 - 6);
        if (falling) active.y += dy;
      }
    }
    prevWidth = width;
    prevFloor = newFloor;
  }
  const observer = new ResizeObserver(resize); observer.observe(root); resize();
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
    if (overlap < animal.w * .58) {
      ctx.audio.play('oops'); ctx.audio.speak('Whoa! Try again!'); makePuff(animal.x, height - 92, '#FFD1D1', 16);
      active = null;
      clearTimeout(spawnTimer);
      spawnTimer = setTimeout(() => { if (!done && !disposed) spawn(); }, 620);
      return;
    }
    const overhang = (animal.x - support.x) / Math.max(1, support.w / 2);
    animal.y = surfaceY - 1; animal.vy = 0; animal.tilt = clamp(overhang * .2, -.18, .18); animal.bounce = 1;
    settled.push({ x: animal.x, y: animal.y, w: animal.w, h: animal.h, animal: animal.animal, tilt: animal.tilt, bounce: 1 });
    score += 1; ctx.audio.play(animal.animal.sfx); ctx.audio.play('boing'); makePuff(animal.x, surfaceY, '#FFF2B2', 15);
    if (score >= GOAL) { finish(); return; }
    active = null;
    clearTimeout(spawnTimer);
    spawnTimer = setTimeout(() => { if (!done && !disposed) spawn(); }, 400);
  }
  function finish() {
    if (done || disposed) return;
    done = true;
    active = null;
    falling = false;
    clearTimeout(spawnTimer);
    ctx.setHud({ title: 'Animal Stack', hintText: 'Awesome stack!', progressCurrent: GOAL, progressTotal: GOAL });
    for (let i = 0; i < 6; i++) { const x = width * (.12 + Math.random() * .76), y = 50 + Math.random() * height * .45; makePuff(x, y, ['#FF6B6B', '#FFD43B', '#20C997', '#845EF7'][i % 4], 18); }
    ctx.completeRound({ stars: 3, score: 500 + score * 100, words: settled.map((item) => item.animal.name.toLowerCase()), summary: 'Five farm friends found their balance!' });
  }
  function drawCloud(x, y, s) {
    c.fillStyle = 'rgba(255,255,255,.86)'; c.beginPath(); c.ellipse(x, y, 28 * s, 10 * s, 0, 0, Math.PI * 2); c.ellipse(x - 14 * s, y - 6 * s, 13 * s, 13 * s, 0, 0, Math.PI * 2); c.ellipse(x + 4 * s, y - 10 * s, 17 * s, 16 * s, 0, 0, Math.PI * 2); c.fill();
  }
  function draw() {
    frame += 1; const dt = Math.min(.04, (performance.now() - (lastTime || performance.now())) / 1000); lastTime = performance.now();
    const topStackY = settled.length ? settled[settled.length - 1].y - settled[settled.length - 1].h : worldFloor();
    const desiredTop = isCompactLandscape() ? Math.max(92, height * .46) : Math.min(148, height * .44);
    targetCamera = settled.length ? Math.max(0, desiredTop - topStackY) : 0;
    camera += (targetCamera - camera) * .08;
    const sky = c.createLinearGradient(0, 0, 0, height); sky.addColorStop(0, '#62D5FF'); sky.addColorStop(.68, '#B9F0FF'); sky.addColorStop(1, '#E8FAFF'); c.fillStyle = sky; c.fillRect(0, 0, width, height);
    drawCloud((width * .18 + frame * .13) % (width + 90) - 30, height * .19, .78);
    drawCloud((width * .77 - frame * .08 + width + 90) % (width + 90) - 30, height * .32, .58);
    c.fillStyle = '#94DE70'; c.beginPath(); c.moveTo(0, height * .56); c.quadraticCurveTo(width * .2, height * .45, width * .43, height * .58); c.quadraticCurveTo(width * .7, height * .46, width, height * .57); c.lineTo(width, height); c.lineTo(0, height); c.fill();
    c.fillStyle = '#62C85A'; c.beginPath(); c.moveTo(0, height * .7); c.quadraticCurveTo(width * .28, height * .58, width * .56, height * .72); c.quadraticCurveTo(width * .8, height * .6, width, height * .72); c.lineTo(width, height); c.lineTo(0, height); c.fill();
    // Barn peek and fence
    c.fillStyle = '#E87850'; roundedRect(c, width * .76, height * .42, width * .19, height * .22, 8); c.fill(); c.fillStyle = '#9D4C39'; c.beginPath(); c.moveTo(width * .72, height * .44); c.lineTo(width * .855, height * .33); c.lineTo(width * .99, height * .44); c.closePath(); c.fill();
    c.fillStyle = '#F8D998'; for (let i = 0; i < 6; i++) { const fx = (i * width / 5 - frame * .15) % (width + 40); c.fillRect(fx, height * .62, 5, 30); } c.fillRect(0, height * .64, width, 5); c.fillRect(0, height * .69, width, 5);
    const floor = worldFloor();
    const hayY = floor + camera;
    // Golden hay platform
    c.fillStyle = '#D98720'; roundedRect(c, width * .19, hayY, width * .62, 31, 15); c.fill();
    const hay = c.createLinearGradient(0, hayY, 0, hayY + 31); hay.addColorStop(0, '#FFD85C'); hay.addColorStop(1, '#F4A52E'); c.fillStyle = hay; roundedRect(c, width * .19 + 3, hayY + 2, width * .62 - 6, 25, 12); c.fill();
    c.strokeStyle = 'rgba(193,111,20,.47)'; c.lineWidth = 2; for (let i = 0; i < 7; i++) { const x = width * .23 + i * width * .078; c.beginPath(); c.moveTo(x, hayY + 5); c.lineTo(x + 8, hayY + 24); c.stroke(); }
    // Stacked critters
    settled.forEach((item, i) => {
      const screenY = item.y + camera; item.bounce = Math.max(0, item.bounce - dt * 2.8);
      const squash = 1 - Math.sin(item.bounce * Math.PI) * .12;
      drawAnimal(c, item.animal, item.x, screenY, item.w, item.h, item.tilt, squash, frame % (180 + i * 9) < 5);
    });
    if (active && !done) {
      if (falling) {
        active.vy += 1050 * dt; active.y += active.vy * dt;
        const topStack = settled.length ? settled[settled.length - 1].y - settled[settled.length - 1].h : floor;
        if (active.y >= topStack) { active.y = topStack; landOrMiss(); }
      } else {
        const topStack = settled.length ? settled[settled.length - 1].y - settled[settled.length - 1].h : floor;
        active.y = Math.min(topStack - 64, Math.max(58, 86 - camera));
      }
      if (active) {
        c.setLineDash([4, 5]); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(active.x, active.y + camera + 4); c.lineTo(active.x, hayY - 4); c.stroke(); c.setLineDash([]);
        drawAnimal(c, active.animal, active.x, active.y + camera, active.w, active.h, Math.sin(frame * .06) * .025, 1, frame % 150 < 5);
      }
    }
    particles = particles.filter((p) => p.life > 0);
    particles.forEach((p) => { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 210 * dt; c.globalAlpha = Math.max(0, p.life / p.max); c.fillStyle = p.color; if (p.star) { c.font = `${p.r * 3}px system-ui`; c.fillText('✦', p.x, p.y); } else { c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill(); } }); c.globalAlpha = 1;
    // In-canvas score and word pills
    c.save(); c.shadowColor = '#28618435'; c.shadowBlur = 9; c.shadowOffsetY = 3;
    c.fillStyle = '#fff'; roundedRect(c, 12, 12, 62, 36, 18); c.fill();
    c.fillStyle = '#FF6B6B'; roundedRect(c, 82, 12, Math.min(120, width * .38), 36, 18); c.fill(); c.restore();
    c.fillStyle = '#514261'; c.font = '900 18px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(score), 43, 30);
    c.fillStyle = '#fff'; c.font = `900 ${Math.min(14, width * .045)}px system-ui`; c.fillText(active ? active.animal.name.toUpperCase() : done ? 'HOORAY!' : ANIMALS[score % ANIMALS.length].name.toUpperCase(), 82 + Math.min(120, width * .38) / 2, 30);
    c.fillStyle = 'rgba(255,255,255,.92)'; roundedRect(c, width - 91, 12, 79, 36, 18); c.fill(); c.fillStyle = '#7C4A20'; c.font = '900 13px system-ui'; c.fillText(`Stack ${GOAL}!`, width - 51, 30);
    if (done) { c.fillStyle = '#fff'; c.font = '900 24px system-ui'; c.fillText('🌟 Amazing! 🌟', width / 2, height * .34); }
    raf = requestAnimationFrame(draw);
  }
  spawn(); raf = requestAnimationFrame(draw);
  return { unmount() { disposed = true; clearTimeout(spawnTimer); cancelAnimationFrame(raf); observer.disconnect(); listeners.splice(0).forEach((remove) => remove()); root.remove(); } };
}


