/* Each attack locks its aim before the windup. The same shapes drive damage and paint. */
const BOSS_ATTACKS = {
  relogio: [
    {name: 'Batida da oficina', shape: 'pulse', rx: 12, ry: 6, windup: 21, low: true},
    {name: 'Investida mecânica', shape: 'dash', reach: 40, ry: 3.8, windup: 18}
  ],
  nevoa: [
    {name: 'Raízes do bosque', shape: 'pulse', rx: 14, ry: 6.5, windup: 22, low: true},
    {name: 'Eco da floresta', shape: 'double', rx: 8, ry: 4.8, windup: 20}
  ],
  ia: [
    {name: 'Feixe de leitura', shape: 'column', rx: 5.4, windup: 19},
    {name: 'Varredura de dados', shape: 'lane', length: 45, ry: 3.5, windup: 20, low: true}
  ],
  esfinge: [
    {name: 'Martelo do marceneiro', shape: 'pulse', rx: 15, ry: 7, windup: 23, low: true},
    {name: 'Corte transversal', shape: 'dash', reach: 45, ry: 4.1, windup: 22}
  ],
  fenix: [
    {name: 'Chamas em cruz', shape: 'cross', length: 32, rx: 4.4, ry: 3.3, windup: 24},
    {name: 'Brasas gêmeas', shape: 'double', rx: 9.5, ry: 5, windup: 21, low: true}
  ]
};
const BOSS_ACTIVE_TICKS = 7;
const ellipseArea = (x, y, rx, ry) => ({type: 'ellipse', x, y, rx, ry});
const rectArea = (x, y, x2, y2) => ({type: 'rect', x, y, x2, y2});

function planBossAttack(o, w, pattern) {
  const maxX = w.bounds.maxX;
  const x = clamp(w.px, 7, maxX), y = clamp(w.py, GROUND_TOP, GROUND_BOTTOM);
  const row = (x1, x2, center) => rectArea(clamp(Math.min(x1, x2), 4, maxX + 3), center - pattern.ry, clamp(Math.max(x1, x2), 4, maxX + 3), center + pattern.ry);
  const column = () => rectArea(x - pattern.rx, GROUND_TOP, x + pattern.rx, GROUND_BOTTOM);
  let areas, endX, endY;
  switch (pattern.shape) {
    case 'dash': {
      const dir = x < o.x ? -1 : 1;
      endX = clamp(x + dir * 9, Math.max(7, o.x - pattern.reach), Math.min(maxX, o.x + pattern.reach));
      endY = clamp(y, GROUND_TOP, GROUND_BOTTOM);
      areas = [{type: 'sweep', x: o.x, y: o.y, x2: endX, y2: endY, r: pattern.ry}];
      break;
    }
    case 'column': areas = [column()]; break;
    case 'lane': areas = [row(x - pattern.length, x + pattern.length, y)]; break;
    case 'cross': areas = [row(x - pattern.length, x + pattern.length, y), column()]; break;
    case 'double': {
      const sign = x > o.x ? 1 : -1;
      const secondX = clamp(x + sign * 15, 7, maxX);
      areas = [
        ellipseArea(x, y, pattern.rx, pattern.ry),
        ellipseArea(secondX === x ? x - sign * 15 : secondX, clamp(y + (y < 83 ? 5 : -5), GROUND_TOP, GROUND_BOTTOM), pattern.rx, pattern.ry)
      ];
      break;
    }
    default: areas = [ellipseArea(x, y, pattern.rx, pattern.ry)];
  }
  return {pattern, areas, x, y, startX: o.x, startY: o.y, endX, endY, hit: false};
}

