// 엽서의 선물 위에 겹친 그림 층: 크레용. 마우스(또는 펜)로 누른 채 끌면 그려집니다.
// 손가락 터치로는 그리지 않아요(휴대폰에서 화면을 밀다가 낙서되지 않게). 받은 그림은 휴대폰에서도 보입니다.
const Draw = (() => {
  const W = 300, H = 225, SCALE = 2, MAX_POINTS = 900;
  const SIZE = 6, ALPHA = 0.9; // 크레용 굵기와 진하기
  const COLORS = [['남색', '#16213a'], ['빨강', '#c4261d'], ['초록', '#2f6b3a'], ['노랑', '#e8a911']];
  let strokes = [], color = 1, current = null, on = false; // 켜야만 그려집니다

  // 크레용 결은 위치로 정해서, 다시 그려도 같은 모양이 나옵니다
  const noise = (n) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };

  function paint(canvas, list) {
    const g = canvas.getContext('2d');
    g.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    g.clearRect(0, 0, W, H);
    g.globalAlpha = ALPHA;
    for (const [c, pts] of list) {
      g.fillStyle = COLORS[c][1];
      for (let i = 0; i < pts.length; i += 2) {
        const x0 = pts[i - 2] ?? pts[i], y0 = pts[i - 1] ?? pts[i + 1];
        const steps = Math.max(1, Math.ceil(Math.hypot(pts[i] - x0, pts[i + 1] - y0) / 1.2));
        for (let s = 0; s < steps; s++) {
          const x = x0 + ((pts[i] - x0) * s) / steps, y = y0 + ((pts[i + 1] - y0) * s) / steps;
          for (let k = 0; k < 9; k++) {
            const seed = i * 97 + s * 13 + k;
            g.fillRect(x + (noise(seed) - 0.5) * SIZE, y + (noise(seed + 0.5) - 0.5) * SIZE, 1.1, 1.1);
          }
        }
      }
    }
    g.globalAlpha = 1;
  }

  const pad = document.getElementById('pad');
  Object.assign(pad, { width: W * SCALE, height: H * SCALE });
  const used = () => strokes.reduce((n, s) => n + s[1].length / 2, 0);
  const at = (e) => {
    const r = pad.getBoundingClientRect();
    const fit = (v, max) => Math.round(Math.max(0, Math.min(max, v)));
    return [fit(((e.clientX - r.left) / r.width) * W, W), fit(((e.clientY - r.top) / r.height) * H, H)];
  };
  pad.addEventListener('pointerdown', (e) => {
    if (!on || e.pointerType === 'touch' || e.button !== 0 || used() >= MAX_POINTS) return;
    e.preventDefault();
    try { pad.setPointerCapture(e.pointerId); } catch { /* 캡처가 안 되어도 그릴 수 있어요 */ }
    current = [color, at(e)];
    strokes.push(current);
    paint(pad, strokes);
  });
  pad.addEventListener('pointermove', (e) => {
    if (!current || used() >= MAX_POINTS) return;
    const [x, y] = at(e), p = current[1];
    if (Math.hypot(x - p[p.length - 2], y - p[p.length - 1]) < 3) return;
    p.push(x, y);
    paint(pad, strokes);
  });
  ['pointerup', 'pointercancel'].forEach((type) => pad.addEventListener(type, () => { current = null; }));

  function buttons(root, list, label, pick) {
    list.forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      label(b, item);
      b.onclick = () => { pick(i); [...root.children].forEach((c, n) => c.setAttribute('aria-pressed', String(n === i))); };
      root.append(b);
    });
  }
  buttons(document.getElementById('inks'), COLORS, (b, c) => { b.style.background = c[1]; b.setAttribute('aria-label', c[0]); }, (i) => { color = i; });
  document.getElementById('inks').children[color].setAttribute('aria-pressed', 'true');
  const toggle = document.getElementById('crayon');
  function power(next) {
    on = next;
    current = null;
    toggle.textContent = on ? '드로잉 종료' : '드로잉 시작';
    toggle.setAttribute('aria-pressed', String(on));
    pad.classList.toggle('on', on);
  }
  toggle.onclick = () => power(!on);
  document.getElementById('undo').onclick = () => { strokes.pop(); paint(pad, strokes); };
  document.getElementById('wipe').onclick = () => { strokes = []; paint(pad, strokes); };

  // 링크에 담기: [색] + 좌표마다 36진수 두 글자
  const pack = () => strokes.map(([c, p]) => `${c}${p.map((v) => v.toString(36).padStart(2, '0')).join('')}`).join('.');
  const unpack = (text) => String(text || '').slice(0, 8000).split('.').map((s) => {
    const c = Number(s[0]);
    const p = (s.slice(1).match(/[0-9a-z]{2}/g) || []).map((v) => parseInt(v, 36));
    return COLORS[c] && p.length >= 2 ? [c, p] : null;
  }).filter(Boolean);

  return {
    reset() { power(false); strokes = []; current = null; paint(pad, strokes); },
    get: pack,
    // 받는 사람 화면: 그림이 있을 때만 보여줍니다
    show(canvas, text) {
      const list = unpack(text);
      Object.assign(canvas, { width: W * SCALE, height: H * SCALE, hidden: !list.length });
      paint(canvas, list);
    },
  };
})();
