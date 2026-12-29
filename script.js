
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // PAGE LOADER
    // =====================================

    const pageLoader = document.getElementById("pageLoader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            pageLoader?.classList.add("hidden");
        }, 700);
    });

    // Fallback in case the load event has already fired
    setTimeout(() => {
        pageLoader?.classList.add("hidden");
    }, 2500);


    // =====================================
    // CURRENT YEAR
    // =====================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // HEADER SCROLL EFFECT
    // =====================================

    const header = document.getElementById("siteHeader");

    function updateHeader() {
        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 40);
    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuButton = document.getElementById("menuButton");
    const mobileMenu = document.getElementById("mobileMenu");

    function closeMenu() {
        menuButton?.classList.remove("active");
        mobileMenu?.classList.remove("open");
        menuButton?.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    }

    if (menuButton && mobileMenu) {

        menuButton.addEventListener("click", () => {

            const isOpen = mobileMenu.classList.toggle("open");

            menuButton.classList.toggle("active", isOpen);
            menuButton.setAttribute("aria-expanded", String(isOpen));

            document.body.classList.toggle("menu-open", isOpen);
        });

        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 700) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }


    // =====================================
    // SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // SMOOTH SCROLL FOR INTERNAL LINKS
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // ACTIVE NAVIGATION LINK
    // =====================================

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".desktop-nav a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navLinks.forEach(link => {

                            const isActive =
                                link.getAttribute("href") === "#" + currentId;

                            link.classList.toggle("active", isActive);

                        });

                    }

                });

            },
            {
                threshold: 0.35
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    // =====================================
    // CUSTOM CURSOR
    // =====================================

    const cursorDot = document.getElementById("cursorDot");
    const cursorOutline = document.getElementById("cursorOutline");

    const desktopPointer =
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (cursorDot && cursorOutline && desktopPointer) {

        let mouseX = 0;
        let mouseY = 0;

        let outlineX = 0;
        let outlineY = 0;

        cursorDot.style.opacity = "1";
        cursorOutline.style.opacity = "1";

        document.addEventListener("mousemove", event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorDot.style.transform =
                `translate(${mouseX - 3}px, ${mouseY - 3}px)`;

        });

        function animateCursor() {

            outlineX += (mouseX - outlineX - 17) * 0.14;
            outlineY += (mouseY - outlineY - 17) * 0.14;

            cursorOutline.style.transform =
                `translate(${outlineX}px, ${outlineY}px)`;

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        document.querySelectorAll("a, button").forEach(element => {

            element.addEventListener("mouseenter", () => {

                cursorOutline.style.width = "48px";
                cursorOutline.style.height = "48px";
                cursorOutline.style.background =
                    "rgba(165, 138, 181, 0.08)";

            });

            element.addEventListener("mouseleave", () => {

                cursorOutline.style.width = "34px";
                cursorOutline.style.height = "34px";
                cursorOutline.style.background = "transparent";

            });

        });

    }


    // =====================================
    // PROJECT CARD HOVER EFFECT
    // =====================================

    const projectCards = document.querySelectorAll(".work-project");

    projectCards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.style.transition =
                "transform 0.4s ease, box-shadow 0.4s ease";

            card.style.transform = "translateY(-5px)";
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "translateY(0)";
        });

    });


    // =====================================
    // HERO ART INTERACTION
    // =====================================

    const heroArt = document.querySelector(".hero-art");

    if (heroArt && desktopPointer) {

        heroArt.addEventListener("mousemove", event => {

            const rect = heroArt.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            const core = heroArt.querySelector(".art-core");

            if (core) {
                core.style.transform =
                    `translate(${x * 12}px, ${y * 12}px)`;
            }

        });

        heroArt.addEventListener("mouseleave", () => {

            const core = heroArt.querySelector(".art-core");

            if (core) {
                core.style.transform = "translate(0, 0)";
            }

        });

    }


    // =====================================
    // BACK TO TOP
    // =====================================

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =====================================
    // REDUCED MOTION ACCESSIBILITY
    // =====================================

    const reducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }

});
