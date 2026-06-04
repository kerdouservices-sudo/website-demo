/* ==========================================================
   KERDOUS SERVICES — MAIN JAVASCRIPT
   Handles: scroll animations, form submission, current year
   ========================================================== */

(function () {
  'use strict';

  // -------------------------------------------------
  // 1. SCROLL-TRIGGERED FADE-IN ANIMATIONS
  //    Adds .visible to .fade-up elements when they
  //    enter the viewport, triggering the CSS animation.
  // -------------------------------------------------
  function initFadeAnimations() {
    var fadeElements = document.querySelectorAll('.fade-up');

    if (!('IntersectionObserver' in window)) {
      // Fallback for older browsers — show everything immediately
      fadeElements.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Animate once only
          }
        });
      },
      { threshold: 0.12 }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // -------------------------------------------------
  // 2. CONTACT FORM HANDLING
  //    Currently shows a confirmation message.
  //    See docs/CONNECTING-FORM.md for how to wire it
  //    up to a real backend (Formspree / Netlify / etc.)
  // -------------------------------------------------
  function initContactForm() {
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');

    if (!form || !status) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      // Basic client-side validation
      var name = form.querySelector('#name').value.trim();
      var phone = form.querySelector('#phone').value.trim();
      var postcode = form.querySelector('#postcode').value.trim();
      var jobType = form.querySelector('#job-type').value;

      if (!name || !phone || !postcode || !jobType) {
        status.textContent = 'Please fill in all required fields.';
        status.style.color = '#9A7830';
        return;
      }

      // TODO: Replace this block with a real fetch() to your form service.
      // See docs/CONNECTING-FORM.md.
      status.textContent =
        'Thank you, ' + name + '! We will be in touch shortly. ' +
        'For emergencies please call 07308 480420 directly.';
      status.style.color = '#9A7830';
      form.reset();
    });
  }

  // -------------------------------------------------
  // 3. CURRENT YEAR IN FOOTER
  //    Auto-updates the copyright year so the footer
  //    never goes stale.
  // -------------------------------------------------
  function setFooterYear() {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // -------------------------------------------------
  // INITIALISE EVERYTHING ON DOM READY
  // -------------------------------------------------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initFadeAnimations();
    initContactForm();
    setFooterYear();
  }
})();
