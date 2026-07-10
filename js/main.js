/* =====================================================================
   Bhushan Kirve — Portfolio JS
   Features: theme toggle, mobile nav, active nav link tracking,
   scroll-reveal animation, back-to-top, contact form validation,
   smooth nav close on link click.
   No external libraries. No frameworks.
   ===================================================================== */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -----------------------------------------------------------------------
     1. THEME TOGGLE
     Persisted to localStorage. Respects prefers-color-scheme on first visit.
  ----------------------------------------------------------------------- */
  (function themeToggle() {
    var html = document.documentElement;
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;

    var iconMoon = btn.querySelector('.icon-moon');
    var iconSun = btn.querySelector('.icon-sun');

    // Determine initial theme: saved preference → system preference → dark
    var saved = localStorage.getItem('theme');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var current = saved || (systemDark ? 'dark' : 'light');

    function applyTheme(theme) {
      current = theme;
      html.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
      var isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      iconMoon.classList.toggle('is-icon-hidden', !isDark);
      iconSun.classList.toggle('is-icon-hidden', isDark);
    }

    applyTheme(current);

    btn.addEventListener('click', function () {
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  })();

  /* -----------------------------------------------------------------------
     2. MOBILE NAV
  ----------------------------------------------------------------------- */
  (function mobileNav() {
    var hamburger = document.getElementById('hamburger');
    var nav = document.getElementById('site-nav');
    if (!hamburger || !nav) return;

    function open() {
      nav.classList.add('is-open');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.setAttribute('aria-label', 'Close navigation menu');
    }

    function close() {
      nav.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open navigation menu');
    }

    hamburger.addEventListener('click', function () {
      if (nav.classList.contains('is-open')) close(); else open();
    });

    // Close when a nav link is clicked (mobile UX)
    nav.querySelectorAll('.site-nav__link').forEach(function (link) {
      link.addEventListener('click', close);
    });

    // Close when clicking outside the nav
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') &&
          !nav.contains(e.target) &&
          e.target !== hamburger &&
          !hamburger.contains(e.target)) {
        close();
      }
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        close();
        hamburger.focus();
      }
    });
  })();

  /* -----------------------------------------------------------------------
     3. ACTIVE NAV LINK (IntersectionObserver)
     Highlights the nav link corresponding to the current visible section.
  ----------------------------------------------------------------------- */
  (function activeNav() {
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.site-nav__link');
    if (!sections.length || !navLinks.length) return;

    var linkMap = {};
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        linkMap[href.slice(1)] = link;
      }
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove('is-active'); });
          var active = linkMap[entry.target.id];
          if (active) active.classList.add('is-active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(function (s) { observer.observe(s); });
  })();

  /* -----------------------------------------------------------------------
     4. SCROLL-REVEAL (IntersectionObserver)
     Adds .is-visible when elements with .reveal scroll into view.
  ----------------------------------------------------------------------- */
  (function scrollReveal() {
    if (prefersReducedMotion) return;

    var els = document.querySelectorAll(
      '.timeline__card, .project-card, .skill-group, .stat-card, ' +
      '.degree-card, .cert-card, .about__text, .angular-spotlight, ' +
      '.contact-form, .contact__info'
    );
    if (!els.length) return;

    els.forEach(function (el) { el.classList.add('reveal'); });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    els.forEach(function (el) { observer.observe(el); });
  })();

  /* -----------------------------------------------------------------------
     5. BACK TO TOP
  ----------------------------------------------------------------------- */
  (function backToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;

    var shown = false;
    window.addEventListener('scroll', function () {
      var shouldShow = window.scrollY > 500;
      if (shouldShow !== shown) {
        shown = shouldShow;
        btn.hidden = !shown;
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  })();

  /* -----------------------------------------------------------------------
     6. HEADER SHADOW ON SCROLL
  ----------------------------------------------------------------------- */
  (function headerShadow() {
    var header = document.getElementById('site-header');
    if (!header) return;

    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 10
        ? '0 4px 24px rgba(0,0,0,0.3)'
        : '';
    }, { passive: true });
  })();

  /* -----------------------------------------------------------------------
     7. CONTACT FORM VALIDATION
  ----------------------------------------------------------------------- */
  (function contactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var status = document.getElementById('cf-status');

    var fields = [
      {
        input: document.getElementById('cf-name'),
        error: document.getElementById('cf-name-error'),
        validate: function (v) { return v.trim().length >= 2; }
      },
      {
        input: document.getElementById('cf-email'),
        error: document.getElementById('cf-email-error'),
        validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
      },
      {
        input: document.getElementById('cf-subject'),
        error: document.getElementById('cf-subject-error'),
        validate: function (v) { return v.trim().length >= 3; }
      },
      {
        input: document.getElementById('cf-message'),
        error: document.getElementById('cf-message-error'),
        validate: function (v) { return v.trim().length >= 20; }
      }
    ];

    function validateField(field) {
      var valid = field.validate(field.input.value);
      field.input.setAttribute('aria-invalid', String(!valid));
      field.error.hidden = valid;
      return valid;
    }

    fields.forEach(function (field) {
      field.input.addEventListener('blur', function () { validateField(field); });
      field.input.addEventListener('input', function () {
        if (field.input.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var allValid = fields.every(validateField);

      if (!allValid) {
        status.textContent = '';
        var first = fields.find(function (f) {
          return f.input.getAttribute('aria-invalid') === 'true';
        });
        if (first) first.input.focus();
        return;
      }

      // Wire to a real form handler (Formspree, Netlify Forms, etc.) in production.
      status.textContent = "Thanks for reaching out! I'll get back to you within 24–48 hours.";
      status.style.color = 'var(--green)';
      form.reset();
      fields.forEach(function (f) {
        f.input.removeAttribute('aria-invalid');
        f.error.hidden = true;
      });
    });
  })();

  /* -----------------------------------------------------------------------
     8. TYPED ROLE EFFECT (subtle — cycles role titles on hero)
  ----------------------------------------------------------------------- */
  (function typedRole() {
    if (prefersReducedMotion) return;
    var el = document.getElementById('typed-role');
    if (!el) return;

    var roles = [
      'Angular Frontend Developer',
      'UI Devloper',
      'Software Engineer',
      'TypeScript Engineer',
      'RxJS Specialist',
      'Angular Frontend Developer'   // end on primary role
    ];

    var roleIndex = 0;
    var charIndex = 0;
    var deleting = false;
    var pauseTimer = null;

    function tick() {
      var current = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          if (roleIndex === roles.length - 1) return;   // stay on final role
          deleting = true;
          pauseTimer = setTimeout(tick, 1800);
          return;
        }
        pauseTimer = setTimeout(tick, 55);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          pauseTimer = setTimeout(tick, 300);
          return;
        }
        pauseTimer = setTimeout(tick, 30);
      }
    }

    // Start after a short delay so the page feels settled
    pauseTimer = setTimeout(tick, 1200);
  })();

})();
