const $ = (id) => document.getElementById(id);

// ---------- 상품 데이터 (이미지 시트는 4칸 x 2줄) ----------
// [이름, 그림 시트, 칸 번호, 벨트에서의 크기]
const BOXES = [
  ['빨간 상자', 'sheet-pack', 0, 1], ['산타 양말', 'sheet-pack', 1, 1.05], ['초록 가방', 'sheet-pack', 2, 1.15], ['소포 상자', 'sheet-pack', 3, 0.9],
  ['왕 큰 상자', 'sheet-pack2', 0, 1.35], ['콩알 상자', 'sheet-pack2', 1, 1.05], ['모자 상자', 'sheet-pack2', 2, 1.2], ['체크 보따리', 'sheet-pack2', 3, 1.15],
];
const DECOS = [
  ['빨간 끈', 'sheet-pack', 4, 0.95], ['별 씰', 'sheet-pack', 5, 0.8], ['호랑가시', 'sheet-pack', 6, 1.05], ['황동 방울', 'sheet-pack', 7, 0.8],
  ['지팡이 사탕', 'sheet-pack2', 4, 1.15], ['솔방울', 'sheet-pack2', 5, 0.85], ['단추 눈 쿠키', 'sheet-pack2', 6, 1.05], ['꼬마 리스', 'sheet-pack2', 7, 1.2],
];
const SHAPES = [
  { name: '긴 병', hint: '찰랑거려요', items: ['와인', '딸기청', '디퓨저'] },
  { name: '둥근 통', hint: '데굴 굴러가요', items: ['향초', '머그컵', '핸드크림'] },
  { name: '납작 네모', hint: '바스락거려요', items: ['초콜릿', '쿠키 틴', '수면 안대'] },
  { name: '선 봉지', hint: '달콤 고소한 냄새', items: ['원두', '수제 사탕', '견과 믹스'] },
  { name: '동그란 돔', hint: '폭신해 보여요', items: ['딸기 케이크', '무선 헤드폰', '털모자'] },
  { name: '긴 막대', hint: '요정 키의 두 배', items: ['접이식 우산', '산타 코스프레 옷', '니트 목도리'] },
  { name: '말랑 덩어리', hint: '안으면 포근할지도', items: ['곰 인형', '왁뿌볼', '벨벳 쿠션'] },
  { name: '작은 상자', hint: '달그락', items: ['립밤', '충전식 손난로', '털실 양말'] },
];
const SHEETS = ['sheet-a', 'sheet-b', 'sheet-c'];

const spot = (i) => `${((i % 4) * 100) / 3}% ${i < 4 ? 0 : 100}%`;
const artStyle = (sheet, i) => `background-image:url(assets/${sheet.replace('sheet', 'cut')}.png);background-position:${spot(i)}`;
const art = (sheet, i) => `<span class="art" style="display:block;${artStyle(sheet, i)}" aria-hidden="true"></span>`;
const setArt = (el, sheet, i) => { el.style.cssText = artStyle(sheet, i); };

// 물건마다 다른 값. 온라인 시중가를 참고해 어림한 예시 가격입니다.
const PRICE = {
  '와인': 15000, '딸기청': 13000, '디퓨저': 12000, '향초': 9000, '머그컵': 13000, '핸드크림': 11000,
  '초콜릿': 12000, '쿠키 틴': 14000, '수면 안대': 11000, '원두': 12000, '수제 사탕': 9000, '견과 믹스': 9000,
  '딸기 케이크': 28000, '무선 헤드폰': 39000, '털모자': 12000, '접이식 우산': 9000, '산타 코스프레 옷': 19000, '니트 목도리': 18000,
  '곰 인형': 18000, '왁뿌볼': 9000, '벨벳 쿠션': 18000, '립밤': 9000, '충전식 손난로': 15000, '털실 양말': 10000,
};
// 두 선물이 가끔 합쳐져 나오는 특별 선물 (그림: assets/cut-x.png)
const FUSIONS = ['눈 내리는 스노우볼', '산타 곰', '크리스마스 한 상 바구니', '별빛 랜턴'];
const FUSE_RATE = 0.15; // 두 개 이상 담았을 때 합쳐질 확률
const MAX_ITEMS = 3;
// 담은 것 하나: [그림자, 종류] 또는 합쳐진 것 [특별번호, 그림자, 종류, 그림자, 종류]
const nameOf = (s, k) => SHAPES[s].items[k];
const info = (it) => {
  if (it.length === 5) {
    const [x, s1, k1, s2, k2] = it;
    return { name: FUSIONS[x], sheet: 'sheet-x', i: x, price: PRICE[nameOf(s1, k1)] + PRICE[nameOf(s2, k2)], from: `${nameOf(s1, k1)} + ${nameOf(s2, k2)}` };
  }
  const [s, k] = it;
  return { name: nameOf(s, k), sheet: SHEETS[k], i: s, price: PRICE[nameOf(s, k)] };
};
const won = (n) => `${n.toLocaleString()}원`;
const priceRange = (s) => {
  const list = s.items.map((name) => PRICE[name]);
  return `${Math.min(...list).toLocaleString()}~${won(Math.max(...list))}`;
};

