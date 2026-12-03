// 스톱모션: 4x2 프레임 시트를 한 컷씩 넘깁니다. 화면에 보일 때만 돌아갑니다.
// data-frames 번호 8부터는 data-sheets 에 적은 다음 시트를 씁니다.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-frames]').forEach((el) => {
    const frames = el.dataset.frames.split(',').map(Number);
    const captions = el.dataset.captions?.split('|');
    const caption = el.parentElement.querySelector('[data-caption]');
    const more = el.dataset.sheets?.split(',') ?? [];
    const first = getComputedStyle(el).backgroundImage;
    more.forEach((src) => { new Image().src = src; });
    let n = 0, timer = 0;
    const show = (i) => {
      const f = frames[i], k = f % 8;
      if (more.length) el.style.backgroundImage = f > 7 ? `url(${more[Math.floor(f / 8) - 1]})` : first;
      el.style.backgroundPosition = `${((k % 4) * 100) / 3}% ${k < 4 ? 0 : 100}%`;
      if (captions && captions[i]) caption.textContent = captions[i];
    };
    if (still) return show(frames.length - 1);
    new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(() => show((n = (n + 1) % frames.length)), Number(el.dataset.speed));
    }).observe(el);
  });
})();