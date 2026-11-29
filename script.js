/* ===== SỬA THÔNG TIN Ở ĐÂY ===== */
const STATS = {
  'HỌ TÊN': 'Nguyễn Thị Khánh Nguyên', 'NĂM SINH': '2001', 'QUÊ QUÁN': 'Bến Tre',
  'CHIỀU CAO': 'Đang cập nhật', 'CÂN NẶNG': 'Đang cập nhật', 'SỐ ĐO 3 VÒNG': 'Đang cập nhật',
  'SIZE ÁO / QUẦN': 'Đang cập nhật', 'SIZE GIÀY': 'Đang cập nhật', 'KHU VỰC': 'Đang cập nhật'
};
// link: để trống nếu chưa có. Ví dụ: 'tel:0900000000', 'mailto:ten@email.com', 'https://instagram.com/ten'
const CONTACTS = [
  { label: 'ĐIỆN THOẠI / ZALO', text: 'Đang cập nhật', link: '' },
  { label: 'EMAIL', text: 'Đang cập nhật', link: '' },
  { label: 'INSTAGRAM / TIKTOK', text: 'Đang cập nhật', link: '' },
  { label: 'BẢNG GIÁ', text: 'Đang cập nhật', link: '' }
];
/* Thêm ảnh mới: bỏ ten.jpg và ten-sm.jpg vào thư mục images, rồi thêm 1 dòng.
   r = tỉ lệ rộng/cao, f = vị trí khuôn mặt khi cắt ảnh, t = chú thích */
const PHOTOS = {
  yellow: { r: '3/4', f: '49% 36%', t: 'Tường vàng' },
  lotus: { r: '1543/1080', f: '64% 30%', t: 'Sen và nàng' },
  summer: { r: '3/4', f: '52% 40%', t: 'Mùa hè xanh' },
  flowers: { r: '1016/1444', f: '35% 60%', t: 'Giấu nụ cười sau hoa' },
  sewing: { r: '1170/1557', f: '35% 35%', t: 'Bên máy may cũ' },
  book: { r: '1044/1562', f: '50% 30%', t: 'Trang sách dở' },
  garden: { r: '1072/1598', f: '40% 52%', t: 'Nụ cười giữa vườn hồng' },
  tank: { r: '3/4', f: '58% 45%', t: 'Cờ bay trong nắng' },
  curtain: { r: '3/4', f: '52% 25%', t: 'Sau tấm rèm hoa' },
  bench: { r: '1512/2048', f: '70% 35%', t: 'Bên khung cửa' },
  stairs: { r: '9/16', f: '47% 60%', t: 'Bậc thang đèn lồng' },
  salute: { r: '3/4', f: '48% 32%', t: 'Chào ngày nắng' },
  flag: { r: '3/4', f: '58% 45%', t: 'Dưới tán hoa sứ' },
  wave: { r: '3/4', f: '50% 62%', t: 'Vẫy cờ dưới hàng cây' }
};
/* ================================ */

const ALL = Object.keys(PHOTOS);
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover)').matches;
const groups = {};

function el(tag, cls, parent) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (parent) parent.appendChild(n);
  return n;
}
function fill(node, key, { ratio, zoom = 1, eager = false } = {}) {
  const p = PHOTOS[key];
  node.classList.add('photo');
  if (ratio !== 'fill') node.style.aspectRatio = ratio || p.r;
  const img = el('img', '', node);
  img.src = `images/${key}-sm.jpg`;
  img.srcset = `images/${key}-sm.jpg 800w, images/${key}.jpg 1600w`;
  img.sizes = eager ? '(max-width:640px) 100vw, 50vw' : '(max-width:640px) 50vw, 33vw';
  img.alt = `Khánh Nguyên - ${p.t}`;
  img.draggable = false;
  if (!eager) img.loading = 'lazy';
  img.style.objectPosition = img.style.transformOrigin = p.f;
  if (zoom > 1) img.style.transform = `scale(${zoom})`;
  el('span', 'tag', node).textContent = p.t;
}
// Nút ảnh: mặc định bấm để mở ảnh lớn
function shot(parent, key, group, opts = {}, onClick) {
  const b = el('button', '', parent);
  b.type = 'button';
  fill(b, key, opts);
  const list = (groups[group] = groups[group] || []);
  const i = list.push(key) - 1;
  b.addEventListener('click', (e) => (onClick ? onClick(e, () => openBox(group, i, b)) : openBox(group, i, b)));
  return b;
}

