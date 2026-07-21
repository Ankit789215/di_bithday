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

// ---- DOM READY ----
document.addEventListener('DOMContentLoaded', () => {
  initConfetti();
  initScrollAnimations();
  initSurpriseButton();
  initMusicToggle();
  initReelPlayer();
});

/* ==================================
   5. REEL PLAYER (Aesthetic Edit Modal)
   ================================== */
function initReelPlayer() {
  const openBtn = document.getElementById('open-reel-btn');
  const modal = document.getElementById('reel-modal');
  const closeBtn = document.getElementById('close-reel-btn');
  const backdrop = document.getElementById('close-reel-backdrop');
  const audio = document.getElementById('bday-music');
  const slides = document.querySelectorAll('.reel-slide');
  const flash = document.getElementById('reel-flash');
  const subText = document.getElementById('reel-subtitle-text');
  const progressFill = document.getElementById('reel-progress-fill');

  let currentSlide = 0;
  let reelInterval = null;
  let animFrame = null;

  const SUBTITLES = [
    "Sunlight & Grace ☀️✨",
    "Glow Like Gold 💛💫",
    "Serene Vibes & Smiles 🌸",
    "Elegance in Every Moment 💖",
    "Pure Royalty 👑✨"
  ];

  function triggerBeatFlash() {
    flash.classList.remove('flash');
    void flash.offsetWidth; // trigger reflow
    flash.classList.add('flash');
  }

  function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');

    // Subtitle update
    subText.textContent = SUBTITLES[currentSlide];

    // Trigger flash beat on slide transition
    triggerBeatFlash();
  }

  function updateProgress() {
    if (audio && !audio.paused && audio.duration) {
      const progress = (audio.currentTime / audio.duration) * 100;
      progressFill.style.width = `${progress}%`;
    }
    if (!modal.classList.contains('hidden')) {
      animFrame = requestAnimationFrame(updateProgress);
    }
  }

  function startReel() {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Play music from audio/music.mp3
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
      const musicBtn = document.getElementById('music-toggle');
      const musicIcon = document.getElementById('music-icon');
      if (musicBtn && musicIcon) {
        musicBtn.classList.add('playing');
        musicIcon.textContent = '🔊';
      }
    }

    // Reset slide states
    slides.forEach(s => s.classList.remove('active'));
    currentSlide = 0;
    slides[0].classList.add('active');
    subText.textContent = SUBTITLES[0];
    triggerBeatFlash();

    // Beat synced transitions (every 2.4s fast cut pace)
    clearInterval(reelInterval);
    reelInterval = setInterval(nextSlide, 2400);

    cancelAnimationFrame(animFrame);
    updateProgress();
  }

  function stopReel() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    clearInterval(reelInterval);
    cancelAnimationFrame(animFrame);

    if (audio) {
      audio.pause();
      const musicBtn = document.getElementById('music-toggle');
      const musicIcon = document.getElementById('music-icon');
      if (musicBtn && musicIcon) {
        musicBtn.classList.remove('playing');
        musicIcon.textContent = '🎵';
      }
    }
  }

  if (openBtn) openBtn.addEventListener('click', startReel);
  if (closeBtn) closeBtn.addEventListener('click', stopReel);
  if (backdrop) backdrop.addEventListener('click', stopReel);
}
