(() => {
  const canvas = document.createElement('canvas');
  canvas.id = 'opening-animation';
  canvas.width = 1280;
  canvas.height = 800;
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);

  const ctx = canvas.getContext('2d');
  const heroes = [
    {index:2, x:146, y:86, height:23, delay:.48},
    {index:0, x:82, y:87, height:23, delay:0},
    {index:1, x:98, y:90, height:27, delay:.12},
    {index:4, x:114, y:92, height:25, delay:.24},
    {index:3, x:130, y:90, height:25, delay:.36}
  ];
  let animation = 0, previous = 0, elapsed = 0, screen, enteredAt = 0;

  function render(time) {
    if (!globalThis.SENAC_ART_REPORT) return;
    const density=window.devicePixelRatio||1;
    const width=Math.round(innerWidth*density),height=Math.round(innerHeight*density);
    if(canvas.width!==width)canvas.width=width;
    if(canvas.height!==height)canvas.height=height;
    const scale=height/ARENA_HEIGHT,span=width/scale;
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.imageSmoothingEnabled=false;
    if (screen === 'journey' || screen === 'training' || screen === 'quick') {
      const world = screen === 'training' ? 1 : screen === 'quick' ? 4 : clamp(S.ph, 0, P.length - 1);
      const camera = [27, 8, 8, 8, 94][world];
      SENAC_MODULAR_DEBUG.render(world, camera + Math.sin(time * .32) * 3, time * 20, ctx);
      return;
    }
    const opening = screen === 'opening';
    const facadeX=SENAC_MODULAR_DEBUG.landmarkCenter(1), anchor=span<110?.54:.74;
    const camera = facadeX-span*anchor + (opening ? 0 : Math.sin(time * .19) * 2);
    SENAC_MODULAR_DEBUG.render(1, camera, time * (opening ? 30 : 20), ctx, opening);
    if (screen === 'opening' || screen === 'welcome') {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const entrance = facadeX + 1 - camera;
      const glow = ctx.createRadialGradient(entrance, 67, 1, entrance, 67, 13);
      glow.addColorStop(0, '#ffd899');
      glow.addColorStop(1, '#ffd89900');
      ctx.globalAlpha = .14 + .06 * Math.sin(time * 1.6);
      ctx.fillStyle = glow;
      ctx.fillRect(entrance - 13, 54, 26, 26);
      ctx.restore();
      heroes.forEach(({index,x,y,height,delay}) => {
        const entering = screen === 'opening' && !SET.reduced;
        const progress = entering ? clamp((time - enteredAt - delay) / 1.12, 0, 1) : 1;
        const walking = progress < 1;
        const offset = 29 * (1 - progress) ** 1.35;
        const width = height * 2 / 3;
        ctx.save();
        ctx.translate(x+offset+facadeX-camera-111,y);
        ctx.fillStyle = '#08121e82';
        ctx.beginPath();
        ctx.ellipse(0, 0, width * .42, 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
        const step = Math.sin(progress * Math.PI * 8);
        const lift = walking ? Math.abs(step) * .8 : SET.reduced ? 0 : .28 * Math.sin(time * 2 + index);
        if (walking) { ctx.scale(-1, 1); ctx.rotate(.075 + step * .04); }
        const frame = walking ? 1 + Math.floor(progress * 16) % 4 : 0;
        ctx.drawImage(chFrame(CH[index], walking ? 's' : 'f', frame, 0), -width / 2, -height - lift, width, height);
        ctx.restore();
      });
    }
    const motes = opening && !SET.reduced ? 18 : 0;
    for (let i = 0; i < motes; i++) {
      const x = (i * 37 + time * (1 + i % 3) + 12) % span;
      const y = 43 + (i * 17) % 53 - Math.sin(i + time * .55) * 2.8;
      ctx.globalAlpha = .27 + .2 * Math.sin(i + time * 1.6);
      ctx.fillStyle = i % 4 ? '#ffcf85' : '#88dcf2';
      const size = opening && i % 6 === 0 ? .65 : .34;
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;
  }

  function tick(now) {
    if (now - previous >= 42) {
      elapsed += Math.min((now - previous) / 1000, .1);
      previous = now;
      render(elapsed);
    }
    animation = requestAnimationFrame(tick);
  }

  function sync() {
    const nextScreen = document.body.dataset.intro;
    if (nextScreen !== screen) { screen = nextScreen; enteredAt = elapsed; }
    canvas.hidden = !screen || screen === 'training';
    const active = !canvas.hidden && !SET.reduced && !document.hidden;
    if (!canvas.hidden) render(SET.reduced ? 0 : elapsed);
    if (active && !animation) {
      previous = performance.now();
      animation = requestAnimationFrame(tick);
    } else if (!active && animation) {
      cancelAnimationFrame(animation);
      animation = 0;
    }
  }

  new MutationObserver(sync).observe(document.body, {attributes:true, attributeFilter:['data-intro', 'class']});
  document.addEventListener('visibilitychange', sync);
  addEventListener('resize',sync);
  SENAC_WORLD_ART_READY.then(sync);
  SENAC_HERO_ART_READY.then(sync);
  sync();
  globalThis.SENAC_OPENING_ANIMATION = {render, refresh:sync, get running(){return Boolean(animation)}, canvas};
})();
