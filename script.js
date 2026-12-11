(() => {
  'use strict';

  /* Mobile navigation */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#primary-nav');
  if (toggle && nav) {
    const close = () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
    };
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* Header shadow on scroll */
  const header = document.querySelector('.header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Year */
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* Scroll reveal and active navigation (progressive enhancement) */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(el => io.observe(el));

    const links = [...document.querySelectorAll('#primary-nav a')];
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        const link = map.get(en.target.id);
        if (!link) return;
        if (en.isIntersecting) {
          links.forEach(l => l.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* Accessible tabs (GDI domains, telemetry cycle) */
  function tabs(root) {
    if (!root) return;
    const list = [...root.querySelectorAll('[role="tab"]')];
    const panels = list.map(t => document.getElementById(t.getAttribute('aria-controls')));
    const select = (i, focus) => {
      list.forEach((t, n) => {
        const on = n === i;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (panels[n]) panels[n].hidden = !on;
      });
      if (focus) list[i].focus();
    };
    list.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', e => {
        const k = e.key;
        let n = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = (i + 1) % list.length;
        else if (k === 'ArrowLeft' || k === 'ArrowUp') n = (i - 1 + list.length) % list.length;
        else if (k === 'Home') n = 0;
        else if (k === 'End') n = list.length - 1;
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });
    select(0, false);
  }
  tabs(document.querySelector('.gdi-tabs'));
  tabs(document.querySelector('.tele-steps'));

  /* Framework register filter */
  const filters = document.querySelectorAll('.filter');
  const rows = document.querySelectorAll('#register .reg-row');
  filters.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    rows.forEach(r => { r.hidden = !(f === 'all' || r.dataset.group === f); });
  }));

  /* Monograph contents: expand all, and open a chapter from a highlight tile */
  const items = [...document.querySelectorAll('.toc-item[id]')].filter(d => d.tagName === 'DETAILS');
  const toggleAll = document.querySelector('.toc-toggle');
  if (toggleAll) toggleAll.addEventListener('click', () => {
    const open = toggleAll.getAttribute('aria-pressed') !== 'true';
    items.forEach(d => { d.open = open; });
    toggleAll.setAttribute('aria-pressed', String(open));
    toggleAll.textContent = open ? 'Collapse all chapters' : 'Expand all chapters';
  });
  document.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', () => {
    const d = document.getElementById(a.dataset.open);
    if (d) d.open = true;
  }));
  if (location.hash) { const d = document.querySelector(location.hash); if (d && d.tagName === 'DETAILS') d.open = true; }

  /* Hide broken images gracefully (alt text and layout remain) */
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => img.classList.add('img-missing'));
  });
})();
