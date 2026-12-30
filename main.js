const openButton = document.getElementById("openEnvelope");
if (openButton) {
  openButton.addEventListener("click", () => {
    if (openButton.disabled) return;
    openButton.disabled = true;
    document.body.classList.add("leaving");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => { window.location.href = "letter.html"; }, reduceMotion ? 0 : 1050);
  });

  // Restore the opening when returning with the browser's Back button.
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("leaving");
    openButton.disabled = false;
  });
}
