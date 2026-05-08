// ===========================
// REKAM — Landing Page Script
// ===========================

// Language state
let currentLang = 'en';

// Rotating hero words
const heroWords = {
  en: ['Batch Records', 'QA Workflows', 'Deviations', 'Audit Trails', 'Compliance'],
  id: ['Rekam Batch', 'Alur Kerja QA', 'Deviasi', 'Jejak Audit', 'Kepatuhan']
};

let wordIndex = 0;

function rotateWord() {
  const el = document.getElementById('rotatingWord');
  if (!el) return;

  el.style.opacity = '0';
  el.style.transform = 'translateY(10px)';

  setTimeout(() => {
    wordIndex = (wordIndex + 1) % heroWords[currentLang].length;
    el.textContent = heroWords[currentLang][wordIndex];
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, 300);
}

// Add transition to hero highlight
const heroHighlight = document.getElementById('rotatingWord');
if (heroHighlight) {
  heroHighlight.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
}

setInterval(rotateWord, 2500);

// ===========================
// LANGUAGE TOGGLE
// ===========================
function toggleLang() {
  currentLang = currentLang === 'en' ? 'id' : 'en';
  const btn = document.getElementById('langToggle');

  if (currentLang === 'id') {
    btn.textContent = '🇬🇧 EN';
  } else {
    btn.textContent = '🇮🇩 ID';
  }

  // Update all elements with data-en / data-id
  const elements = document.querySelectorAll('[data-en]');
  elements.forEach(el => {
    const val = el.getAttribute('data-' + currentLang);
    if (val) {
      // Preserve inner HTML for elements with child tags
      if (el.children.length === 0) {
        el.textContent = val;
      } else {
        el.innerHTML = val;
      }
    }
  });

  // Update rotating word
  const rotEl = document.getElementById('rotatingWord');
  if (rotEl) {
    rotEl.textContent = heroWords[currentLang][wordIndex];
  }
}

// ===========================
// NAVBAR SCROLL
// ===========================
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===========================
// MOBILE MENU
// ===========================
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.remove('open');
  });
});

// ===========================
// SMOOTH SCROLL FOR NAV
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===========================
// INTERSECTION OBSERVER (Animations)
// ===========================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Add animation classes
document.addEventListener('DOMContentLoaded', () => {
  const animatedEls = document.querySelectorAll(
    '.problem-card, .feature-card, .step, .testimonial-card, .compliance-badge, .stat-item'
  );

  animatedEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    observer.observe(el);
  });
});

// Trigger visible state
const styleEl = document.createElement('style');
styleEl.textContent = `
  .visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
  .feature-card.visible:hover,
  .problem-card.visible:hover {
    transform: translateY(-4px) !important;
  }
`;
document.head.appendChild(styleEl);

// ===========================
// FORM SUBMIT
// ===========================
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const originalText = btn.textContent;

  btn.textContent = currentLang === 'en' ? '✅ Sent! We\'ll be in touch.' : '✅ Terkirim! Kami akan menghubungi Anda.';
  btn.disabled = true;
  btn.style.background = '#10b981';

  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
    btn.style.background = '';
    e.target.reset();
  }, 4000);
}

// ===========================
// COUNTER ANIMATION
// ===========================
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Observe stats bar
const statsBar = document.querySelector('.stats-bar');
if (statsBar) {
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const statNums = document.querySelectorAll('.stat-num');
      const values = [90, 3, 100, 0];
      const suffixes = ['%', '×', '%', ''];
      statNums.forEach((el, i) => {
        animateCounter(el, values[i], suffixes[i]);
      });
      statsObserver.disconnect();
    }
  }, { threshold: 0.5 });

  statsObserver.observe(statsBar);
}
