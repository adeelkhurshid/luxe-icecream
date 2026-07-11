/* ============================================
   Main — App Initialization
   Lenis Smooth Scroll, Preloader, Init
   ============================================ */

(function () {
  'use strict';

  // ---- Image preloading ----
  const imageUrls = [
    'assets/images/hero-strawberry.png',
    'assets/images/chocolate-scoop.png',
    'assets/images/pistachio-scoop.png',
    'assets/images/vanilla-scoop.png',
    'assets/images/strawberry-ingredients.png',
    'assets/images/chocolate-ingredients.png',
    'assets/images/pistachio-ingredients.png',
    'assets/images/vanilla-ingredients.png',
  ];

  let loadedCount = 0;
  const totalImages = imageUrls.length;

  function preloadImages() {
    return new Promise((resolve) => {
      if (totalImages === 0) return resolve();

      imageUrls.forEach((url) => {
        const img = new Image();
        img.onload = img.onerror = () => {
          loadedCount++;
          updatePreloader(Math.round((loadedCount / totalImages) * 100));
          if (loadedCount >= totalImages) resolve();
        };
        img.src = url;
      });

      // Safety timeout — resolve after 8 seconds regardless
      setTimeout(resolve, 8000);
    });
  }

  function updatePreloader(percent) {
    const fill = document.querySelector('.preloader__bar-fill');
    const text = document.querySelector('.preloader__percent');
    if (fill) fill.style.width = percent + '%';
    if (text) text.textContent = percent + '%';
  }

  function hidePreloader() {
    return new Promise((resolve) => {
      const preloader = document.querySelector('.preloader');
      if (!preloader) return resolve();

      updatePreloader(100);

      setTimeout(() => {
        preloader.classList.add('hidden');
        // Allow body scroll
        document.body.style.overflow = '';
        setTimeout(resolve, 800);
      }, 600);
    });
  }

  // ---- Lenis Smooth Scroll ----
  let lenis;

  function initLenis() {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
  }

  // ---- Navigation Scroll State ----
  function initNav() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ---- Startup Sequence ----
  async function init() {
    // Lock scroll during preload
    document.body.style.overflow = 'hidden';

    // Preload images
    await preloadImages();

    // Hide preloader
    await hidePreloader();

    // Initialize systems
    initLenis();
    initNav();

    // Initialize modules (defined in other files)
    if (typeof initAnimations === 'function') initAnimations();
    if (typeof initParticles === 'function') initParticles();
    if (typeof initCursor === 'function') initCursor();

    // Handle anchor links for smooth scrolling with Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement && lenis) {
          // Close mobile menu if open
          document.querySelector('.nav__menu-btn')?.classList.remove('active');
          document.querySelector('.nav__links')?.classList.remove('active');
          
          lenis.scrollTo(targetElement, { offset: -80 });
        }
      });
    });
  }

  // ---- DOM Ready ----
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
