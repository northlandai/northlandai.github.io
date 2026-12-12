/* Ember & Crumb Bakehouse — interactions (vanilla JS, no dependencies) */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Sticky nav that condenses ---------- */
  var nav = $('.nav');
  var onScrollNav = function () {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = $('.nav__toggle');
  var links = $('.nav__links');
  var scrim = document.createElement('div');
  scrim.className = 'nav-scrim';
  document.body.appendChild(scrim);

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    links.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) {
      var first = links.querySelector('a');
      if (first) setTimeout(function () { first.focus(); }, 60);
    }
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  scrim.addEventListener('click', function () { setMenu(false); });
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && links.classList.contains('is-open')) setMenu(false);
  });

  /* ---------- Active section highlighting ---------- */
  var navLinks = $$('.nav__links a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { sectionObs.observe(s); });
  }

  /* ---------- Scroll reveal (staggered) ---------- */
  var reveals = $$('.reveal');
  if (!root.classList.contains('js') || reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    // stagger siblings that reveal together
    var groups = new Map();
    reveals.forEach(function (el) {
      var p = el.parentElement;
      var i = groups.get(p) || 0;
      el.style.setProperty('--d', Math.min(i * 0.08, 0.4) + 's');
      groups.set(p, i + 1);
    });
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- Gentle parallax ---------- */
  var parallaxEls = $$('[data-parallax]');
  if (!reduceMotion && parallaxEls.length && root.classList.contains('js')) {
    var ticking = false;
    var update = function () {
      var vh = window.innerHeight;
      parallaxEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
        var offset = (r.top + r.height / 2 - vh / 2) * speed;
        var target = el.tagName === 'FIGURE' && el.classList.contains('arch') ? el.querySelector('img') : el;
        if (target === el) {
          el.style.translate = '0 ' + (-offset).toFixed(1) + 'px';
        } else {
          target.style.transform = 'translate3d(0,' + (-offset - 20).toFixed(1) + 'px,0)';
        }
      });
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* ---------- Local (Duluth) time helpers ---------- */
  function duluthNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
      }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[map.weekday], hour: (parseInt(map.hour, 10) % 24) + parseInt(map.minute, 10) / 60 };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), hour: d.getHours() + d.getMinutes() / 60 };
    }
  }
  var HOURS = { 0: [8, 15], 1: [7, 18], 2: [7, 18], 3: [7, 18], 4: [7, 18], 5: [7, 18], 6: [7, 17] };
  function fmt(h) {
    var hr = Math.floor(h), suffix = hr >= 12 ? 'pm' : 'am';
    hr = hr % 12 || 12;
    return hr + ' ' + suffix;
  }
  var now = duluthNow();
  var today = HOURS[now.day];
  var isOpen = now.hour >= today[0] && now.hour < today[1];

  // status pill in nav
  var pill = $('[data-open-status]');
  if (pill) {
    var txt = pill.querySelector('.status-pill__text');
    if (isOpen) {
      txt.textContent = 'Open now · until ' + fmt(today[1]);
    } else {
      pill.classList.add('is-closed');
      var opensToday = now.hour < today[0];
      var next = opensToday ? today : HOURS[(now.day + 1) % 7];
      txt.textContent = 'Closed · opens ' + (opensToday ? '' : 'tomorrow ') + fmt(next[0]);
    }
  }
  var longStatus = $('[data-open-status-long]');
  if (longStatus) {
    longStatus.textContent = (isOpen ? 'Open right now, until ' + fmt(today[1]) + '.' : 'Closed right now.') + ' Holiday hours posted at the counter.';
  }

  // highlight today's hours row
  $$('[data-hours] li').forEach(function (li) {
    var days = li.getAttribute('data-days').split(',').map(Number);
    if (days.indexOf(now.day) > -1) li.classList.add('is-today');
  });
  // highlight today's specialty loaf
  $$('[data-week] li').forEach(function (li) {
    if (Number(li.getAttribute('data-day')) === now.day) li.classList.add('is-today');
  });
  // next bake on the timeline
  var tItems = $$('.timeline__item');
  var nextItem = tItems.filter(function (li) { return Number(li.getAttribute('data-hour')) >= now.hour; })[0];
  if (nextItem && isOpen) nextItem.classList.add('is-now');

  /* ---------- Menu filters ---------- */
  var tabs = $$('.tab');
  var chips = $$('.chip');
  var items = $$('[data-menu-grid] .item');
  var countEl = $('[data-menu-count]');
  var emptyEl = $('[data-menu-empty]');
  var state = { cat: 'all', diets: [] };
  var catNames = { all: 'bakes', bread: 'breads', pastry: 'pastries', cookie: 'cookies & bars', pantry: 'pantry items' };
  var catSingular = { all: 'bake', bread: 'bread', pastry: 'pastry', cookie: 'cookie or bar', pantry: 'pantry item' };

  function applyFilters() {
    var shown = 0;
    items.forEach(function (item) {
      var diets = (item.getAttribute('data-diet') || '').split(' ');
      var okCat = state.cat === 'all' || item.getAttribute('data-cat') === state.cat;
      var okDiet = state.diets.every(function (d) { return diets.indexOf(d) > -1; });
      var show = okCat && okDiet;
      var wasHidden = item.classList.contains('is-hidden');
      item.classList.toggle('is-hidden', !show);
      if (show) {
        shown++;
        if (wasHidden && !reduceMotion) {
          item.classList.remove('is-entering');
          void item.offsetWidth;
          item.classList.add('is-entering');
        }
      }
    });
    var dietLabel = state.diets.map(function (d) { return d === 'gf' ? 'gluten-free' : 'vegan'; }).join(' + ');
    countEl.textContent = 'Showing ' + shown + ' ' + (dietLabel ? dietLabel + ' ' : '') + (shown === 1 ? catSingular[state.cat] : catNames[state.cat]);
    emptyEl.hidden = shown !== 0;
  }

  tabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
        t.tabIndex = t === tab ? 0 : -1;
      });
      state.cat = tab.getAttribute('data-cat');
      applyFilters();
    });
    tab.tabIndex = idx === 0 ? 0 : -1;
    tab.addEventListener('keydown', function (e) {
      var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      var next = tabs[(idx + dir + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
  });

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var pressed = chip.getAttribute('aria-pressed') !== 'true';
      chip.setAttribute('aria-pressed', String(pressed));
      var d = chip.getAttribute('data-diet');
      state.diets = state.diets.filter(function (x) { return x !== d; });
      if (pressed) state.diets.push(d);
      applyFilters();
    });
  });
  if (items.length) applyFilters();

  /* ---------- Inquiry form (front-end only) ---------- */
  var form = $('#inquiry-form');
  var success = $('#form-success');
  if (form) {
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? '' : 'Please tell us your name.'; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'; },
      message: function (v) { return v.trim().length >= 10 ? '' : 'A sentence or two about what you need helps us reply faster.'; }
    };
    var showError = function (input, msg) {
      var field = input.closest('.field');
      var err = field.querySelector('.field__error');
      field.classList.toggle('has-error', !!msg);
      err.textContent = msg;
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', err.id);
      } else {
        input.removeAttribute('aria-invalid');
      }
    };
    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      input.addEventListener('blur', function () { if (input.value) showError(input, rules[name](input.value)); });
      input.addEventListener('input', function () {
        if (input.closest('.field').classList.contains('has-error')) showError(input, rules[name](input.value));
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(rules).forEach(function (name) {
        var input = form.elements[name];
        var msg = rules[name](input.value);
        showError(input, msg);
        if (msg && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }

      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending…';
      setTimeout(function () {
        var first = form.elements.name.value.trim().split(/\s+/)[0];
        $('[data-success-name]').textContent = first || 'friend';
        form.hidden = true;
        success.hidden = false;
        success.focus();
        btn.disabled = false;
        btn.textContent = 'Send inquiry';
      }, reduceMotion ? 0 : 650);
    });

    $('[data-form-reset]').addEventListener('click', function () {
      form.reset();
      success.hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }

  /* ---------- Footer year ---------- */
  var y = $('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
