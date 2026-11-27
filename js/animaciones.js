(function () {
  'use strict';

  const reduced = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const fine = typeof window.matchMedia === 'function' ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const counts = Array.from(document.querySelectorAll('[data-count]'));
  const progress = document.getElementById('scroll-progress');
  const hero = document.getElementById('hero-image');
  const cursor = document.getElementById('cursor-dot');
  const raf = window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function (fn) { return window.setTimeout(function () { fn(Date.now()); }, 16); };
  let observer = null;
  let scrollPending = false;
  let cursorPending = false;
  let cursorX = 0;
  let cursorY = 0;
  let countGeneration = 0;
  const done = new WeakSet();
  function motionReduced() { return !!(reduced && reduced.matches); }
  function showAll() {
    reveals.forEach(function (element) { element.classList.add('is-visible'); });
  }
  // La visibilidad es el estado seguro; solo se preparan elementos fuera de pantalla.
  showAll();
  function finishCount(element) {
    const raw = element.getAttribute('data-count');
    if (raw !== null && raw.trim() !== '' && Number.isFinite(Number(raw))) element.textContent = raw;
    done.add(element);
  }
  function animateCount(element) {
    if (done.has(element)) return;
    const raw = element.getAttribute('data-count');
    const target = Number(raw);
    if (raw === null || raw.trim() === '' || !Number.isFinite(target)) return;
    done.add(element);
    if (motionReduced()) { element.textContent = raw; return; }
    const decimals = (raw.split('.')[1] || '').length;
    const generation = countGeneration;
    let start = null;
    function tick(time) {
      if (generation !== countGeneration || motionReduced()) { element.textContent = raw; return; }
      if (start === null) start = time;
      const fraction = Math.min((time - start) / 1200, 1);
      element.textContent = fraction === 1 ? raw : (target * (1 - Math.pow(1 - fraction, 3))).toFixed(decimals);
      if (fraction < 1) raf(tick);
    }
    raf(tick);
  }

  if (!motionReduced() && 'IntersectionObserver' in window) {
    try {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (entry.target.classList.contains('reveal')) entry.target.classList.add('is-visible');
          if (entry.target.hasAttribute('data-count')) animateCount(entry.target);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
      Array.from(new Set(reveals.concat(counts))).forEach(function (element) { observer.observe(element); });
      reveals.forEach(function (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top >= window.innerHeight || rect.bottom < 0) element.classList.remove('is-visible');
      });
      // Si el observador deja de funcionar, ningún contenido queda oculto indefinidamente.
      window.setTimeout(showAll, 8000);
    } catch (error) {
      if (observer) observer.disconnect();
      observer = null;
      showAll();
      counts.forEach(finishCount);
    }
  } else {
    showAll();
    counts.forEach(finishCount);
  }

  function updateScroll() {
    scrollPending = false;
    const root = document.documentElement;
    const distance = Math.max(root.scrollHeight, document.body ? document.body.scrollHeight : 0) - window.innerHeight;
    const fraction = distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0;
    if (progress) {
      progress.style.setProperty('--scroll-progress', String(fraction));
      if (progress.getAttribute('role') === 'progressbar') progress.setAttribute('aria-valuenow', String(Math.round(fraction * 100)));
    }
    if (hero) {
      const offset = motionReduced() ? 0 : Math.max(-28, Math.min(28, -hero.getBoundingClientRect().top * 0.06));
      hero.style.setProperty('--parallax-y', offset.toFixed(2) + 'px');
    }
  }
  function scheduleScroll() {
    if (!scrollPending) { scrollPending = true; raf(updateScroll); }
  }
  if (progress || hero) {
    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleScroll, { passive: true });
    scheduleScroll();
  }
  if (cursor) {
    cursor.style.pointerEvents = 'none';
    window.addEventListener('pointermove', function (event) {
      if (motionReduced() || !fine || !fine.matches || event.pointerType !== 'mouse') return;
      cursorX = event.clientX;
      cursorY = event.clientY;
      if (!cursorPending) {
        cursorPending = true;
        raf(function () {
          cursorPending = false;
          if (motionReduced() || !fine.matches) return;
          cursor.style.left = cursorX + 'px';
          cursor.style.top = cursorY + 'px';
          cursor.classList.add('is-visible');
        });
      }
    }, { passive: true });
    document.addEventListener('pointerout', function (event) {
      if (!event.relatedTarget) cursor.classList.remove('is-visible');
    });
    window.addEventListener('blur', function () { cursor.classList.remove('is-visible'); });
  }
  function onMotionChange() {
    if (motionReduced()) {
      countGeneration += 1;
      if (observer) observer.disconnect();
      showAll();
      counts.forEach(finishCount);
      if (cursor) cursor.classList.remove('is-visible');
    }
    scheduleScroll();
  }
  if (reduced) {
    if (reduced.addEventListener) reduced.addEventListener('change', onMotionChange);
    else if (reduced.addListener) reduced.addListener(onMotionChange);
  }
  if (fine) {
    const onPointerChange = function () { if (!fine.matches && cursor) cursor.classList.remove('is-visible'); };
    if (fine.addEventListener) fine.addEventListener('change', onPointerChange);
    else if (fine.addListener) fine.addListener(onPointerChange);
  }
}());