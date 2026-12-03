// 크레파스로 콕콕 칠한 듯한 흰 눈송이. 베이지 구역의 배경(글·그림 뒤)에만 내립니다.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // 크레파스 동그라미 도장 여섯 개를 미리 만들어 둡니다.
  const stamps = Array.from({ length: 6 }, () => {
    const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    const g = c.getContext('2d');
    g.fillStyle = '#fff';
    for (let i = 0; i < 900; i++) {
      const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * (25 + Math.random() * 5);
      g.globalAlpha = 0.45 + Math.random() * 0.55;
      g.fillRect(32 + Math.cos(a) * r, 32 + Math.sin(a) * r, 2 + Math.random() * 4, 1.5 + Math.random() * 2.5);
    }
    // 종이 결처럼 빈틈 내기
    g.globalCompositeOperation = 'destination-out';
    g.globalAlpha = 0.8;
    for (let i = 0; i < 70; i++) g.fillRect(Math.random() * 64, Math.random() * 64, 1 + Math.random() * 3, 1);
    return c;
  });
  const layers = [...document.querySelectorAll('#story, .interlude, #goods, #kit, .cameo, .walk, footer, #receive')].map((host) => {
    host.classList.add('snowy');
    const canvas = host.appendChild(Object.assign(document.createElement('canvas'), { className: 'snowfall' }));
    canvas.setAttribute('aria-hidden', 'true');
    return { host, canvas, ctx: canvas.getContext('2d') };
  });
  // 눈송이는 페이지 전체가 함께 씁니다. 그래서 구역이 맞닿은 곳에서도 끊기지 않고 이어집니다.
  let flakes = [], fw = 0, fh = 0;
  const fill = (w, h) => {
    fw = w; fh = h;
    flakes = Array.from({ length: Math.round((w * h) / 16000) }, () => ({
      x: Math.random() * w, y: Math.random() * h, size: 6 + Math.random() ** 1.6 * 20,
      v: 1.5 + Math.random() * 3, sway: Math.random() * 6.3, stamp: Math.floor(Math.random() * 6),
    }));
  };
  const draw = () => {
    const w = document.documentElement.clientWidth, h = document.documentElement.scrollHeight;
    if (w !== fw || Math.abs(h - fh) > 200) fill(w, h);
    for (const f of flakes) {
      f.y += f.v;
      f.sway += 0.11;
      if (f.y > fh + 20) { f.y = -20; f.x = Math.random() * fw; }
    }
    const boxes = layers.map((layer) => ({ layer, box: layer.host.getBoundingClientRect() })).filter(({ box }) => box.height);
    for (const { layer: { host, canvas, ctx }, box } of boxes) {
      if (box.bottom < 0 || box.top > innerHeight) continue;
      const height = host.offsetHeight, top = box.top + scrollY;
      if (canvas.height !== height || canvas.width !== w) { canvas.width = w; canvas.height = height; }
      ctx.clearRect(0, 0, w, height);
      // 눈이 없는 구역과 맞닿은 가장자리에서는 잘리지 않고 서서히 사라지게
      const joinTop = boxes.some((o) => Math.abs(o.box.bottom - box.top) < 3);
      const joinBottom = boxes.some((o) => Math.abs(o.box.top - box.bottom) < 3);
      const head = host.tagName === 'FOOTER' ? 48 : 0;
      for (const f of flakes) {
        const y = f.y - top;
        if (y < -30 || y > height + 30) continue;
        const r = f.size / 2;
        let alpha = 1;
        if (!joinTop) alpha = Math.min(alpha, (y - r - head) / 60);
        if (!joinBottom) alpha = Math.min(alpha, (height - y - r) / 60);
        if (alpha <= 0) continue;
        ctx.globalAlpha = alpha;
        ctx.drawImage(stamps[f.stamp], f.x + Math.sin(f.sway) * 7 - r, y - r, f.size, f.size);
      }
    }
  };
  setInterval(() => { if (!document.hidden) draw(); }, 83);
})();