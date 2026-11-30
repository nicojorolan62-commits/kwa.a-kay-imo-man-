
// ==========================================================
// COFFEE TIME — GOLDEN HEAVEN HOMEPAGE INTERACTIONS
// Loading Screen, Golden Orbs, Heart Cursor and Trail
// LCC BSIT PROJECT
// ==========================================================

(() => {
  'use strict';

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;


  // ========================================================
  // 1. GOLDEN HEAVEN LOADING SCREEN
  // ========================================================

  const loader = $('#coffeeLoader');
  const loaderParticles = $('#loaderParticles');
  const progressFill = $('#loaderProgressFill');
  const progressText = $('#loaderPercent');
  const progressBar = $('#loaderProgressBar');
  const loaderMessage = $('#loaderMessage');

  if (loader) {

    // Create floating golden particles

    if (loaderParticles) {

      const particleCount = reducedMotion ? 8 : 24;

      for (let i = 0; i < particleCount; i += 1) {

        const particle = document.createElement('span');

        particle.className = 'loader-particle';

        particle.style.left = `${Math.random() * 100}%`;

        particle.style.setProperty(
          '--particle-size',
          `${2 + Math.random() * 5}px`
        );

        particle.style.setProperty(
          '--particle-duration',
          `${6 + Math.random() * 8}s`
        );

        particle.style.setProperty(
          '--particle-delay',
          `${-Math.random() * 12}s`
        );

        particle.style.setProperty(
          '--particle-drift',
          `${-35 + Math.random() * 70}px`
        );

        loaderParticles.appendChild(particle);

      }

    }


    const startTime = performance.now();

    const minimumDisplayTime = reducedMotion ? 700 : 1850;

    let pageReady = document.readyState === 'complete';

    let finished = false;

    let intervalId;

    let fallbackId;

    let currentProgress = 0;


    const messages = [
      {
        at: 0,
        text: 'Brewing a warm welcome for you...'
      },
      {
        at: 34,
        text: 'Gathering your favorite coffee moments...'
      },
      {
        at: 68,
        text: 'Adding a little golden glow...'
      },
      {
        at: 90,
        text: 'Almost ready. Your coffee escape awaits...'
      }
    ];


    const setProgress = (value) => {

      const safeValue = Math.max(
        0,
        Math.min(100, Math.round(value))
      );

      if (progressFill) {
        progressFill.style.width = `${safeValue}%`;
      }

      if (progressText) {
        progressText.textContent = `${safeValue}%`;
      }

      if (progressBar) {
        progressBar.setAttribute(
          'aria-valuenow',
          String(safeValue)
        );
      }

      const currentMessage = messages
        .filter(item => safeValue >= item.at)
        .pop();

      if (loaderMessage && currentMessage) {
        loaderMessage.textContent = currentMessage.text;
      }

    };


    const finishLoader = () => {

      if (finished) return;

      finished = true;

      window.clearInterval(intervalId);

      window.clearTimeout(fallbackId);

      setProgress(100);

      document.body.classList.remove('is-loading');

      loader.classList.add('is-hidden');

      loader.setAttribute('aria-hidden', 'true');

      window.setTimeout(() => {
        loader.remove();
      }, 1000);

    };


    const updateLoader = () => {

      const elapsed = performance.now() - startTime;

      const naturalProgress = Math.min(
        94,
        (elapsed / minimumDisplayTime) * 94
      );

      currentProgress = Math.max(
        currentProgress,
        naturalProgress
      );

      if (
        pageReady &&
        elapsed >= minimumDisplayTime
      ) {

        currentProgress = Math.min(
          100,
          currentProgress + 3
        );

      }

      setProgress(currentProgress);

      if (
        pageReady &&
        elapsed >= minimumDisplayTime &&
        currentProgress >= 100
      ) {

        finishLoader();

      }

    };


    intervalId = window.setInterval(updateLoader, 45);

    window.addEventListener(
      'load',
      () => {
        pageReady = true;
      },
      { once: true }
    );


    // Failsafe if a remote image or font loads slowly

    fallbackId = window.setTimeout(() => {
      pageReady = true;
    }, 5200);


    if (pageReady) {
      updateLoader();
    }

  } else {

    document.body.classList.remove('is-loading');

  }



  // ========================================================
  // 2. HEADER SCROLL EFFECT
  // ========================================================

  const header = $('#siteHeader');

  const updateHeader = () => {

    if (header) {

      header.classList.toggle(
        'scrolled',
        window.scrollY > 35
      );

    }

  };

  updateHeader();

  window.addEventListener(
    'scroll',
    updateHeader,
    { passive: true }
  );



  // ========================================================
  // 3. MOBILE NAVIGATION
  // ========================================================

  const menuToggle = $('#menuToggle');

  const navLinks = $('#navLinks');

  if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', () => {

      const isOpen = navLinks.classList.toggle('open');

      menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
      );

      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
      );

    });


    $$('a', navLinks).forEach(link => {

      link.addEventListener('click', () => {

        navLinks.classList.remove('open');

        menuToggle.setAttribute(
          'aria-expanded',
          'false'
        );

        menuToggle.setAttribute(
          'aria-label',
          'Open navigation'
        );

      });

    });


    document.addEventListener('keydown', event => {

      if (event.key === 'Escape') {

        navLinks.classList.remove('open');

        menuToggle.setAttribute(
          'aria-expanded',
          'false'
        );

      }

    });

  }



  // ========================================================
  // 4. SCROLL REVEAL ANIMATIONS
  // ========================================================

  const revealElements = $$('.reveal');

  if (
    reducedMotion ||
    !('IntersectionObserver' in window)
  ) {

    revealElements.forEach(element => {

      element.classList.add('visible');

    });

  } else {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );


    revealElements.forEach(element => {

      revealObserver.observe(element);

    });

  }



  // ========================================================
  // 5. FLOATING GOLDEN ORBS ON LOCATIONS
  // ========================================================

  const locationsSection = $('.locations');

  const bubbleLayer = $('#bubbleLayer');

  if (locationsSection && bubbleLayer) {

    bubbleLayer.innerHTML = '';

    const bubbleCount = reducedMotion ? 8 : 34;


    for (let i = 0; i < bubbleCount; i += 1) {

      const bubble = document.createElement('span');

      bubble.className = 'bubble';

      bubble.setAttribute('aria-hidden', 'true');

      bubble.style.left = `${Math.random() * 100}%`;

      bubble.style.setProperty(
        '--size',
        `${9 + Math.random() * 35}px`
      );

      bubble.style.setProperty(
        '--duration',
        `${12 + Math.random() * 14}s`
      );

      bubble.style.setProperty(
        '--delay',
        `${-Math.random() * 24}s`
      );

      bubble.style.setProperty(
        '--drift',
        `${-42 + Math.random() * 84}px`
      );

      bubbleLayer.appendChild(bubble);

    }


    if ('IntersectionObserver' in window) {

      const bubbleObserver = new IntersectionObserver(
        entries => {

          entries.forEach(entry => {

            locationsSection.classList.toggle(
              'is-active',
              entry.isIntersecting
            );

          });

        },
        {
          threshold: 0.04
        }
      );

      bubbleObserver.observe(locationsSection);

    } else {

      locationsSection.classList.add('is-active');

    }

  }



  // ========================================================
  // 6. HEART-SHAPED MOUSE CURSOR + GLOWING TRAIL
  // ========================================================

  const heartCursor = $('#heart-cursor');

  const hasFinePointer = window.matchMedia(
    '(pointer: fine)'
  ).matches;


  if (
    heartCursor &&
    hasFinePointer &&
    !reducedMotion
  ) {

    document.documentElement.classList.add(
      'has-heart-cursor'
    );

    let lastTrailTime = 0;

    let cursorIsVisible = false;


    // Follow mouse movement

    window.addEventListener('mousemove', event => {

      heartCursor.style.left = `${event.clientX}px`;

      heartCursor.style.top = `${event.clientY}px`;


      if (!cursorIsVisible) {

        heartCursor.style.opacity = '1';

        cursorIsVisible = true;

      }


      // Create floating heart trail

      const now = performance.now();

      if (now - lastTrailTime < 58) return;

      lastTrailTime = now;


      const trail = document.createElement('span');

      trail.className = 'heart-trail';

      trail.setAttribute('aria-hidden', 'true');

      trail.textContent =
        Math.random() > 0.23 ? '♥' : '♡';


      trail.style.left =
        `${event.clientX + (Math.random() * 14 - 7)}px`;

      trail.style.top =
        `${event.clientY + (Math.random() * 14 - 7)}px`;

      trail.style.fontSize =
        `${10 + Math.random() * 10}px`;


      document.body.appendChild(trail);


      trail.addEventListener(
        'animationend',
        () => trail.remove(),
        { once: true }
      );

    }, { passive: true });



    // ======================================================
    // 7. SUPER GLOW HOVER EFFECTS
    // ======================================================

    const glowTargets = [
      'a',
      'button',
      '.brand',
      '.brand-mark',
      '.brand-name',
      '.location-card',
      '.location-photo-wrap',
      '.school-credit',
      '.school-credit img',
      '.loader-brand-emblem',
      '.loader-title'
    ].join(', ');


    // Enlarge heart over important elements

    document.addEventListener('mouseover', event => {

      if (
        event.target instanceof Element &&
        event.target.closest(glowTargets)
      ) {

        heartCursor.classList.add('is-hovering');

      }

    });


    document.addEventListener('mouseout', event => {

      if (
        event.target instanceof Element &&
        event.target.closest(glowTargets)
      ) {

        const nextTarget =
          event.relatedTarget instanceof Element
            ? event.relatedTarget.closest(glowTargets)
            : null;

        if (!nextTarget) {

          heartCursor.classList.remove('is-hovering');

        }

      }

    });



    // Hide cursor when mouse leaves browser

    document.addEventListener('mouseleave', () => {

      heartCursor.style.opacity = '0';

      cursorIsVisible = false;

    });


    document.addEventListener('mouseenter', () => {

      if (cursorIsVisible) {

        heartCursor.style.opacity = '1';

      }

    });

  }



  // ========================================================
  // 8. COPYRIGHT YEAR
  // ========================================================

  const yearElement = $('#year');

  if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

  }



  // ========================================================
  // 9. COFFEE TIME INITIALIZATION
  // ========================================================

  console.info(
    '☕ Coffee Time Golden Heaven homepage initialized.'
  );

  console.info(
    '✨ Golden Loading Screen activated.'
  );

  console.info(
    '✨ Floating Golden Orbs activated.'
  );

  console.info(
    '❤️ Heart Cursor and Trail activated.'
  );

})();


// ==========================================================
// END OF COFFEE TIME GOLDEN HEAVEN JAVASCRIPT
// LCC BSIT PROJECT
// ==========================================================
