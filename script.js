/* ═══════════════════════════════════════════════
   SONAY GAYRİMENKUL – JavaScript
   ═══════════════════════════════════════════════ */

// ── Navbar scroll effect ─────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Hamburger menu ───────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Hero search tabs ─────────────────────────
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ── Particle generator ───────────────────────
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 8}s;
      opacity: ${Math.random() * 0.4 + 0.1};
    `;
    container.appendChild(p);
  }
})();

// ── Counter animation ────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ── Intersection Observer (AOS + counters) ───
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

const aosObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), index * 80);
      aosObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach(el => aosObserver.observe(el));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// ── Listing filter ───────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.listing-card').forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.opacity = match ? '1' : '0.25';
      card.style.transform = match ? '' : 'scale(0.97)';
      card.style.pointerEvents = match ? '' : 'none';
    });
  });
});

// ── Testimonials slider ──────────────────────
(function initSlider() {
  const track = document.getElementById('testimonialsTrack');
  const dots = document.querySelectorAll('.dot');
  const cards = document.querySelectorAll('.testimonial-card');
  let current = 0;
  let autoPlay;

  function goTo(index) {
    current = index;
    const isMobile = window.innerWidth <= 768;
    const cardWidth = isMobile
      ? window.innerWidth * 0.85 + 24
      : (track.parentElement.offsetWidth / 3);
    track.style.transform = `translateX(-${current * cardWidth}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function next() {
    goTo((current + 1) % cards.length);
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    clearInterval(autoPlay);
    goTo(i);
    startAuto();
  }));

  function startAuto() {
    autoPlay = setInterval(next, 4000);
  }

  startAuto();
  window.addEventListener('resize', () => goTo(current));
})();

// ── Testimonial card hover pause ─────────────
document.querySelectorAll('.testimonial-card').forEach(card => {
  card.addEventListener('mouseenter', () => clearInterval(window._sliderTimer));
});

// ── Listing favourite toggle ─────────────────
document.querySelectorAll('.listing-fav').forEach(btn => {
  btn.addEventListener('click', () => {
    const svg = btn.querySelector('svg');
    const filled = svg.getAttribute('fill') === 'currentColor';
    svg.setAttribute('fill', filled ? 'none' : 'currentColor');
    svg.style.stroke = filled ? '#9ca3af' : '#ef4444';
    svg.style.color = filled ? '' : '#ef4444';
  });
});

// ── Smooth active nav highlight ───────────────
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${entry.target.id}`
          ? 'var(--gold)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Contact form ─────────────────────────────
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.innerHTML = '✓ Mesajınız Gönderildi!';
  btn.style.background = 'linear-gradient(135deg, #16a34a, #22c55e)';
  btn.style.color = '#fff';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = '';
    btn.style.color = '';
    btn.disabled = false;
    this.reset();
  }, 3500);
});

// ── Parallax hero title ───────────────────────
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const hero = document.querySelector('.hero-content');
  if (hero && y < window.innerHeight) {
    hero.style.transform = `translateY(${y * 0.25}px)`;
    hero.style.opacity = 1 - y / (window.innerHeight * 0.7);
  }
});
