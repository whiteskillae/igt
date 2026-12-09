/* ================================================================
   REACT BITS INSPIRED LIVE COMPONENTS — StepUp Career Solutions
   ================================================================ */
(function () {
  'use strict';

  // 1. AURORA & PARTICLES HERO
  function initHeroParticles() {
    const hero = document.querySelector('.hero, .page-hero, .hero-section');
    if (!hero) return;

    hero.classList.add('rb-aurora-bg');

    const canvas = document.createElement('canvas');
    canvas.className = 'rb-particles-canvas';
    hero.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let width, height, particles;
    const colors = ['rgba(247, 208, 106, 0.65)', 'rgba(230, 241, 255, 0.55)', 'rgba(201, 151, 0, 0.55)'];

    function resize() {
      width = canvas.width = hero.offsetWidth;
      height = canvas.height = hero.offsetHeight;
    }

    function createParticles() {
      const count = Math.min(45, Math.floor((width * height) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2.2 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(230, 241, 255, ${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();
    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });
  }

  // 2. SPOTLIGHT CARDS
  function initSpotlightCards() {
    const selectors = '.card, .job-card, .service-card, .feature-card, .pathway-card, .stat-card, .testimonial-card';
    const cards = document.querySelectorAll(selectors);
    cards.forEach((card) => {
      card.classList.add('rb-spotlight-card', 'rb-tilted-card');
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--rb-mouse-x', `${x}px`);
        card.style.setProperty('--rb-mouse-y', `${y}px`);

        const rotateX = ((y - rect.height / 2) / rect.height) * -5;
        const rotateY = ((x - rect.width / 2) / rect.width) * 5;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  // 3. MAGNET BUTTONS
  function initMagnetButtons() {
    const buttons = document.querySelectorAll('.btn, .cta-btn, .hero-btn');
    buttons.forEach((btn) => {
      btn.classList.add('rb-magnet');
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  }

  // 4. SHINY TEXT ON BADGES & HIGHLIGHTS
  function initShinyText() {
    const highlights = document.querySelectorAll('.hero-badge, .section-tag, .gold-text, .highlight');
    highlights.forEach((el) => {
      if (el.children.length === 0) {
        el.classList.add('rb-shiny-text');
      }
    });
  }

  // 5. CLICK SPARK
  function initClickSpark() {
    const sparkColors = ['#C99700', '#F7D06A', '#1E5AA8', '#E6F1FF'];
    document.addEventListener('click', (e) => {
      for (let i = 0; i < 8; i++) {
        const dot = document.createElement('span');
        dot.className = 'rb-spark-dot';
        const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
        const dist = 24 + Math.random() * 22;
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        dot.style.background = sparkColors[i % sparkColors.length];
        dot.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        dot.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 580);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroParticles();
    initSpotlightCards();
    initMagnetButtons();
    initShinyText();
    initClickSpark();
  });
})();
