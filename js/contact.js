
document.addEventListener("DOMContentLoaded", () => {
    const copyEmailButton = document.querySelector("[data-copy-email]");
    const emailAddress = "bethwelbwire1@gmail.com";

    if (!copyEmailButton) return;

    copyEmailButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(emailAddress);

            const originalText = copyEmailButton.textContent;
            copyEmailButton.textContent = "Email copied!";

            setTimeout(() => {
                copyEmailButton.textContent = originalText;
            }, 2000);
        } catch (error) {
            window.location.href = `mailto:${emailAddress}`;
        }
    });
});
