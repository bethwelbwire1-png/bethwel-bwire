
/* =========================================================
   BETHWEL BWIRE — SCROLL ANIMATIONS
   File: js/animations.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // Respect visitors who prefer reduced motion.
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        return;
    }

    // Select elements to animate.
    const animatedElements = document.querySelectorAll(
        ".content-card, .timeline-item, .section-heading"
    );

    // Stop if there is nothing to animate.
    if (!animatedElements.length) {
        return;
    }

    // Add the animation class.
    animatedElements.forEach((element) => {
        element.classList.add("reveal-on-scroll");
    });

    // Fallback for browsers without IntersectionObserver.
    if (!("IntersectionObserver" in window)) {
        animatedElements.forEach((element) => {
            element.classList.add("is-visible");
        });

        return;
    }

    // Observe elements as they enter the viewport.
    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    // Animate each element only once.
                    currentObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    animatedElements.forEach((element) => {
        observer.observe(element);
    });
});
