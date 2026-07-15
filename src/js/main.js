document.addEventListener('DOMContentLoaded', function () {

    if (window.lucide) lucide.createIcons();

    const canvas = document.getElementById('hero-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

    function initParticles() {
        particles = [];
        const count = Math.floor((canvas.width * canvas.height) / 18000);
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.5 + 0.3,
                dx: (Math.random() - 0.5) * 0.3,
                dy: (Math.random() - 0.5) * 0.3,
                alpha: Math.random() * 0.5 + 0.1
            });
        }
    }
    initParticles();

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(212,175,55,${p.alpha})`;
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(212,175,55,${0.06 * (1 - dist / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(drawParticles);
    }
    drawParticles();

    const phrases = [
        '🔥 Safe Flame. Safe Home.',
        '⚡ We Repair. You Relax.',
        '🛡️ Same Day. Every Day.',
        '✅ Trusted Across Onitsha & Awka.'
    ];
    let phraseIdx = 0, charIdx = 0, deleting = false;
    const twEl = document.getElementById('tw-text');

    function typewrite() {
        const current = phrases[phraseIdx];
        if (!deleting) {
            twEl.textContent = current.slice(0, ++charIdx);
            if (charIdx === current.length) {
                deleting = true;
                setTimeout(typewrite, 2000);
                return;
            }
        } else {
            twEl.textContent = current.slice(0, --charIdx);
            if (charIdx === 0) {
                deleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
            }
        }
        setTimeout(typewrite, deleting ? 35 : 65);
    }
    typewrite();

    const headline = document.getElementById('hero-headline');
    if (headline) {
        const spans = headline.querySelectorAll('span');
        spans.forEach((span, i) => {
            span.style.transitionDelay = `${i * 0.12}s`;
        });
        headline.classList.add('word-reveal');
        setTimeout(() => headline.classList.add('visible'), 100);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = +el.dataset.target;
            const duration = 1600;
            const start = performance.now();
            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(ease * target) + (target > 10 ? '+' : target === 2 ? '' : '+');
                if (progress < 1) requestAnimationFrame(update);
                else el.textContent = target + (target === 2 ? '' : ' +');
            }
            requestAnimationFrame(update);
            counterObserver.unobserve(el);
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

    document.querySelector('a[href="#services"]')?.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    const form = document.getElementById('serviceRequestForm');
    const successDiv = document.getElementById('formSuccessMsg');
    const errorDiv = document.getElementById('formErrorMsg');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value.trim();
        const phoneNumber = document.getElementById('phoneNumber').value.trim();
        const applianceType = document.getElementById('applianceType').value;
        const location = document.getElementById('location').value;

        if (!fullName || !phoneNumber || !applianceType || !location) {
            alert('⚠️ Please fill in all required fields.');
            return;
        }
        if (phoneNumber.replace(/\D/g, '').length < 8) {
            alert('📞 Please enter a valid phone number.');
            return;
        }

        submitBtn.disabled = true;
        const original = submitBtn.innerHTML;
        submitBtn.innerHTML = '<svg class="spin w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> Sending...';

        successDiv.classList.add('hidden');
        errorDiv.classList.add('hidden');

        try {
            const res = await fetch('https://formspree.io/f/xwvzbdzn', {
                method: 'POST', body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });
            if (res.ok) {
                successDiv.classList.remove('hidden');
                setTimeout(() => { successDiv.classList.add('hidden'); }, 8000);
            } else throw new Error();
        } catch {
            errorDiv.classList.remove('hidden');
            setTimeout(() => errorDiv.classList.add('hidden'), 5000);
        } finally {
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = original;
                if (window.lucide) lucide.createIcons();
            }, 3000);
        }
    });
});