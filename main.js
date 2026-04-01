// Far North Automotive — main.js

// ---- Sticky Nav scroll effect ----
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveNav();
}, { passive: true });

// ---- Mobile hamburger ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Active nav link on scroll ----
const sections = ['about', 'services', 'reviews', 'contact'];
function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(id => {
    const el = document.getElementById(id);
    const link = document.getElementById('nav-' + id);
    if (!el || !link) return;
    const top = el.offsetTop;
    const bot = top + el.offsetHeight;
    link.classList.toggle('active', scrollY >= top && scrollY < bot);
  });
}

// ---- Scroll reveal ----
const revealEls = document.querySelectorAll(
  '.service-card, .review-card, .about-grid, .contact-grid, .trust-item, .stat-card'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // slight stagger per card
      setTimeout(() => entry.target.classList.add('in-view'), i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ---- Contact form submit ----
const form    = document.getElementById('contact-form');
const success = document.getElementById('form-success');
const submitBtn = document.getElementById('form-submit-btn');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  // Simulate async submit — replace with real endpoint if available
  setTimeout(() => {
    success.classList.add('visible');
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Request →';
    success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 1200);
});
