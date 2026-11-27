/* Stephen Obeng — portfolio interactions */

(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var nav = document.getElementById('nav');
  var menuToggle = document.getElementById('menu-toggle');

  /* Header shadow on scroll */
  function onScroll() {
    if (window.scrollY > 8) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  function closeMenu() {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = 'Menu';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? 'Close' : 'Menu';
    });

    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') closeMenu();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* Reveal sections on scroll */
  var revealTargets = document.querySelectorAll(
    '.section-head, .about-body, .about-side, .case, .role, .skill-card, .methods, .cred, .awards, .contact-grid'
  );

  if ('IntersectionObserver' in window) {
    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* Contact form — Formspree AJAX */
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var submit = form.querySelector('button[type="submit"]');
      var data = new FormData(form);

      status.classList.remove('is-error');
      status.textContent = 'Sending…';
      if (submit) submit.disabled = true;

      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            form.reset();
            status.textContent = 'Thank you — your message has been sent. I will reply by email.';
          } else {
            return response.json().then(function (body) {
              throw new Error(
                (body && body.errors && body.errors[0] && body.errors[0].message) ||
                  'The message could not be sent.'
              );
            });
          }
        })
        .catch(function (error) {
          status.classList.add('is-error');
          status.innerHTML =
            'Sorry — that did not send. Please email ' +
            '<a href="mailto:stephenobeng60@yahoo.com">stephenobeng60@yahoo.com</a> instead. (' +
            error.message +
            ')';
        })
        .finally(function () {
          if (submit) submit.disabled = false;
        });
    });
  }

  /* Year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
