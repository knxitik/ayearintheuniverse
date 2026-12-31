// Quiet, layered waves behind the page content.
(() => {
  const canvas = document.getElementById("ocean");
  const ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width, height, frame;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (motion.matches) draw(0);
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    for (let layer = 0; layer < 3; layer++) {
      const baseline = height * (.72 + layer * .09);
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + 12; x += 12) {
        const y = baseline + Math.sin(x / (100 + layer * 40) + time / (3500 + layer * 800)) * (10 + layer * 4)
          + Math.sin(x / 210 - time / 5200) * 8;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = ["rgba(48, 116, 148, .15)", "rgba(28, 90, 122, .24)", "rgba(13, 52, 80, .35)"][layer];
      ctx.fill();
    }
    if (!motion.matches) frame = requestAnimationFrame(draw);
  }

  function restart() {
    cancelAnimationFrame(frame);
    resize();
    if (!motion.matches) frame = requestAnimationFrame(draw);
  }
  window.addEventListener("resize", restart);
  motion.addEventListener("change", restart);
  restart();
})();
