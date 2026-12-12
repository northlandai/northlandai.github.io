/* Riverbend Landworks — site interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky header that condenses ---------- */
  var header = document.querySelector(".site-header");
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------- Services mega menu ---------- */
  var megaToggle = document.querySelector(".mega-toggle");
  var mega = document.getElementById("mega-services");
  var megaLi = megaToggle ? megaToggle.closest(".has-mega") : null;
  var hoverTimer;
  function setMega(open) {
    if (!megaToggle || !mega) return;
    megaToggle.setAttribute("aria-expanded", open ? "true" : "false");
    mega.classList.toggle("is-open", open);
  }
  if (megaToggle && mega) {
    megaToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setMega(megaToggle.getAttribute("aria-expanded") !== "true");
    });
    if (window.matchMedia("(hover: hover)").matches) {
      megaLi.addEventListener("mouseenter", function () { clearTimeout(hoverTimer); setMega(true); });
      megaLi.addEventListener("mouseleave", function () { hoverTimer = setTimeout(function () { setMega(false); }, 180); });
    }
    document.addEventListener("click", function (e) { if (!megaLi.contains(e.target)) setMega(false); });
    megaLi.addEventListener("focusout", function (e) { if (!megaLi.contains(e.relatedTarget)) setMega(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && megaToggle.getAttribute("aria-expanded") === "true") { setMega(false); megaToggle.focus(); }
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) mobileMenu.removeAttribute("inert"); else mobileMenu.setAttribute("inert", "");
    document.body.classList.toggle("no-scroll", open);
    document.body.classList.toggle("menu-open", open);
  }
  if (menuBtn && mobileMenu) {
    setMenu(false);
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); } });
    window.addEventListener("resize", function () { if (window.innerWidth > 960) setMenu(false); });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal, .reveal-img"));
  function show(el, instant) {
    if (instant) el.classList.add("instant");
    el.classList.add("is-visible");
  }
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { show(el, true); });
  } else {
    // Anything already within the initial viewport appears immediately (also keeps static renders complete).
    var vh = window.innerHeight;
    reveals.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) show(el, vh > 1400);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { if (!el.classList.contains("is-visible")) io.observe(el); });
    // Safety net: never leave content hidden.
    setTimeout(function () { reveals.forEach(function (el) { if (!el.classList.contains("is-visible")) show(el); }); }, 4000);
  }

  /* ---------- Parallax hero ---------- */
  var parallax = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  if (parallax.length && !reduceMotion) {
    var ticking = false;
    var update = function () {
      var y = window.scrollY;
      parallax.forEach(function (el) {
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0.25;
        if (y < window.innerHeight * 1.4) el.style.transform = "translate3d(0," + (y * speed).toFixed(1) + "px,0) scale(1.04)";
      });
      ticking = false;
    };
    window.addEventListener("scroll", function () { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* ---------- Count-ups ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  function fmt(n, el) {
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var s = n.toFixed(dec);
    if (!dec) s = Number(s).toLocaleString("en-US");
    return (el.getAttribute("data-prefix") || "") + s + (el.getAttribute("data-suffix") || "");
  }
  function runCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var dur = 1800, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(target * eased, el);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (counters.length) {
    counters.forEach(function (el) { el.textContent = fmt(parseFloat(el.getAttribute("data-count")), el); });
    if (!reduceMotion && "IntersectionObserver" in window && window.innerHeight < 1400) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { runCount(entry.target); cio.unobserve(entry.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

  /* ---------- Process timeline progress line ---------- */
  var tl = document.querySelector(".timeline");
  var tlLine = tl ? tl.querySelector(".progress-line") : null;
  if (tl && tlLine) {
    var tlUpdate = function () {
      var r = tl.getBoundingClientRect();
      var vh2 = window.innerHeight;
      var p = (vh2 * 0.6 - r.top) / r.height;
      tlLine.style.setProperty("--tl", Math.max(0, Math.min(1, p)) * 100 + "%");
    };
    window.addEventListener("scroll", tlUpdate, { passive: true });
    window.addEventListener("resize", tlUpdate);
    tlUpdate();
  }

  /* ---------- Projects filter ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var items = Array.prototype.slice.call(document.querySelectorAll(".g-item"));
  var liveRegion = document.getElementById("filter-status");
  if (filterBtns.length && items.length) {
    filterBtns.forEach(function (btn) {
      var f = btn.getAttribute("data-filter");
      var count = f === "all" ? items.length : items.filter(function (i) { return i.getAttribute("data-cat") === f; }).length;
      var c = btn.querySelector(".c"); if (c) c.textContent = count;
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        var shown = 0;
        items.forEach(function (it) {
          var match = f === "all" || it.getAttribute("data-cat") === f;
          if (match) {
            shown++;
            it.classList.remove("is-hidden");
            if (!reduceMotion) { it.classList.add("is-fading"); requestAnimationFrame(function () { requestAnimationFrame(function () { it.classList.remove("is-fading"); }); }); }
          } else {
            it.classList.add("is-hidden");
          }
        });
        if (liveRegion) liveRegion.textContent = "Showing " + shown + " project" + (shown === 1 ? "" : "s");
      });
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  if (lb && items.length) {
    var lbImg = lb.querySelector("img");
    var lbTitle = lb.querySelector("figcaption strong");
    var lbMeta = lb.querySelector("figcaption span");
    var lbCount = lb.querySelector(".lb-count");
    var current = 0, lastFocus = null;
    var visible = function () { return items.filter(function (i) { return !i.classList.contains("is-hidden"); }); };
    var render = function () {
      var list = visible();
      var it = list[current];
      if (!it) return;
      var img = it.querySelector("img");
      lbImg.src = img.getAttribute("data-full") || img.src;
      lbImg.alt = img.alt;
      lbTitle.textContent = it.getAttribute("data-title");
      lbMeta.textContent = it.getAttribute("data-meta");
      lbCount.textContent = (current + 1) + " / " + list.length;
    };
    var openLb = function (it) {
      lastFocus = document.activeElement;
      current = visible().indexOf(it);
      render();
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      lb.querySelector(".lb-close").focus();
    };
    var closeLb = function () {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastFocus) lastFocus.focus();
    };
    var go = function (d) { var n = visible().length; current = (current + d + n) % n; render(); };
    items.forEach(function (it) { it.querySelector("button").addEventListener("click", function () { openLb(it); }); });
    lb.querySelector(".lb-close").addEventListener("click", closeLb);
    lb.querySelector(".lb-prev").addEventListener("click", function () { go(-1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { go(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        var f = Array.prototype.slice.call(lb.querySelectorAll("button"));
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    var touchX = null;
    lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      touchX = null;
    });
  }

  /* ---------- Before / after slider ---------- */
  Array.prototype.slice.call(document.querySelectorAll(".ba")).forEach(function (ba) {
    var range = ba.querySelector("input[type=range]");
    var set = function (v) { ba.style.setProperty("--pos", v + "%"); range.value = v; range.setAttribute("aria-valuetext", Math.round(v) + "% before image shown"); };
    range.addEventListener("input", function () { set(parseFloat(range.value)); });
    var dragging = false;
    var fromEvent = function (e) {
      var r = ba.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      set(Math.max(0, Math.min(100, (x / r.width) * 100)));
    };
    ba.addEventListener("pointerdown", function (e) { dragging = true; ba.classList.add("is-dragging"); fromEvent(e); });
    window.addEventListener("pointermove", function (e) { if (dragging) fromEvent(e); });
    window.addEventListener("pointerup", function () { dragging = false; ba.classList.remove("is-dragging"); });
    set(parseFloat(range.value));
  });

  /* ---------- Multi-step quote form ---------- */
  var form = document.getElementById("quote-form");
  if (form) {
    var steps = Array.prototype.slice.call(form.querySelectorAll(".form-step"));
    var prog = document.querySelectorAll(".progress-steps li");
    var bar = document.querySelector(".progress-bar span");
    var backBtn = form.querySelector("[data-back]");
    var nextBtn = form.querySelector("[data-next]");
    var submitBtn = form.querySelector("[data-submit]");
    var success = document.getElementById("form-success");
    var stepIdx = 0;

    // Preselect service from ?service= query param
    try {
      var params = new URLSearchParams(window.location.search);
      var pre = params.get("service");
      if (pre) { var r0 = form.querySelector('input[name="service"][value="' + pre + '"]'); if (r0) r0.checked = true; }
    } catch (err) { /* ignore */ }

    var budget = form.querySelector("#budget");
    var budgetOut = form.querySelector("#budget-out");
    var budgetLabels = ["Under $2,500", "$2,500 – $7,500", "$7,500 – $15,000", "$15,000 – $30,000", "$30,000 – $60,000", "$60,000+"];
    if (budget && budgetOut) {
      var setBudget = function () { budgetOut.textContent = budgetLabels[parseInt(budget.value, 10)]; budget.setAttribute("aria-valuetext", budgetOut.textContent); };
      budget.addEventListener("input", setBudget); setBudget();
    }

    var validators = {
      required: function (v) { return v.trim().length > 0; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
      phone: function (v) { return v.replace(/\D/g, "").length >= 10; },
      zip: function (v) { return /^\d{5}$/.test(v.trim()); }
    };
    function validateField(input) {
      var field = input.closest(".field");
      if (!field) return true;
      var rules = (input.getAttribute("data-validate") || "").split(" ").filter(Boolean);
      var ok = true;
      for (var i = 0; i < rules.length; i++) {
        if (rules[i] !== "required" && !input.value.trim() && rules.indexOf("required") === -1) continue;
        if (!validators[rules[i]](input.value)) { ok = false; break; }
      }
      field.classList.toggle("has-error", !ok);
      field.classList.toggle("is-valid", ok && input.value.trim().length > 0);
      input.setAttribute("aria-invalid", ok ? "false" : "true");
      return ok;
    }
    Array.prototype.slice.call(form.querySelectorAll("[data-validate]")).forEach(function (input) {
      input.addEventListener("blur", function () { if (input.value.trim() || input.closest(".field").classList.contains("has-error")) validateField(input); });
      input.addEventListener("input", function () { if (input.closest(".field").classList.contains("has-error")) validateField(input); });
    });
    var phoneInput = form.querySelector("#phone");
    if (phoneInput) phoneInput.addEventListener("input", function () {
      var d = phoneInput.value.replace(/\D/g, "").slice(0, 10);
      var out = d;
      if (d.length > 6) out = "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
      else if (d.length > 3) out = "(" + d.slice(0, 3) + ") " + d.slice(3);
      phoneInput.value = out;
    });

    function validateStep(i) {
      var step = steps[i];
      var ok = true, firstBad = null;
      var groups = step.querySelectorAll("[data-group-required]");
      Array.prototype.slice.call(groups).forEach(function (g) {
        var name = g.getAttribute("data-group-required");
        var checked = step.querySelector('input[name="' + name + '"]:checked');
        var err = g.querySelector(".group-error") || step.querySelector('.group-error[data-for="' + name + '"]');
        if (!checked) { ok = false; if (err) err.classList.add("show"); if (!firstBad) firstBad = g.querySelector("input"); }
        else if (err) err.classList.remove("show");
      });
      Array.prototype.slice.call(step.querySelectorAll("[data-validate]")).forEach(function (input) {
        if (!validateField(input)) { ok = false; if (!firstBad) firstBad = input; }
      });
      if (firstBad) firstBad.focus();
      return ok;
    }
    form.addEventListener("change", function (e) {
      if (e.target.type === "radio" || e.target.type === "checkbox") {
        var err = form.querySelector('.group-error[data-for="' + e.target.name + '"]');
        if (err) err.classList.remove("show");
      }
    });

    function goStep(i) {
      steps.forEach(function (s, k) { s.hidden = k !== i; s.classList.toggle("enter", k === i && !reduceMotion); });
      Array.prototype.slice.call(prog).forEach(function (li, k) {
        li.classList.toggle("is-current", k === i);
        li.classList.toggle("is-done", k < i);
        if (k === i) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      });
      if (bar) bar.style.setProperty("--p", ((i + 1) / steps.length) * 100 + "%");
      backBtn.hidden = i === 0;
      nextBtn.hidden = i === steps.length - 1;
      submitBtn.hidden = i !== steps.length - 1;
      stepIdx = i;
      var legend = steps[i].querySelector("legend");
      if (legend && document.activeElement && form.contains(document.activeElement)) { legend.setAttribute("tabindex", "-1"); legend.focus({ preventScroll: true }); }
      var shell = form.closest(".form-shell");
      if (shell && shell.getBoundingClientRect().top < 0) shell.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
    nextBtn.addEventListener("click", function () { if (validateStep(stepIdx)) goStep(stepIdx + 1); });
    backBtn.addEventListener("click", function () { goStep(stepIdx - 1); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateStep(stepIdx)) return;
      var data = new FormData(form);
      var svc = form.querySelector('input[name="service"]:checked');
      var summary = [
        ["Service", svc ? svc.getAttribute("data-label") : "—"],
        ["Timeline", data.get("timeline") || "Flexible"],
        ["Budget", budgetOut ? budgetOut.textContent : "—"],
        ["Name", (data.get("firstName") || "") + " " + (data.get("lastName") || "")],
        ["Reply to", data.get("email") || ""]
      ];
      var ul = success.querySelector(".summary-list");
      ul.innerHTML = "";
      summary.forEach(function (row) {
        var li = document.createElement("li");
        var a = document.createElement("span"); a.textContent = row[0];
        var b = document.createElement("span"); b.textContent = row[1];
        li.appendChild(a); li.appendChild(b); ul.appendChild(li);
      });
      var nameSpot = success.querySelector("[data-name]");
      if (nameSpot) nameSpot.textContent = (data.get("firstName") || "there").toString();
      form.hidden = true;
      document.querySelector(".progress").hidden = true;
      success.hidden = false;
      var h = success.querySelector("h2"); h.setAttribute("tabindex", "-1"); h.focus();
    });
    var resetBtn = success ? success.querySelector("[data-reset]") : null;
    if (resetBtn) resetBtn.addEventListener("click", function () {
      form.reset(); if (budget) budget.dispatchEvent(new Event("input"));
      Array.prototype.slice.call(form.querySelectorAll(".field")).forEach(function (f) { f.classList.remove("has-error", "is-valid"); });
      success.hidden = true; form.hidden = false; document.querySelector(".progress").hidden = false; goStep(0);
    });
    goStep(0);
  }

  /* ---------- Footer year ---------- */
  Array.prototype.slice.call(document.querySelectorAll("[data-year]")).forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
