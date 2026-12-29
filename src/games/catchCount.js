export const GAME_META = {
  id: 'catch-count',
  title: 'Catch & Count',
  subtitle: 'Colors, Fruits & Numbers',
  badge: 'NUMBERS',
  color: '#29B6FF',
  accent: '#E7F5FF',
  shade: '#A5D8FF',
  iconSvg: `<svg viewBox="0 0 190 110" width="100%" height="100%" aria-hidden="true">
    <ellipse cx="95" cy="98" rx="64" ry="8" fill="#A5D8FF"/>
    <path d="M54 65Q93-29 136 65" fill="none" stroke="#B86028" stroke-width="7"/>
    <g transform="rotate(-18 64 44)">
      <path d="M63 32q0-13-7-16" stroke="#65432B" stroke-width="4" fill="none"/>
      <path d="M64 28q0-16 20-13-2 13-20 13" fill="#12B886"/>
      <path d="M63 31C39 17 33 53 54 64Q60 67 65 64C87 75 98 20 63 31" fill="#FF5269"/>
      <ellipse cx="51" cy="40" rx="4" ry="6" fill="#FFBDC5"/>
    </g>
    <path d="M83 59Q107 55 112 25L118 26Q126 67 92 73Z" fill="#FFD43B" stroke="#F59F00" stroke-width="3"/>
    <circle cx="129" cy="46" r="19" fill="#FF922B"/>
    <path d="M129 28q-1-17 20-13-2 13-20 13" fill="#20C997"/>
    <g fill="#845EF7"><circle cx="84" cy="47" r="10"/><circle cx="100" cy="50" r="10"/><circle cx="90" cy="61" r="10"/></g>
    <path d="M43 60H147L136 91Q134 98 124 98H66Q56 98 54 91Z" fill="#FFBA55" stroke="#B86028" stroke-width="4"/>
    <path d="M68 64l5 31m12-31 2 31m17-31-2 31m19-31-5 31M51 76h88M55 87h80" stroke="#E78734" stroke-width="5"/>
    <rect x="38" y="55" width="114" height="13" rx="6" fill="#FFDE8A" stroke="#B86028" stroke-width="4"/>
    <path d="M26 42l3 8 8 3-8 3-3 8-3-8-8-3 8-3ZM161 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#FFC107"/>
  </svg>`,
};

const ICONS = {
  Apple: '🍎', Strawberry: '🍓', Banana: '🍌', Pear: '🍐', Orange: '🍊',
  Carrot: '🥕', Broccoli: '🥦', Grape: '🍇', Boot: '🥾', Clock: '⏰',
};
const NUMBERS = ['One', 'Two', 'Three', 'Four', 'Five'];
const ROUNDS = [
  { title: 'Color Catch', prompt: 'Catch 4 RED fruits!', icon: '🍎', goal: 4,
    good: ['Apple', 'Strawberry'], silly: ['Banana', 'Pear'], color: '#D92F50' },
  { title: 'Count Catch', prompt: 'Catch 5 Bananas!', icon: '🍌', goal: 5,
    good: ['Banana'], silly: ['Apple', 'Pear', 'Orange'], color: '#965600' },
  { title: 'Healthy Rainbow Catch', prompt: 'Catch 5 Healthy Foods!', icon: '🌈', goal: 5,
    good: ['Carrot', 'Broccoli', 'Grape', 'Apple', 'Banana', 'Orange'],
    silly: ['Boot', 'Clock', 'Mud'], color: '#087F63' },
];
const TAU = Math.PI * 2;

