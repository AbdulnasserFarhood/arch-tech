/* app.js — behaviour for arch - tech (progressive: the page works without it) */
(function () {
  'use strict';

  // ---------- Preferences (remembered in localStorage) ----------
  const KEY = 'arch-tech-prefs';
  const root = document.documentElement;
  function loadPrefs() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function savePrefs() { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {} }
  const prefs = loadPrefs();

  // ---------- Language ----------
  const langBtn = document.getElementById('lang');
  function setLang(l) {
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
    root.dataset.lang = l;
    langBtn.textContent = l === 'ar' ? 'English' : 'عربي';
    prefs.lang = l; savePrefs();
  }
  setLang(prefs.lang === 'ar' ? 'ar' : 'en');
  langBtn.addEventListener('click', () => setLang(root.dataset.lang === 'ar' ? 'en' : 'ar'));

  // ---------- Project filter ----------
  const filterBar = document.querySelector('.filters');
  const cards = Array.from(document.querySelectorAll('.project[data-cat]'));
  function applyFilter(f) {
    cards.forEach(c => { c.hidden = (f !== 'all' && c.dataset.cat !== f); });
    filterBar.querySelectorAll('button').forEach(b => {
      const on = b.dataset.filter === f;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    prefs.filter = f; savePrefs();
  }
  if (filterBar) {
    filterBar.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b) applyFilter(b.dataset.filter);
    });
    applyFilter(prefs.filter || 'all');
  }

  // hero project cards: if the target is hidden by the filter, show all first
  document.querySelectorAll('.hcard').forEach(a => {
    a.addEventListener('click', () => {
      const t = document.getElementById(a.getAttribute('href').slice(1));
      if (t && t.hidden) applyFilter('all');
    });
  });

  // ---------- Lightbox: arrows, swipe, Esc, captions ----------
  const lb = document.getElementById('lb');
  const lbimg = document.getElementById('lbimg');
  const lbcap = document.getElementById('lbcap');
  let list = [], idx = 0;

  function show(i) {
    if (!list.length) return;
    idx = (i + list.length) % list.length;
    const img = list[idx];
    lbimg.src = img.dataset.full;
    lbimg.alt = img.alt;
    const fc = img.closest('figure');
    const cap = fc && fc.querySelector('figcaption') ? fc.querySelector('figcaption').innerHTML : '';
    lbcap.innerHTML = cap + ' <span class="lb-count">' + (idx + 1) + ' / ' + list.length + '</span>';
  }

  document.querySelectorAll('.gallery').forEach(g => {
    const imgs = Array.from(g.querySelectorAll('img'));
    imgs.forEach((img, i) => img.addEventListener('click', () => {
      list = imgs; show(i); lb.showModal();
    }));
  });

  lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); show(idx + 1); });
  lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });   // click on backdrop closes
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'Escape') lb.close();
  });

  let touchX = null;
  lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) show(dx < 0 ? idx + 1 : idx - 1);   // swipe left = next
  });

  // ---------- Scroll spy: highlight current section in the top menu ----------
  const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  const linkFor = new Map(navLinks.map(a => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        navLinks.forEach(a => a.classList.remove('active'));
        const a = linkFor.get(en.target.id);
        if (a) a.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach(s => spy.observe(s));
  }

  // ---------- Lazy video: loads only when the visitor scrolls near it ----------
  const vid = document.getElementById('vid');
  if (vid) {
    const startVideo = () => {
      vid.src = vid.dataset.src;
      vid.preload = 'metadata';
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries, obs) => {
        if (entries.some(en => en.isIntersecting)) { startVideo(); obs.disconnect(); }
      }, { rootMargin: '300px 0px' });
      io.observe(vid);
    } else {
      startVideo();
    }
  }
})();
