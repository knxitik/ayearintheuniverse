(() => {
  const canvas = document.getElementById("stars");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, stars = [];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({length: Math.min(150, Math.floor(width * height / 6500))}, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.25 + .25, a: Math.random() * .65 + .2,
      phase: Math.random() * Math.PI * 2, speed: Math.random() * .012 + .003
    }));
  }
  function draw(time = 0) {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      const pulse = reduceMotion ? 0 : Math.sin(time * s.speed + s.phase) * .18;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240, 223, 189, ${Math.max(.08, s.a + pulse)})`;
      ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  window.addEventListener("resize", () => {
    resize();
    if (reduceMotion) draw();
  });
  resize(); draw();
})();