// ---------- 소리 (파일 없이 합성, 처음엔 꺼짐) ----------
let audio, sound = false;
function tone(freq, length = 0.12, type = 'triangle', delay = 0, volume = 0.08) {
  if (!sound) return;
  const t = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + length);
}
const sfx = {
  pick: () => { tone(520, 0.08); tone(780, 0.1, 'triangle', 0.06); },
  bell: () => [1320, 1760, 2093].forEach((f, i) => tone(f, 0.5, 'sine', i * 0.12, 0.05)),
  stamp: () => tone(90, 0.25, 'square', 0, 0.12),
  belt: () => tone(140, 0.03, 'square', 0, 0.02),
  click: () => tone(1150, 0.06, 'sine', 0, 0.06),
  // 요정 반응: 깜짝(위로 삑), 갸웃(두 음 물음), 폴짝(통통통)
  startle: () => { tone(500, 0.08, 'square', 0, 0.05); tone(1200, 0.18, 'square', 0.07, 0.05); },
  tilt: () => { tone(660, 0.14, 'triangle'); tone(880, 0.22, 'triangle', 0.16); },
  jump: () => [660, 880, 1175].forEach((f, i) => tone(f, 0.1, 'triangle', i * 0.1)),
};
// 버튼과 메뉴를 누를 때 톡 소리 (따로 소리가 있는 곳은 제외)
addEventListener('click', (e) => {
  if (e.target.closest('a, .btn, #counts button, .inside button, #open')) sfx.click();
});
document.querySelector('.elf').addEventListener('click', () => sfx.jump());
// 배경음악: 저작권이 끝난 캐럴 '징글벨' 후렴을 오르골 소리로 직접 만듭니다. [음(Hz), 박자]
const [C, D, E, F, G] = [523.25, 587.33, 659.25, 698.46, 783.99];
const SONG = [
  [E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,0.5],[E,4],
  [F,1],[F,1],[F,1.5],[F,0.5],[F,1],[E,1],[E,1],[E,0.5],[E,0.5],[E,1],[D,1],[D,1],[E,1],[D,2],[G,2],
  [E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,0.5],[E,4],
  [F,1],[F,1],[F,1.5],[F,0.5],[F,1],[E,1],[E,1],[E,0.5],[E,0.5],[G,1],[G,1],[F,1],[D,1],[C,4],
];
let music = null, musicTimer = 0;
function playSong() {
  const beat = 0.27;
  let t = audio.currentTime + 0.1;
  SONG.forEach(([freq, len], n) => {
    [[freq, 0.07], [freq * 2, 0.018], ...(n % 4 === 0 ? [[freq / 4, 0.06]] : [])].forEach(([f, v]) => {
      const osc = audio.createOscillator(), gain = audio.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      gain.gain.setValueAtTime(v, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + len * beat + 0.35);
      osc.connect(gain).connect(music);
      osc.start(t);
      osc.stop(t + len * beat + 0.4);
    });
    t += len * beat;
  });
  musicTimer = setTimeout(playSong, (t - audio.currentTime + 1.2) * 1000);
}
function setMusic(on) {
  clearTimeout(musicTimer);
  music?.disconnect();
  music = null;
  if (!on) return;
  music = audio.createGain();
  music.connect(audio.destination);
  playSong();
}
document.addEventListener('visibilitychange', () => { if (audio && sound) document.hidden ? audio.suspend() : audio.resume(); });
$('mute').onclick = () => {
  sound = !sound;
  if (sound) { audio ??= new AudioContext(); audio.resume(); sfx.bell(); }
  setMusic(sound);
  $('mute').textContent = sound ? '소리 끄기' : '소리 켜기';
  $('mute').setAttribute('aria-pressed', String(!sound));
};

