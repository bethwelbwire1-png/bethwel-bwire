
/* =========================================================
   BETHWEL BWIRE — NAVIGATION
   File: js/navigation.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const navigationLinks = document.querySelectorAll(
        '.primary-nav__link[href^="#"]'
    );

    const sections = document.querySelectorAll(
        "main section[id], .main-content section[id]"
    );

    if (!navigationLinks.length || !sections.length) {
        return;
    }

    // Highlight the navigation link for the current section.
    function updateActiveLink() {
        let currentSectionId = "";

        const scrollPosition = window.scrollY + 150;

        sections.forEach((section) => {
            if (scrollPosition >= section.offsetTop) {
                currentSectionId = section.id;
            }
        });

        navigationLinks.forEach((link) => {
            const targetId = link.getAttribute("href").substring(1);

            if (targetId === currentSectionId) {
                link.classList.add("active");
                link.setAttribute("aria-current", "location");
            } else {
                link.classList.remove("active");
                link.removeAttribute("aria-current");
            }
        });
    }

    // Smoothly navigate to a section when a menu link is clicked.
    navigationLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                // Update the URL hash without an abrupt jump.
                history.replaceState(null, "", `#${targetId}`);
            }
        });
    });

    // Update the active link when the visitor scrolls.
    window.addEventListener("scroll", updateActiveLink, {
        passive: true
    });

    // Set the correct active link when the page first loads.
    updateActiveLink();
});
