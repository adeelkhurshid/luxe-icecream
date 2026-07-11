/* ============================================
   Particles — Canvas-based Floating Particles
   ============================================ */

function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouseX = 0, mouseY = 0;
  let animFrame;

  const config = {
    count: 60,
    minSize: 1,
    maxSize: 3,
    speed: 0.3,
    color: { r: 143, g: 0, b: 31 }, // ruby-red tinted
    mouseInfluence: 80,
    connectionDistance: 0,
    fadeEdge: 100,
  };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = config.minSize + Math.random() * (config.maxSize - config.minSize);
      this.speedX = (Math.random() - 0.5) * config.speed;
      this.speedY = (Math.random() - 0.5) * config.speed;
      this.opacity = 0.1 + Math.random() * 0.4;
      this.pulseSpeed = 0.005 + Math.random() * 0.01;
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.glowSize = this.size * (2 + Math.random() * 2);
    }

    update() {
      // Movement
      this.x += this.speedX;
      this.y += this.speedY;

      // Pulse
      this.pulsePhase += this.pulseSpeed;
      const pulse = 0.7 + Math.sin(this.pulsePhase) * 0.3;

      // Mouse repulsion (subtle)
      const dx = this.x - mouseX;
      const dy = this.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < config.mouseInfluence && dist > 0) {
        const force = (config.mouseInfluence - dist) / config.mouseInfluence;
        this.x += (dx / dist) * force * 0.5;
        this.y += (dy / dist) * force * 0.5;
      }

      // Edge wrapping
      if (this.x < -10) this.x = width + 10;
      if (this.x > width + 10) this.x = -10;
      if (this.y < -10) this.y = height + 10;
      if (this.y > height + 10) this.y = -10;

      // Edge fade
      let edgeOpacity = 1;
      if (this.x < config.fadeEdge) edgeOpacity = Math.min(edgeOpacity, this.x / config.fadeEdge);
      if (this.x > width - config.fadeEdge) edgeOpacity = Math.min(edgeOpacity, (width - this.x) / config.fadeEdge);
      if (this.y < config.fadeEdge) edgeOpacity = Math.min(edgeOpacity, this.y / config.fadeEdge);
      if (this.y > height - config.fadeEdge) edgeOpacity = Math.min(edgeOpacity, (height - this.y) / config.fadeEdge);

      this.currentOpacity = this.opacity * pulse * edgeOpacity;
      this.currentSize = this.size * (0.8 + pulse * 0.2);
    }

    draw() {
      const { r, g, b } = config.color;

      // Glow
      const grd = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.glowSize
      );
      grd.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${this.currentOpacity * 0.6})`);
      grd.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${this.currentOpacity * 0.15})`);
      grd.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.glowSize, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();

      // Core
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.currentSize, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r + 80}, ${g + 40}, ${b + 40}, ${this.currentOpacity})`;
      ctx.fill();
    }
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < config.count; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    animFrame = requestAnimationFrame(animate);
  }

  // Mouse tracking
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  // Visibility-based start/stop
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (!animFrame) animate();
      } else {
        if (animFrame) {
          cancelAnimationFrame(animFrame);
          animFrame = null;
        }
      }
    });
  }, { threshold: 0 });

  observer.observe(canvas);

  // Init
  resize();
  createParticles();
  animate();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  }, { passive: true });
}