export function mountGame(container, ctx) {
  const { el, clamp, drawBuddyCanvas, randInt } = ctx.utils;
  const getStageRect = ctx.utils.getStageRect || ((n) => n.getBoundingClientRect());
  const toStagePointer = ctx.utils.toStagePointer || ((x, y) => ({ x, y }));
  const canvas = el('canvas', {
    'aria-label': 'Drag to move your basket or use the left and right arrow keys.',
    style: { position: 'absolute', inset: 0, width: '100%', height: '100%', touchAction: 'none' },
  });
  const c = canvas.getContext('2d');
  const font = getComputedStyle(container).getPropertyValue('--font-display') || 'system-ui';
  const events = new AbortController();
  const options = { signal: events.signal };
  const words = new Set();
  const drops = [];
  const popups = [];
  let w, h, rim, sky, dpr, frame, previous;
  let round = 0, count = 0, score = 0, time = 0, nextDrop = 0, transition = 0;
  let goodIndex = 0, sillyIndex = 0, lastLane = 2, dragId = null;
  let position = 0.5, heldKey = 0, repeatAt = 0, wobble = 0, bounce = 0;

  function resize() {
    const bounds = getStageRect(canvas);
    dpr = window.devicePixelRatio || 1;
    const width = Math.max(1, bounds.width);
    const height = Math.max(1, bounds.height);
    const unit = Math.min(width / 360, height / 500, 1.6);
    w = width / unit;
    h = height / unit;
    rim = h - 125;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#B4E9FF');
    sky.addColorStop(0.7, '#FFFBE4');
    sky.addColorStop(1, '#D8F8CF');
    draw();
  }

  function showRound() {
    const goal = ROUNDS[round];
    count = goodIndex = sillyIndex = 0;
    transition = 0;
    nextDrop = time + 0.45;
    ctx.setHud({ hintText: goal.title, speakText: goal.prompt,
      progressCurrent: round, progressTotal: 3 });
    ctx.audio.speak(goal.prompt);
  }

  // Five landing lanes align with discrete taps. Dragging stays continuous between them.
  function trackX(fraction) {
    return 60 + fraction * (w - 120);
  }

  function step(direction) {
    position = clamp((Math.round(position * 4) + direction) / 4, 0, 1);
  }

  function drag(e) {
    if (e.pointerId !== dragId) return;
    const bounds = getStageRect(canvas);
    const pt = toStagePointer(e.clientX, e.clientY);
    const x = (pt.x - bounds.left) * w / bounds.width;
    position = clamp((x - 60) / (w - 120), 0, 1);
  }

  canvas.addEventListener('pointerdown', e => {
    if (e.button !== 0 || dragId !== null) return;
    ctx.audio.unlock();
    dragId = e.pointerId;
    try {
      canvas.setPointerCapture(dragId);
    } catch {
      // Safe fallback: window listener clears dragId if capture is unavailable
    }
    drag(e);
  }, options);
  canvas.addEventListener('pointermove', drag, options);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(type, e => {
      if (e.pointerId === dragId) dragId = null;
    }, options);
  }
  window.addEventListener('pointerup', e => {
    if (e.pointerId === dragId) dragId = null;
  }, options);
  window.addEventListener('pointercancel', e => {
    if (e.pointerId === dragId) dragId = null;
  }, options);
  window.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    if (e.repeat) return;
    ctx.audio.unlock();
    heldKey = e.key === 'ArrowLeft' ? -1 : 1;
    step(heldKey);
    repeatAt = time + 0.28;
  }, options);
  window.addEventListener('keyup', e => {
    if (e.key === (heldKey < 0 ? 'ArrowLeft' : 'ArrowRight')) heldKey = 0;
  }, options);
  window.addEventListener('blur', () => { heldKey = 0; dragId = null; }, options);

  const buttons = [-1, 1].map(direction => {
    const left = direction < 0;
    const button = el('button', {
      type: 'button', 'aria-label': left ? 'Move left' : 'Move right', className: 'kid-btn',
      style: { position: 'absolute', bottom: '3%', [left ? 'left' : 'right']: '4%',
        width: 'clamp(64px, 20%, 92px)', height: 'clamp(48px, 10%, 72px)',
        fontSize: '34px', touchAction: 'none', padding: '0' },
    }, left ? '❮' : '❯');
    button.addEventListener('click', () => {
      ctx.audio.unlock();
      step(direction);
    }, options);
    return button;
  });
  container.append(canvas, ...buttons);

  function spawn() {
    const goal = ROUNDS[round];
    const serial = goodIndex + sillyIndex;
    const correct = serial % (round === 2 ? 2 : 3) !== 1;
    const name = correct ? goal.good[goodIndex++ % goal.good.length]
      : goal.silly[sillyIndex++ % goal.silly.length];
    lastLane = (lastLane + randInt(1, 4)) % 5;
    drops.push({ name, correct, lane: lastLane, start: time, missed: false });
    nextDrop = time + [1.13, 0.99, 0.85][round];
  }

  function remember(word, category) {
    words.add(word);
    ctx.learnWord(word, category);
  }

  function catchItem(item) {
    let text;
    if (item.correct) {
      remember(item.name, 'food');
      if (round === 0) remember('Red', 'colors');
      if (round === 1) {
        const number = NUMBERS[count];
        remember(number, 'counting');
        ctx.audio.speak(`${number}!`, { volume: 1, rate: 0.9 });
      } else {
        ctx.audio.speak(round === 0 ? `Red ${item.name.toLowerCase()}!` : item.name);
      }
      count++;
      score += 10;
      bounce = 0.32;
      text = [`+1  ${item.name}!`, `${NUMBERS[count - 1]}!  ${count}/5`, 'Yum!  +1'][round];
      if (count === ROUNDS[round].goal) {
        transition = time + 1.45;
        drops.length = 0;
        ctx.setHud({ progressCurrent: round + 1, progressTotal: 3 });
        ctx.audio.play('success');
      } else {
        ctx.audio.play('bubble');
      }
    } else {
      text = round === 2 ? 'Oops!' : 'Try again!';
      wobble = 0.52;
      ctx.audio.play('oops');
    }
    popups.push({ text, correct: item.correct, start: time, position });
  }

  function update(dt) {
    time += dt;
    wobble = Math.max(0, wobble - dt);
    bounce = Math.max(0, bounce - dt);
    if (heldKey && time >= repeatAt) {
      step(heldKey);
      repeatAt = time + 0.14;
    }
    while (popups.length && time - popups[0].start >= 0.95) popups.shift();
    if (transition) {
      if (time >= transition && round < ROUNDS.length - 1) {
        round++;
        showRound();
      }
      return;
    }
    if (time >= nextDrop) spawn();
    for (let i = drops.length - 1; i >= 0; i--) {
      const item = drops[i];
      const fraction = (time - item.start) / (2.7 - round * 0.32);
      item.y = 73 + (rim - 73) * (0.7 * fraction + 0.3 * fraction ** 2);
      if (item.y > rim + 46) {
        drops.splice(i, 1);
      } else if (!item.missed && item.y >= rim - 16) {
        if (Math.abs(trackX(item.lane / 4) - trackX(position)) <= 53) {
          drops.splice(i, 1);
          catchItem(item);
          if (transition) break;
        } else if (item.y >= rim + 4) {
          item.missed = true;
        }
      }
    }
  }

  function oval(x, y, rx, ry, color) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU);
    c.fill();
  }

  function box(x, y, width, height, color, radius = 8) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, width, height, radius);
    c.fill();
  }

  function label(text, x, y, size, color, maxWidth = w) {
    c.font = `800 ${size}px ${font}`;
    c.fillStyle = color;
    c.fillText(text, x, y, maxWidth);
  }

  function market() {
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    for (let x = -35; x < w + 100; x += 265) {
      const y = rim * 0.44 + Math.sin(time + x) * 3;
      oval(x, y, 65, 16, '#FFFFFFA6');
      oval(x + 12, y - 12, 29, 24, '#FFFFFFA6');
      oval(x + 138, y + 85, 35, 10, '#FFFFFFA6');
    }
    oval(w * 0.32, rim + 85, w * 0.93, 162, '#ACE8BE');
    oval(w * 0.92, rim + 82, w * 0.6, 185, '#82DBAC');
    for (let x = 0; x < w + 100; x += 110) {
      oval(x, rim + 52, 77, 74, '#50CB91');
      oval(x + 12, rim - 3, 5, 6, '#FFF8D0');
      oval(x + 26, rim + 6, 4, 5, '#FFF8D0');
    }
    box(0, rim + 40, w, h - rim, '#FFE5AF', 0);
    box(0, rim + 40, w, 8, '#FFCA80', 0);
    for (let i = 0; i < 5; i++) {
      oval(trackX(i / 4), rim + 46, 6, 3, '#D48A4F');
    }
    const stripe = w / Math.ceil(w / 45);
    for (let i = 0; i * stripe < w; i++) {
      const color = i % 2 ? '#FF8091' : '#FFF9ED';
      box(i * stripe, 0, stripe + 0.5, 17, color, 0);
      oval((i + 0.5) * stripe, 16, stripe / 2, 13, color);
    }
    label(`${score} pts`, w / 2, h - 36, 20, '#814423');
  }

  function drawDrop(item) {
    c.save();
    c.translate(trackX(item.lane / 4), item.y);
    c.rotate(Math.sin((time - item.start) * 4) * 0.15);
    c.globalAlpha = clamp((item.y - 80) / 46, 0, 1) * clamp((rim + 46 - item.y) / 46, 0, 1);
    oval(0, 3, 25, 25, '#42548122');
    oval(0, 0, 25, 25, '#FFF');
    oval(0, 0, 22, 22, '#FFF6DD');
    if (item.name === 'Mud') {
      oval(0, 5, 19, 9, '#98533D');
      oval(-3, 0, 11, 12, '#98533D');
      oval(10, -13, 4, 5, '#98533D');
      oval(-5, 0, 2, 3, '#FFF');
      oval(3, 0, 2, 3, '#FFF');
    } else {
      label(ICONS[item.name], 0, 1, 34, '#232042');
      if (item.name === 'Boot') label('≈', 1, -22, 21, '#559920');
    }
    c.restore();
  }

  function basket() {
    const x = trackX(position);
    oval(x, rim + 46, 53, 6, '#C179424D');
    c.save();
    c.translate(x, rim - 8 * Math.sin(bounce / 0.32 * Math.PI));
    c.rotate(0.18 * Math.sin(wobble * 25) * (wobble / 0.52));
    drawBuddyCanvas(c, ctx.character.id, 0, -24, 30, bounce || transition ? 'cheer' : 'happy');
    // Clip the crossing strips to the basket's tapered sides.
    c.save();
    c.beginPath();
    c.moveTo(-51, 0);
    c.lineTo(51, 0);
    c.lineTo(42, 34);
    c.quadraticCurveTo(40, 41, 33, 41);
    c.lineTo(-33, 41);
    c.quadraticCurveTo(-40, 41, -42, 34);
    c.closePath();
    c.strokeStyle = '#AA532A';
    c.lineWidth = 4;
    c.stroke();
    c.fillStyle = '#CC712B';
    c.fill();
    c.clip();
    for (let row = 0; row < 4; row++) {
      for (let col = -3; col <= 3; col++) {
        box(col * 17 - 8, row * 10, 16, 9, (row + col) % 2 ? '#FFBC57' : '#FFDB88', 2);
      }
    }
    c.restore();
    box(-55, -6, 110, 15, '#AB582B');
    box(-53, -4, 106, 9, '#FFCA68');
    for (const side of [-1, 1]) {
      oval(side * 35, -4, 9, 8, '#FFFEF6');
      oval(side * 35, -6, 6, 4, '#FFD2DD');
    }
    oval(0, 22, 14, 14, '#FFF9ED');
    label('♥', 0, 22, 19, '#FF5269');
    c.restore();
  }

  function prompt() {
    const goal = ROUNDS[round];
    const x = w / 2;
    box(x - 168, 20, 336, 72, '#2F79A734', 32);
    box(x - 168, 16, 336, 72, '#FFF', 32);
    label(goal.icon, x - 137, 51, 33, '#232042');
    label(transition ? 'Great catch!' : goal.prompt, x - 4, 41, 20, goal.color, 207);
    label(`${count}/${goal.goal}`, x + 130, 52, 20, '#25466F');
    for (let i = 0; i < goal.goal; i++) {
      const px = x - 4 + (i - (goal.goal - 1) / 2) * 29;
      oval(px, 68, 10, 10, i < count ? '#FFCE3C' : '#E4EDF4');
      if (i < count) label('★', px, 68, 14, '#995000');
    }
  }

  function draw() {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    market();
    basket();
    for (const item of drops) drawDrop(item);
    for (const p of popups) {
      const age = time - p.start;
      const x = clamp(trackX(p.position), 74, w - 74);
      const y = rim - 83 - age * 54;
      c.globalAlpha = Math.min(1, (0.95 - age) * 4);
      box(x - 70, y - 17, 140, 34, '#FFFFFFEF', 17);
      label(p.text, x, y, 19, p.correct ? '#087F63' : '#C54157', 126);
      c.globalAlpha = 1;
    }
    prompt();
  }

  function animate(now) {
    const dt = Math.min(0.05, (now - (previous ?? now)) / 1000);
    previous = now;
    if (dpr !== (window.devicePixelRatio || 1)) resize();
    update(dt);
    draw();
    if (round === 2 && transition && time >= transition) {
      events.abort();
      ctx.completeRound({ stars: 3, score, words: [...words],
        summary: 'You caught 4 red fruits, counted 5 bananas and picked 5 healthy foods!' });
      return;
    }
    frame = requestAnimationFrame(animate);
  }

  showRound();
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  frame = requestAnimationFrame(animate);
  return {
    unmount() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      events.abort();
      canvas.remove();
      for (const button of buttons) button.remove();
    },
  };
}

