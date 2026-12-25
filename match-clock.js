(() => {
  const clock = document.querySelector("[data-kickoff]");
  if (!clock) return;
  const start = Date.parse(clock.dataset.kickoff);
  if (!Number.isFinite(start)) return;

  function tick() {
    const seconds = Math.ceil((start - Date.now()) / 1000);
    if (seconds <= 0) {
      clock.hidden = true;
      clock.closest("header").querySelector("b").textContent = "Матч";
      return;
    }
    const days = Math.floor(seconds / 86400);
    const time = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
      .map(value => String(value).padStart(2, "0")).join(":");
    clock.textContent = "До начала · " + (days ? days + " д. " : "") + time;
    clock.hidden = false;
    setTimeout(tick, 1000);
  }
  tick();
})();
