/* =====================================================
   script.js — Notion Productivity Workshop 2026 | Notion Club VIT Bhopal
   ===================================================== */

// ─── CONFIG ──────────────────────────────────────────
// Set your event date/time here (ISO format, local time)
const EVENT_DATE = new Date('2026-07-01T10:00:00');

// ─── COUNTDOWN TIMER ─────────────────────────────────
const daysEl    = document.getElementById('days');
const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

function pad(n) {
  return String(n).padStart(2, '0');
}

function animateFlip(el, newVal) {
  if (el.textContent !== newVal) {
    el.classList.remove('flip');
    void el.offsetWidth; // force reflow
    el.classList.add('flip');
    el.textContent = newVal;
  }
}

function updateCountdown() {
  const now  = new Date();
  const diff = EVENT_DATE - now;

  if (diff <= 0) {
    daysEl.textContent    = '00';
    hoursEl.textContent   = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    // Show a "live" badge instead
    const section = document.getElementById('countdown');
    const label   = section.querySelector('.section-label');
    if (label) {
      label.textContent = '🔴 Event is Live Now!';
      label.style.background = 'rgba(255,255,255,.18)';
    }
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const s = totalSeconds % 60;
  const m = Math.floor(totalSeconds / 60) % 60;
  const h = Math.floor(totalSeconds / 3600) % 24;
  const d = Math.floor(totalSeconds / 86400);

  animateFlip(daysEl,    pad(d));
  animateFlip(hoursEl,   pad(h));
  animateFlip(minutesEl, pad(m));
  animateFlip(secondsEl, pad(s));
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ─── SCROLL REVEAL ───────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach((el) => revealObserver.observe(el));

// ─── NAVBAR SCROLL STYLE ─────────────────────────────
const navbar = document.getElementById('navbar');

function handleNavScroll() {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll(); // run on load

// ─── MOBILE BURGER MENU ──────────────────────────────
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen);
  // Animate burger lines
  const spans = burger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

// Close menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  });
});

// ─── FAQ ACCORDION ───────────────────────────────────
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const btn = item.querySelector('.faq-item__question');

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close all other items
    faqItems.forEach((other) => {
      if (other !== item) {
        other.classList.remove('open');
        other.querySelector('.faq-item__question')
             .setAttribute('aria-expanded', 'false');
      }
    });

    // Toggle current
    item.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', !isOpen);
  });
});

// ─── SMOOTH ACTIVE NAV LINK HIGHLIGHT ─────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((s) => sectionObserver.observe(s));

// Simple active style (injected so no extra CSS file needed)
const style = document.createElement('style');
style.textContent = `
  .nav__links a.active:not(.nav__cta) {
    color: var(--primary);
    font-weight: 500;
  }
`;
document.head.appendChild(style);