// ---------- 둘러보기 ----------
const pano = $('pano'), inner = $('panoInner');
let panX = null, drag = null;
function pan(x) {
  const min = Math.min(0, pano.clientWidth - inner.offsetWidth);
  panX = Math.max(min, Math.min(0, x));
  inner.style.transform = `translateX(${panX}px)`;
}
const center = () => pan((pano.clientWidth - inner.offsetWidth) / 2);
pano.onpointerdown = (e) => {
  if (e.target.closest('.spot')) return;
  drag = { x: e.clientX, from: panX };
  pano.setPointerCapture(e.pointerId);
};
pano.onpointermove = (e) => { if (drag) pan(drag.from + (e.clientX - drag.x) * 1.3); };
pano.onpointerup = pano.onpointercancel = () => { drag = null; };
pano.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); pan(panX + 120); }
  if (e.key === 'ArrowRight') { e.preventDefault(); pan(panX - 120); }
};
document.querySelectorAll('[data-pan]').forEach((b) => { b.onclick = () => pan(panX + b.dataset.pan * pano.clientWidth * 0.6); });
// 누른 점 바로 옆에 말풍선을 띄웁니다. 화면 밖으로 나가지 않게 좌우·위아래를 맞춥니다.
const bubble = inner.appendChild(Object.assign(document.createElement('p'), { className: 'say-bubble hand' }));
bubble.setAttribute('aria-live', 'polite');
bubble.hidden = true;
function say(b) {
  bubble.textContent = b.dataset.note;
  bubble.hidden = false;
  const view = pano.getBoundingClientRect(), base = inner.getBoundingClientRect(), dot = b.getBoundingClientRect();
  const x = dot.left + dot.width / 2, w = bubble.offsetWidth, h = bubble.offsetHeight;
  const left = Math.max(view.left + 8, Math.min(view.right - w - 8, x - w / 2));
  const below = dot.top - view.top < h + 20;
  bubble.classList.toggle('below', below);
  bubble.style.left = `${left - base.left}px`;
  bubble.style.top = `${(below ? dot.bottom + 14 : dot.top - h - 14) - base.top}px`;
  bubble.style.setProperty('--tail', `${x - left}px`);
}
// ---------- 작업실 점마다 다른 효과음 (파일 없이 합성) ----------
// 잡음 한 토막을 걸러서 바람, 종이, 딸깍 소리를 만듭니다.
function noise(delay, length, type, from, to, volume, attack = 0.005) {
  if (!sound) return;
  const t = audio.currentTime + delay;
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * length), audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = audio.createBufferSource(), filter = audio.createBiquadFilter(), gain = audio.createGain();
  src.buffer = buffer;
  filter.type = type;
  filter.frequency.setValueAtTime(from, t);
  filter.frequency.linearRampToValueAtTime(to, t + length);
  gain.gain.setValueAtTime(0.001, t);
  gain.gain.linearRampToValueAtTime(volume, t + attack);
  gain.gain.exponentialRampToValueAtTime(0.001, t + length);
  src.connect(filter).connect(gain).connect(audio.destination);
  src.start(t);
}
const SPOT_SOUNDS = {
  // 쾅! 낮게 내려앉는 도장
  '도장': () => { tone(110, 0.22, 'sine', 0, 0.35); tone(55, 0.4, 'sine', 0, 0.3); noise(0, 0.12, 'lowpass', 900, 200, 0.4); },
  // 사각사각 종이 스치는 소리
  '포장지': () => [0, 0.14, 0.26, 0.45, 0.58].forEach((at) => noise(at, 0.13, 'highpass', 2500 + Math.random() * 2500, 5000, 0.16, 0.05)),
  // 딸깍, 딸깍
  '작업등': () => [0, 0.28].forEach((at) => { noise(at, 0.03, 'bandpass', 3200, 3200, 0.5, 0.001); tone(1900, 0.025, 'square', at, 0.04); }),
  // 휘이잉 겨울바람
  '창문': () => { noise(0, 2.8, 'bandpass', 300, 900, 0.5, 1.1); noise(0.8, 2.4, 'bandpass', 1100, 400, 0.22, 0.9); },
  // 덜컹덜컹 벨트
  '벨트': () => Array.from({ length: 7 }, (_, i) => i * 0.16).forEach((at) => { tone(95, 0.07, 'square', at, 0.09); noise(at + 0.08, 0.05, 'lowpass', 700, 300, 0.2); }),
  // 쨍 하는 머그컵
  '머그': () => [2210, 3340, 4470].forEach((f, i) => tone(f, 0.55 - i * 0.12, 'sine', 0, 0.07)),
};
function spotSound(name) { (SPOT_SOUNDS[name] ?? sfx.pick)(); if (name === '창문') flurry(); }
// 창문을 누르면 눈발이 잠깐 흩날립니다.
function flurry() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 60; i++) {
    const dot = pano.appendChild(Object.assign(document.createElement('i'), { className: 'flurry' }));
    const size = 4 + Math.random() * 9;
    dot.style.cssText = `left:${Math.random() * 110 - 10}%;width:${size}px;height:${size}px`;
    dot.animate([{ translate: '0 0' }, { translate: `${60 + Math.random() * 140}px ${pano.clientHeight + 40}px` }],
      { duration: 1400 + Math.random() * 1400, delay: Math.random() * 800, easing: 'steps(24)', fill: 'backwards' }).onfinish = () => dot.remove();
  }
}
document.querySelectorAll('.spot').forEach((b) => {
  b.onclick = () => { say(b); spotSound(b.dataset.sound || b.textContent.trim()); };
  b.onfocus = () => {
    pano.scrollLeft = 0;
    pan(pano.clientWidth / 2 - (parseFloat(b.style.left) / 100) * inner.offsetWidth);
  };
});
addEventListener('resize', center);
addEventListener('load', center);
center();

// ---------- 선물 캘린더 (문을 열면 후보 세 가지) ----------
const ABOUT = {
  '와인': '어른들 저녁 식탁에 올리는 한 병이에요. 병 그림자를 보고 다들 제일 먼저 이걸 떠올려요.',
  '딸기청': '따뜻한 물에 타면 딸기차, 우유에 타면 딸기우유예요. 와인인 줄 알았다면 향으로 위로해 드릴게요.',
  '디퓨저': '나무 막대를 꽂아 두면 방에 은은한 향이 퍼져요. 병 그림자라서 다들 마시는 건 줄 알아요. 마시면 안 돼요!',
  '향초': '불 켜면 방이 노랗게 따뜻해져요. 켜 두고 잠들면 안 돼요!',
  '머그컵': '따뜻한 걸 담으면 손까지 데워져요. 책상 위에서 매일 당신 생각이 날 거예요.',
  '핸드크림': '겨울 손이 거칠 때 꼭 필요해요. 저도 끈 묶고 나면 발라요.',
  '초콜릿': '한 칸씩 똑똑 잘라 먹어요. 나눠 먹으면 두 배로 맛있대요.',
  '쿠키 틴': '버터 쿠키가 칸칸이 가득해요. 다 먹고 남은 통도 쓸모 있어요.',
  '수면 안대': '불 켜진 방에서도 꿀잠이에요. 늘 피곤한 친구에게 딱이에요.',
  '원두': '봉지를 열면 아침 냄새가 나요. 야근하는 사람에게 딱이에요.',
  '수제 사탕': '알록달록 한 봉지예요. 하나만 먹겠다고 하고 다섯 개 먹어요.',
  '견과 믹스': '책상에 두고 하나씩 집어 먹어요. 다람쥐가 부러워해요.',
  '딸기 케이크': '딸기가 올라간 크리스마스의 주인공이에요. 기울이지 말고 들어 주세요!',
  '무선 헤드폰': '큰맘 먹은 선물이에요. 귀가 폭신해지고 벨트 소리도 안 들려요.',
  '털모자': '귀까지 폭 덮여요. 제 모자만큼은 아니지만 꽤 멋져요.',
  '접이식 우산': '가방에 쏙 들어가요. 갑자기 눈비 오는 날 고마워할 거예요.',
  '산타 코스프레 옷': '입는 순간 오늘의 산타는 당신이에요. 수염은 각자 준비!',
  '니트 목도리': '목에 두르면 겨울바람이 무섭지 않아요. 제 목도리랑 짝꿍이에요.',
  '곰 인형': '안으면 말랑해요. 잠 안 오는 밤에 옆자리를 지켜 줘요.',
  '왁뿌볼': '겉의 왁스를 와작 부수면 속은 말랑말랑해요. 한 번 시작하면 멈출 수가 없어요. 야근 선배들도 몰래 해요.',
  '벨벳 쿠션': '보들보들한 빨간 쿠션에 별 하나. 어느 소파에나 잘 어울려요.',
  '립밤': '주머니에 쏙, 겨울 입술 지킴이예요.',
  '충전식 손난로': '주머니에서 꼼지락, 손이 금방 따끈해져요. 출근길 필수품이에요.',
  '털실 양말': '한 코 한 코 뜬 도톰한 양말이에요. 발가락이 겨울잠 자기 딱 좋아요.',
};

