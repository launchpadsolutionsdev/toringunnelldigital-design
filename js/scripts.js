/* design.toringunnelldigital.com — small, dependency-free behaviour. */
(function () {
  var doc = document.documentElement;
  doc.classList.add('js');

  /* ---- Footer year ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---- Mobile menu ---- */
  var burger = document.querySelector('.hamburger');
  var menu = document.getElementById('mobile-menu');
  function setMenu(open) {
    if (!burger || !menu) return;
    menu.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger && menu) {
    burger.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1000) setMenu(false); });
  }

  /* ---- Header: hide on scroll down, show on scroll up ---- */
  var header = document.querySelector('.site-header');
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (header && (!menu || menu.hidden)) {
      header.classList.toggle('is-hidden', y > lastY && y > 160);
    }
    lastY = y;
  }, { passive: true });

  /* ---- Thunder Bay local time in the hero ---- */
  var clock = document.getElementById('clock');
  function tick() {
    try {
      clock.textContent = '· ' + new Date().toLocaleTimeString('en-CA', { timeZone: 'America/Toronto', hour: 'numeric', minute: '2-digit' });
    } catch (e) { /* older browsers: leave it blank */ }
  }
  if (clock) { tick(); setInterval(tick, 30000); }

  /* ---- Work filter (All / Sites / Products) ---- */
  var grid = document.getElementById('work-grid');
  var filters = document.querySelectorAll('[data-filter]');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var kind = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      grid.classList.toggle('is-filtered', kind !== 'all');
      grid.querySelectorAll('.card').forEach(function (card) {
        card.hidden = kind !== 'all' && card.getAttribute('data-kind') !== kind;
        card.classList.add('is-in');
      });
    });
  });

  /* ---- Fade-in on scroll (staggered inside [data-stagger]) ---- */
  var items = document.querySelectorAll('.reveal');
  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    group.querySelectorAll('.reveal').forEach(function (el, i) {
      el.style.setProperty('--delay', (i * 0.09) + 's');
    });
  });
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
