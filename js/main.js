
document.addEventListener("DOMContentLoaded", () => {
    // Confirm that JavaScript is running.
    document.documentElement.classList.add("js-enabled");

    // Update the footer year if a year placeholder exists.
    const yearElement = document.querySelector("[data-current-year]");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Report images that fail to load.
    document.querySelectorAll("img").forEach((image) => {
        image.addEventListener("error", () => {
            console.warn("Image could not be loaded:", image.src);
        });
    });

    console.log("Portfolio website initialized successfully.");
});
