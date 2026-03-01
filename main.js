/* ─── main.js ─── */

// ── Particles Canvas ──────────────────────────────────────────────────────────
(function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const COLORS = ['rgba(124,58,237,0.7)', 'rgba(6,182,212,0.6)', 'rgba(168,85,247,0.5)'];

    for (let i = 0; i < 70; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: Math.random() * 2 + 0.5,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            alpha: Math.random() * 0.8 + 0.2
        });
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
            if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
        });

        // draw connections
        ctx.globalAlpha = 1;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(124,58,237,${0.12 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }
    draw();
})();


// ── Typing Effect ─────────────────────────────────────────────────────────────
(function initTyping() {
    const el = document.getElementById('typed-text');
    if (!el) return;
    const words = [
        'Full-Stack Apps',
        'REST APIs',
        'Compilers',
        'AI Platforms',
        'Beautiful UIs',
        'Scalable Systems'
    ];
    let wi = 0, ci = 0, deleting = false;

    function type() {
        const word = words[wi];
        if (!deleting) {
            el.textContent = word.slice(0, ++ci);
            if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
        } else {
            el.textContent = word.slice(0, --ci);
            if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
        }
        setTimeout(type, deleting ? 60 : 90);
    }
    type();
})();


// ── Navbar Scroll Shadow ──────────────────────────────────────────────────────
(function initNavbar() {
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(8,9,15,0.95)';
        } else {
            nav.style.background = 'rgba(8,9,15,0.7)';
        }
    });

    // Mobile menu
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
})();


// ── Skill Bar Animation ───────────────────────────────────────────────────────
(function initSkillBars() {
    const fills = document.querySelectorAll('.bar-fill');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const pct = e.target.dataset.w;
                e.target.style.width = pct + '%';
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.3 });
    fills.forEach(f => observer.observe(f));
})();


// ── Scroll Reveal ─────────────────────────────────────────────────────────────
(function initReveal() {
    const targets = document.querySelectorAll(
        '.skill-card, .project-card, .about-grid, .contact-item, .contact-form, .timeline-item, .cert-card'
    );
    targets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver(entries => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => e.target.classList.add('visible'), i * 80);
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });
    targets.forEach(el => observer.observe(el));
})();


// ── Active Nav Link Highlight ─────────────────────────────────────────────────
(function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-links a');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                links.forEach(l => l.style.color = '');
                const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
                if (active) active.style.color = 'var(--text)';
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(s => observer.observe(s));
})();


// ── Contact Form ──────────────────────────────────────────────────────────────
(function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = document.getElementById('form-submit');
        btn.textContent = 'Sending…';
        btn.disabled = true;

        // Simulate send
        setTimeout(() => {
            status.textContent = '✅ Message sent! I\'ll get back to you soon.';
            status.className = 'form-status success';
            form.reset();
            btn.textContent = 'Send Message 🚀';
            btn.disabled = false;
            setTimeout(() => { status.textContent = ''; status.className = 'form-status'; }, 5000);
        }, 1400);
    });
})();