/* Lightbox: nút, phím mũi tên và vuốt */
const lb = $('#lb');
let cur = null, lastFocus = null;
function paint() {
  const key = groups[cur.g][cur.i], img = $('#lbImg');
  img.src = `images/${key}.jpg`;
  img.alt = PHOTOS[key].t;
  img.classList.remove('fadein'); void img.offsetWidth; img.classList.add('fadein');
  $('#lbCap').textContent = `${PHOTOS[key].t} · ${cur.i + 1} / ${groups[cur.g].length}`;
}
function openBox(g, i, from) {
  cur = { g, i }; lastFocus = from; paint();
  lb.hidden = false; document.body.classList.add('lock');
  lb.querySelector('[data-lb="0"]').focus();
}
function closeBox() {
  lb.hidden = true; cur = null; document.body.classList.remove('lock');
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
function move(d) { const n = groups[cur.g].length; cur.i = (cur.i + d + n) % n; paint(); }
$$('[data-lb]').forEach((b) => b.addEventListener('click', () => { const d = +b.dataset.lb; d ? move(d) : closeBox(); }));
lb.addEventListener('click', (e) => { if (e.target === lb) closeBox(); });
addEventListener('keydown', (e) => {
  if (!cur) return;
  if (e.key === 'Escape') closeBox();
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});
let sx = null;
lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', (e) => {
  if (sx === null || !cur) return;
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
  sx = null;
});

/* Mỗi ảnh chỉ đặt một lần. Mở ảnh lớn có thể lướt qua toàn bộ album theo thứ tự trong PHOTOS */
groups.all = [...ALL];
function place(parent, key, opts) {
  const b = el('button', '', parent);
  b.type = 'button';
  fill(b, key, opts);
  b.addEventListener('click', () => openBox('all', ALL.indexOf(key), b));
  return b;
}
$$('[data-img]').forEach((node) => {
  const b = place(node.parentNode, node.dataset.img, { ratio: node.dataset.ratio, eager: 'eager' in node.dataset });
  if (node.classList.contains('kenburns')) b.classList.add('kenburns');
  node.replaceWith(b);
});
$$('[data-scene]').forEach((box) => place(box, box.dataset.scene, { ratio: 'fill' }));

/* Polaroid */
const tilts = [-5, 3, -2];
['salute', 'flag', 'wave'].forEach((k, i) => {
  const fig = el('figure', 'reveal', $('#polas'));
  fig.style.setProperty('--tilt', `${tilts[i]}deg`);
  place(fig, k, { ratio: '3/4' });
  el('figcaption', '', fig).textContent = PHOTOS[k].t;
});

/* Hoá thân: màn hình đứng yên, cuộn tới đâu nhân vật mới mở ra tới đó */
const persona = $('#persona'), scenes = $$('.scene'), dots = $$('.dots i');
const clamp = (v) => Math.min(1, Math.max(0, v));
function drawPersona() {
  const rect = persona.getBoundingClientRect();
  const range = persona.offsetHeight - $('.stick').offsetHeight;
  const pos = clamp(($('.nav').offsetHeight - rect.top) / range) * (scenes.length - 1);
  const active = Math.round(pos);
  scenes.forEach((s, i) => {
    const open = i === 0 ? 1 : clamp((pos - (i - 1) - 0.15) / 0.7);
    s.style.clipPath = `circle(${open * 150}% at 50% 100%)`;
    s.style.visibility = open > 0 ? 'visible' : 'hidden';
    s.style.setProperty('--zoom', 1 + (1 - open) * 0.3);
    s.style.setProperty('--shift', `${(i - pos) * 40}%`);
    s.classList.toggle('on', i === active);
    s.inert = i !== active;
  });
  dots.forEach((d, i) => d.classList.toggle('on', i === active));
}
if (calm) persona.classList.add('static');

