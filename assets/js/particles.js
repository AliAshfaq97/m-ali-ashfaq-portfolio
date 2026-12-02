(() => {
    const canvas = document.getElementById('particles');
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: null, y: null };
    let particles = [];
    let running = false;

    function resize() {
        const ratio = Math.min(devicePixelRatio || 1, 2);
        canvas.width = Math.round(innerWidth * ratio);
        canvas.height = Math.round(innerHeight * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        particles = Array.from({ length: Math.min(100, Math.floor(innerWidth * innerHeight / 13000)) }, () => ({
            x: Math.random() * innerWidth,
            y: Math.random() * innerHeight,
            size: Math.random() * 1.5 + 0.8,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4
        }));
        start();
    }

    function draw() {
        ctx.clearRect(0, 0, innerWidth, innerHeight);

        if (mouse.x !== null) {
            const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 150);
            glow.addColorStop(0, 'rgba(168, 85, 247, 0.18)');
            glow.addColorStop(1, 'rgba(168, 85, 247, 0)');
            ctx.fillStyle = glow;
            ctx.fillRect(mouse.x - 150, mouse.y - 150, 300, 300);
        }

        particles.forEach((particle, index) => {
            if (!reducedMotion) {
                particle.x += particle.vx;
                particle.y += particle.vy;
                if (particle.x < 0 || particle.x > innerWidth) particle.vx *= -1;
                if (particle.y < 0 || particle.y > innerHeight) particle.vy *= -1;
                if (mouse.x !== null) {
                    const dx = mouse.x - particle.x;
                    const dy = mouse.y - particle.y;
                    if (dx * dx + dy * dy < 180 * 180) {
                        particle.x += dx * 0.002;
                        particle.y += dy * 0.002;
                    }
                }
            }

            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = index % 4 === 0 ? '#a855f7' : '#38bdf8';
            ctx.shadowColor = ctx.fillStyle;
            ctx.shadowBlur = 12;
            ctx.fill();
            ctx.shadowBlur = 0;

            for (let next = index + 1; next < particles.length; next++) {
                const dx = particle.x - particles[next].x;
                const dy = particle.y - particles[next].y;
                const distance = Math.hypot(dx, dy);
                if (distance >= 140) continue;
                ctx.beginPath();
                ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - distance / 140) * 0.35})`;
                ctx.lineWidth = 0.7;
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(particles[next].x, particles[next].y);
                ctx.stroke();
            }
        });
    }

    function frame() {
        if (document.hidden) {
            running = false;
            return;
        }
        draw();
        if (reducedMotion) running = false;
        else requestAnimationFrame(frame);
    }

    function start() {
        if (running) return;
        running = true;
        requestAnimationFrame(frame);
    }

    addEventListener('resize', resize);
    addEventListener('pointermove', event => { mouse.x = event.clientX; mouse.y = event.clientY; });
    document.addEventListener('pointerleave', () => { mouse.x = null; mouse.y = null; });
    document.addEventListener('visibilitychange', start);
    resize();
})();
