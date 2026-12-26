// EcoLoop: small enhancements. The site still works without this file.
document.documentElement.classList.add('js');

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const header = document.querySelector('.site-header');
function setMenu(open) {
  header.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// 2. Header gets a shadow after scrolling
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 3. Sections slide in as you scroll
const reveal = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      reveal.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

// 4. Numbers count up
document.querySelectorAll('[data-count]').forEach(el => {
  if (calm) return;
  const end = Number(el.dataset.count);
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / 1600, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US');
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});

// 5. Search the sorting table
const filter = document.querySelector('#filter');
if (filter) {
  filter.addEventListener('input', () => {
    const word = filter.value.trim().toLowerCase();
    let found = 0;
    document.querySelectorAll('tbody tr').forEach(row => {
      row.hidden = !row.textContent.toLowerCase().includes(word);
      if (!row.hidden) found++;
    });
    document.querySelector('#no-match').hidden = found > 0;
  });
}

// 6. Demo forms: there is no server, so say so
document.querySelectorAll('form[data-demo]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.querySelector('.form-note').textContent =
      'Thank you! This is a demo form, so nothing was sent.';
    form.reset();
  });
});