// 후보에 마우스를 대거나 누르면 크게 보여주는 창
const peek = document.createElement('div');
peek.id = 'peek';
peek.setAttribute('role', 'tooltip');
peek.hidden = true;
document.body.append(peek);
const hidePeek = () => { peek.hidden = true; };
function showPeek(target, shape, kind) {
  const s = SHAPES[shape], name = s.items[kind];
  peek.innerHTML = `${art(SHEETS[kind], shape)}<h3>${name}</h3><p>${ABOUT[name]}</p><small>${s.name} 그림자 · ${won(PRICE[name])} (예시 가격)</small>`;
  peek.hidden = false;
  const r = target.getBoundingClientRect(), w = peek.offsetWidth, h = peek.offsetHeight;
  const right = r.right + 12 + w < innerWidth;
  const left = right ? r.right + 12 : r.left - w - 12;
  const narrow = left < 8;
  peek.style.left = `${narrow ? (innerWidth - w) / 2 : left}px`;
  const top = narrow ? (r.top > innerHeight / 2 ? r.top - h - 10 : r.bottom + 10) : r.top + r.height / 2 - h / 2;
  peek.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, top))}px`;
}
addEventListener('scroll', hidePeek, { passive: true });
addEventListener('keydown', (e) => { if (e.key === 'Escape') hidePeek(); });
addEventListener('pointerdown', (e) => { if (!e.target.closest('.inside button')) hidePeek(); });
SHAPES.forEach((s, i) => {
  const li = document.createElement('li');
  const inside = s.items.map((name, k) => `<button type="button" data-kind="${k}" tabindex="-1">${art(SHEETS[k], i)}${name}</button>`).join('');
  li.innerHTML = `<div class="inside">${inside}</div>
    <button type="button" class="door" aria-expanded="false"><em>0${i + 1}</em>${art('sheet-shadow', i)}<b>${s.name}</b><small>${s.hint}</small></button>
    <p class="price">${priceRange(s)}</p>`;
  const door = li.querySelector('.door');
  door.onclick = () => {
    const open = li.classList.toggle('open');
    door.setAttribute('aria-expanded', String(open));
    li.querySelectorAll('.inside button').forEach((b) => { b.tabIndex = open ? 0 : -1; });
    hidePeek();
    sfx.pick();
  };
  li.querySelectorAll('.inside button').forEach((b) => {
    const show = () => showPeek(b, i, Number(b.dataset.kind));
    b.onpointerenter = b.onfocus = b.onclick = show;
    b.onpointerleave = (e) => { if (e.pointerType === 'mouse') hidePeek(); };
    b.onblur = hidePeek;
  });
  $('shelf').append(li);
});
// ---------- 작업 지시서 ----------
let count = 3;
function renderNames() {
  const old = [...$('names').querySelectorAll('input')].map((i) => i.value);
  $('names').replaceChildren(...Array.from({ length: count }, (_, i) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    Object.assign(input, { maxLength: 12, required: true, value: old[i] || '', autocomplete: 'off' });
    label.append(`${i + 1}번째 받는 사람`, input);
    return label;
  }));
  [...$('counts').children].forEach((b, i) => b.setAttribute('aria-pressed', String(i + 1 === count)));
}
for (let n = 1; n <= 5; n++) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = n;
  b.onclick = () => { count = n; renderNames(); };
  $('counts').append(b);
}
renderNames();

// ---------- 게임 ----------
const STEPS = [
  { title: '먼저 상자를 골라 주세요', list: BOXES.map(([name, sheet, i, size], id) => ({ name, sheet, i, size, id })) },
  { title: '이제 그림자 하나, 느낌대로!', list: SHAPES.map((s, i) => ({ name: s.hint, sheet: 'sheet-shadow', i, size: [1.2, 0.95, 1.05, 1.15, 1.1, 1.3, 1.2, 0.8][i], id: i })) },
  { title: '마지막이에요, 장식 부탁해요', list: DECOS.map(([name, sheet, i, size], id) => ({ name, sheet, i, size, id })) },
];
let sender, names, gifts, current, step, pick, picked, redone, locked, run = 0;
let items = [], frame = 0, speed = 150, nextChange = 0, last = 0, roll = 0;
let drawn = 0, beat = 0;
const STOP = 90; // 스톱모션 한 컷의 길이(ms)
const GAP = 172;

const PANELS = ['setup', 'game', 'reveal', 'pay', 'delivery', 'links'];
const panel = (id) => PANELS.forEach((x) => { $(x).hidden = x !== id; });
const toShift = () => PANELS.map($).find((el) => !el.hidden).scrollIntoView();

$('setup').onsubmit = (e) => {
  e.preventDefault();
  sender = $('sender').value.trim();
  names = [...$('names').querySelectorAll('input')].map((i) => i.value.trim());
  if (!sender || names.some((n) => !n)) return alert('이름을 모두 적어 주세요.');
  gifts = [];
  current = 0;
  run++;
  startGift();
};

function startGift() {
  step = 0;
  pick = [];
  picked = [];
  redone = false;
  $('letter').value = '';
  resetDeco();
  $('bench').replaceChildren(...Array.from({ length: MAX_ITEMS + 2 }, () => document.createElement('div'))); // 상자, 선물 셋, 장식
  startStep();
}

function startStep() {
  $('tying').hidden = true;
  panel('game');
  toShift();
  locked = false;
  showPicked();
  $('progress').textContent = `${current + 1} / ${names.length} 번째 선물 · ${step + 1}단계`;
  $('mission').textContent = `${names[current]}에게 보낼 거예요. ${STEPS[step].title}`;
  fillBelt();
  cancelAnimationFrame(frame);
  last = performance.now();
  nextChange = 0;
  frame = requestAnimationFrame(tick);
}

function fillBelt() {
  const list = STEPS[step].list;
  const width = $('belt').clientWidth;
  const n = Math.ceil((Math.ceil(width / GAP) + 2) / list.length) * list.length;
  items = Array.from({ length: n }, (_, i) => {
    const data = list[i % list.length];
    const el = document.createElement('button');
    el.type = 'button';
    el.className = data.sheet === 'sheet-shadow' ? 'item shadow' : 'item';
    el.style.setProperty('--s', data.size);
    el.innerHTML = `${art(data.sheet, data.i)}<span>${data.name}</span>`;
    el.onpointerdown = () => choose(data); // 움직이는 대상은 누르는 순간 담는다
    el.onclick = (e) => { if (e.detail === 0) choose(data); }; // 키보드
    return { el, x: width - (i + 1) * GAP };
  });
  $('items').replaceChildren(...items.map((o) => o.el));
  place();
}

// 컷마다 손으로 다시 놓은 것처럼 살짝 비뚤어지게 놓습니다
const jitter = (n) => (Math.random() - 0.5) * n;
const place = () => items.forEach((o) => { o.el.style.transform = `translate(${Math.round(o.x)}px, ${jitter(3)}px) rotate(${jitter(3)}deg)`; });

function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  if (now > nextChange) {
    const modes = [[55, '벨트가 졸아요… 지금이에요'], [160, '딱 좋아요, 천천히 골라요'], [330, '어어, 빨라져요!'], [520, '으악 폭주! 아무거나 잡아요!']];
    const next = modes.filter((m) => m[0] !== speed)[Math.floor(Math.random() * 3)];
    speed = next[0];
    $('speed').textContent = next[1];
    nextChange = now + 800 + Math.random() * 1400;
  }
  const width = $('belt').clientWidth;
  const span = items.length * GAP;
  for (const o of items) {
    o.x += speed * dt; // 왼쪽에서 오른쪽
    if (o.x > width) o.x -= span;
  }
  const before = roll;
  roll = (roll + speed * dt) % 104;
  if (roll < before) sfx.belt();
  if (now - drawn >= STOP) {
    drawn = now;
    beat++;
    $('belt').style.setProperty('--roll', `${roll}px`);
    $('curve').classList.toggle('alt', beat % 10 >= 5); // 옆자리 요정 두 컷 번갈아
    place();
  }
  frame = requestAnimationFrame(tick);
}

// 선물은 한 사람당 세 개까지. 하나라도 담으면 장식으로 넘어갈 수 있어요.
function showPicked() {
  $('more').hidden = !(step === 1 && picked.length);
  if (step === 1 && picked.length) $('mission').textContent = `${picked.length}개 담았어요. 더 담아도 돼요 (최대 ${MAX_ITEMS}개)`;
}
function goDeco() {
  step = 2;
  startStep();
}
$('more').onclick = () => { if (!locked && step === 1 && picked.length) { sfx.pick(); goDeco(); } };

function choose(data) {
  if (locked) return;
  const slot = $('bench').children[step === 0 ? 0 : step === 2 ? MAX_ITEMS + 1 : picked.length + 1];
  slot.innerHTML = art(data.sheet, data.i);
  sfx.pick();
  if (step === 1) {
    picked.push(data.id);
    if (picked.length < MAX_ITEMS) return showPicked();
  } else pick[step] = data.id;
  locked = true;
  $('more').hidden = true;
  const my = run;
  setTimeout(() => {
    if (my !== run) return;
    if (++step < STEPS.length) return startStep();
    cancelAnimationFrame(frame);
    wrapUp(my);
  }, 500);
}
// 뚜껑 닫기 → 끈 두르기 → 매듭 → 이름표 (속이 보이는 컷은 비밀이라 건너뜁니다)
function wrapUp(my) {
  const cuts = [3, 4, 5, 6, 7];
  const film = $('tyingFilm');
  let n = 0;
  const show = () => {
    if (my !== run) return;
    if (n === cuts.length) return showReveal();
    const f = cuts[n++];
    film.style.backgroundPosition = `${((f % 4) * 100) / 3}% ${f < 4 ? 0 : 100}%`;
    sfx.stamp();
    setTimeout(show, n === cuts.length ? 900 : 480);
  };
  $('tying').hidden = false;
  show();
}

// 엽서에 올라가는 선물: 보내는 화면과 받는 화면이 같은 모양이어야 그림 위치가 맞아요
function showGoods(ul, goods) {
  ul.dataset.n = goods.length;
  ul.replaceChildren(...goods.map((g) => {
    const li = document.createElement('li');
    if (g.from) li.className = 'fused';
    li.innerHTML = `${art(g.sheet, g.i)}<b>${g.name}</b>`;
    return li;
  }));
}

function showReveal() {
  cancelAnimationFrame(frame);
  const list = picked.map((s) => [s, Math.floor(Math.random() * 3)]);
  let fused = null;
  if (list.length > 1 && Math.random() < FUSE_RATE) {
    const [a, b] = list.splice(0, 2);
    fused = [Math.floor(Math.random() * FUSIONS.length), ...a, ...b];
    list.unshift(fused);
  }
  pick[1] = list;
  showGoods($('revealList'), list.map(info));
  $('revealTitle').textContent = fused ? '펑! 두 개가 합쳐졌어요!' : '두구두구… 당신이 담은 건요!';
  $('couponName').textContent = list.map((it) => info(it).name).join(' + ');
  $('couponTo').textContent = `${names[current]}에게 · ${sender} 드림`;
  $('redo').hidden = redone;
  $('keep').textContent = current + 1 < names.length ? '편지까지 담고 다음 사람!' : '편지까지 담고 결제하러 갈게요';
  panel('reveal');
  toShift();
  sfx.bell();
  if (fused) setTimeout(sfx.bell, 350);
}

$('redo').onclick = () => {
  redone = true;
  step = 1;
  picked = [];
  [...$('bench').children].slice(1).forEach((slot) => slot.replaceChildren());
  startStep();
};

$('keep').onclick = () => {
  gifts.push({ to: names[current], box: pick[0], list: pick[1], deco: pick[2], letter: $('letter').value.trim(), stickers, paper: paperColor, drawing: Draw.get() });
  if (++current < names.length) startGift();
  else showPay();
};

// 정체를 다 확인한 뒤 결제(예시) → 배달 → 링크
const priceOf = (g) => g.list.reduce((sum, it) => sum + info(it).price, 0);
const namesOf = (g) => g.list.map((it) => info(it).name).join(', ');
function showPay() {
  $('payList').replaceChildren(...gifts.map((g) => {
    const li = document.createElement('li');
    const first = info(g.list[0]);
    li.innerHTML = `${art(first.sheet, first.i)}<span></span><b>${won(priceOf(g))}</b>`;
    li.querySelector('span:not(.art)').textContent = `${g.to}에게 · ${namesOf(g)}`;
    return li;
  }));
  const total = gifts.reduce((sum, g) => sum + priceOf(g), 0).toLocaleString();
  $('payTotal').textContent = `${total}원`;
  $('payNow').textContent = `${total}원 결제하고 링크 받기`;
  panel('pay');
  toShift();
}
$('payNow').onclick = () => { sfx.stamp(); deliver(); };
$('quit').onclick = $('again').onclick = () => {
  run++;
  cancelAnimationFrame(frame);
  panel('setup');
  toShift();
};

function deliver() {
  panel('delivery');
  toShift();
  sfx.bell();
  const my = ++run;
  setTimeout(() => my === run && sfx.stamp(), 3200);
  setTimeout(() => {
    if (my !== run) return;
    renderLinks();
    panel('links');
    toShift();
  }, 4600);
}

// ---------- 링크 (선물 정보는 주소의 # 뒤에만 담긴다) ----------
const encode = (obj) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(obj))))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const decode = (str) => JSON.parse(new TextDecoder().decode(
  Uint8Array.from(atob(str.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));

function renderLinks() {
  $('linkList').replaceChildren(...gifts.map((g) => {
    const url = `${location.href.split('#')[0]}#g=${encode({ t: g.to, f: sender, b: g.box, d: g.deco, l: g.list, m: g.letter || undefined, st: g.stickers.length ? g.stickers : undefined, p: g.paper || undefined, dr: g.drawing || undefined })}`;
    const li = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = `${g.to}에게 — ${namesOf(g)} (${won(priceOf(g))})`;
    const input = document.createElement('input');
    input.readOnly = true;
    input.value = url;
    input.setAttribute('aria-label', `${g.to} 선물 링크`);
    const row = document.createElement('p');
    row.className = 'actions';
    const make = (text, fn, cls = 'btn') => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.textContent = text;
      b.onclick = () => fn(b);
      row.append(b);
      return b;
    };
    make('링크 복사', async (b) => {
      try { await navigator.clipboard.writeText(url); b.textContent = '복사했어요'; }
      catch { input.select(); b.textContent = 'Ctrl+C를 눌러 주세요'; }
    });
    if (navigator.share) make('공유하기', () => navigator.share({ title: `${g.to}에게 선물이 도착했어요`, url }).catch(() => {}), 'btn kraft');
    make('엽서 저장', (b) => SaveCard.open(cardOf(g, sender), b), 'btn kraft');
    const preview = document.createElement('a');
    Object.assign(preview, { href: url, target: '_blank', rel: 'noopener', textContent: '받는 사람 화면 보기', className: 'btn kraft' });
    row.append(preview);
    li.append(title, input, row);
    return li;
  }));
  $('localNote').hidden = !['localhost', '127.0.0.1', ''].includes(location.hostname);
}

