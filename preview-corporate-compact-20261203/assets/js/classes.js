(() => {
  const carousel = document.querySelector('.class-carousel');
  if (!carousel) return;
  const track = carousel.querySelector('.class-carousel__track');
  const slides = [...track.querySelectorAll('[data-class-slide]')];
  const previous = carousel.querySelector('[data-class-prev]');
  const next = carousel.querySelector('[data-class-next]');
  const status = carousel.querySelector('[data-class-status]');
  const controls = carousel.querySelector('.class-carousel__controls');
  let selected = 0;
  let timer;
  const update = () => {
    const origin = track.getBoundingClientRect().left;
    selected = slides.reduce((best, slide, i) => Math.abs(slide.getBoundingClientRect().left - origin) < Math.abs(slides[best].getBoundingClientRect().left - origin) ? i : best, 0);
    previous.disabled = selected === 0;
    next.disabled = selected === slides.length - 1;
    status.textContent = `${slides[selected].querySelector('h3').textContent.trim()} — ${selected + 1} of ${slides.length}`;
  };
  const go = (index) => {
    const target = slides[Math.max(0, Math.min(slides.length - 1, index))];
    track.scrollTo({ left: target.offsetLeft - slides[0].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  previous.addEventListener('click', () => go(selected - 1));
  next.addEventListener('click', () => go(selected + 1));
  track.addEventListener('keydown', (event) => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    go(selected + (event.key === 'ArrowRight' ? 1 : -1));
  });
  track.addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(update, 100); }, { passive: true });
  window.addEventListener('resize', update);
  controls.hidden = false;
  update();
})();
