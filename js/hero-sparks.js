// Інтерактивна canvas-анімація «Іскри надії» у головному екрані (.hero)
(function () {
    const hero = document.getElementById("hero");
    const canvas = document.getElementById("heroCanvas");
    if (!hero || !canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let ripples = [];
    let animFrameId = null;
    let isVisible = true;
    let time = 0;

    const pointer = {
        x: 0,
        y: 0,
        active: false
    };

    const getPalette = () => {
        const isDark = document.body.classList.contains("dark-theme");
        return isDark
            ? {
                sparks: ["250, 204, 21", "253, 224, 71", "255, 255, 255"],
                lineRgb: "250, 204, 21",
                pointerLineRgb: "253, 224, 71",
                glowRgb: "250, 204, 21",
                lineAlpha: 0.24
            }
            : {
                sparks: ["250, 204, 21", "254, 240, 138", "147, 197, 253"],
                lineRgb: "254, 240, 138",
                pointerLineRgb: "250, 204, 21",
                glowRgb: "250, 204, 21",
                lineAlpha: 0.22
            };
    };

    const createParticle = (palette) => {
        const depth = 0.45 + Math.random() * 0.55;
        const speedBase = 0.18 + depth * 0.28;
        const angle = Math.random() * Math.PI * 2;
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            vx: Math.cos(angle) * speedBase,
            vy: Math.sin(angle) * speedBase - 0.06 * depth,
            baseVx: Math.cos(angle) * speedBase,
            baseVy: Math.sin(angle) * speedBase - 0.06 * depth,
            radius: 1.1 + depth * 2.1,
            depth,
            phase: Math.random() * Math.PI * 2,
            twinkleSpeed: 0.015 + Math.random() * 0.025,
            colorIndex: Math.floor(Math.random() * palette.sparks.length)
        };
    };

    const initParticles = () => {
        const palette = getPalette();
        const area = width * height;
        const count = Math.max(28, Math.min(76, Math.round(area / 12500)));
        particles = Array.from({ length: count }, () => createParticle(palette));
    };

    const resize = () => {
        const rect = hero.getBoundingClientRect();
        width = Math.max(1, Math.floor(rect.width));
        height = Math.max(1, Math.floor(rect.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        initParticles();
    };

    const draw = () => {
        if (!isVisible || document.hidden) {
            animFrameId = null;
            return;
        }

        time += 1;
        const palette = getPalette();
        const linkDist = width < 640 ? 95 : 130;
        const pointerRadius = 155;

        ctx.clearRect(0, 0, width, height);

        // М'яке світіння навколо курсора
        if (pointer.active) {
            const glow = ctx.createRadialGradient(
                pointer.x, pointer.y, 0,
                pointer.x, pointer.y, pointerRadius
            );
            glow.addColorStop(0, `rgba(${palette.glowRgb}, 0.16)`);
            glow.addColorStop(0.5, `rgba(${palette.glowRgb}, 0.05)`);
            glow.addColorStop(1, `rgba(${palette.glowRgb}, 0)`);
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(pointer.x, pointer.y, pointerRadius, 0, Math.PI * 2);
            ctx.fill();
        }

        // Оновлення та малювання світлових хвиль від кліку
        for (let r = ripples.length - 1; r >= 0; r -= 1) {
            const ripple = ripples[r];
            ripple.radius += 4.2;
            ripple.alpha *= 0.96;

            if (ripple.alpha < 0.015 || ripple.radius > ripple.maxRadius) {
                ripples.splice(r, 1);
                continue;
            }

            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${palette.glowRgb}, ${ripple.alpha.toFixed(3)})`;
            ctx.lineWidth = 1.6;
            ctx.stroke();
        }

        // Оновлення позицій частинок
        for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i];

            // Плавне повернення до природної швидкості
            p.vx += (p.baseVx - p.vx) * 0.025;
            p.vy += (p.baseVy - p.vy) * 0.025;

            // Вплив курсора (м'яке притягання)
            if (pointer.active) {
                const dx = pointer.x - p.x;
                const dy = pointer.y - p.y;
                const dist = Math.hypot(dx, dy);
                if (dist > 14 && dist < pointerRadius) {
                    const pull = ((pointerRadius - dist) / pointerRadius) * 0.035 * p.depth;
                    p.vx += (dx / dist) * pull;
                    p.vy += (dy / dist) * pull;
                }
            }

            // Вплив клік-хвилі (м'який поштовх)
            for (let r = 0; r < ripples.length; r += 1) {
                const ripple = ripples[r];
                const dx = p.x - ripple.x;
                const dy = p.y - ripple.y;
                const dist = Math.hypot(dx, dy);
                if (dist > 1 && Math.abs(dist - ripple.radius) < 22) {
                    const push = 0.22 * ripple.alpha;
                    p.vx += (dx / dist) * push;
                    p.vy += (dy / dist) * push;
                }
            }

            p.x += p.vx;
            p.y += p.vy;

            // Безшовний перехід через межі
            if (p.x < -12) p.x = width + 12;
            if (p.x > width + 12) p.x = -12;
            if (p.y < -12) p.y = height + 12;
            if (p.y > height + 12) p.y = -12;
        }

        // Лінії-зв'язки між іскрами
        ctx.lineWidth = 0.85;
        for (let i = 0; i < particles.length; i += 1) {
            const a = particles[i];
            for (let j = i + 1; j < particles.length; j += 1) {
                const b = particles[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.hypot(dx, dy);
                if (dist < linkDist) {
                    const alpha = (1 - dist / linkDist) * palette.lineAlpha * Math.min(a.depth, b.depth);
                    ctx.strokeStyle = `rgba(${palette.lineRgb}, ${alpha.toFixed(3)})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }

            // Золоті нитки до курсора
            if (pointer.active) {
                const dx = pointer.x - a.x;
                const dy = pointer.y - a.y;
                const dist = Math.hypot(dx, dy);
                if (dist < pointerRadius) {
                    const alpha = (1 - dist / pointerRadius) * 0.42;
                    ctx.strokeStyle = `rgba(${palette.pointerLineRgb}, ${alpha.toFixed(3)})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(pointer.x, pointer.y);
                    ctx.stroke();
                }
            }
        }

        // Малювання самих іскор з легким мерехтінням
        for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i];
            const twinkle = 0.55 + 0.45 * Math.sin(time * p.twinkleSpeed + p.phase);
            const alpha = (0.35 + 0.55 * p.depth) * twinkle;
            const rgb = palette.sparks[p.colorIndex];

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.18).toFixed(3)})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.fill();
        }

        animFrameId = window.requestAnimationFrame(draw);
    };

    const startAnimation = () => {
        if (!animFrameId && isVisible && !document.hidden) {
            animFrameId = window.requestAnimationFrame(draw);
        }
    };

    const stopAnimation = () => {
        if (animFrameId) {
            window.cancelAnimationFrame(animFrameId);
            animFrameId = null;
        }
    };

    hero.addEventListener("mousemove", (event) => {
        const rect = hero.getBoundingClientRect();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
        pointer.active = true;
    });

    hero.addEventListener("mouseleave", () => {
        pointer.active = false;
    });

    hero.addEventListener("click", (event) => {
        const rect = hero.getBoundingClientRect();
        ripples.push({
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
            radius: 6,
            maxRadius: 210,
            alpha: 0.55
        });
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    startAnimation();
                } else {
                    stopAnimation();
                }
            });
        }, { threshold: 0.05 });
        observer.observe(hero);
    }

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopAnimation();
        } else {
            startAnimation();
        }
    });

    window.addEventListener("resize", resize);
    resize();
    startAnimation();
})();
