(() => {
  const carousel = document.getElementById('heroCarousel');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('.hero-slide')];
  const dots = [...carousel.querySelectorAll('.hero-dot')];
  const controls = document.getElementById('heroControls');
  const pause = document.getElementById('heroPause');
  const count = document.getElementById('heroCount');
  const announcer = document.getElementById('heroAnnounce');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let playing = !reducedMotion.matches;
  let hovering = false;
  let focused = false;
  let timer;

  function updatePause() {
    pause.textContent = playing ? 'Pause' : 'Play';
    pause.setAttribute('aria-label', playing ? 'Pause automatic slide rotation' : 'Start automatic slide rotation');
  }
  function schedule() {
    clearTimeout(timer);
    if (playing && !hovering && !focused && !document.hidden) timer = setTimeout(() => show(active + 1), 7000);
  }
  function show(index, manual = false) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== active; slide.classList.toggle('is-active', i === active); });
    dots.forEach((dot, i) => i === active ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'));
    count.textContent = `${active + 1} / ${slides.length}`;
    if (manual) { playing = false; updatePause(); announcer.textContent = slides[active].getAttribute('aria-label'); }
    schedule();
  }
  document.getElementById('heroPrev').addEventListener('click', () => show(active - 1, true));
  document.getElementById('heroNext').addEventListener('click', () => show(active + 1, true));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i, true)));
  pause.addEventListener('click', () => { playing = !playing; updatePause(); schedule(); });
  carousel.addEventListener('mouseenter', () => { hovering = true; schedule(); });
  carousel.addEventListener('mouseleave', () => { hovering = false; schedule(); });
  carousel.addEventListener('focusin', () => { focused = true; schedule(); });
  carousel.addEventListener('focusout', event => { if (!carousel.contains(event.relatedTarget)) { focused = false; schedule(); } });
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', event => { if (event.matches) { playing = false; updatePause(); schedule(); } });
  controls.hidden = false;
  updatePause();
  schedule();
})();
