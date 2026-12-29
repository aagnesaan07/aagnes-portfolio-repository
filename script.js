
document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("pageLoader");
    const header = document.getElementById("siteHeader");
    const menuButton = document.getElementById("menuButton");
    const mobileMenu = document.getElementById("mobileMenu");
    const cursorDot = document.getElementById("cursorDot");
    const cursorOutline = document.getElementById("cursorOutline");

    // PAGE LOADER
    const hideLoader = () => {
        if (loader) {
            loader.classList.add("loaded");
        }
    };

    window.addEventListener("load", hideLoader);
    setTimeout(hideLoader, 2500);

    // CURRENT YEAR
    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // HEADER SCROLL EFFECT
    const updateHeader = () => {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 35);
        }
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    // MOBILE NAVIGATION
    const closeMenu = () => {
        mobileMenu?.classList.remove("open");
        menuButton?.classList.remove("open");

        menuButton?.setAttribute("aria-expanded", "false");
        menuButton?.setAttribute("aria-label", "Open navigation");

        document.body.classList.remove("menu-open");
    };

    menuButton?.addEventListener("click", () => {

        const isOpen = mobileMenu?.classList.toggle("open");

        menuButton.classList.toggle("open", Boolean(isOpen));

        menuButton.setAttribute(
            "aria-expanded",
            String(Boolean(isOpen))
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        document.body.classList.toggle("menu-open", Boolean(isOpen));
    });

    mobileMenu?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // SCROLL REVEAL
    const revealItems = document.querySelectorAll(".reveal");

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

        revealItems.forEach(item => {
            revealObserver.observe(item);
        });

    } else {

        revealItems.forEach(item => {
            item.classList.add("visible");
        });
    }

    // ACTIVE NAVIGATION
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".desktop-nav a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    navLinks.forEach(link => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            `#${entry.target.id}`
                        );

                    });

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    // SMOOTH NAVIGATION
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

    // CUSTOM CURSOR
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (finePointer && cursorDot && cursorOutline) {

        document.body.classList.add("custom-cursor");

        let mouseX = 0;
        let mouseY = 0;

        let outlineX = 0;
        let outlineY = 0;

        window.addEventListener("mousemove", event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;

        }, {
            passive: true
        });

        const animateCursor = () => {

            outlineX += (mouseX - outlineX) * 0.16;
            outlineY += (mouseY - outlineY) * 0.16;

            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;

            requestAnimationFrame(animateCursor);
        };

        requestAnimationFrame(animateCursor);

        document.querySelectorAll("a, button").forEach(element => {

            element.addEventListener("mouseenter", () => {
                cursorOutline.classList.add("hovering");
            });

            element.addEventListener("mouseleave", () => {
                cursorOutline.classList.remove("hovering");
            });

        });
    }

});
