/* ===================================
   🎂 Dimple's Birthday — JavaScript
   =================================== */

// ---- DOM READY ----
document.addEventListener('DOMContentLoaded', () => {
  initConfetti();
  initScrollAnimations();
  initSurpriseButton();
  initMusicToggle();
  initReelPlayer();
});

/* ==================================
   1. CONFETTI — Landing Background
   ================================== */
function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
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
    if (!canvas.parentElement) return;
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }

  class Particle {
    constructor() {
      this.reset();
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
   2. SCROLL ANIMATIONS (Repeatable on Scroll Up/Down)
   ================================== */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // Toggle visible class so animations trigger every time user scrolls up or down
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -20px 0px' }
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
  if (!btn || !canvas) return;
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
    if (!section) return;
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

    setTimeout(() => explode(), 400);
    setTimeout(() => explode(), 900);
  });

  window.addEventListener('resize', resize);
  resize();
}

/* ==================================
   4. MUSIC TOGGLE BUTTON
   ================================== */
function initMusicToggle() {
  const btn = document.getElementById('music-toggle');
  const icon = document.getElementById('music-icon');
  const audio = document.getElementById('bday-music');
  if (!btn || !audio) return;
  let isPlaying = false;

  btn.addEventListener('click', () => {
    if (isPlaying) {
      audio.pause();
      btn.classList.remove('playing');
      if (icon) icon.textContent = '🎵';
      isPlaying = false;
    } else {
      audio.play().then(() => {
        btn.classList.add('playing');
        if (icon) icon.textContent = '🔊';
        isPlaying = true;
      }).catch((err) => {
        console.log("Audio playback waiting for user click", err);
      });
    }
  });
}

/* ==================================
   5. CINEMATIC BIRTHDAY FILM PLAYER
   ================================== */
