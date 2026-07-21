/* ===================================
   🎂 Dimple's Birthday — JavaScript
   =================================== */

// ---- DOM READY ----
document.addEventListener('DOMContentLoaded', () => {
  initConfetti();
  initScrollAnimations();
  initSurpriseButton();
  initMusicToggle();
});

/* ==================================
   1. CONFETTI — Landing Background
   ================================== */
function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  const COLORS = [
    '#ff7eb3', '#f5579e', '#e63f87',   // pinks
    '#ffc1d9', '#ffe0ec', '#ffa0c5',   // light pinks
    '#f0e0ff', '#e0f0ff', '#ffe5d0',   // pastels
    '#ffb6c1', '#ff69b4', '#ffd1dc',   // more pinks
  ];

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }

  class Particle {
    constructor() {
      this.reset();
      // Randomise starting Y so they don't all start from the top
      this.y = Math.random() * canvas.height;
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = -20;
      this.size = Math.random() * 8 + 3;
      this.speedY = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 1;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 4;
      this.opacity = Math.random() * 0.5 + 0.5;
      // Shape: 0 = circle, 1 = rect, 2 = star
      this.shape = Math.floor(Math.random() * 3);
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.03 + 0.01;
    }

    update() {
      this.y += this.speedY;
      this.wobble += this.wobbleSpeed;
      this.x += this.speedX + Math.sin(this.wobble) * 0.5;
      this.rotation += this.rotationSpeed;

      if (this.y > canvas.height + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;

      if (this.shape === 0) {
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.shape === 1) {
        ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
      } else {
        // Small star / diamond
        ctx.beginPath();
        ctx.moveTo(0, -this.size / 2);
        ctx.lineTo(this.size / 4, 0);
        ctx.lineTo(0, this.size / 2);
        ctx.lineTo(-this.size / 4, 0);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }
  }

  function createParticles() {
    const count = Math.min(Math.floor(canvas.width / 8), 120);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animationId = requestAnimationFrame(animate);
  }

  resize();
  createParticles();
  animate();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });
}

/* ==================================
   2. SCROLL ANIMATIONS
   ================================== */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.fade-in, .fade-slide').forEach((el) => {
    observer.observe(el);
  });
}

/* ==================================
   3. SURPRISE BUTTON
   ================================== */
function initSurpriseButton() {
  const btn = document.getElementById('surprise-btn');
  const message = document.getElementById('surprise-message');
  const canvas = document.getElementById('surprise-confetti-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animating = false;

  const COLORS = [
    '#ff7eb3', '#f5579e', '#e63f87',
    '#ffc1d9', '#ffe0ec', '#ffa0c5',
    '#ffd700', '#ff69b4', '#ff1493',
    '#f0e0ff', '#ffe5d0', '#e0fff0',
  ];

  function resize() {
    const section = canvas.parentElement;
    canvas.width = section.offsetWidth;
    canvas.height = section.offsetHeight;
  }

  class ExplosionParticle {
    constructor(cx, cy) {
      this.x = cx;
      this.y = cy;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 12 + 4;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 4;
      this.gravity = 0.15;
      this.size = Math.random() * 10 + 4;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 10;
      this.opacity = 1;
      this.decay = Math.random() * 0.008 + 0.003;
      this.shape = Math.floor(Math.random() * 3);
    }

    update() {
      this.x += this.vx;
      this.vy += this.gravity;
      this.y += this.vy;
      this.vx *= 0.98;
      this.rotation += this.rotationSpeed;
      this.opacity -= this.decay;
    }

    draw() {
      if (this.opacity <= 0) return;
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;

      if (this.shape === 0) {
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.shape === 1) {
        ctx.fillRect(-this.size / 2, -this.size / 3, this.size, this.size * 0.6);
      } else {
        // Heart shape
        const s = this.size / 3;
        ctx.beginPath();
        ctx.moveTo(0, s);
        ctx.bezierCurveTo(-s * 2, -s, -s * 0.5, -s * 2.5, 0, -s);
        ctx.bezierCurveTo(s * 0.5, -s * 2.5, s * 2, -s, 0, s);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  function explode() {
    resize();
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    particles = [];

    for (let i = 0; i < 200; i++) {
      particles.push(new ExplosionParticle(cx, cy));
    }

    if (!animating) {
      animating = true;
      animateExplosion();
    }
  }

  function animateExplosion() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.opacity > 0);
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    if (particles.length > 0) {
      requestAnimationFrame(animateExplosion);
    } else {
      animating = false;
    }
  }

  btn.addEventListener('click', () => {
    btn.classList.add('hidden');
    message.classList.remove('hidden');
    explode();

    // Fire multiple bursts
    setTimeout(() => explode(), 400);
    setTimeout(() => explode(), 900);
  });

  window.addEventListener('resize', resize);
  resize();
}

/* ==================================
   4. MUSIC TOGGLE
   ================================== */
function initMusicToggle() {
  const btn = document.getElementById('music-toggle');
  const icon = document.getElementById('music-icon');
  const audio = document.getElementById('bday-music');
  let isPlaying = false;

  btn.addEventListener('click', () => {
    if (isPlaying) {
      audio.pause();
      btn.classList.remove('playing');
      icon.textContent = '🎵';
    } else {
      audio.play().catch(() => {
        // Autoplay blocked — ignore silently
      });
      btn.classList.add('playing');
      icon.textContent = '🔊';
    }
    isPlaying = !isPlaying;
  });
}
