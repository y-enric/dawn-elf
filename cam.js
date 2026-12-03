// 작업실을 왼쪽·오른쪽 버튼이나 끌기로 둘러봅니다.
(() => {
  const room = document.getElementById('room');
  let view = 0, drag = null;

  // 사진 한 장을 세로 조각으로 잘라 원통 안쪽에 세워 입체감을 냅니다. view: -0.5(왼쪽) ~ 0.5(오른쪽)
  const curve = document.getElementById('curve');
  const COUNT = 36, SPAN = 130; // 조각 수, 장면이 감싸는 각도
  const strips = Array.from({ length: COUNT }, () => curve.appendChild(document.createElement('i')));
  let radius = 0, limit = 0;
  const build = () => {
    const w = room.clientWidth, h = room.clientHeight;
    if (!w || !h) return;
    const arc = h * 3 * 1.04;
    radius = arc / ((SPAN * Math.PI) / 180);
    const step = SPAN / COUNT;
    const width = 2 * radius * Math.tan((step * Math.PI) / 360);
    limit = Math.max(0, SPAN / 2 - (Math.atan(w / 2 / radius) * 180) / Math.PI);
    room.style.perspective = `${radius}px`;
    strips.forEach((s, i) => {
      s.dataset.angle = -SPAN / 2 + step * (i + 0.5);
      s.style.cssText = `width:${width + 1.5}px;margin-left:${-width / 2}px;background-size:${width * COUNT}px 104%;background-position:${-i * width}px 50%`;
    });
    paint();
  };
  const paint = () => {
    view = Math.max(-0.5, Math.min(0.5, view));
    const yaw = view * 2 * limit;
    strips.forEach((s) => { s.style.transform = `translateZ(${radius}px) rotateY(${yaw - s.dataset.angle}deg) translateZ(${-radius}px)`; });
  };

  // 배경을 끌어서 둘러보기
  room.onpointerdown = (e) => { drag = { x: e.clientX, from: view }; room.setPointerCapture(e.pointerId); };
  room.onpointermove = (e) => {
    if (!drag) return;
    view = drag.from - (e.clientX - drag.x) / room.clientWidth;
    paint();
  };
  room.onpointerup = room.onpointercancel = () => { drag = null; };
  new ResizeObserver(build).observe(room);
  const turn = (dir) => {
    const goal = Math.max(-0.5, Math.min(0.5, Math.round(view * 2) / 2 + dir * 0.5));
    const glide = () => {
      view += (goal - view) * 0.18;
      if (Math.abs(goal - view) < 0.005) view = goal;
      paint();
      if (view !== goal) requestAnimationFrame(glide);
    };
    glide();
  };
  document.getElementById('turnL').onclick = () => turn(-1);
  document.getElementById('turnR').onclick = () => turn(1);
})();
