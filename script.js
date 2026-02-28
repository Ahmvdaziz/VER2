/* ══════════════════════════════════════════
   VER Website JS — Clean & Minimal
═══════════════════════════════════════════ */

// ── Hamburger Menu ──
const hamburger   = document.getElementById('navHamburger');
const mobileNav   = document.getElementById('mobileNav');
const mobileOverlay = document.getElementById('mobileNavOverlay');

function closeMobileNav() {
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileNav.classList.remove('open');
  mobileOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const isOpen = mobileNav.classList.contains('open');
  if (isOpen) { closeMobileNav(); }
  else {
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
});
mobileOverlay.addEventListener('click', closeMobileNav);
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileNav));

// ── Product Tabs ──
document.querySelectorAll('.prod-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.prod-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.prod-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const id = 'tab-' + tab.dataset.tab;
    const panel = document.getElementById(id);
    if (panel) { panel.classList.add('active'); }
  });
});

// ── Loader ──
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('done'), 2200);
});

// ── Navbar scroll shadow ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Hero Slider ──
const slides = document.querySelectorAll('.slide');
const dots   = document.querySelectorAll('.slider-dot');
let current  = 0, timer, isPaused = false;

function goTo(idx) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (idx + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startAuto() {
  clearInterval(timer);
  timer = setInterval(() => { if (!isPaused) goTo(current + 1); }, 5500);
}

document.getElementById('sliderNext').addEventListener('click', () => { goTo(current + 1); startAuto(); });
document.getElementById('sliderPrev').addEventListener('click', () => { goTo(current - 1); startAuto(); });
dots.forEach(d => d.addEventListener('click', () => { goTo(+d.dataset.idx); startAuto(); }));

// Pause on hover
document.querySelector('.hero').addEventListener('mouseenter', () => isPaused = true);
document.querySelector('.hero').addEventListener('mouseleave', () => isPaused = false);

startAuto();

// ── Scroll Reveal ──
const revObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-l, .reveal-r, .stagger').forEach(el => revObs.observe(el));

// ── Counter animation ──
function animCount(el, end, suffix = '+') {
  let start = 0;
  const step = () => {
    start += Math.ceil(end / 60);
    if (start >= end) { el.textContent = suffix + end; return; }
    el.textContent = suffix + start;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const cntObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animCount(document.getElementById('stat1'), 150);
      animCount(document.getElementById('stat2'), 4);
      cntObs.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.about-stats');
if (statsEl) cntObs.observe(statsEl);

// ── Smooth nav + Tab activation ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    // Skip external or empty
    if (!href || href === '#') return;
    const t = document.querySelector(href);
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth' });
    }
    // Activate product tab if requested
    const tab = a.dataset.activateTab;
    if (tab) {
      document.querySelectorAll('.prod-tab').forEach(bt => bt.classList.remove('active'));
      document.querySelectorAll('.prod-panel').forEach(p  => p.classList.remove('active'));
      const targetTab   = document.querySelector(`.prod-tab[data-tab="${tab}"]`);
      const targetPanel = document.getElementById('tab-' + tab);
      if (targetTab)   targetTab.classList.add('active');
      if (targetPanel) targetPanel.classList.add('active');
    }
  });
});

// ── Gallery infinite scroll (JS clone for seamless RTL loop) ──
(function initGallery() {
  const wrap  = document.querySelector('.gallery-track-wrap');
  const track = document.querySelector('.gallery-track');
  if (!wrap || !track) return;

  // Remove CSS animation – we drive it with JS
  track.style.animation = 'none';

  // Clone all items and append for infinite loop buffer
  const items = Array.from(track.children);
  items.forEach(item => track.appendChild(item.cloneNode(true)));

  let pos     = 0;
  const speed = 0.6; // px per frame
  const halfW = () => track.scrollWidth / 2;
  let paused  = false;

  function step() {
    if (!paused) {
      pos += speed;
      if (pos >= halfW()) pos -= halfW(); // reset seamlessly
      track.style.transform = `translateX(${pos}px)`;
    }
    requestAnimationFrame(step);
  }

  wrap.addEventListener('mouseenter', () => paused = true);
  wrap.addEventListener('mouseleave', () => paused = false);
  wrap.addEventListener('touchstart', () => paused = true, { passive: true });
  wrap.addEventListener('touchend',   () => setTimeout(() => paused = false, 1200), { passive: true });

  step();
})();

// ── Form ──
document.getElementById('submitBtn')?.addEventListener('click', () => {
  const btn = document.getElementById('submitBtn');
  btn.textContent = '✓ تم الإرسال بنجاح!';
  btn.style.background = 'var(--olive-mid)';
  setTimeout(() => {
    btn.innerHTML = 'إرسال الرسالة <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22,2 15,22 11,13 2,9"/></svg>';
    btn.style.background = '';
  }, 3000);
});
