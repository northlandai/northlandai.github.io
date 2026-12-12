/* Ironside Barber Co. — interactions (vanilla JS, no dependencies) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Hours & open/closed status ----------------
     Hours are in shop-local time (America/Chicago). [open, close] in 24h decimals. */
  var HOURS = {
    0: null,          // Sunday
    1: null,          // Monday
    2: [9, 18],
    3: [9, 18],
    4: [9, 19],
    5: [9, 18],
    6: [8, 13]
  };
  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function shopNow() {
    // Read the current wall-clock time in Minnesota regardless of visitor timezone.
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
      }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(map.weekday);
      var hour = parseInt(map.hour, 10) % 24;
      return { day: day, time: hour + parseInt(map.minute, 10) / 60 };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), time: d.getHours() + d.getMinutes() / 60 };
    }
  }

  function fmt(t) {
    var h = Math.floor(t), m = Math.round((t - h) * 60);
    var suffix = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m ? ':' + (m < 10 ? '0' : '') + m : '') + ' ' + suffix;
  }

  function nextOpening(day, time) {
    for (var i = 0; i < 8; i++) {
      var d = (day + i) % 7, h = HOURS[d];
      if (!h) continue;
      if (i === 0 && time >= h[0]) continue;
      var label = i === 0 ? 'today' : i === 1 ? 'tomorrow' : DAY_NAMES[d];
      return { label: label, time: h[0] };
    }
    return null;
  }

  function computeStatus() {
    var now = shopNow(), today = HOURS[now.day];
    if (today && now.time >= today[0] && now.time < today[1]) {
      var left = today[1] - now.time;
      return {
        state: left <= 1 ? 'soon' : 'open',
        short: left <= 1 ? 'Closing soon · until ' + fmt(today[1]) : 'Open now · until ' + fmt(today[1]),
        long: '<strong>We\'re open right now</strong> &mdash; chair\'s spinning until ' + fmt(today[1]) + ' today.',
        day: now.day
      };
    }
    var next = nextOpening(now.day, now.time);
    var nextTxt = next ? 'Opens ' + next.label + ' at ' + fmt(next.time) : '';
    return {
      state: 'closed',
      short: 'Closed now · ' + nextTxt,
      long: '<strong>Closed right now.</strong> ' + nextTxt + ' &mdash; text anytime to get on the books.',
      day: now.day
    };
  }

  function renderStatus() {
    var s = computeStatus();
    document.querySelectorAll('[data-status]').forEach(function (el) {
      el.classList.remove('is-open', 'is-closed', 'is-soon');
      el.classList.add('is-' + s.state);
      var t = el.querySelector('.status__text');
      if (t) t.textContent = s.short;
    });
    document.querySelectorAll('[data-status-mini]').forEach(function (el) {
      el.classList.toggle('is-open', s.state !== 'closed');
      el.classList.toggle('is-closed', s.state === 'closed');
      el.setAttribute('title', s.short);
    });
    document.querySelectorAll('[data-status-long]').forEach(function (el) { el.innerHTML = s.long; });
    document.querySelectorAll('[data-hours] tr').forEach(function (row) {
      var d = parseInt(row.getAttribute('data-day'), 10);
      row.classList.toggle('is-today', d === s.day);
      row.classList.toggle('is-closed-day', !HOURS[d]);
      if (d === s.day) row.setAttribute('aria-current', 'date'); else row.removeAttribute('aria-current');
    });
  }
  renderStatus();
  setInterval(renderStatus, 60 * 1000);

  /* ---------------- Year ---------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------------- Sticky nav condense + active link ---------------- */
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
  if ('IntersectionObserver' in window) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['services', 'chair', 'work', 'hours', 'visit'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObs.observe(el);
    });
  }

  /* ---------------- Mobile menu ---------------- */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('mobile-menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      nav.classList.add('is-scrolled');
      requestAnimationFrame(function () { menu.classList.add('is-open'); });
      var first = menu.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    } else {
      menu.classList.remove('is-open');
      onScroll();
      setTimeout(function () { if (toggle.getAttribute('aria-expanded') === 'false') menu.hidden = true; }, reduceMotion ? 0 : 300);
    }
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 920 && toggle.getAttribute('aria-expanded') === 'true') setMenu(false);
  });

  /* ---------------- Scroll reveal ---------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function showAll() { reveals.forEach(function (el) { el.classList.add('is-in'); }); }
  if (reduceMotion || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); revealObs.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) {
      // Anything already in the initial viewport shows immediately.
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
      else revealObs.observe(el);
    });
    // Safety net: never leave content hidden (e.g. print, odd browsers, static captures).
    setTimeout(function () {
      reveals.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.2) el.classList.add('is-in');
      });
    }, 1800);
    window.addEventListener('beforeprint', showAll);
  }

  /* ---------------- Lightbox ---------------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-gallery] [data-full]'));
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  var lbCap = lb.querySelector('figcaption');
  var current = 0, lastFocus = null;

  function show(i) {
    current = (i + items.length) % items.length;
    var it = items[current], thumb = it.querySelector('img');
    lbImg.src = it.getAttribute('data-full');
    lbImg.alt = thumb ? thumb.alt : '';
    lbCap.textContent = it.getAttribute('data-caption') || '';
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.classList.add('menu-open');
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    lb.querySelector('.lightbox__close').focus();
  }
  function closeLb() {
    lb.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    setTimeout(function () { lb.hidden = true; }, reduceMotion ? 0 : 250);
    if (lastFocus) lastFocus.focus();
  }
  items.forEach(function (it, i) { it.addEventListener('click', function () { openLb(i); }); });
  lb.querySelector('.lightbox__close').addEventListener('click', closeLb);
  lb.querySelector('.lightbox__nav--prev').addEventListener('click', function () { show(current - 1); });
  lb.querySelector('.lightbox__nav--next').addEventListener('click', function () { show(current + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'Tab') {
      // Keep focus inside the dialog.
      var f = lb.querySelectorAll('button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Basic swipe support in the lightbox
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    sx = null;
  });
})();
