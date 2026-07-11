/* ============================================
   Animations — GSAP ScrollTrigger Timelines
   Cinematic Scroll-Based Motion Design
   ============================================ */

function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // ---- Hero Entrance Animation ----
  const heroTL = gsap.timeline({
    delay: 0.2,
    defaults: { ease: 'power4.out' },
  });

  // Animate product
  heroTL.fromTo('.hero__product',
    { scale: 0.6, opacity: 0, y: 60 },
    { scale: 1, opacity: 1, y: 0, duration: 1.4 }
  );

  // Animate headline characters
  heroTL.to('.hero__headline .char', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.03,
    ease: 'power3.out',
  }, '-=0.8');

  // Animate subtitle
  heroTL.to('.hero__subtitle', {
    opacity: 1,
    y: 0,
    duration: 0.8,
  }, '-=0.4');

  // Animate CTAs
  heroTL.to('.hero__ctas', {
    opacity: 1,
    y: 0,
    duration: 0.6,
  }, '-=0.4');

  // Animate floating cards
  heroTL.to('.hero__float-card', {
    opacity: 1,
    duration: 0.8,
    stagger: 0.15,
  }, '-=0.3');

  // Animate scroll indicator
  heroTL.to('.hero__scroll-indicator', {
    opacity: 1,
    duration: 0.6,
  }, '-=0.2');

  // ---- Hero Scroll Zoom ----
  const scrollZoomSection = document.querySelector('.scroll-zoom');
  const scrollZoomImage = document.querySelector('.scroll-zoom__image');

  if (scrollZoomSection && scrollZoomImage) {
    const scrollZoomTL = gsap.timeline({
      scrollTrigger: {
        trigger: scrollZoomSection,
        start: 'top top',
        end: 'bottom top',
        pin: '.scroll-zoom__pinned',
        scrub: 1,
        anticipatePin: 1,
      },
    });

    scrollZoomTL
      .fromTo(scrollZoomImage,
        { scale: 1, opacity: 1 },
        { scale: 4, opacity: 0.3, duration: 1, ease: 'none' }
      )
      .to(scrollZoomImage, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
      }, 0.7);
  }

  // ---- Transition Overlay ----
  const transitionOverlay = document.querySelector('.transition-overlay');
  if (transitionOverlay) {
    gsap.fromTo('.transition-overlay__text',
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: transitionOverlay,
          start: 'top 60%',
          end: 'center center',
          scrub: 1,
        },
      }
    );
  }

  // ---- Flavors Intro ----
  const flavorsIntro = document.querySelector('.flavors-intro');
  if (flavorsIntro) {
    const introTL = gsap.timeline({
      scrollTrigger: {
        trigger: flavorsIntro,
        start: 'top 70%',
        end: 'center center',
        toggleActions: 'play none none reverse',
      },
    });

    introTL
      .to('.flavors-intro__label', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to('.flavors-intro__title', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3')
      .to('.flavors-intro__desc', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');
  }

  // ---- Flavor Scenes ----
  const flavorScenes = document.querySelectorAll('.flavor-scene');

  flavorScenes.forEach((scene) => {
    const scoop = scene.querySelector('.flavor-scene__scoop');
    const glow = scene.querySelector('.flavor-scene__scoop-glow');
    const ingredients = scene.querySelectorAll('.flavor-scene__ingredient');
    const label = scene.querySelector('.flavor-scene__label');
    const name = scene.querySelector('.flavor-scene__name');
    const desc = scene.querySelector('.flavor-scene__description');
    const priceCard = scene.querySelector('.flavor-scene__price-card');
    const cta = scene.querySelector('.flavor-scene__cta');
    const number = scene.querySelector('.flavor-scene__number');
    const lightSweep = scene;

    const sceneTL = gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
      defaults: { ease: 'power4.out' },
    });

    // Big background number
    if (number) {
      sceneTL.to(number, { opacity: 1, duration: 1, ease: 'power2.out' }, 0);
    }

    // Scoop entrance
    if (scoop) {
      sceneTL.to(scoop, {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.2,
        ease: 'elastic.out(1, 0.6)',
      }, 0.1);
    }

    // Glow
    if (glow) {
      sceneTL.to(glow, { opacity: 1, duration: 1 }, 0.3);
    }

    // Ingredients fly in
    if (ingredients.length) {
      ingredients.forEach((ing, i) => {
        sceneTL.to(ing, {
          opacity: 1,
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
        }, 0.2 + i * 0.1);
      });
    }

    // Text reveals
    if (label) {
      sceneTL.to(label, { opacity: 1, y: 0, duration: 0.6 }, 0.4);
    }
    if (name) {
      sceneTL.to(name, { opacity: 1, y: 0, duration: 0.8 }, 0.5);
    }
    if (desc) {
      sceneTL.to(desc, { opacity: 1, y: 0, duration: 0.6 }, 0.6);
    }

    // Price card
    if (priceCard) {
      sceneTL.to(priceCard, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'expo.out',
      }, 0.7);
    }

    // CTA button
    if (cta) {
      sceneTL.to(cta, { opacity: 1, y: 0, duration: 0.6 }, 0.8);
    }

    // Light sweep across scene
    sceneTL.fromTo(lightSweep,
      { '--sweep-x': '-50%' },
      { '--sweep-x': '150%', duration: 2, ease: 'power2.inOut' },
      0.5
    );

    // Floating animation after entrance
    if (scoop) {
      gsap.to(scoop, {
        y: -15,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 1,
      });
    }

    // Ingredient floating
    if (ingredients.length) {
      ingredients.forEach((ing, i) => {
        gsap.to(ing, {
          y: `${-10 - i * 3}`,
          x: `${(i % 2 === 0 ? 5 : -5)}`,
          rotation: `${(i % 2 === 0 ? 3 : -3)}`,
          duration: 3 + i * 0.5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: 0.5 + i * 0.2,
        });
      });
    }
  });

  // ---- Story Section ----
  const story = document.querySelector('.story');
  if (story) {
    const storyTL = gsap.timeline({
      scrollTrigger: {
        trigger: story,
        start: 'top 60%',
        end: 'center center',
        toggleActions: 'play none none reverse',
      },
      defaults: { ease: 'power3.out' },
    });

    storyTL
      .to('.story__label', { opacity: 1, duration: 0.6 })
      .to('.story__title', { opacity: 1, duration: 0.8 }, '-=0.3')
      .to('.story__text', { opacity: 1, duration: 0.6 }, '-=0.3')
      .to('.story__stat', {
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
      }, '-=0.2');

    // Count-up animation for stats
    const statNumbers = story.querySelectorAll('.story__stat-number');
    statNumbers.forEach((el) => {
      const target = parseInt(el.dataset.value, 10);
      if (isNaN(target)) return;

      const suffix = el.dataset.suffix || '';

      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(el,
            { innerText: 0 },
            {
              innerText: target,
              duration: 2,
              ease: 'power2.out',
              snap: { innerText: 1 },
              onUpdate() {
                el.textContent = Math.round(parseFloat(el.innerText || 0)) + suffix;
              },
            }
          );
        },
        once: true,
      });
    });
  }

  // ---- Experience CTA ----
  const experienceCta = document.querySelector('.experience-cta');
  if (experienceCta) {
    gsap.to('.experience-cta__card', {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: experienceCta,
        start: 'top 60%',
        toggleActions: 'play none none reverse',
      },
    });
  }

  // ---- Parallax on floating cards (hero) ----
  const heroCards = document.querySelectorAll('.hero__float-card');
  heroCards.forEach((card, i) => {
    gsap.to(card, {
      y: -40 - i * 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      },
    });
  });

  // ---- Hero scroll indicator hide ----
  gsap.to('.hero__scroll-indicator', {
    opacity: 0,
    y: 20,
    ease: 'power2.in',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: '+=200',
      scrub: 1,
    },
  });
}
