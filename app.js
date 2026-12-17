const $ = id => document.getElementById(id);
const WA = '905388180344';

// Açılış ekranı (bilgisayar açılıyor) — oturumda bir kez
(function () {
  const boot = $('boot'), log = $('bootlog');
  if (!boot) return;
  let seen = false;
  try { seen = sessionStorage.getItem('mz_boot') === '1'; sessionStorage.setItem('mz_boot', '1'); } catch (e) {}
  if (seen) { boot.remove(); return; }
  const lines = ['MICRO-BIOS v2.0', '> donanım kontrol ediliyor .... OK', '> ağ bağlantısı ........... OK', '> microyazilim.sys yükleniyor', '> HAZIR'];
  setTimeout(() => {
    log.style.opacity = 1; let i = 0;
    const t = setInterval(() => {
      log.textContent += lines[i] + '\n';
      if (++i >= lines.length) { clearInterval(t); setTimeout(() => boot.classList.add('done'), 350); }
    }, 170);
  }, 650);
})();

// Matrix kod yağmuru
(function () {
  const c = $('matrix'); if (!c) return;
  const x = c.getContext('2d');
  const chars = '01アイウエオカキクケコ<>/{}[]=+*#$%&MICROYAZILIM'.split('');
  let w, h, cols, drops, fs = 16;
  function size() { w = c.width = innerWidth; h = c.height = innerHeight; cols = Math.floor(w / fs); drops = Array.from({ length: cols }, () => Math.random() * -h / fs); }
  size(); addEventListener('resize', size);
  function draw() {
    x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(0, 0, w, h);
    x.font = fs + 'px JetBrains Mono, monospace';
    for (let i = 0; i < cols; i++) {
      const ch = chars[Math.random() * chars.length | 0], y = drops[i] * fs, r = Math.random();
      x.fillStyle = r > .975 ? '#ffffff' : r > .5 ? '#1e8bff' : '#4fd2ff';
      x.fillText(ch, i * fs, y);
      if (y > h && Math.random() > .975) drops[i] = 0;
      drops[i] += 1;
    }
  }
  setInterval(draw, 45);
})();

// Yazılan alt başlık
(function () {
  const el = $('typed'); if (!el) return;
  const words = (el.dataset.words || '> web_sitesi.olustur()|> e_ticaret.yayinla()|> drone.cekim("4K")|> video.kurgula("reels")|> yazilim.gelistir()').split('|');
  let wi = 0, ci = 0, del = false;
  (function tick() {
    const wd = words[wi];
    el.textContent = wd.slice(0, ci);
    if (!del && ci < wd.length) ci++;
    else if (!del) { del = true; return setTimeout(tick, 1400); }
    else if (ci > 0) ci--;
    else { del = false; wi = (wi + 1) % words.length; }
    setTimeout(tick, del ? 35 : 70);
  })();
})();

// Açılıp kapanan bilgisayar ekranı
(function () {
  const scr = $('screen'), code = $('code'), led = $('led');
  if (!scr) return;
  const progs = [...document.querySelectorAll('template.prog')].map(t => t.innerHTML);
  if (!progs.length) return;
  let p = 0;
  function show() { code.innerHTML = progs[p]; p = (p + 1) % progs.length; }
  show();
  if (progs.length < 1) return;
  setInterval(() => {
    scr.classList.remove('on'); scr.classList.add('off'); led && led.classList.add('off');
    setTimeout(() => { show(); scr.classList.remove('off'); void scr.offsetWidth; scr.classList.add('on'); led && led.classList.remove('off'); }, 1300);
  }, 5200);
})();

// Proje filtreleri
(function () {
  const f = $('filters'); if (!f) return;
  f.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    f.querySelectorAll('button').forEach(x => x.classList.toggle('act', x === b));
    document.querySelectorAll('.proj').forEach(p => p.classList.toggle('hide', b.dataset.f !== 'hepsi' && p.dataset.c !== b.dataset.f));
  });
})();

// Form -> WhatsApp
(function () {
  const f = $('form'); if (!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault();
    const t = `Merhaba MicroYazılım, ben ${$('ad').value}.\nHizmet: ${$('hizmet').value}\n${$('mesaj').value}`;
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(t), '_blank');
  });
})();

// Mobil menü, görünme animasyonu, yıl
(function () {
  const btn = $('menuBtn'), links = $('links');
  if (btn) btn.onclick = () => links.classList.toggle('open');
  document.querySelectorAll('#links a').forEach(a => a.onclick = () => links.classList.remove('open'));
  const io = new IntersectionObserver(es => es.forEach(en => en.isIntersecting && en.target.classList.add('in')), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  const y = $('yil'); if (y) y.textContent = new Date().getFullYear();
})();
