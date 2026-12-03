// data-motion="up|left|right|zoom"  스크롤 등장
// data-parallax="0.2"               스크롤 시차
// data-float                        둥실 떠다니기
// data-tilt                         마우스 따라 기울기
// data-count="120"                  숫자 올라가기
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('[data-count]');
  if (reduced) {
    counters.forEach((el) => (el.textContent = el.dataset.count));
    return;
  }

  document.documentElement.classList.add('motion-ready');

  const count = (el) => {
    const end = Number(el.dataset.count);
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / 1200, 1);
      el.textContent = Math.round(end * (1 - (1 - t) ** 3));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-visible');
      if (target.dataset.count) count(target);
      observer.unobserve(target);
    }
  }, { threshold: 0.15 });
  document.querySelectorAll('[data-motion], [data-count]').forEach((el) => observer.observe(el));

  const layers = document.querySelectorAll('[data-parallax]');
  addEventListener('scroll', () => {
    layers.forEach((el) => (el.style.translate = `0 ${scrollY * Number(el.dataset.parallax)}px`));
  }, { passive: true });

  document.querySelectorAll('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 14}deg`;
    });
    el.addEventListener('pointerleave', () => (el.style.rotate = 'none'));
  });
})();
