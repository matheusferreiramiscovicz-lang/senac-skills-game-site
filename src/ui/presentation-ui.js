(() => {

  let animation = 0, lastPaint = 0, elapsed = 0;
  function paint(time) {
    if (!globalThis.SENAC_ART_REPORT) return;
    const cards = app.querySelectorAll('.mode-art');
    cards.forEach((canvas, i) => {
      const world = Number(canvas.dataset.world ?? i);
      const start = Number(canvas.dataset.camera ?? (world === 4 ? 94 : 0));
      const camera = Math.max(0, start + Math.sin(time * .7 + i) * 3);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(canvas.width / ARENA_VIEW, 0, 0, canvas.height / ARENA_HEIGHT, 0, 0);
      ctx.imageSmoothingEnabled = false;
      SENAC_MODULAR_DEBUG.render(world, camera, time * 20, ctx);
    });
  }

  function tick(now) {
    if (now - lastPaint >= 85) {
      elapsed += Math.min((now - lastPaint) / 1000, .15);
      lastPaint = now;
      paint(elapsed);
    }
    animation = requestAnimationFrame(tick);
  }

  function sync() {
    const visible = document.body.dataset.intro === 'modes';
    const active = visible && !document.hidden && !SET.reduced;
    if (visible) paint(SET.reduced ? 0 : elapsed);
    if (active && !animation) {
      lastPaint = performance.now();
      animation = requestAnimationFrame(tick);
    } else if (!active && animation) {
      cancelAnimationFrame(animation);
      animation = 0;
    }
  }

  new MutationObserver(sync).observe(document.body, {attributes:true, attributeFilter:['data-intro', 'class']});
  document.addEventListener('visibilitychange', sync);
  SENAC_WORLD_ART_READY.then(sync);
  globalThis.SENAC_MENU_ANIMATION = {get running(){return Boolean(animation)}, refresh:sync};
})();