function initReelPlayer() {
  const openBtn = document.getElementById('open-film-btn');
  const modal = document.getElementById('film-modal');
  const closeBtn = document.getElementById('close-film-btn');
  const backdrop = document.getElementById('close-film-backdrop');
  const audio = document.getElementById('bday-music');
  const slides = document.querySelectorAll('.film-slide');
  
  const introOverlay = document.getElementById('film-intro-overlay');
  const line1 = document.getElementById('intro-line1');
  const line2 = document.getElementById('intro-line2');
  
  const poetryOverlay = document.getElementById('film-poetry-overlay');
  const poetryText = document.getElementById('poetry-text');
  
  const endingOverlay = document.getElementById('film-ending-overlay');
  const progressFill = document.getElementById('film-progress-fill');
  const canvas = document.getElementById('film-particles-canvas');

  if (!openBtn || !modal) return;

  let currentSlide = 0;
  let filmTimelineTimeout = [];
  let animFrame = null;
  let particleCtx = null;
  let particles = [];
  let fireworks = [];
  let particleAnimationId = null;

  // Timeline Poem Sentences
  const POETRY_STEPS = [
    { text: "My dearest Didi,", duration: 3200, slide: 0 },
    { text: "Your name is Dimple.", duration: 3500, slide: 0 },
    { text: "A dimple appears when someone smiles, but you have something even more special—you make everyone around you smile.", duration: 5200, slide: 1 },
    { text: "Your kindness, your warmth, and your beautiful heart compel people to smile, as if they're showing their own dimples.", duration: 5400, slide: 2 },
    { text: "Your name doesn't just describe you.\nIt describes the happiness you spread wherever you go.", duration: 5000, slide: 3 },
    { text: "Keep being the reason behind so many smiles, because the world becomes brighter every time you smile.", duration: 5200, slide: 4 },
    { text: "Happy Birthday ❤️", duration: 3500, slide: 4 }
  ];

  // Particle Canvas System (Bokeh & Golden Fireworks)
  function initParticleCanvas() {
    if (!canvas) return;
    particleCtx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    particles = [];
    fireworks = [];

    // Create 35 floating bokeh light particles
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 6 + 2,
        color: Math.random() > 0.4 ? 'rgba(255, 215, 0, ' : 'rgba(255, 182, 193, ',
        alpha: Math.random() * 0.5 + 0.2,
        speedY: Math.random() * -0.6 - 0.2,
        speedX: (Math.random() - 0.5) * 0.4
      });
    }
  }

  function createFireworkBurst(cx, cy) {
    if (!particleCtx) return;
    const colors = ['#ffd700', '#ff7eb3', '#ffffff', '#ffa0c5', '#ffe5d0'];
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      fireworks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 3 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.015 + 0.01
      });
    }
  }

  function renderParticles() {
    if (!particleCtx || !canvas) return;
    particleCtx.clearRect(0, 0, canvas.width, canvas.height);

    // Floating Bokeh
    particles.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      if (p.y < -10) p.y = canvas.height + 10;
      if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;

      particleCtx.save();
      particleCtx.beginPath();
      particleCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      particleCtx.fillStyle = p.color + p.alpha + ')';
      particleCtx.shadowBlur = 12;
      particleCtx.shadowColor = '#ffd700';
      particleCtx.fill();
      particleCtx.restore();
    });

    // Fireworks
    fireworks = fireworks.filter(f => f.alpha > 0);
    fireworks.forEach(f => {
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.05; // gravity
      f.alpha -= f.decay;

      particleCtx.save();
      particleCtx.beginPath();
      particleCtx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      particleCtx.fillStyle = f.color;
      particleCtx.globalAlpha = Math.max(0, f.alpha);
      particleCtx.shadowBlur = 15;
      particleCtx.shadowColor = f.color;
      particleCtx.fill();
      particleCtx.restore();
    });

    particleAnimationId = requestAnimationFrame(renderParticles);
  }

  function updateProgress() {
    if (audio && !audio.paused && audio.duration && progressFill) {
      const progress = (audio.currentTime / audio.duration) * 100;
      progressFill.style.width = `${progress}%`;
    }
    if (!modal.classList.contains('hidden')) {
      animFrame = requestAnimationFrame(updateProgress);
    }
  }

  function clearTimers() {
    filmTimelineTimeout.forEach(t => clearTimeout(t));
    filmTimelineTimeout = [];
  }

  function setPhotoSlide(index) {
    slides.forEach((s, idx) => {
      if (idx === index) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
  }

  function startFilm() {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    clearTimers();

    // Setup Canvas
    initParticleCanvas();
    if (particleAnimationId) cancelAnimationFrame(particleAnimationId);
    renderParticles();

    // Reset UI Overlays
    introOverlay.classList.remove('fade-out');
    line1.classList.remove('show');
    line2.classList.remove('show');
    poetryOverlay.style.opacity = '0';
    endingOverlay.classList.add('hidden');
    endingOverlay.style.opacity = '0';

    // Start Soundtrack Audio
    if (audio) {
      audio.currentTime = 0;
      audio.play().then(() => {
        const musicBtn = document.getElementById('music-toggle');
        const musicIcon = document.getElementById('music-icon');
        if (musicBtn) musicBtn.classList.add('playing');
        if (musicIcon) musicIcon.textContent = '🔊';
      }).catch((e) => console.log("Audio notice:", e));
    }

    // --- CINEMATIC SEQUENCING TIMELINE ---
    
    // 1. Reveal Intro Title Sequence (0s - 3.5s)
    filmTimelineTimeout.push(setTimeout(() => line1.classList.add('show'), 600));
    filmTimelineTimeout.push(setTimeout(() => line2.classList.add('show'), 1600));

    // 2. Fade out black intro screen & reveal Photo 1 (3.8s)
    filmTimelineTimeout.push(setTimeout(() => {
      introOverlay.classList.add('fade-out');
      setPhotoSlide(0);
      poetryOverlay.style.opacity = '1';
    }, 3800));

    // 3. Play Poetry & Photo Sequence
    let accumulatedTime = 4200;
    POETRY_STEPS.forEach((step, idx) => {
      filmTimelineTimeout.push(setTimeout(() => {
        // Change photo slide if updated
        setPhotoSlide(step.slide);

        // Soft text fade out / in transition
        poetryOverlay.style.opacity = '0';
        setTimeout(() => {
          poetryText.innerText = step.text;
          poetryOverlay.style.opacity = '1';
        }, 400);

      }, accumulatedTime));

      accumulatedTime += step.duration;
    });

    // 4. Ending Sequence: Best photo (b5) + Golden Fireworks + Grand Quote (at accumulatedTime)
    filmTimelineTimeout.push(setTimeout(() => {
      poetryOverlay.style.opacity = '0';
      setPhotoSlide(4); // Best photo
      
      // Reveal Ending overlay
      endingOverlay.classList.remove('hidden');
      setTimeout(() => endingOverlay.style.opacity = '1', 50);

      // Trigger Golden Fireworks bursts
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      createFireworkBurst(cx, cy - 80);
      setTimeout(() => createFireworkBurst(cx - 100, cy - 40), 400);
      setTimeout(() => createFireworkBurst(cx + 100, cy - 40), 800);
      setTimeout(() => createFireworkBurst(cx, cy - 120), 1200);

    }, accumulatedTime));

    if (animFrame) cancelAnimationFrame(animFrame);
    updateProgress();
  }

  function stopFilm() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    clearTimers();
    if (animFrame) cancelAnimationFrame(animFrame);
    if (particleAnimationId) cancelAnimationFrame(particleAnimationId);

    if (audio) {
      audio.pause();
      const musicBtn = document.getElementById('music-toggle');
      const musicIcon = document.getElementById('music-icon');
      if (musicBtn) musicBtn.classList.remove('playing');
      if (musicIcon) musicIcon.textContent = '🎵';
    }
  }

  openBtn.addEventListener('click', startFilm);
  if (closeBtn) closeBtn.addEventListener('click', stopFilm);
  if (backdrop) backdrop.addEventListener('click', stopFilm);
}
