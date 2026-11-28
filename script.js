/* ===== script.js: interaksi website. Umumnya tidak perlu diubah ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* --- Ganti bahasa ID / EN --- */
const langBtn = $('#lang');
function setLang(l) {
  document.documentElement.lang = l;
  $$('[data-id]').forEach(el => { el.textContent = el.dataset[l]; });
  langBtn.textContent = l === 'id' ? 'EN' : 'ID';
  $('#copy').dataset.lang = l;
  try { localStorage.setItem('lang', l); } catch (e) {}
}
langBtn.addEventListener('click', () => setLang(document.documentElement.lang === 'id' ? 'en' : 'id'));
let saved = 'id';
try { saved = localStorage.getItem('lang') || 'id'; } catch (e) {}
if (saved === 'en') setLang('en');

/* --- Menu HP --- */
const burger = $('.burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
$$('#menu a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
}));

/* --- Notifikasi kecil (toast) --- */
const toast = $('#toast');
let timer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* --- Salin email --- */
$('#copy').addEventListener('click', async e => {
  const en = document.documentElement.lang === 'en';
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(en ? 'Email copied' : 'Email tersalin');
  } catch (err) {
    showToast(en ? 'Could not copy. Email: ' + email : 'Gagal menyalin. Email: ' + email);
  }
});

/* --- Modal studi kasus --- */
const modal = $('#modal');
function openModal() { modal.hidden = false; $('.close', modal).focus(); }
function closeModal() { modal.hidden = true; }
$$('[data-open="modal"]').forEach(b => b.addEventListener('click', openModal));
$('.close', modal).addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* --- Tombol kembali ke atas --- */
const totop = $('#totop');
addEventListener('scroll', () => totop.classList.toggle('show', scrollY > 500), { passive: true });
totop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

/* --- Tahun di footer --- */
$('#year').textContent = new Date().getFullYear();
