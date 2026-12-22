
/* =====================================
   PVS SUBRAMANYAM — PORTFOLIO
   JavaScript Functionality
===================================== */


/* Theme Toggle */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const root = document.documentElement;


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");

const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;


// Apply initial theme

function applyTheme(theme) {

    root.setAttribute("data-theme", theme);

    localStorage.setItem("portfolio-theme", theme);

    if (theme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.textContent = "◐";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Set initial theme

applyTheme(
    savedTheme || (prefersDark ? "dark" : "light")
);


// Theme toggle event

themeToggle.addEventListener("click", () => {

    const currentTheme = root.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

});


/* Scroll Reveal Animation */

const revealElements = document.querySelectorAll(".reveal");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if ("IntersectionObserver" in window && !reduceMotion) {

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );


    revealElements.forEach((element) => {

        observer.observe(element);

    });

} else {

    // Show all sections if animations are unsupported
    // or reduced motion is enabled.

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}


/* Smooth Navigation */

const navigationLinks = document.querySelectorAll(
    '.nav-links a, .nav-logo, .footer-logo, .back-top'
);


navigationLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: reduceMotion ? "auto" : "smooth",
                block: "start"
            });

        }

    });

});


/* Update Copyright / Footer Year */

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `DESIGNED & BUILT BY PVS SUBRAMANYAM · ${new Date().getFullYear()}`;

}
