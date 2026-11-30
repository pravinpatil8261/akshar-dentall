/* Akshar Dental Clinic — main.js */
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover: none)').matches;

  /* ---------- scroll progress ---------- */
  var progress = document.querySelector('.progress-bar');
  if (progress) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var h = document.documentElement.scrollHeight - window.innerHeight;
          progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ---------- sticky header ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  var backdrop = document.querySelector('.nav-backdrop');
  if (toggle && nav) {
    var closeNav = function () {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      if (backdrop) backdrop.classList.remove('is-visible');
      document.body.classList.remove('nav-locked');
    };
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      if (backdrop) backdrop.classList.toggle('is-visible', open);
      document.body.classList.toggle('nav-locked', open);
    });
    if (backdrop) backdrop.addEventListener('click', closeNav);
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeNav(); toggle.focus(); }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('[data-reveal],[data-stagger],.img-mask,.line-mask');
  if ('IntersectionObserver' in window && !reducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- hero depth effect (desktop only) ---------- */
  var decos = document.querySelectorAll('.hero-deco');
  if (decos.length && !reducedMotion && !isTouch && window.innerWidth > 960) {
    window.addEventListener('mousemove', function (e) {
      var cx = (e.clientX / window.innerWidth - 0.5);
      var cy = (e.clientY / window.innerHeight - 0.5);
      decos.forEach(function (el, i) {
        var depth = (i % 3 + 1) * 5;
        el.style.transform = 'translate(' + (cx * depth) + 'px,' + (cy * depth) + 'px)';
      });
    }, { passive: true });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = isOpen ? '0px' : panel.scrollHeight + 'px';
      panel.setAttribute('aria-hidden', String(isOpen));
    });
  });
  // open the first FAQ on pages where requested
  document.querySelectorAll('.faq[data-open-first] .faq-item:first-child').forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    if (btn && panel) { btn.click(); }
  });

  /* ---------- gallery lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var lbImg = lightbox.querySelector('.lightbox__img');
    var lbCap = lightbox.querySelector('.lightbox__cap');
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    var current = 0;
    var lastFocus = null;

    function show(i) {
      current = (i + items.length) % items.length;
      var el = items[current];
      lbImg.src = el.getAttribute('href') || el.querySelector('img').src;
      lbImg.alt = el.getAttribute('data-caption') || '';
      lbCap.textContent = el.getAttribute('data-caption') || '';
    }
    function openLb(i) {
      lastFocus = document.activeElement;
      show(i);
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      lightbox.querySelector('.lightbox__close').focus();
    }
    function closeLb() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    items.forEach(function (el, i) {
      el.addEventListener('click', function (e) { e.preventDefault(); openLb(i); });
    });
    lightbox.querySelector('.lightbox__close').addEventListener('click', closeLb);
    var prev = lightbox.querySelector('.lightbox__nav--prev');
    var next = lightbox.querySelector('.lightbox__nav--next');
    if (prev) prev.addEventListener('click', function () { show(current - 1); });
    if (next) next.addEventListener('click', function () { show(current + 1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
    // basic swipe support
    var x0 = null;
    lightbox.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 48) show(current + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  }

  /* ---------- appointment forms -> WhatsApp ---------- */
  var WA_NUMBER = '919112451373';
  document.querySelectorAll('form[data-wa-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var mobile = form.querySelector('[name="mobile"]');
      var date = form.querySelector('[name="date"]');
      var category = form.querySelector('[name="category"]');
      var msg =
        'Hello Akshar Dental Clinic,\n\n' +
        'I would like to request a dental appointment.\n\n' +
        'Name: ' + (name ? name.value.trim() : '') + '\n' +
        'Mobile: ' + (mobile ? mobile.value.trim() : '') + '\n' +
        'Preferred Date: ' + (date ? date.value : '') + '\n' +
        'Consultation: ' + (category ? category.value : '') + '\n\n' +
        'Please confirm the available appointment time.\n\n' +
        'Thank you.';
      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
      window.open(url, '_blank', 'noopener');
    });
    // prevent past dates
    var dateInput = form.querySelector('[name="date"]');
    if (dateInput) {
      var today = new Date();
      var iso = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
      dateInput.min = iso;
    }
  });

  /* ---------- floating contact entrance ---------- */
  var fabs = document.querySelector('.fab-stack');
  if (fabs) {
    setTimeout(function () { fabs.classList.add('is-visible'); }, 1400);
  }

  /* ---------- view transitions fallback (progressive enhancement) ---------- */
  if (!document.startViewTransition && 'CSS' in window) {
    try { document.documentElement.style.viewTransitionName = 'none'; } catch (err) { /* noop */ }
  }
})();
