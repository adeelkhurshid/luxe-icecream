/* ============================================
   Custom Cursor + Magnetic Buttons
   ============================================ */

function initCursor() {
  // Skip on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
  if (window.innerWidth <= 768) return;

  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  if (!cursor || !follower) return;

  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;
  let targetX = 0, targetY = 0;

  // Track mouse
  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  }, { passive: true });

  // Lerp function
  function lerp(start, end, factor) {
    return start + (end - start) * factor;
  }

  // Animation loop
  function updateCursor() {
    // Cursor follows mouse exactly
    cursorX = targetX;
    cursorY = targetY;
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;

    // Follower lags behind
    followerX = lerp(followerX, targetX, 0.12);
    followerY = lerp(followerY, targetY, 0.12);
    follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;

    requestAnimationFrame(updateCursor);
  }

  updateCursor();

  // ---- Hover Detection ----
  const interactiveElements = document.querySelectorAll(
    'a, button, .pill-btn, .glass-card, .nav__link, .nav__cta, .footer__social-link, [data-cursor-hover]'
  );

  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovering');
      follower.classList.add('hovering');
    });

    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovering');
      follower.classList.remove('hovering');
    });
  });

  // ---- Magnetic Effect ----
  const magneticElements = document.querySelectorAll('.magnetic, .pill-btn, .nav__cta, .footer__social-link');

  magneticElements.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      // Subtle magnetic pull
      const strength = 0.3;
      el.style.transform = `translate(${deltaX * strength}px, ${deltaY * strength}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      // Reset with spring animation
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.3)',
        clearProps: 'transform',
      });
    });
  });

  // ---- Hide cursor when it leaves the window ----
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '1';
  });
}
