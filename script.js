/* ========= small helper & init ========= */
document.getElementById('year').textContent = new Date().getFullYear();

/* ====== mobile menu toggle ====== */
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });
  // close on link click
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));
}

/* ====== dark mode toggle (persist) ====== */
const darkToggle = document.getElementById('darkModeToggle');
const body = document.body;
const saved = localStorage.getItem('theme');
if (saved === 'dark') {
  body.classList.add('dark');
  darkToggle.textContent = '☀️';
}
darkToggle.addEventListener('click', () => {
  const dark = body.classList.toggle('dark');
  darkToggle.textContent = dark ? '☀️' : '🌙';
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

/* ====== simple typing effect for hero ====== */
const typedEl = document.getElementById('typed');
const phrases = [
  'Front-end Developer.',
  'UI/UX Designer.',
  'Writer about web performance.',
  'I make fast & beautiful websites.'
];
let p = 0, i = 0, forward = true;
function typeLoop(){
  const current = phrases[p];
  if (forward) {
    i++;
    typedEl.textContent = current.slice(0,i);
    if (i === current.length) { forward = false; setTimeout(typeLoop, 1300); return; }
  } else {
    i--;
    typedEl.textContent = current.slice(0,i);
    if (i === 0) { forward = true; p = (p+1) % phrases.length; }
  }
  setTimeout(typeLoop, forward ? 80 : 30);
}
typeLoop();

/* ====== intersection observer for fade-up sections ====== */
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, {threshold: 0.18});
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
document.querySelectorAll('.projects-grid > .project-card, .posts-list > .post').forEach(el => obs.observe(el));

/* ====== small accessibility: close mobile nav on outside click ====== */
document.addEventListener('click', (ev) => {
  if (!mobileNav) return;
  if (!mobileNav.classList.contains('open')) return;
  const target = ev.target;
  if (!mobileNav.contains(target) && !menuToggle.contains(target)) {
    mobileNav.classList.remove('open');
  }
});
