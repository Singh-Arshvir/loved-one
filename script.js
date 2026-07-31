/* =====================================================
   SCRIPT.JS — Love Proposal Website Interactive Logic
   ===================================================== */

// ============================
// 0. READ MY LETTER BUTTON FIX
// ============================
(function () {
  window.addEventListener('load', () => {
    const ctaBtn = document.querySelector('.scroll-cta');
    if (!ctaBtn) return;

    // Guarantee the button is always visible after load
    ctaBtn.style.opacity = '1';
    ctaBtn.style.transform = 'translateY(0)';

    // Reliable smooth scroll on click
    ctaBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.getElementById('letter');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

// ============================
// 1. FLOATING HEARTS CANVAS
// ============================
(function () {
  const canvas = document.getElementById('heartCanvas');
  const ctx = canvas.getContext('2d');
  let W, H;
  const hearts = [];
  const HEART_COUNT = 30;

  const COLORS = [
    'rgba(255,107,157,0.55)',
    'rgba(233,30,140,0.45)',
    'rgba(255,182,193,0.5)',
    'rgba(255,215,0,0.35)',
    'rgba(255,100,130,0.4)',
  ];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function heartPath(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 30, size / 30);
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.bezierCurveTo(5, -20, 20, -20, 20, -5);
    ctx.bezierCurveTo(20, 5, 10, 15, 0, 25);
    ctx.bezierCurveTo(-10, 15, -20, 5, -20, -5);
    ctx.bezierCurveTo(-20, -20, -5, -20, 0, -10);
    ctx.closePath();
    ctx.restore();
  }

  function createHeart() {
    return {
      x: Math.random() * W,
      y: H + 40,
      size: Math.random() * 18 + 8,
      speed: Math.random() * 1.2 + 0.4,
      drift: (Math.random() - 0.5) * 0.8,
      opacity: Math.random() * 0.5 + 0.2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
  }

  for (let i = 0; i < HEART_COUNT; i++) {
    const h = createHeart();
    h.y = Math.random() * H;
    hearts.push(h);
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < hearts.length; i++) {
      const h = hearts[i];
      ctx.save();
      ctx.globalAlpha = h.opacity;
      ctx.translate(h.x, h.y);
      ctx.rotate(h.rotation);
      heartPath(ctx, 0, 0, h.size);
      ctx.fillStyle = h.color;
      ctx.fill();
      ctx.restore();

      h.y -= h.speed;
      h.x += h.drift;
      h.rotation += h.rotSpeed;

      if (h.y < -50) {
        hearts[i] = createHeart();
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
})();


// ============================
// 2. SCROLL REVEAL ANIMATIONS
// ============================
(function () {
  const letterCard = document.querySelector('.letter-card');
  const timelineItems = document.querySelectorAll('.timeline-item');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  if (letterCard) observer.observe(letterCard);
  timelineItems.forEach((item) => observer.observe(item));
})();


// ============================
// 3. MUSIC — AUTO-PLAY ON FIRST INTERACTION
// ============================
(function () {
  const btn   = document.getElementById('musicBtn');
  const audio = document.getElementById('bgMusic');
  let playing = false;
  let started = false;

  // Try immediate autoplay (works if browser allows it)
  audio.volume = 0.7;
  audio.play().then(() => {
    playing = true;
    started = true;
    btn.textContent = '🎶';
    btn.style.opacity = '1';
  }).catch(() => {
    // Autoplay blocked — start on first interaction instead
    btn.textContent = '🎵';
    btn.style.opacity = '0.7';
  });

  // Start music on very first user interaction if autoplay was blocked
  function startOnInteraction() {
    if (!started) {
      audio.play().then(() => {
        playing = true;
        started = true;
        btn.textContent = '🎶';
        btn.style.opacity = '1';
      }).catch(() => {});
    }
    document.removeEventListener('click',     startOnInteraction);
    document.removeEventListener('touchstart', startOnInteraction);
    document.removeEventListener('keydown',   startOnInteraction);
  }
  document.addEventListener('click',     startOnInteraction, { once: true });
  document.addEventListener('touchstart', startOnInteraction, { once: true });
  document.addEventListener('keydown',   startOnInteraction, { once: true });

  // Button still works as pause / resume toggle
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // don't double-trigger startOnInteraction
    if (playing) {
      audio.pause();
      btn.textContent = '🎵';
      btn.style.opacity = '0.6';
    } else {
      audio.play().catch(() => {});
      btn.textContent = '🎶';
      btn.style.opacity = '1';
    }
    playing = !playing;
  });
})();


// ============================
// 4. NO BUTTON DODGE
// ============================
(function () {
  const noBtn = document.getElementById('noBtn');
  let dodges = 0;

  const messages = [
    'No',
    'Are you sure? 🥺',
    'Pretty please? 💕',
    'Think again! 😅',
    'Last chance... 🙏',
    'Come on! 💗',
  ];

  function dodge() {
    dodges++;
    const section = document.querySelector('.proposal-section');
    const rect = noBtn.getBoundingClientRect();
    const sRect = section.getBoundingClientRect();

    const maxX = sRect.width  - rect.width  - 40;
    const maxY = sRect.height - rect.height - 40;

    const randX = Math.floor(Math.random() * maxX) + 20;
    const randY = Math.floor(Math.random() * maxY) + 20;

    noBtn.style.position = 'absolute';
    noBtn.style.left = randX + 'px';
    noBtn.style.top  = randY + 'px';

    const idx = Math.min(dodges, messages.length - 1);
    noBtn.textContent = messages[idx];
    noBtn.style.fontSize = Math.max(0.7, 1.1 - dodges * 0.08) + 'rem';
  }

  const proposalSection = document.querySelector('.proposal-section');
  proposalSection.style.position = 'relative';

  noBtn.addEventListener('mouseover', dodge);
  noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); dodge(); }, { passive: false });
})();


// ============================
// 5. YES BUTTON — CELEBRATION
// ============================
(function () {
  const yesBtn       = document.getElementById('yesBtn');
  const answerSection = document.getElementById('answerSection');
  const celebration  = document.getElementById('celebration');
  const fireworkEl   = document.getElementById('fireworkHearts');

  const FIREWORK_EMOJIS = ['💕','🌹','✨','🎊','💍','🥂','🎉','💗','🌸','⭐'];

  function launchFirework() {
    for (let i = 0; i < 18; i++) {
      setTimeout(() => {
        const span = document.createElement('span');
        span.textContent = FIREWORK_EMOJIS[Math.floor(Math.random() * FIREWORK_EMOJIS.length)];
        span.style.cssText = `
          display: inline-block;
          position: absolute;
          font-size: ${Math.random() * 1.5 + 1}rem;
          left: ${Math.random() * 100}%;
          top: 0;
          animation: fireworkFly ${Math.random() * 1.5 + 1}s ease-out forwards;
          animation-delay: ${Math.random() * 0.6}s;
          pointer-events: none;
        `;
        fireworkEl.appendChild(span);
        setTimeout(() => span.remove(), 3000);
      }, i * 80);
    }
  }

  // Inject the firework keyframe dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fireworkFly {
      from {
        opacity: 1;
        transform: translateY(0) scale(1) rotate(0deg);
      }
      to {
        opacity: 0;
        transform: translateY(-${Math.floor(Math.random() * 180 + 80)}px)
                   scale(${(Math.random() * 1.5 + 0.5).toFixed(2)})
                   rotate(${Math.floor(Math.random() * 360)}deg);
      }
    }
  `;
  document.head.appendChild(style);

  yesBtn.addEventListener('click', () => {
    answerSection.classList.add('hidden');
    celebration.classList.remove('hidden');
    celebration.classList.add('visible');

    // Launch fireworks repeatedly
    fireworkEl.style.position = 'relative';
    launchFirework();
    setInterval(launchFirework, 2500);

    // Scroll into view
    setTimeout(() => celebration.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
  });
})();


// ============================
// 6. PARALLAX ON SCROLL
// ============================
(function () {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
        ticking = false;
      });
      ticking = true;
    }
  });
})();