function areaContains(area, x, y) {
  if (area.type === 'rect') return x >= area.x && x <= area.x2 && y >= area.y && y <= area.y2;
  if (area.type === 'ellipse') return ((x - area.x) / area.rx) ** 2 + ((y - area.y) / area.ry) ** 2 <= 1;
  const dx = area.x2 - area.x, dy = area.y2 - area.y;
  const along = clamp(((x - area.x) * dx + (y - area.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(x - area.x - dx * along, y - area.y - dy * along) <= area.r;
}

function bossTick(w, o) {
  const c = o.combat, patterns = BOSS_ATTACKS[o.t];
  if (w.i === 0 && w.items && !w.items[0].g && c.last == null) return;
  if (w.memoryState && (w.memoryState.locked || w.px <= w.memoryState.pads.at(-1).x + 12)) {
    c.phase = 'patrol';
    c.remaining = 18;
    c.attack = null;
    return;
  }
  if (c.remaining > 0) c.remaining--;
  if (c.phase === 'windup') {
    if (c.remaining) return;
    c.phase = 'active';
    c.remaining = BOSS_ACTIVE_TICKS;
  } else if (c.phase === 'active' && !c.remaining) {
    c.phase = 'recover';
    c.remaining = 28;
    return;
  } else if (c.phase === 'recover') {
    if (c.remaining) return;
    c.phase = 'patrol';
    c.remaining = 25;
    c.attack = null;
  }
  if (c.phase === 'active') {
    const a = c.attack;
    if (a.pattern.shape === 'dash') {
      const progress = (BOSS_ACTIVE_TICKS + 1 - c.remaining) / BOSS_ACTIVE_TICKS;
      o.x = lerp(a.startX, a.endX, progress);
      o.y = lerp(a.startY, a.endY, progress);
    }
    // A low strike lands once. Its animation can outlast the hero's jump.
    const canHit = !a.pattern.low || (c.remaining === BOSS_ACTIVE_TICKS && w.z < 2);
    if (!a.hit && canHit && !w.inv && !w.dash && a.areas.some(area => areaContains(area, w.px, w.py))) {
      a.hit = true;
      hurt(w, o);
    }
    return;
  }
  const dx = w.px - o.x, dy = w.py - o.y;
  const distance = Math.hypot(dx, dy * 1.5);
  if (!c.remaining && distance < 47) {
    // Alternate patterns; proximity determines which one opens each encounter.
    const initial = distance < 19 ? 0 : 1;
    c.last = c.last == null ? initial : (c.last + 1) % patterns.length;
    const tutorial = w.i === 0 && w.items && !w.tutorialWarning;
    const base = tutorial ? {...patterns[0], windup: 45, low: false, tutorial:true} : patterns[c.last];
    const windup = base.windup + (tutorial ? 0 : 12);
    const pattern = {...base, windup: SET.calm || w.calm ? Math.ceil(windup * 1.35) : windup};
    c.attack = planBossAttack(o, w, pattern);
    if (tutorial) { w.tutorialWarning = true; c.last = 0; }
    citySound('warning');
    c.phase = 'windup';
    c.remaining = c.attack.pattern.windup;
    o.d = dx < 0 ? -1 : 1;
    return;
  }
  const left = Math.max(34, o.home - 24), right = Math.min(w.bounds.maxX, o.home + 24);
  const toward = distance < 31 && Math.abs(dx) > 11 ? Math.sign(dx) : o.d;
  const nx = o.x + toward * o.baseSpeed, ny = approach(o.y, o.y0, .48);
  if (nx < left || nx > right) {
    o.x = approach(o.x, clamp(nx, left, right), o.baseSpeed);
    o.d = nx < left ? 1 : -1;
  } else { o.x = nx; o.d = toward; }
  o.y = ny;
}

function paintBossZone(ctx, o) {
  const c = o.combat;
  if (!c || (c.phase !== 'windup' && c.phase !== 'active')) return;
  const active = c.phase === 'active', a = c.attack;
  ctx.save();
  ctx.beginPath();
  ctx.rect(4, GROUND_TOP, 328, GROUND_BOTTOM - GROUND_TOP);
  ctx.clip();
  ctx.strokeStyle = SET.contrast ? '#fff189' : active ? '#fff1ad' : a.pattern.low ? '#ffe07e' : '#ff9a82';
  ctx.fillStyle = SET.contrast ? active ? '#b43626e6' : '#531b21ca' : active ? '#ff9c4877' : a.pattern.low ? '#ffca4044' : '#ff586044';
  ctx.lineWidth = SET.contrast ? 1.3 : active ? .85 : .56;
  const cue=bossWarning(a.pattern);
  ctx.setLineDash(active?[]:cue.kind==='jump'?[.75,.8]:cue.kind==='dodge'?[3,.85]:[1.4,.7]);
  for (const s of a.areas) {
    ctx.beginPath();
    if (s.type === 'rect') ctx.rect(s.x, s.y, s.x2 - s.x, s.y2 - s.y);
    else if (s.type === 'ellipse') ctx.ellipse(s.x, s.y, s.rx, s.ry, 0, 0, Math.PI * 2);
    else {
      const theta = Math.atan2(s.y2 - s.y, s.x2 - s.x);
      ctx.arc(s.x, s.y, s.r, theta + Math.PI / 2, theta + Math.PI * 1.5);
      ctx.arc(s.x2, s.y2, s.r, theta - Math.PI / 2, theta + Math.PI / 2);
      ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function bossWarning(pattern){
  if(pattern.low)return {kind:'jump',symbol:'▲',title:'Pule',label:TOUCH_CITY.matches?'Pule · toque em Pular':'Pule · tecla J'};
  if(pattern.tutorial||pattern.shape==='dash'){
    return {kind:'dodge',symbol:'◆',title:'Esquive',label:TOUCH_CITY.matches?'Esquive · toque em Esquiva':'Esquive · tecla Espaço'};
  }
  return {kind:'leave',symbol:'■',title:'Saia da área',label:'Saia do contorno marcado'};
}
