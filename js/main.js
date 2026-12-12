/* Northland studio site — minimal vanilla JS */
const FORM_ENDPOINT = "https://formsubmit.co/ajax/northlandai@gmail.com";
const CONTACT_EMAIL = "northlandai@gmail.com";

(function () {
  "use strict";
  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Sticky header condenses on scroll */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    updateTimelines();
  }

  /* Mobile menu */
  var toggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    if (mobileMenu) {
      if (open) mobileMenu.removeAttribute("inert"); else mobileMenu.setAttribute("inert", "");
    }
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!document.body.classList.contains("menu-open"));
    });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
  }

  /* Services dropdown */
  var navItem = document.querySelector(".nav-item.has-dropdown");
  if (navItem) {
    var trigger = navItem.querySelector(".nav-trigger");
    var closeTimer;
    var setDrop = function (open) {
      navItem.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    };
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      setDrop(!navItem.classList.contains("is-open"));
    });
    if (finePointer) {
      navItem.addEventListener("mouseenter", function () { clearTimeout(closeTimer); setDrop(true); });
      navItem.addEventListener("mouseleave", function () { closeTimer = setTimeout(function () { setDrop(false); }, 160); });
    }
    navItem.addEventListener("focusout", function (e) {
      if (!navItem.contains(e.relatedTarget)) setDrop(false);
    });
    document.addEventListener("click", function (e) {
      if (!navItem.contains(e.target)) setDrop(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (document.body.classList.contains("menu-open")) { setMenu(false); if (toggle) toggle.focus(); }
      if (navItem && navItem.classList.contains("is-open")) {
        navItem.classList.remove("is-open");
        navItem.querySelector(".nav-trigger").setAttribute("aria-expanded", "false");
      }
    }
  });

  /* Scroll reveal */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    /* Very tall viewports (static full-page captures) show initial content without the fade */
    var instant = window.innerHeight > 1400;
    reveals.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        if (instant) el.style.transition = "none";
        el.classList.add("is-visible");
      } else io.observe(el);
    });
    /* Safety net: never leave content hidden */
    window.addEventListener("load", function () {
      setTimeout(function () {
        reveals.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight) el.classList.add("is-visible");
        });
      }, 1200);
    });
  }

  /* "How it works" timeline progress */
  var timelines = document.querySelectorAll(".timeline");
  function updateTimelines() {
    timelines.forEach(function (tl) {
      var r = tl.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = reduceMotion ? 1 : (vh * 0.78 - r.top) / (r.height + vh * 0.25);
      p = Math.max(0, Math.min(1, p));
      tl.style.setProperty("--progress", p.toFixed(3));
      var steps = tl.querySelectorAll(".t-step");
      steps.forEach(function (s, i) {
        s.classList.toggle("is-active", p >= (i / steps.length) + 0.02 || p >= 0.999);
      });
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateTimelines, { passive: true });
  onScroll();

  /* Magnetic buttons + card glow (fine pointers only) */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18;
        var y = (e.clientY - r.top - r.height / 2) * 0.28;
        btn.style.setProperty("--mx", x.toFixed(1) + "px");
        btn.style.setProperty("--my", y.toFixed(1) + "px");
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
    });
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--gx", (e.clientX - r.left) + "px");
        card.style.setProperty("--gy", (e.clientY - r.top) + "px");
      });
    });
  }

  /* Smooth-scroll for in-page anchors (respects reduced motion via CSS) */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href").slice(1);
      var target = id && document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        if (target.hasAttribute("tabindex") || /^(main)$/i.test(target.tagName)) target.focus({ preventScroll: true });
      }
    });
  });

  /* Contact form */
  var form = document.getElementById("project-form");
  if (form) {
    var status = document.getElementById("form-status");
    var submitBtn = form.querySelector('button[type="submit"]');

    var collect = function () {
      var fd = new FormData(form);
      var services = fd.getAll("services");
      return {
        name: (fd.get("name") || "").toString().trim(),
        email: (fd.get("email") || "").toString().trim(),
        business: (fd.get("business") || "").toString().trim(),
        services: services.join(", "),
        budget: (fd.get("budget") || "").toString(),
        timeline: (fd.get("timeline") || "").toString(),
        message: (fd.get("message") || "").toString().trim(),
        honey: (fd.get("company_website") || "").toString()
      };
    };

    var showStatus = function (html, isError) {
      status.innerHTML = html;
      status.classList.toggle("is-error", !!isError);
      status.hidden = false;
      status.focus();
    };

    var openMailto = function (d) {
      var subject = "Project inquiry from " + (d.name || "website visitor") + (d.business ? " (" + d.business + ")" : "");
      var body = [
        "Name: " + d.name,
        "Email: " + d.email,
        "Business: " + (d.business || "-"),
        "What I need: " + (d.services || "-"),
        "Budget: " + (d.budget || "-"),
        "Timeline: " + (d.timeline || "-"),
        "",
        d.message
      ].join("\n");
      window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      showStatus("<strong>Your email app should open with your project details filled in.</strong> Just hit send. If nothing opened, email me directly at <a class=\"inline-link\" href=\"mailto:" + CONTACT_EMAIL + "\">" + CONTACT_EMAIL + "</a> and I&rsquo;ll reply within one business day. &ndash; Gary");
    };

    var showSuccess = function (d) {
      form.innerHTML =
        '<div class="form-success" role="status" tabindex="-1">' +
        '<div class="icon-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div>' +
        "<h2>Thanks" + (d.name ? ", " + d.name.split(" ")[0].replace(/[<>&"]/g, "") : "") + "! Got it.</h2>" +
        "<p>Your project details are in my inbox. I reply within one business day, usually with a few questions and a time for a quick free call.</p>" +
        "<p>&ndash; Gary</p></div>";
      var s = form.querySelector(".form-success");
      if (s) s.focus();
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = collect();
      if (d.honey) return; /* bot */

      if (!FORM_ENDPOINT) { openMailto(d); return; }

      submitBtn.disabled = true;
      var label = submitBtn.innerHTML;
      submitBtn.textContent = "Sending…";
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: d.name,
          email: d.email,
          business: d.business,
          services: d.services,
          budget: d.budget,
          timeline: d.timeline,
          message: d.message,
          _replyto: d.email,
          _subject: "New project inquiry from northlandai.com",
          _template: "table",
          _captcha: "false"
        })
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (json) {
          if (!res.ok || json.success === false || json.success === "false") throw new Error("send failed");
          showSuccess(d);
        });
      }).catch(function () {
        submitBtn.disabled = false;
        submitBtn.innerHTML = label;
        openMailto(d);
      });
    });
  }
})();
