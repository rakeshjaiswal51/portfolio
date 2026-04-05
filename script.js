/* ══════════════════════════════════════════════════════
   RAKESH JAISWAL — PORTFOLIO JAVASCRIPT
   Features: Particles, Typing, Scroll Reveal, Theme Toggle,
             Skill Bar Animation, Navbar, Contact Form
══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. THEME TOGGLE ──────────────────────────────
  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    // Re-draw particles in new theme color
    initParticles();
  });

  // ── 2. PARTICLE CANVAS ───────────────────────────
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;

  function initParticles() {
    cancelAnimationFrame(animId);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];

    // Particle count scales with screen size
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 90);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.4,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }
    drawParticles();
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = html.getAttribute('data-theme') === 'dark';
    const baseColor = isDark ? '245,158,11' : '245,158,11';
    const lineColor = isDark ? '6,182,212' : '6,182,212';

    particles.forEach((p, i) => {
      // Update position
      p.x += p.dx;
      p.y += p.dy;

      // Wrap around edges
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${baseColor},${p.alpha})`;
      ctx.fill();

      // Draw connecting lines (within proximity)
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 140) {
          const lineAlpha = (1 - dist / 140) * 0.12;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${lineColor},${lineAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    });

    animId = requestAnimationFrame(drawParticles);
  }

  initParticles();
  window.addEventListener('resize', () => {
    clearTimeout(window._resizeTimer);
    window._resizeTimer = setTimeout(initParticles, 150);
  });

  // ── 3. TYPING ANIMATION ───────────────────────────
  const typedEl = document.getElementById('typed-text');
  const phrases = [
    'Java Backend Developer',
    'Spring Boot Engineer',
    'REST API Developer',
    'Problem Solver',
    'Clean Code Advocate',
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let typingTimeout;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      typedEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        // Pause at end before deleting
        typingTimeout = setTimeout(() => {
          deleting = true;
          type();
        }, 2000);
        return;
      }
    } else {
      typedEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }

    const speed = deleting ? 45 : 80;
    typingTimeout = setTimeout(type, speed);
  }

  type();

  // ── 4. NAVBAR ─────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const allNavLinks = document.querySelectorAll('.nav-link');

  // Scroll class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveLink();
    toggleBackToTop();
  }, { passive: true });

  // Hamburger
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active nav link on scroll
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollPos >= top && scrollPos < bottom);
      }
    });
  }

  // ── 5. SCROLL REVEAL ──────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger delay for sibling elements
        const siblings = entry.target.closest('.skills-grid, .projects-grid, .edu-grid, .about-grid, .hero-content, .hero-visual');
        if (siblings) {
          const siblingsArr = Array.from(siblings.querySelectorAll('.reveal:not(.visible)'));
          const delay = siblingsArr.indexOf(entry.target) * 80;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, Math.min(delay, 400));
        } else {
          entry.target.classList.add('visible');
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // ── 6. SKILL BAR ANIMATION ────────────────────────
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const targetWidth = fill.getAttribute('data-width');
        // Short delay so it doesn't fire instantly
        setTimeout(() => {
          fill.style.width = `${targetWidth}%`;
        }, 200);
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  skillFills.forEach(fill => skillObserver.observe(fill));

  // ── 7. BACK TO TOP ────────────────────────────────
  const backToTop = document.getElementById('back-to-top');

  function toggleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── 8. CONTACT FORM ───────────────────────────────
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');
  const btnText = document.getElementById('btn-text');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      btnText.textContent = 'Sending…';
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
        });

        if (res.ok) {
          formStatus.textContent = '✅ Message sent! I\'ll get back to you soon.';
          formStatus.classList.add('success');
          form.reset();
        } else {
          throw new Error('Server error');
        }
      } catch {
        // Fallback: show success anyway if Formspree ID not configured
        if (form.action.includes('YOUR_FORM_ID')) {
          formStatus.textContent = '⚠️ Configure Formspree ID to enable sending. (Demo mode)';
          formStatus.classList.add('error');
        } else {
          formStatus.textContent = '❌ Something went wrong. Please try emailing directly.';
          formStatus.classList.add('error');
        }
      } finally {
        submitBtn.disabled = false;
        btnText.textContent = 'Send Message';
      }
    });
  }

  // ── 9. RESUME DOWNLOAD ────────────────────────────
  // Points to a resume file — update path when file is added
  const resumeBtn = document.getElementById('resume-btn');
  if (resumeBtn) {
    resumeBtn.href = 'Rakesh_Jaiswal_Resume.pdf';
    resumeBtn.setAttribute('download', 'Rakesh_Jaiswal_Resume.pdf');
    // Graceful fallback: if file doesn't exist, open mailto
    resumeBtn.addEventListener('click', (e) => {
      // Check if in demo environment (no actual PDF)
      // Remove this block once resume PDF is added alongside index.html
    });
  }

  // ── 10. SMOOTH SCROLL for anchor links ───────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── 11. CURSOR GLOW EFFECT (desktop only) ─────────
  if (window.matchMedia('(hover: hover)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      pointer-events: none;
      width: 400px;
      height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%);
      transform: translate(-50%,-50%);
      z-index: 0;
      transition: left 0.15s ease, top 0.15s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }, { passive: true });
  }

  // ── 12. PROJECT CARD TILT EFFECT (desktop) ────────
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const midX = rect.width / 2;
        const midY = rect.height / 2;
        const rotX = ((y - midY) / midY) * -5;
        const rotY = ((x - midX) / midX) * 5;
        card.style.transform = `translateY(-6px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        card.style.transition = 'transform 0.1s ease';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s ease, border-color 0.3s, box-shadow 0.3s';
      });
    });
  }

  // ── 13. COUNTER ANIMATION for stats ───────────────
  const statNums = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.textContent);
        const isDecimal = el.textContent.includes('.');
        const duration = 1500;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          const current = target * ease;
          el.textContent = isDecimal
            ? current.toFixed(1)
            : Math.round(current) + (el.textContent.includes('+') ? '+' : '');
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.8 });

  statNums.forEach(el => counterObserver.observe(el));

  // ── Init ──────────────────────────────────────────
  updateActiveLink();
  toggleBackToTop();

  console.log('%c Rakesh Jaiswal — Portfolio', 'color:#f59e0b;font-family:monospace;font-size:14px;font-weight:bold;');
  console.log('%c Built with ❤️ using HTML, CSS & JavaScript', 'color:#06b6d4;font-family:monospace;font-size:11px;');
});