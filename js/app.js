/* ==========================================================================
   ROHIT SAINI — PORTFOLIO INTERACTIONS & ANIMATIONS
   Vanilla JavaScript | Fast, Accessible, Zero Dependencies Required
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize Lucide icons when available
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  /* ------------------------------------------------------------------------
     1. Scroll Progress Bar & Sticky Navbar State
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = percent + '%';
    }
    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollTop > 24);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navClose = document.getElementById('navClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-drawer__link');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle) navToggle.addEventListener('click', openDrawer);
  if (navClose) navClose.addEventListener('click', closeDrawer);

  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', function (e) {
      if (e.target === mobileDrawer) closeDrawer();
    });
  }

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     3. Active Section Navigation Highlight (Scroll Spy)
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              const isMatch = link.getAttribute('href') === '#' + id;
              link.classList.toggle('is-active', isMatch);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(function (sec) {
      spyObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Triggered Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -20px 0px', threshold: 0.01 }
    );

    revealEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Subtle Interactive Tilt on Hero Portrait (Desktop Only)
     ------------------------------------------------------------------------ */
  const portraitStage = document.querySelector('.portrait-stage');

  if (portraitStage && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    portraitStage.addEventListener('mousemove', function (e) {
      const rect = portraitStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      portraitStage.style.transform =
        'perspective(900px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 7).toFixed(2) + 'deg)';
    });

    portraitStage.addEventListener('mouseleave', function () {
      portraitStage.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
      portraitStage.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
      setTimeout(function () {
        portraitStage.style.transition = '';
      }, 500);
    });
  }

  /* ------------------------------------------------------------------------
     6. Copy Email Button
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      const email = 'rohsaini8@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyEmailBtn.textContent = 'Copied!';
          setTimeout(function () {
            copyEmailBtn.textContent = 'Copy';
          }, 2200);
        });
      } else {
        window.location.href = 'mailto:' + email;
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Functional Static Contact Form (FormSubmit AJAX + Mailto Fallback)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const subject = contactForm.querySelector('#subject').value.trim() || 'Portfolio Inquiry';
      const message = contactForm.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        formStatus.className = 'form-status form-status--error';
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Sending...';
      }

      formStatus.textContent = '';
      formStatus.className = 'form-status';

      fetch('https://formsubmit.co/ajax/rohsaini8@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          _subject: '[Portfolio] ' + subject,
          message: message
        })
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Network error');
          return res.json();
        })
        .then(function () {
          formStatus.textContent = 'Message sent! Thanks for reaching out — I will get back to you soon.';
          formStatus.className = 'form-status form-status--success';
          contactForm.reset();
        })
        .catch(function () {
          // Graceful mailto fallback if offline or third-party service is blocked
          const mailtoBody = encodeURIComponent(
            'Hi Rohit,\n\n' + message + '\n\nFrom: ' + name + ' (' + email + ')'
          );
          const mailtoHref =
            'mailto:rohsaini8@gmail.com?subject=' +
            encodeURIComponent(subject) +
            '&body=' +
            mailtoBody;
          formStatus.innerHTML =
            'Opening your email app — or email directly at <a href="' +
            mailtoHref +
            '" style="text-decoration:underline;color:#A3E635;">rohsaini8@gmail.com</a>.';
          formStatus.className = 'form-status form-status--success';
          window.location.href = mailtoHref;
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.querySelector('span').textContent = 'Send Message';
          }
        });
    });
  }

  /* ------------------------------------------------------------------------
     8. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