/* Thông tin */
Object.entries(STATS).forEach(([k, v]) => {
  const d = el('div', '', $('#stats'));
  el('dt', '', d).textContent = k; el('dd', '', d).textContent = v;
});
CONTACTS.forEach((c) => {
  const d = el('div', '', $('#contacts'));
  el('strong', '', d).textContent = c.label;
  const v = el(c.link ? 'a' : 'span', '', d);
  v.textContent = c.text; if (c.link) v.href = c.link;
});

/* Menu điện thoại */
const burger = $('.burger'), menu = $('#menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  document.body.classList.toggle('lock', open);
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.tagName === 'A') setMenu(false); });

/* Tên bật từng chữ */
let delay = 1.9;
$$('[data-split]').forEach((w) => {
  const text = w.textContent.normalize('NFC');
  w.textContent = ''; w.setAttribute('aria-hidden', 'true');
  [...text].forEach((c) => { const s = el('span', 'ch', w); s.textContent = c; s.style.animationDelay = `${(delay += 0.07)}s`; });
});

/* Hiện dần khi cuộn */
const targets = $$('.reveal, .wipe');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  targets.forEach((t) => io.observe(t));
} else targets.forEach((t) => t.classList.add('in'));

/* Thanh tiến trình, chữ trượt, parallax, nút đặt lịch */
const bar = $('.progress'), big = $('[data-scrollx]'), fab = $('.fab'), foot = $('#booking');
let ticking = false;
function onScroll() {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  const pr = $('#persona').getBoundingClientRect();
  fab.classList.toggle('hide', scrollY < 400 || (pr.top < 100 && pr.bottom > innerHeight - 20) || foot.getBoundingClientRect().top < innerHeight);
  if (calm) return;
  drawPersona();
  const r = big.parentNode.getBoundingClientRect();
  big.style.transform = `translateX(${((r.top - innerHeight) / (innerHeight + r.height)) * 60}%)`;
  $$('[data-parallax]').forEach((n) => { n.style.transform = `translateY(${scrollY * n.dataset.parallax * (innerWidth > 640 ? 1 : 0.3)}px)`; });
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
addEventListener('resize', onScroll);

/* Nghiêng 3D theo chuột (chỉ máy tính) */
if (canHover && !calm) {
  $$('.shots .photo, .about .photo').forEach((n) => {
    n.addEventListener('mousemove', (e) => {
      const r = n.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      n.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    n.addEventListener('mouseleave', () => { n.style.transform = ''; });
  });
}

/* Cánh hoa rơi ở đầu trang */
const cv = $('#petals');
if (!calm) {
  const ctx = cv.getContext('2d');
  let W, H, visible = true;
  const size = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; };
  size(); addEventListener('resize', size);
  const petals = Array.from({ length: innerWidth < 640 ? 14 : 30 }, () => ({
    x: Math.random(), y: Math.random(), s: 4 + Math.random() * 6, v: 0.0006 + Math.random() * 0.0012, a: Math.random() * 6.28
  }));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(cv);
  (function fall() {
    if (visible) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,196,205,.8)';
      petals.forEach((p) => {
        p.y += p.v; p.a += 0.02;
        if (p.y > 1.05) { p.y = -0.05; p.x = Math.random(); }
        ctx.beginPath();
        ctx.ellipse(p.x * W + Math.sin(p.a) * 18, p.y * H, p.s, p.s * 0.55, p.a, 0, 6.29);
        ctx.fill();
      });
    }
    requestAnimationFrame(fall);
  })();
}
