// 엽서를 그림 파일(PNG)로 저장합니다. 보내는 사람과 받는 사람이 같이 씁니다.
// 아이폰·아이패드는 공유창의 '이미지 저장', 갤럭시·갤럭시 탭·PC는 파일 내려받기,
// 앱 안 브라우저처럼 둘 다 막힌 곳은 그림을 길게 눌러 저장합니다.
const SaveCard = (() => {
  const W = 1080;
  const say = (text) => (window.i18nText ? window.i18nText(text) : text);
  const ua = navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua) || (!isIOS && /Linux/i.test(navigator.platform) && navigator.maxTouchPoints > 1);
  const inApp = /KAKAOTALK|Instagram|NAVER\(|Line\/|FBAN|FBAV|; wv\)/i.test(ua);

  const load = (src) => new Promise((ok, fail) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = fail;
    img.src = src;
  });
  // 4×2 그림 모음에서 한 칸 꺼내 그리기
  async function cell(g, sheet, i, x, y, size) {
    const img = await load(`assets/${sheet.replace('sheet', 'cut')}.png`);
    const w = img.naturalWidth / 4, h = img.naturalHeight / 2;
    g.drawImage(img, (i % 4) * w, Math.floor(i / 4) * h, w, h, x, y, size, size);
  }
  function wrap(g, text, width) {
    const lines = [];
    for (const para of String(text).split('\n')) {
      let line = '';
      for (const word of para.split(/(\s+)/)) {
        if (g.measureText(line + word).width <= width) { line += word; continue; }
        if (line.trim()) { lines.push(line.trimEnd()); line = ''; }
        for (const ch of word.trimStart()) {
          if (g.measureText(line + ch).width > width) { lines.push(line); line = ''; }
          line += ch;
        }
      }
      lines.push(line.trimEnd());
    }
    return lines.slice(0, 30);
  }

  async function draw({ to, from, goods, stickers, paper, drawing, letter }) {
    const names = goods.map((x) => say(x.name));
    const toLine = say(`${to}에게 · ${from} 드림`);
    const text = letter ? `${letter}\n\n— ${from}` : say(`${from}님이 새벽에 직접 끈을 묶었어요. 제가 옆에서 봤거든요. 메리 크리스마스!`);
    const brand = say('(주)새벽요정');
    const couponHead = say('교환권 · 예시');
    const foot = say('가상 브랜드 · AI 이미지 · 실제로는 쓸 수 없는 예시 교환권');
    const all = [toLine, text, brand, couponHead, foot, ...names].join('');
    if (document.fonts) {
      await Promise.all(['400 40px Jua', '700 40px Gaegu', '400 40px "Gowun Dodum"'].map((f) => document.fonts.load(f, all).catch(() => {})));
    }

    const canvas = document.createElement('canvas');
    let g = canvas.getContext('2d');
    g.font = '700 46px Gaegu, "Gowun Dodum", sans-serif';
    const lines = wrap(g, text, 860);
    const letterH = Math.max(300, lines.length * 66 + 90);
    const H = 1070 + letterH + 90;
    Object.assign(canvas, { width: W, height: H });
    g = canvas.getContext('2d');

    g.fillStyle = PAPERS[paper] || PAPERS[0];
    g.fillRect(0, 0, W, H);
    g.strokeStyle = '#c4261d';
    g.lineWidth = 4;
    g.strokeRect(28, 28, W - 56, H - 56);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#c4261d';
    g.font = '400 52px Jua, sans-serif';
    g.fillText(brand, W / 2, 100);
    g.fillStyle = '#16213a';
    g.font = '400 34px "Gowun Dodum", sans-serif';
    g.fillText(toLine, W / 2, 160, 900);

    // 선물 칸 (화면의 4:3 칸과 같은 비율)
    const ax = 140, ay = 200, aw = 800, ah = 600;
    const size = aw * ([0, 0.6, 0.45, 0.31][goods.length] || 0.31);
    const gap = aw * 0.02;
    let x = ax + (aw - size * goods.length - gap * (goods.length - 1)) / 2;
    const top = ay + (ah - size - 56) / 2;
    for (let n = 0; n < goods.length; n++) {
      g.save();
      if (goods[n].from) { g.shadowColor = '#e8b53c'; g.shadowBlur = 36; }
      await cell(g, goods[n].sheet, goods[n].i, x, top, size);
      g.restore();
      g.fillStyle = '#16213a';
      g.font = '700 32px "Gowun Dodum", sans-serif';
      g.fillText(names[n], x + size / 2, top + size + 30, size);
      x += size + gap;
    }
    if (drawing) {
      const layer = document.createElement('canvas');
      Draw.show(layer, drawing);
      g.drawImage(layer, ax, ay, aw, ah);
    }

    // 교환권
    g.fillStyle = '#fffaee';
    g.fillRect(ax, 830, aw, 170);
    g.strokeStyle = '#16213a';
    g.lineWidth = 3;
    g.setLineDash([12, 9]);
    g.strokeRect(ax, 830, aw, 170);
    g.setLineDash([]);
    g.textAlign = 'left';
    g.fillStyle = '#16213a';
    g.font = '400 24px "Gowun Dodum", sans-serif';
    g.fillText(couponHead, ax + 30, 868, 450);
    g.font = '700 32px "Gowun Dodum", sans-serif';
    g.fillText(names.join(' + '), ax + 30, 916, 460);
    g.font = '400 28px "Gowun Dodum", sans-serif';
    g.fillText(toLine, ax + 30, 962, 460);
    for (let bx = ax + 530, n = 0; bx < ax + 760; n++) {
      const bw = [4, 8, 4, 12][n % 4];
      g.fillRect(bx, 872, bw, 90);
      bx += bw + 6;
    }

    // 편지
    g.strokeStyle = '#c4261d';
    g.lineWidth = 4;
    g.setLineDash([16, 12]);
    g.beginPath();
    g.moveTo(80, 1050);
    g.lineTo(W - 80, 1050);
    g.stroke();
    g.setLineDash([]);
    g.font = '700 46px Gaegu, "Gowun Dodum", sans-serif';
    lines.forEach((line, n) => g.fillText(line, 110, 1120 + n * 66));

    // 스티커: 칸 0은 선물+교환권, 칸 1은 편지
    const sides = [[ax, ay, aw, 800], [110, 1070, 860, letterH]];
    for (const st of stickers || []) {
      const [d, px, py, side] = st.map(Number);
      if (!DECOS[d] || !sides[side]) continue;
      const [sx, sy, sw, sh] = sides[side];
      const s = 116;
      await cell(g, DECOS[d][1], DECOS[d][2], sx + (Math.max(0, Math.min(100, px)) / 100) * sw - s / 2, sy + (Math.max(0, Math.min(100, py)) / 100) * sh - s / 2, s);
    }

    g.textAlign = 'center';
    g.fillStyle = '#6b6258';
    g.font = '400 24px "Gowun Dodum", sans-serif';
    g.fillText(foot, W / 2, H - 70, 960);
    return canvas;
  }

  // 저장 창
  const box = document.createElement('dialog');
  box.id = 'saveBox';
  box.innerHTML = '<img alt="저장할 엽서"><p></p><div class="actions"><button type="button" class="btn" id="saveNow">저장하기</button><button type="button" class="btn kraft" id="saveClose">닫기</button></div>';
  document.body.append(box);
  const preview = box.querySelector('img'), note = box.querySelector('p');
  let file = null;

  const guide = () => {
    if (inApp) return '앱 안 화면에서는 저장이 막힐 수 있어요. 안 되면 그림을 길게 누르거나, 크롬·삼성 인터넷·사파리에서 열어 주세요.';
    if (isIOS) return '저장하기를 누른 뒤 이미지 저장을 고르면 사진에 들어가요. 그림을 길게 눌러도 돼요.';
    if (isAndroid) return '저장하기를 누르면 다운로드에 저장되고 갤러리에서 볼 수 있어요. 안 되면 그림을 길게 눌러 주세요.';
    return '저장하기를 누르면 다운로드 폴더에 저장돼요.';
  };
  function download() {
    const url = URL.createObjectURL(file);
    const a = Object.assign(document.createElement('a'), { href: url, download: file.name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  box.querySelector('#saveNow').onclick = async () => {
    if (isIOS && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    download();
  };
  box.querySelector('#saveClose').onclick = () => box.close();

  return {
    async open(card, button) {
      if (button) button.disabled = true;
      try {
        const canvas = await draw(card);
        const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/png'));
        file = new File([blob], 'dawn-elf-card.png', { type: 'image/png' });
        preview.src = canvas.toDataURL('image/png');
        note.textContent = guide();
        box.showModal();
      } catch {
        alert('이미지를 만들지 못했어요. 다시 눌러 주세요.');
      } finally {
        if (button) button.disabled = false;
      }
    },
  };
})();
