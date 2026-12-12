/* Northpine Plumbing & Heating — concept site interactions */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };

  /* ---------- Year ---------- */
  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Sticky header condense ---------- */
  var header = $('.header');
  var onScroll = function () {
    header.classList.toggle('is-condensed', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = $('.menu-toggle');
  var nav = $('#site-nav');
  var setMenu = function (open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 940 && nav.classList.contains('is-open')) setMenu(false);
  });

  /* ---------- Active nav link ---------- */
  var navLinks = $$('.nav__list a');
  if ('IntersectionObserver' in window) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) {
      var s = $(a.getAttribute('href'));
      if (s) sectionObs.observe(s);
    });
  }

  /* ---------- Count-up ---------- */
  var formatNum = function (n, el) {
    return el.dataset.format === 'comma' ? n.toLocaleString('en-US') : String(n);
  };
  var countUp = function (el) {
    var target = parseInt(el.dataset.count, 10);
    if (reduceMotion || isNaN(target)) { el.textContent = formatNum(target, el); return; }
    var dur = 1600, start = null;
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNum(Math.round(target * eased), el);
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };

  /* ---------- Scroll reveal ---------- */
  var reveals = $$('.reveal');
  // stagger siblings within the same grid
  $$('.services__grid, .stats, .plans__grid').forEach(function (grid) {
    $$('.reveal', grid).forEach(function (el, i) { el.style.setProperty('--d', (i % 4) * 0.08 + 's'); });
  });

  var showEl = function (el) {
    el.classList.add('is-visible');
    $$('[data-count]', el).forEach(function (c) {
      if (!c.dataset.done) { c.dataset.done = '1'; countUp(c); }
    });
  };

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(showEl);
  } else {
    var vh = window.innerHeight;
    reveals.forEach(function (el) {
      // anything already in the initial viewport shows immediately
      if (el.getBoundingClientRect().top < vh * 0.95) showEl(el);
    });
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { showEl(entry.target); revealObs.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { if (!el.classList.contains('is-visible')) revealObs.observe(el); });
    // safety net: never leave content hidden
    setTimeout(function () { reveals.forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) showEl(el); }); }, 2500);
  }

  /* ---------- Plans billing toggle ---------- */
  var billBtns = $$('.billing__btn');
  billBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.dataset.billing;
      billBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      $$('.plan__amt, .plan__per').forEach(function (el) {
        var val = el.dataset[mode];
        el.textContent = el.classList.contains('plan__amt') ? '$' + val : val;
        el.classList.remove('is-swapping');
        void el.offsetWidth;
        el.classList.add('is-swapping');
      });
    });
  });

  /* ---------- Reviews carousel ---------- */
  var track = $('.carousel__track');
  if (track) {
    var slides = $$('.review', track);
    var dotsWrap = $('.carousel__dots');
    var prev = $('.carousel__btn[data-dir="-1"]');
    var next = $('.carousel__btn[data-dir="1"]');

    var perView = function () {
      var w = slides[0].getBoundingClientRect().width;
      return Math.max(1, Math.round(track.clientWidth / w));
    };
    var pageCount = function () { return Math.max(1, slides.length - perView() + 1); };
    var current = function () {
      var w = slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
      return Math.round(track.scrollLeft / w);
    };
    var goTo = function (i) {
      var max = pageCount() - 1;
      i = Math.max(0, Math.min(i, max));
      track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    var buildDots = function () {
      dotsWrap.innerHTML = '';
      for (var i = 0; i < pageCount(); i++) {
        var d = document.createElement('button');
        d.type = 'button';
        d.setAttribute('aria-label', 'Show review ' + (i + 1));
        (function (idx) { d.addEventListener('click', function () { goTo(idx); }); })(i);
        dotsWrap.appendChild(d);
      }
      update();
    };
    var update = function () {
      var c = current();
      $$('button', dotsWrap).forEach(function (d, i) { d.setAttribute('aria-current', i === c ? 'true' : 'false'); });
      prev.disabled = c <= 0;
      next.disabled = c >= pageCount() - 1;
    };
    prev.addEventListener('click', function () { goTo(current() - 1); });
    next.addEventListener('click', function () { goTo(current() + 1); });
    var raf;
    track.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1); }
    });
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(buildDots, 150); });
    buildDots();

    // gentle autoplay, paused on hover / focus / when hidden; off for reduced motion
    if (!reduceMotion) {
      var paused = false;
      var car = $('.carousel');
      ['mouseenter', 'focusin', 'touchstart'].forEach(function (ev) { car.addEventListener(ev, function () { paused = true; }, { passive: true }); });
      ['mouseleave', 'focusout'].forEach(function (ev) { car.addEventListener(ev, function () { paused = false; }); });
      setInterval(function () {
        if (paused || document.hidden) return;
        var r = car.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var c = current();
        goTo(c >= pageCount() - 1 ? 0 : c + 1);
      }, 6500);
    }
  }

  /* ---------- FAQ accordion ---------- */
  $$('.acc__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.closest('.acc').classList.toggle('is-open', !open);
    });
  });

  /* ---------- Pre-select service from CTA links ---------- */
  var serviceSelect = $('#f-service');
  $$('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      var v = a.dataset.service;
      $$('option', serviceSelect).forEach(function (o) { if (o.textContent === v) serviceSelect.value = v; });
    });
  });

  /* ---------- Form (front-end only) ---------- */
  var form = $('#service-form');
  var success = $('#form-success');
  if (form) {
    var fieldOf = function (input) { return input.closest('.field'); };
    var setError = function (input, bad) {
      var f = fieldOf(input);
      f.classList.toggle('has-error', bad);
      input.setAttribute('aria-invalid', bad ? 'true' : 'false');
      var err = $('#' + input.id + '-err');
      if (err) input.setAttribute('aria-describedby', err.id);
    };
    var checks = {
      'f-name': function (v) { return v.trim().length > 1; },
      'f-phone': function (v) { return v.replace(/\D/g, '').length >= 10; },
      'f-email': function (v) { return v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
      'f-service': function (v) { return v !== ''; }
    };
    Object.keys(checks).forEach(function (id) {
      var el = $('#' + id);
      el.addEventListener('blur', function () { if (el.value) setError(el, !checks[id](el.value)); });
      el.addEventListener('input', function () { if (fieldOf(el).classList.contains('has-error')) setError(el, !checks[id](el.value)); });
      el.addEventListener('change', function () { if (fieldOf(el).classList.contains('has-error')) setError(el, !checks[id](el.value)); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(checks).forEach(function (id) {
        var el = $('#' + id);
        var bad = !checks[id](el.value);
        setError(el, bad);
        if (bad && !firstBad) firstBad = el;
      });
      if (firstBad) { firstBad.focus(); return; }

      var first = $('#f-name').value.trim().split(/\s+/)[0];
      $('#success-name').textContent = first ? ', ' + first : '';
      form.hidden = true;
      success.hidden = false;
      success.focus();
    });

    $('#form-reset').addEventListener('click', function () {
      form.reset();
      success.hidden = true;
      form.hidden = false;
      $('#f-name').focus();
    });
  }
})();
