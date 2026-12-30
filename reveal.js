const revealItems = document.querySelectorAll(".letter-paper, .music-card, .page-nav");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0 });
  revealItems.forEach(item => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}
