// Mobile menu, current-section marker, and a very light fade-in. Everything works without this file.
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');
  const setOpen = (open) => {
    root.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close' : 'Menu';
  };
  btn.addEventListener('click', () => setOpen(!root.classList.contains('nav-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('nav-open')) { setOpen(false); btn.focus(); }
  });

  // Fade in sections as they arrive. Skipped entirely when the user prefers reduced motion.
  const items = document.querySelectorAll('.feature, .card, .rows, .about-grid, .section-head');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('fade'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
  }

  // Mark the section currently in view in the header.
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const mark = () => {
    const y = window.scrollY + 120;
    let current = null;
    sections.forEach((s) => { if (s && s.getBoundingClientRect().top + window.scrollY <= y) current = s.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1].id;
    links.forEach((a) => {
      if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  mark();
  window.addEventListener('scroll', mark, { passive: true });
})();
