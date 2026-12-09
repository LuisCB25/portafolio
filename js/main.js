
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MENU DE NAVEGACION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });
    });

    // =====================================
    // SECCION ACTIVA
    // =====================================

    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-links a");

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        threshold: 0.3
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // =====================================
    // LIGHTBOX DE CERTIFICADOS
    // =====================================

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");

    document.querySelectorAll(".certificate-card img").forEach(img => {

        img.style.cursor = "zoom-in";

        img.addEventListener("click", () => {
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
            lightbox.classList.add("open");
        });
    });

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightboxImage.src = "";
    }

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });

    // =====================================
    // FORMULARIO DE CONTACTO
    // =====================================

    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const message = [
            "Nuevo mensaje desde mi portafolio",
            `Nombre: ${formData.get("name")}`,
            `Correo: ${formData.get("email")}`,
            `Asunto: ${formData.get("subject")}`,
            "",
            "Mensaje:",
            formData.get("message")
        ].join("\n");

        const whatsappUrl =
            `https://wa.me/51998155435?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });

});
