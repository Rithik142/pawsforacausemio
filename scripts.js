/* ===========================================================================
   PAWS FOR A CAUSE — site-wide interactions.
   Keep small and dependency-free: header menus, story photo motion, photo spaces,
   forms (Formspree), year stamping, reduced-motion handling.
   =========================================================================== */
(function () {
  'use strict';

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  onReady(function () {
    /* ----- 1. Year stamp ----- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    /* ----- 2b. Numbered process: progress line + active step ----- */
    (function () {
      var steps = document.querySelector('.ip-steps');
      if (!steps) return;
      var fill = steps.querySelector('.ip-steps__fill');
      var items = Array.prototype.slice.call(steps.querySelectorAll('.ip-step'));
      if (!items.length) return;
      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        items.forEach(function (s) { s.classList.add('is-active'); });
        if (fill) fill.style.height = '100%';
        return;
      }
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) e.target.classList.add('is-active');
        });
        var activeCount = steps.querySelectorAll('.ip-step.is-active').length;
        if (fill) fill.style.height = Math.round((activeCount / items.length) * 100) + '%';
      }, { rootMargin: '0px 0px -45% 0px', threshold: 0.1 });
      items.forEach(function (s) { sio.observe(s); });
    })();

    /* ----- 3. Header: phone menu and "Get involved" list ----- */
    var menuBtn = document.querySelector('.menu-btn');
    var siteNav = document.getElementById('site-nav');
    var sub = document.querySelector('.site-nav .sub');
    var subBtn = sub && sub.querySelector('button');

    function setMenu(open) {
      siteNav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Close' : 'Menu';
    }
    function setSub(open) {
      sub.classList.toggle('is-open', open);
      subBtn.setAttribute('aria-expanded', String(open));
    }

    if (menuBtn && siteNav) {
      menuBtn.addEventListener('click', function () {
        setMenu(!siteNav.classList.contains('is-open'));
      });
      siteNav.addEventListener('click', function (e) {
        if (e.target.closest('a')) setMenu(false);
      });
    }
    if (sub && subBtn) {
      subBtn.addEventListener('click', function () {
        setSub(!sub.classList.contains('is-open'));
      });
    }

    // Close on Escape, on a click elsewhere, or when keyboard focus moves away
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (sub && sub.classList.contains('is-open')) { setSub(false); subBtn.focus(); return; }
      if (siteNav && siteNav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (sub && !sub.contains(e.target)) setSub(false);
      if (siteNav && !e.target.closest('.site-header')) setMenu(false);
    });
    var siteHeader = document.querySelector('.site-header');
    if (siteHeader && siteNav) {
      siteHeader.addEventListener('focusout', function (e) {
        if (!e.relatedTarget) return;
        if (sub && !sub.contains(e.relatedTarget)) setSub(false);
        if (!siteHeader.contains(e.relatedTarget)) setMenu(false);
      });
    }

    /* ----- 4. Story photo: one small rise as it enters view ----- */
    var storyPhoto = document.querySelector('[data-rise]');
    if (storyPhoto && !prefersReducedMotion && 'IntersectionObserver' in window &&
        storyPhoto.getBoundingClientRect().top > window.innerHeight) {
      storyPhoto.classList.add('rise');
      var riseObserver = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        storyPhoto.classList.add('is-in');
        riseObserver.disconnect();
      }, { threshold: 0.15 });
      riseObserver.observe(storyPhoto);
    }

    /* ----- 5. Empty photo spaces: shown on previews, hidden on the live site -----
       Add ?photos=show to any live address to see them there too. */
    var isLive = /(^|\.)pawsforacausemi\.org$/.test(location.hostname);
    if (!isLive || /[?&]photos=show\b/.test(location.search)) {
      document.documentElement.classList.add('show-slots');
    }

    /* ----- 6. Contact form (Formspree, optional) ----- */
    var contactForm = document.getElementById('contactForm');
    var contactStatus = document.getElementById('formStatus');
    if (contactForm && contactStatus) {
      contactForm.addEventListener('submit', function (e) {
        if (!contactForm.action) return; // browser default
        e.preventDefault();
        contactStatus.textContent = 'Sending…';
        var btn = contactForm.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        var data = new FormData(contactForm);
        fetch(contactForm.action, {
          method: contactForm.method || 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        }).then(function (res) {
          if (res.ok) {
            contactStatus.textContent = '✓ Thanks for your message — we will be in touch.';
            contactForm.reset();
          } else {
            contactStatus.textContent = '⚠️ Something went wrong. Please email us directly.';
          }
        }).catch(function () {
          contactStatus.textContent = '⚠️ Network error. Please email us at pawsforacausemi@gmail.com.';
        }).finally(function () {
          if (btn) btn.disabled = false;
        });
      });
    }

    /* ----- 7. Newsletter form ----- */
    var subForm = document.getElementById('subscribeForm');
    var subStatus = document.getElementById('subscribeStatus');
    if (subForm && subStatus) {
      subForm.addEventListener('submit', function (e) {
        if (!subForm.action) return;
        e.preventDefault();
        subStatus.textContent = 'Subscribing…';
        var btn = subForm.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        var data = new FormData(subForm);
        fetch(subForm.action, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        }).then(function (res) {
          if (res.ok) {
            subStatus.textContent = '✓ Thanks for subscribing.';
            subForm.reset();
          } else {
            subStatus.textContent = '⚠️ Could not subscribe. Please try again later.';
          }
        }).catch(function () {
          subStatus.textContent = '⚠️ Network error. Please try again later.';
        }).finally(function () {
          if (btn) btn.disabled = false;
        });
      });
    }

    /* ----- 8. Partner & volunteer forms handle their own submit inline
       (see partner.html / volunteer.html) to avoid double submission. ----- */

    /* ----- 10. Events filter dropdown (legacy) ----- */
    var filterSelect = document.getElementById('event-filter');
    if (filterSelect) {
      var updateEvents = function () {
        var val = filterSelect.value;
        document.querySelectorAll('#events .events-list').forEach(function (list) {
          list.hidden = (list.id !== val);
        });
      };
      filterSelect.addEventListener('change', updateEvents);
      updateEvents();
    }

  });
})();
