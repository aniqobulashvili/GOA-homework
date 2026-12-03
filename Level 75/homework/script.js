const shareButton = document.querySelector(".share-button");
const sharePanel = document.querySelector(".share-panel");

shareButton.addEventListener("click", () => {
    const isOpen = sharePanel.classList.toggle("open");
    shareButton.classList.toggle("active", isOpen);
    shareButton.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        sharePanel.classList.remove("open");
        shareButton.classList.remove("active");
        shareButton.setAttribute("aria-expanded", "false");
        shareButton.focus();
    }
});