// ---------- 엽서 꾸미기: 스티커 붙이기와 종이색 ----------
// 붙인 스티커: [장식번호, 가로%, 세로%, 칸(0 선물, 1 편지)]
const PAPERS = ['#fbf4e3', '#f9e0da', '#e3ecd9'];
const MAX_STICKERS = 8;
let stickers = [], paperColor = 0;
function drawStickers(root, list, movable) {
  const sides = root.querySelectorAll('.sheet .side');
  root.querySelectorAll('.sticker').forEach((el) => el.remove());
  list.forEach((st) => {
    const [d, x, y, side] = st.map(Number);
    if (!DECOS[d] || !sides[side]) return;
    const el = document.createElement(movable ? 'button' : 'span');
    el.className = 'sticker';
    el.style.cssText = `left:${Math.max(0, Math.min(100, x))}%;top:${Math.max(0, Math.min(100, y))}%`;
    el.innerHTML = art(DECOS[d][1], DECOS[d][2]);
    if (movable) {
      el.type = 'button';
      el.setAttribute('aria-label', `${DECOS[d][0]} 스티커. 끌어서 옮기고 누르면 떼요`);
      dragSticker(el, st, sides);
    }
    sides[side].append(el);
  });
}
function dragSticker(el, st, sides) {
  el.onpointerdown = (e) => {
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    const from = { x: e.clientX, y: e.clientY };
    let moved = false;
    el.onpointermove = (m) => {
      if (Math.hypot(m.clientX - from.x, m.clientY - from.y) > 5) moved = true;
      if (moved) el.style.translate = `${m.clientX - from.x}px ${m.clientY - from.y}px`;
    };
    el.onpointerup = el.onpointercancel = (up) => {
      el.onpointermove = el.onpointerup = el.onpointercancel = null;
      el.style.translate = '';
      if (!moved) stickers.splice(stickers.indexOf(st), 1);
      else {
        const rects = [...sides].map((s) => s.getBoundingClientRect());
        const gap = (r) => Math.hypot(Math.max(r.left - up.clientX, 0, up.clientX - r.right), Math.max(r.top - up.clientY, 0, up.clientY - r.bottom));
        const side = gap(rects[0]) <= gap(rects[1]) ? 0 : 1;
        const r = rects[side];
        st[1] = Math.round(Math.max(0, Math.min(100, ((up.clientX - r.left) / r.width) * 100)));
        st[2] = Math.round(Math.max(0, Math.min(100, ((up.clientY - r.top) / r.height) * 100)));
        st[3] = side;
      }
      sfx.pick();
      drawStickers($('reveal'), stickers, true);
    };
  };
  el.onclick = (e) => { if (e.detail === 0) { stickers.splice(stickers.indexOf(st), 1); drawStickers($('reveal'), stickers, true); } };
}
function setPaper(n) {
  paperColor = n;
  $('reveal').style.backgroundColor = PAPERS[n];
  [...$('papers').children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
}
function resetDeco() {
  stickers = [];
  drawStickers($('reveal'), stickers, true);
  setPaper(0);
  Draw.reset();
}
DECOS.forEach(([name, sheet, i], d) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-label', `${name} 스티커 붙이기`);
  b.innerHTML = art(sheet, i);
  b.onclick = () => {
    if (stickers.length >= MAX_STICKERS) return;
    // 선물 칸 양옆에 번갈아 붙여 두고, 끌어서 옮기게 합니다
    const n = stickers.length;
    stickers.push([d, n % 2 ? 86 : 14, 8 + Math.floor(n / 2) * 13, 0]);
    sfx.stamp();
    drawStickers($('reveal'), stickers, true);
  };
  $('tray').append(b);
});
PAPERS.forEach((color, n) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.style.background = color;
  b.setAttribute('aria-label', ['크림색 종이', '분홍 종이', '연두 종이'][n]);
  b.onclick = () => { setPaper(n); sfx.pick(); };
  $('papers').append(b);
});
// ---------- 이미지로 저장 ----------
const cardOf = (g, from) => ({ to: g.to, from, goods: g.list.map(info), stickers: g.stickers, paper: g.paper, drawing: g.drawing, letter: g.letter });
$('saveMine').onclick = (e) => SaveCard.open(cardOf({ to: names[current], list: pick[1], stickers, paper: paperColor, drawing: Draw.get(), letter: $('letter').value.trim() }, sender), e.currentTarget);
let received = null;
$('saveGot').onclick = (e) => received && SaveCard.open(received, e.currentTarget);

