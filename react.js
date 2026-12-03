// 중간중간 요정을 누르면 깜짝 놀라거나, 갸웃거리거나, 폴짝 뜁니다.
(() => {
  const moods = [
    ['startle', '!', ['으앗, 깜짝이야!', '앗, 사장님인 줄 알았어요!', '간 떨어질 뻔! 요정 간은 콩알만 해요.']],
    ['tilt', '?', ['음? 저 부르셨어요?', '갸웃. 당신 혹시 산타예요?', '왜요, 제 단추 삐뚤어졌어요?']],
    ['jump', '♪', ['간지러워요, 헤헤!', '한 번 더 누르면 같이 야근이에요.', '저 일하는 중이에요. 진짜로요!']],
  ];
  document.querySelectorAll('.cameo-art, .walk i').forEach((el, index) => {
    const host = el.parentElement;
    const walking = host.classList.contains('walk');
    // 서 있는 요정은 원래 말풍선의 대사를 바꾸고, 걷는 요정은 옆에 새 말풍선을 띄웁니다.
    const bubble = walking
      ? host.appendChild(Object.assign(document.createElement('p'), { className: 'say-bubble react hand', hidden: true }))
      : host.querySelector('p');
    const usual = bubble.textContent;
    let turn = index, timer = 0;
    const poke = () => {
      const [mood, mark, lines] = moods[turn % moods.length];
      bubble.textContent = `${mark} ${lines[Math.floor(turn / moods.length) % lines.length]}`;
      turn += 1;
      sfx[mood]();
      el.classList.remove('startle', 'tilt', 'jump');
      void el.offsetWidth;
      el.classList.add(mood);
      if (walking) {
        el.style.animationPlayState = mood === 'tilt' ? 'paused' : 'paused, running';
        bubble.hidden = false;
        const box = host.getBoundingClientRect(), elf = el.getBoundingClientRect(), w = bubble.offsetWidth;
        let left = elf.right - box.left - elf.width * 0.1 + 12;
        const flip = left + w > box.width - 8;
        if (flip) left = elf.left - box.left + elf.width * 0.1 - w - 12;
        bubble.classList.toggle('flip', flip);
        bubble.style.left = `${Math.max(8, left)}px`;
        bubble.style.top = `${elf.top - box.top + elf.height * 0.16}px`;
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (walking) bubble.hidden = true;
        else bubble.textContent = usual;
        el.classList.remove(mood);
        el.style.animationPlayState = '';
      }, 2200);
    };
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `${el.getAttribute('aria-label') ?? '걸어가는 요정'}. 누르면 반응해요`);
    el.addEventListener('click', poke);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } });
  });
  document.querySelector('.walk[aria-hidden]')?.removeAttribute('aria-hidden');
})();