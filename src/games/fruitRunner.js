export const GAME_META = {
  id: 'fruit-runner',
  title: 'Fruit Runner',
  subtitle: 'Jump, Collect & Learn',
  badge: 'ACTION',
  color: '#20C997',
  accent: '#E6FCF5',
  shade: '#96F2D7',
  iconSvg: `<svg viewBox="0 0 190 110" width="100%" height="100%" aria-hidden="true">
    <path fill="#96F2D7" d="M0 95Q43 50 92 82T190 60V110H0Z"/>
    <path fill="#37D99E" d="M0 105Q70 93 110 97T190 85V110H0Z"/>
    <g fill="none" stroke="#20B689" stroke-width="5" stroke-linecap="round">
      <path d="M22 48h26M12 61h29M31 74h15"/>
      <path stroke="#633952" d="M73 69L56 87 45 80M89 68L103 80 111 93"/>
      <path stroke="#845EF7" stroke-width="10" d="M47 83l-3-8M110 94l10-3"/>
    </g>
    <path fill="#FF5269" stroke="#DC3751" stroke-width="3" d="M82 29C47 13 43 57 65 74Q72 80 83 76Q101 82 111 55C119 33 104 20 82 29Z"/>
    <path d="M82 30q0-11-6-15" stroke="#754230" stroke-width="5" stroke-linecap="round"/>
    <path fill="#0CA678" d="M83 23Q84 6 107 8Q102 25 83 23"/>
    <ellipse cx="65" cy="38" rx="7" ry="4" transform="rotate(-38 65 38)" fill="#FFBDCA"/>
    <g fill="#342246"><circle cx="77" cy="49" r="3"/><circle cx="99" cy="49" r="3"/>
      <path d="M81 55q7 16 14 0Z"/></g>
    <path fill="#FFD43B" stroke="#F59F00" stroke-linejoin="round" stroke-width="3" d="M146 25l6 13 14 2-11 10 3 14-12-7-13 7 3-14-11-10 15-2Z"/>
    <path fill="#FFF9DB" d="M145 34l2 8 8 1-8 2-2 8-2-8-8-2 8-1Z"/>
  </svg>`,
};

const FRUIT = {
  Apple: '🍎', Banana: '🍌', Strawberry: '🍓', Watermelon: '🍉',
  Orange: '🍊', Grape: '🍇', Star: '⭐',
};
const GOALS = ['Apple', 'Banana', 'Star'];
const BONUS = ['Strawberry', 'Watermelon', 'Orange', 'Grape'];
const COLORS = ['#FF597B', '#FFD43B', '#845EF7', '#FFFFFF', '#20C997'];
const TAU = Math.PI * 2;

