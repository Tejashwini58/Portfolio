/* ============================================================
   TEJASHWINI M — PORTFOLIO  |  script.js
   ============================================================ */

/* ---- Particle Canvas ---- */
(function () {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const COUNT = 80;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: randomBetween(0.5, 2),
      dx: randomBetween(-0.3, 0.3),
      dy: randomBetween(-0.3, 0.3),
      alpha: randomBetween(0.3, 1),
      color: Math.random() > 0.5 ? '0,212,255' : '155,93,229'
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    // draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(0,212,255,${0.12 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();


/* ---- Navbar scroll effect ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});


/* ---- Hamburger menu ---- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});


/* ---- Typewriter ---- */
(function () {
  const el = document.getElementById('typewriter');
  const phrases = [
    'Student @ VCE Mysore',
    'Learning to Build Real-World Tech',
    'IoT & Web Developer',
    'ML Enthusiast',
    'Problem Solver'
  ];
  let pi = 0, ci = 0, deleting = false;
  const speed = { type: 60, delete: 35, pause: 1800 };

  function tick() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(tick, speed.pause);
        return;
      }
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? speed.delete : speed.type);
  }
  setTimeout(tick, 800);
})();


/* ---- Scroll Reveal ---- */
(function () {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // staggered delay for sibling elements in the same parent grid
        const siblings = [...entry.target.parentElement.children].filter(c => c.classList.contains('reveal'));
        const delay = siblings.indexOf(entry.target) * 100;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
})();


/* ---- Active nav link on scroll ---- */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  function setActive() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l => {
      l.style.color = '';
      if (l.getAttribute('href') === '#' + current) {
        l.style.color = 'var(--clr-blue)';
      }
    });
  }
  window.addEventListener('scroll', setActive);
  setActive();
})();


/* ---- Contact Form ---- */
(function () {
  const form   = document.getElementById('contactForm');
  const msgEl  = document.getElementById('formMsg');
  const btnEl  = document.getElementById('submitBtn');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showMsg('Please fill in all fields.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMsg('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate send
    btnEl.disabled = true;
    btnEl.textContent = 'Sending…';
    setTimeout(() => {
      showMsg('✅ Message sent! I\'ll get back to you soon.', 'success');
      form.reset();
      btnEl.disabled = false;
      btnEl.textContent = 'Send Message ✉️';
    }, 1400);
  });

  function showMsg(text, type) {
    msgEl.textContent = text;
    msgEl.className = 'form-msg ' + type;
    setTimeout(() => { msgEl.textContent = ''; msgEl.className = 'form-msg'; }, 5000);
  }
})();


/* ---- Smooth skill pill hover sound (visual pulse only) ---- */
document.querySelectorAll('.skill-pills span').forEach(pill => {
  pill.addEventListener('mouseenter', () => {
    pill.style.transform = 'scale(1.08)';
  });
  pill.addEventListener('mouseleave', () => {
    pill.style.transform = '';
  });
});