// ---------- 받는 사람 화면 ----------
// 이름표 → 매듭 → 끈 → 뚜껑 순서를 거꾸로 돌려 상자를 푸는 스톱모션
$('open').onclick = () => {
  const film = $('closedBox');
  const cuts = [7, 6, 5, 4, 3, 2];
  let n = 0;
  $('open').disabled = true;
  film.classList.add('unwrap');
  const show = () => {
    if (n === cuts.length) {
      $('open').disabled = false;
      $('closed').hidden = true;
      $('opened').hidden = false;
      return sfx.bell();
    }
    const f = cuts[n++];
    film.style.cssText = `display:block;background-image:url(assets/sm-wrap.jpg);background-position:${((f % 4) * 100) / 3}% ${f < 4 ? 0 : 100}%`;
    sfx.pick();
    setTimeout(show, 380);
  };
  show();
};

// ---------- 메뉴마다 따로 열리는 화면 ----------
const VIEWS = {
  home: '#site > :not(#shift)', story: '#story, .interlude', look: '#look, .cameo.nap', goods: '#goods, .cameo.snow',
  kit: '#kit, .walk:not(.sled)', shift: '#shift', album: '.walk.sled, #album',
};
function showView() {
  const name = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'home';
  [...$('site').children].forEach((el) => { el.hidden = !el.matches(VIEWS[name]); });
  document.body.dataset.view = name;
  document.querySelectorAll('.bar nav a').forEach((a) => a.toggleAttribute('aria-current', a.hash === `#${name}`));
  hidePeek();
  scrollTo({ top: 0, behavior: 'instant' });
  center();
  cancelAnimationFrame(frame);
  if (name === 'shift' && !$('game').hidden && !locked) {
    fillBelt();
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
}

function route() {
  const gift = location.hash.startsWith('#g=');
  $('site').hidden = gift;
  $('receive').hidden = !gift;
  document.querySelector('.bar nav').hidden = gift;
  if (!gift) return showView();
  run++;
  cancelAnimationFrame(frame);
  try {
    const g = decode(location.hash.slice(3));
    const box = BOXES[g.b], deco = DECOS[g.d];
    const list = (g.l || [[g.s, g.k]]).slice(0, MAX_ITEMS).map(info); // 예전 링크(하나짜리)도 열립니다
    if (!box || !deco || !list.length || list.some((x) => !x.name)) throw new Error('bad gift');
    $('toText').textContent = `${String(g.t).slice(0, 12)}, 똑똑! 소포 왔어요`;
    setArt($('closedBox'), box[1], box[2]);
    $('closedBox').style.display = 'block';
    showGoods($('giftList'), list);
    const from = String(g.f).slice(0, 12);
    $('gotCoupon').textContent = list.map((x) => x.name).join(' + ');
    $('gotTo').textContent = `${String(g.t).slice(0, 12)}에게 · ${from} 드림`;
    $('card').setAttribute('translate', g.m ? 'no' : 'yes'); // 직접 쓴 편지는 번역하지 않기
    $('card').textContent = g.m ? `${String(g.m).slice(0, 200)}\n\n— ${from}` : `${from}님이 새벽에 직접 끈을 묶었어요. 제가 옆에서 봤거든요. 메리 크리스마스!`;
    drawStickers($('opened'), Array.isArray(g.st) ? g.st.slice(0, MAX_STICKERS) : [], false);
    $('opened').style.backgroundColor = PAPERS[g.p] || PAPERS[0];
    Draw.show($('gotDraw'), g.dr);
    received = { to: String(g.t).slice(0, 12), from, goods: list, stickers: Array.isArray(g.st) ? g.st.slice(0, MAX_STICKERS) : [], paper: g.p, drawing: g.dr, letter: g.m ? String(g.m).slice(0, 200) : '' };
    $('closedBox').classList.remove('unwrap');
    $('closed').hidden = false;
    $('opened').hidden = true;
    scrollTo(0, 0);
  } catch {
    alert('선물 링크가 올바르지 않아요.');
    location.hash = '';
  }
}
addEventListener('hashchange', route);
route();

// ---------- 룩북 사진 크게 보기 (스톱모션 없이 부드럽게) ----------
(() => {
  const veil = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'zoom', hidden: true }));
  veil.setAttribute('role', 'dialog');
  veil.setAttribute('aria-modal', 'true');
  veil.setAttribute('aria-label', '크게 보기. 누르면 닫혀요');
  veil.tabIndex = -1;
  const big = veil.appendChild(document.createElement('img'));
  const ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 480;
  const ease = { duration: ms, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'forwards' };
  let from = null, busy = false;
  const box = (r) => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  // 화면 가운데, 원본 비율 그대로
  const center = () => {
    const ratio = big.naturalWidth / big.naturalHeight || 4 / 3;
    const width = Math.min(innerWidth * 0.92, innerHeight * 0.86 * ratio, 1200);
    return { left: (innerWidth - width) / 2, top: (innerHeight - width / ratio) / 2, width, height: width / ratio };
  };
  async function open(img) {
    if (busy || from) return;
    from = img;
    busy = true;
    const start = img.getBoundingClientRect();
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    await big.decode().catch(() => {});
    veil.hidden = false;
    img.closest('figure').style.visibility = 'hidden'; // 흰 액자까지 함께 숨겨야 빈칸이 안 남아요
    veil.animate([{ backgroundColor: '#16213a00' }, { backgroundColor: '#16213ae6' }], ease);
    big.animate([box(start), box(center())], ease).finished.then(() => { busy = false; });
    veil.focus();
    sfx.pick();
  }
  function close() {
    if (busy || !from) return;
    busy = true;
    veil.animate([{ backgroundColor: '#16213ae6' }, { backgroundColor: '#16213a00' }], ease);
    big.animate([box(center()), box(from.getBoundingClientRect())], ease).finished.then(() => {
      veil.hidden = true;
      from.closest('figure').style.visibility = '';
      from.closest('figure').focus({ preventScroll: true });
      from = null;
      busy = false;
    });
    sfx.click();
  }
  document.querySelectorAll('.night figure').forEach((figure) => {
    const img = figure.querySelector('img');
    figure.tabIndex = 0;
    figure.setAttribute('role', 'button');
    figure.setAttribute('aria-label', `${img.alt}. 크게 보기`);
    figure.onclick = () => open(img);
    figure.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); } };
  });
  veil.onclick = close;
  addEventListener('keydown', (e) => { if (from && (e.key === 'Escape' || e.key === 'Enter')) { e.preventDefault(); close(); } });
  addEventListener('wheel', () => close(), { passive: true });
  addEventListener('hashchange', close);
  addEventListener('resize', () => { if (from && !busy) big.animate([box(center())], { duration: 0, fill: 'forwards' }); });
})();