export function mountGame(container, ctx) {
  const { el, drawBuddyCanvas } = ctx.utils;
  const getStageRect = ctx.utils.getStageRect || ((n) => n.getBoundingClientRect());
  const canvas = el('canvas', {
    'aria-label': 'Tap or press Space or Up to jump. Jump again in the air!',
    style: { position: 'absolute', inset: 0, width: '100%', height: '100%', touchAction: 'none' },
  });
  const button = el('button', {
    type: 'button', className: 'kid-btn yellow', 'aria-label': 'Jump',
    style: { position: 'absolute', right: '4%', bottom: '4%', touchAction: 'none',
      fontSize: 'clamp(18px, 4vw, 24px)', padding: '8px 20px' },
  }, 'JUMP ⬆');
  container.append(canvas, button);
  const c = canvas.getContext('2d');
  const font = getComputedStyle(container).getPropertyValue('--font-display') || 'system-ui';
  const events = new AbortController();
  const options = { signal: events.signal };
  const words = new Set();
  const items = [];
  const sparks = [];
  let w, h, unit, ground, jumpHeight, sky, dpr;
  let frame, previous, time = 0, stage = 0, count = 0, score = 0, stageStart = 0;
  let altitude = 0, velocity = 0, jumps = 0, landing = 0, dizzy = 0, happy = 0;
  let nextVoice = 0, retryAt = 0, finale = 0, burstAt = 0, popup = null;

  function resize() {
    const bounds = getStageRect(canvas);
    dpr = window.devicePixelRatio || 1;
    // Work in logical units so resizing preserves the current jump and approach times.
    unit = Math.min(Math.max(1, bounds.width) / 360, Math.max(1, bounds.height) / 460, 1.65);
    w = Math.max(1, bounds.width) / unit;
    h = Math.max(1, bounds.height) / unit;
    canvas.width = Math.round(w * unit * dpr);
    canvas.height = Math.round(h * unit * dpr);
    c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    ground = h - Math.max(90, h * 0.19);
    jumpHeight = Math.min(145, (ground - 140) / 1.9);
    sky = c.createLinearGradient(0, 0, 0, ground);
    sky.addColorStop(0, '#95DFFF');
    sky.addColorStop(1, '#FFFDE3');
    draw();
  }

  function beginStage() {
    stageStart = time;
    count = 0;
    const goal = GOALS[stage];
    const prompt = `Collect 4 ${goal}s!`;
    ctx.setHud({ hintText: 'Tap twice to double jump!', speakText: prompt,
      progressCurrent: stage, progressTotal: 3 });
    ctx.audio.speak(prompt);
    nextVoice = time + 2.2;
    // Arrival times keep the pace identical on phones and wide screens.
    for (let i = 0; i < 4; i++) {
      const at = time + 2.3 + i * 3.3;
      items.push({ at, name: goal, level: i % 2 ? 0.84 : 0 });
      if (i === 3) break;
      items.push({ at: at + 1.1, name: BONUS[(stage + i) % BONUS.length],
        level: i === 1 ? 1.48 : 0.12 });
      items.push({ at: at + 2.2, obstacle: (stage + i) % 3 });
    }
    retryAt = time + 14.4;
  }

  function burst(x, y, n, speed) {
    for (let i = 0; i < n; i++) {
      const a = TAU * i / n;
      const v = speed * (0.5 + Math.random() * 0.5);
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 45,
        life: n > 20 ? 0.85 : 0.45, color: COLORS[i % COLORS.length] });
    }
  }

  function playerX() {
    return w * 0.21 - 23 * Math.sin(Math.PI * dizzy / 0.65);
  }

  function jump() {
    if (finale || jumps >= 2) return;
    ctx.audio.unlock();
    if (jumps) burst(playerX(), ground - altitude * jumpHeight, 14, 95);
    velocity = jumps ? 3.6 : 4;
    jumps++;
    landing = 0;
    ctx.audio.play('jump');
  }

  function onKey(e) {
    if (finale || (e.code !== 'Space' && e.key !== 'ArrowUp')) return;
    if (e.code === 'Space' && e.target.closest?.('button') && e.target !== button) return;
    e.preventDefault();
    if (!e.repeat) jump();
  }

  canvas.addEventListener('pointerdown', e => { if (e.button === 0) jump(); }, options);
  button.addEventListener('pointerdown', e => { if (e.button === 0) jump(); }, options);
  button.addEventListener('click', e => { if (e.detail === 0) jump(); }, options);
  window.addEventListener('keydown', onKey, options);

  function collect(item, x, y) {
    const target = item.name === GOALS[stage];
    const points = target ? 10 : 5;
    score += points;
    words.add(item.name);
    ctx.learnWord(item.name, item.name === 'Star' ? 'shapes' : 'food');
    happy = 0.45;
    popup = { label: `${item.name} +${points}`, y, start: time };
    burst(x, y, 12, 110);
    if (target) count++;
    if (count < 4) {
      ctx.audio.play(target ? 'coin' : 'bubble');
      if (time >= nextVoice) {
        ctx.audio.speak(item.name);
        nextVoice = time + 1.85;
      }
      return;
    }
    items.length = 0;
    ctx.audio.play('success');
    stage++;
    if (stage < GOALS.length) {
      beginStage();
    } else {
      ctx.setHud({ progressCurrent: 3, progressTotal: 3, speakText: 'Great running!' });
      finale = time;
      button.disabled = true;
    }
  }

  function itemX(item) {
    return w * (0.21 + (item.at - time) * 0.38);
  }

  function itemY(item) {
    return ground - 32 - item.level * jumpHeight + 4 * Math.sin((time - item.at) * 5);
  }

  function update(dt) {
    time += dt;
    dizzy = Math.max(0, dizzy - dt);
    happy = Math.max(0, happy - dt);
    landing = Math.max(0, landing - dt);
    if (jumps) {
      altitude += velocity * dt - 4 * dt * dt;
      velocity -= 8 * dt;
      if (altitude <= 0) {
        altitude = velocity = jumps = 0;
        landing = 0.16;
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 190 * dt;
      p.life -= dt;
      if (p.life <= 0) sparks.splice(i, 1);
    }
    if (finale) {
      if (time >= burstAt && time - finale < 1.15) {
        burst(w * (0.2 + Math.random() * 0.6), ground * (0.26 + Math.random() * 0.38), 32, 165);
        burstAt = time + 0.21;
      }
      return;
    }
    if (time >= retryAt - 2.25) {
      items.push({ at: retryAt, name: GOALS[stage], level: count < 3 ? 0 : 0.66 });
      retryAt += 2.25;
    }
    for (let i = items.length - 1; i >= 0; i--) {
      const item = items[i];
      const x = itemX(item);
      if (x < -40) {
        items.splice(i, 1);
        continue;
      }
      const dx = x - playerX();
      if (item.name) {
        const y = itemY(item);
        if (Math.hypot(dx, y - (ground - altitude * jumpHeight - 29)) < 51) {
          items.splice(i, 1);
          collect(item, x, y);
          break;
        }
      } else if (!dizzy && !item.hit && Math.abs(dx) < 35 && altitude * jumpHeight < (item.obstacle === 1 ? 9 : 28)) {
        item.hit = true;
        dizzy = 0.65;
        jumps = 1;
        velocity = 2.35;
        ctx.audio.play('oops');
        burst(x, ground - 14, 8, 65);
      }
    }
  }

  function oval(x, y, rx, ry, color) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU);
    c.fill();
  }

  function box(x, y, width, height, color, radius = 12) {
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

  function landscape() {
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    oval(w * 0.84, ground * 0.31, 40, 40, '#FFF7B0');
    oval(w * 0.84, ground * 0.31, 32, 32, '#FFE066');
    const distance = time * w * 0.38;
    for (let x = -100 - (distance * 0.07 % 275); x < w + 100; x += 275) {
      const y = ground * 0.37;
      oval(x, y, 58, 16, '#FFF');
      oval(x - 4, y - 14, 28, 26, '#FFF');
      oval(x + 30, y - 9, 19, 17, '#FFF');
      oval(x + 117, y - 44, 32, 10, '#FFFFFFAA');
    }
    for (let x = -(distance * 0.18 % 335); x < w + 210; x += 335) {
      oval(x, ground, 217, ground * 0.43, '#99E8D8');
    }
    for (let x = -(distance * 0.38 % 230); x < w + 160; x += 230) {
      oval(x, ground, 162, ground * 0.25, '#7FDCA1');
      oval(x + 54, ground - 38, 6, 11, '#B4F2AD');
      oval(x + 69, ground - 33, 5, 8, '#B4F2AD');
    }
    box(0, ground, w, h - ground, '#FFDA97', 0);
    box(0, ground, w, 19, '#32B880', 0);
    box(0, ground - 4, w, 12, '#AAED67', 0);
    for (let x = -(distance % 68); x < w + 68; x += 68) {
      oval(x, ground + 13, 22, 11, '#32B880');
      oval(x, ground + 6, 23, 8, '#AAED67');
      oval(x + 14, ground + 40, 8, 4, '#F4BE77');
      oval(x + 46, ground + 68, 11, 5, '#FFE9B9');
    }
  }

  function obstacle(kind, x) {
    c.save();
    c.translate(x, ground);
    if (kind === 0) {
      box(-21, -38, 42, 39, '#C47A40', 5);
      box(-19, -36, 38, 33, '#EFA65F', 4);
      box(-22, -39, 44, 10, '#FFCC82', 3);
      box(-5, -39, 10, 15, '#FFF1B7', 1);
      oval(-9, -16, 2, 3, '#764533');
      oval(9, -16, 2, 3, '#764533');
    } else if (kind === 1) {
      oval(0, -2, 32, 8, '#985642');
      oval(-8, -6, 17, 6, '#B67354');
      oval(-11, -8, 7, 2, '#EFA875');
      oval(19, -13, 4, 4, '#985642');
    } else {
      oval(0, -10, 24, 14, '#899AB5');
      oval(-3, -17, 19, 15, '#AABBD2');
      label('ᴗ ᴗ', -2, -16, 13, '#45456A');
      label('z', 17, -36, 16, '#57549F');
    }
    c.restore();
  }

  function runner() {
    const x = playerX();
    const stride = Math.sin(time * 17);
    const y = ground - 29 - altitude * jumpHeight - (jumps ? 0 : 4 * Math.abs(stride));
    const stretch = jumps ? velocity * 0.034 : -landing + 0.035 * stride;
    oval(x, ground + 2, 25 - altitude * 6, 5, '#227F6555');
    c.save();
    c.translate(x, y);
    c.rotate(dizzy ? Math.sin(dizzy * 19) * 0.48 : 0.07);
    c.scale(1 - stretch, 1 + stretch);
    for (const side of [-1, 1]) {
      oval(side * (10 + 6 * stride), 24 + side * 4 * stride, 9, 5, '#623FC6');
    }
    drawBuddyCanvas(c, ctx.character.id, 0, 0, 26, happy || finale ? 'cheer' : 'happy');
    c.restore();
    if (dizzy) {
      for (let i = 0; i < 3; i++) {
        const a = dizzy * 9 + i * TAU / 3;
        label('⭐', x + 22 * Math.cos(a), y - 38 + 5 * Math.sin(a), 14, '#FFD43B');
      }
    }
  }

  function draw() {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    landscape();
    for (const item of items) {
      const x = itemX(item);
      if (x > w + 32) continue;
      if (!item.name) {
        obstacle(item.obstacle, x);
        continue;
      }
      const y = itemY(item);
      const target = item.name === GOALS[stage];
      const r = target ? 25 + Math.sin(time * 6) : 21;
      oval(x, y + 3, r, r, '#0D77942A');
      oval(x, y, r, r, target ? '#FFB521' : '#FFFFFF');
      oval(x, y, r - 3, r - 3, target ? '#FFF8DC' : '#E4F7FF');
      label(FRUIT[item.name], x, y + 1, target ? 32 : 27, '#57364C');
      oval(x - r * 0.57, y - r * 0.6, 4, 3, '#FFF');
    }
    runner();
    for (const p of sparks) {
      c.globalAlpha = Math.min(1, p.life * 4);
      box(p.x - 2, p.y - 6, 4, 12, p.color);
      box(p.x - 6, p.y - 2, 12, 4, p.color);
    }
    c.globalAlpha = 1;
    if (popup && time - popup.start < 0.8) {
      const y = Math.max(82, popup.y - 48 - 48 * (time - popup.start));
      const x = Math.max(80, playerX());
      box(x - 74, y - 15, 148, 30, '#FFFFFFED', 15);
      label(popup.label, x, y, 16, '#5F3DC4', 136);
    }
    const left = w / 2 - 166;
    box(left, 16, 332, 52, '#3385A534', 26);
    box(left, 12, 332, 52, '#FFF', 26);
    const name = GOALS[stage] || 'Star';
    label(FRUIT[name], left + 28, 39, 29, '#232042');
    label(finale ? 'You did it!' : `Collect ${name}s!`, left + 122, 38, 18, '#232042', 145);
    box(left + 200, 20, 55, 36, '#FFF1B4', 18);
    label(`${count}/4`, left + 227, 38, 18, '#8F5500');
    label(`+${score}`, left + 291, 38, 18, '#087B5E');
    if (!finale && (time - stageStart < 3 || time >= stageStart + 13)) {
      label(count === 3 ? 'Jump for the last one!' : 'Tap twice to double jump!', w / 2, 92, 17, '#25476D');
    }
  }

  function animate(now) {
    const dt = Math.min(0.05, (now - (previous ?? now)) / 1000);
    previous = now;
    if (dpr !== (window.devicePixelRatio || 1)) resize();
    update(dt);
    draw();
    if (finale && time - finale >= 1.8) {
      events.abort();
      ctx.completeRound({ stars: 3, score, words: [...words],
        summary: 'You collected 4 apples, 4 bananas and 4 stars!' });
      return;
    }
    frame = requestAnimationFrame(animate);
  }

  beginStage();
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
      button.remove();
    },
  };
}

