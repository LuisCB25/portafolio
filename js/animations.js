
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. ANIMACIONES AL HACER SCROLL
    // ==========================================

    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });


    // ==========================================
    // 2. PARTICULAS ESPACIALES
    // ==========================================

    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");

    let particles = [];
    let width = 0;
    let height = 0;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function resizeCanvas() {

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
    }

    function createParticles() {

        particles = [];

        const total = Math.min(
            Math.floor((width * height) / 9000),
            120
        );

        for (let i = 0; i < total; i++) {

            particles.push({

                x: Math.random() * width,
                y: Math.random() * height,

                radius: Math.random() * 1.5 + 0.4,

                speedX: (Math.random() - 0.5) * 0.25,
                speedY: (Math.random() - 0.5) * 0.25,

                opacity: Math.random() * 0.6 + 0.2

            });

        }
    }

    function drawParticles() {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(100, 190, 255, ${particle.opacity})`;

            ctx.fill();

            if (!reducedMotion) {

                particle.x += particle.speedX;
                particle.y += particle.speedY;

                if (particle.x < 0) particle.x = width;
                if (particle.x > width) particle.x = 0;

                if (particle.y < 0) particle.y = height;
                if (particle.y > height) particle.y = 0;

            }

        });

        if (!reducedMotion) {
            requestAnimationFrame(drawParticles);
        }
    }

    resizeCanvas();
    drawParticles();

    window.addEventListener("resize", resizeCanvas);

});
