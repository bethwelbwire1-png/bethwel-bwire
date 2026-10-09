// Keep the page navigation in sync with the section currently on screen.
(() => {
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = (() => {
        try {
            return localStorage.getItem('profile-theme');
        } catch {
            return null;
        }
    })();

    function applyTheme(isDark) {
        document.body.classList.toggle('dark-theme', isDark);
        if (themeToggle) {
            themeToggle.setAttribute('aria-checked', String(isDark));
            themeToggle.querySelector('.toggle-label').textContent = isDark ? 'Dark theme on' : 'Dark theme off';
        }
    }

    applyTheme(savedTheme === 'dark');

    document.getElementById('print-profile')?.addEventListener('click', () => window.print());

    // Use the portrait as a soft page backdrop after it has loaded successfully.
    const backgroundPortrait = new Image();
    backgroundPortrait.onload = () => {
        document.body.classList.add('blurred-background', 'background-ready');
    };
    backgroundPortrait.onerror = () => {
        document.body.classList.remove('blurred-background', 'background-ready');
    };
    backgroundPortrait.src = 'image/profile.png';

    themeToggle?.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark-theme');
        applyTheme(isDark);
        try {
            localStorage.setItem('profile-theme', isDark ? 'dark' : 'light');
        } catch {
            // The theme still works for this visit if browser storage is unavailable.
        }
    });

    // Open the portrait in a native, keyboard-accessible dialog.
    const portraitTrigger = document.querySelector('.portrait-trigger');
    const portraitDialog = document.getElementById('portrait-dialog');
    const portraitClose = portraitDialog?.querySelector('.portrait-dialog__close');

    portraitTrigger?.addEventListener('click', () => {
        if (portraitDialog?.showModal) portraitDialog.showModal();
    });

    portraitClose?.addEventListener('click', () => portraitDialog.close());

    portraitDialog?.addEventListener('click', (event) => {
        // A click on the shaded area outside the dialog closes it.
        if (event.target === portraitDialog) portraitDialog.close();
    });

    // Add optional responsibility toggles while keeping all content visible by default.
    document.querySelectorAll('#experience article').forEach((article, index) => {
        const responsibilities = article.querySelector(':scope > ul, :scope > ol');
        if (!responsibilities) return;

        if (!responsibilities.id) responsibilities.id = `experience-details-${index + 1}`;

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'responsibilities-toggle';
        toggle.setAttribute('aria-controls', responsibilities.id);
        toggle.setAttribute('aria-expanded', 'true');
        toggle.textContent = 'Hide responsibilities';
        responsibilities.insertAdjacentElement('beforebegin', toggle);

        toggle.addEventListener('click', () => {
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!isExpanded));
            responsibilities.hidden = isExpanded;
            toggle.textContent = isExpanded ? 'Show responsibilities' : 'Hide responsibilities';
        });
    });

    const links = [...document.querySelectorAll('header nav a[href^="#"]')];
    const sections = links
        .map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))))
        .filter(Boolean);

    if (!links.length || !sections.length) return;

    const linkBySection = new Map(
        links
            .map((link) => [document.getElementById(decodeURIComponent(link.hash.slice(1))), link])
            .filter(([section]) => section)
    );

    function setCurrentSection(section) {
        links.forEach((link) => link.removeAttribute('aria-current'));
        const currentLink = linkBySection.get(section);
        if (currentLink) currentLink.setAttribute('aria-current', 'location');
    }

    // Mark the linked section when a visitor follows a navigation link.
    links.forEach((link) => {
        link.addEventListener('click', () => {
            const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
            if (section) setCurrentSection(section);
        });
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            const visibleSections = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

            if (visibleSections.length) setCurrentSection(visibleSections[0].target);
        }, {
            rootMargin: '-20% 0px -65% 0px',
            threshold: [0, 0.25, 0.5, 0.75, 1]
        });

        // Observe unique section elements in case the HTML contains repeated IDs.
        [...new Set(sections)].forEach((section) => observer.observe(section));
    }
})();
