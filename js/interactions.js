
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. REVELACION DE FOTOGRAFIA SPIDER-MAN
    // ==========================================

    const revealPhoto = document.getElementById("revealPhoto");
    const spiderPhoto = document.querySelector(".spider-photo");

    if (revealPhoto && spiderPhoto) {

        function revealAt(x, y) {

            const rect = revealPhoto.getBoundingClientRect();

            const mouseX = x - rect.left;
            const mouseY = y - rect.top;

            const radius = Math.min(140 / 3, rect.width * 0.15);

            spiderPhoto.style.clipPath =
                `circle(${radius}px at ${mouseX}px ${mouseY}px)`;
        }

        revealPhoto.addEventListener("mousemove", event => {
            revealAt(event.clientX, event.clientY);
        });

        revealPhoto.addEventListener("mouseleave", () => {
            spiderPhoto.style.clipPath = "circle(0px at 50% 50%)";
        });

        // Alternativa táctil para móviles
        revealPhoto.addEventListener("touchstart", event => {
            const touch = event.touches[0];
            revealAt(touch.clientX, touch.clientY);
        }, { passive: true });

        revealPhoto.addEventListener("touchmove", event => {
            const touch = event.touches[0];
            revealAt(touch.clientX, touch.clientY);
        }, { passive: true });

        revealPhoto.addEventListener("touchend", () => {
            spiderPhoto.style.clipPath = "circle(0px at 50% 50%)";
        });
    }


    // ==========================================
    // 2. FOTOCHECK CON MOVIMIENTO 3D
    // ==========================================

    const badge = document.querySelector(".tilt-card");

    if (badge) {
        const lanyardPaths = badge.parentElement.querySelectorAll(".lanyard-path");
        const maxDrag = 120;
        let dragStartX = 0;
        let dragStartOffset = 0;
        let dragOffset = 0;
        let isDragging = false;
        let returnAnimation = 0;

        function createCoilPath(offset) {
            const halfWaves = 6;
            const amplitude = Math.max(1.5, 10 - Math.abs(offset) * 0.07);
            const startY = 8;
            const endY = 62;
            let path = `M 145 ${startY}`;

            for (let index = 0; index < halfWaves; index += 1) {
                const startProgress = index / halfWaves;
                const endProgress = (index + 1) / halfWaves;
                const startX = 145 + offset * startProgress;
                const endX = 145 + offset * endProgress;
                const startSegmentY = startY + (endY - startY) * startProgress;
                const endSegmentY = startY + (endY - startY) * endProgress;
                const direction = index % 2 === 0 ? 1 : -1;
                const wave = direction * amplitude * 1.33;
                const deltaX = endX - startX;
                const deltaY = endSegmentY - startSegmentY;

                path += ` C ${startX + deltaX / 3 + wave} ${startSegmentY + deltaY / 3},`;
                path += ` ${startX + (deltaX * 2) / 3 + wave} ${startSegmentY + (deltaY * 2) / 3},`;
                path += ` ${endX} ${endSegmentY}`;
            }

            return path;
        }

        function updateBadge(offset, rotateX = 0, rotateY = 0, scale = 1) {
            dragOffset = offset;
            badge.style.transform =
                `translateX(${offset}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;

            const path = createCoilPath(offset);
            lanyardPaths.forEach(lanyardPath => lanyardPath.setAttribute("d", path));
        }

        function releaseBadge() {
            if (!isDragging) {
                return;
            }

            isDragging = false;
            badge.classList.remove("is-dragging");

            const startOffset = dragOffset;
            const startTime = performance.now();
            const duration = 420;

            cancelAnimationFrame(returnAnimation);

            function animateReturn(now) {
                const progress = Math.min((now - startTime) / duration, 1);
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                const offset = startOffset * (1 - easedProgress);

                updateBadge(offset);

                if (progress < 1) {
                    returnAnimation = requestAnimationFrame(animateReturn);
                } else {
                    badge.style.transform = "";
                    returnAnimation = 0;
                }
            }

            returnAnimation = requestAnimationFrame(animateReturn);
        }

        updateBadge(0);

        badge.addEventListener("pointerdown", event => {
            if (event.pointerType === "mouse" && event.button !== 0) {
                return;
            }

            cancelAnimationFrame(returnAnimation);
            returnAnimation = 0;
            isDragging = true;
            dragStartX = event.clientX;
            dragStartOffset = dragOffset;
            badge.classList.add("is-dragging");
            badge.setPointerCapture(event.pointerId);
            event.preventDefault();
        });

        badge.addEventListener("pointermove", event => {
            if (isDragging) {
                const offset = Math.max(
                    -maxDrag,
                    Math.min(maxDrag, dragStartOffset + event.clientX - dragStartX)
                );
                updateBadge(offset, 0, Math.max(-12, Math.min(12, offset / 10)), 1.03);
                return;
            }

            if (event.pointerType !== "mouse") {
                return;
            }

            const rect = badge.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = ((x - centerX) / centerX) * 10;
            const rotateX = ((centerY - y) / centerY) * 10;

            updateBadge(dragOffset, rotateX, rotateY, 1.03);

        });

        badge.addEventListener("pointerup", releaseBadge);
        badge.addEventListener("pointercancel", releaseBadge);
        badge.addEventListener("lostpointercapture", releaseBadge);

        badge.addEventListener("pointerleave", event => {
            if (!isDragging && event.pointerType === "mouse") {
                updateBadge(dragOffset);
            }
        });
    }


    // ==========================================
    // 3. FILTROS TECH STACK
    // ==========================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const techCards = document.querySelectorAll(".tech-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const filter = button.dataset.filter;

            // Cambiar boton activo
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            // Filtrar tecnologias
            techCards.forEach(card => {

                const category = card.dataset.category;

                const visible =
                    filter === "all" || category === filter;

                card.classList.toggle("hidden", !visible);

            });

        });

    });

});
