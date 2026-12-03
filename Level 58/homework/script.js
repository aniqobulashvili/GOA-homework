const menuButton = document.querySelector(".menu-button");
const sidebar = document.querySelector(".sidebar");
const copyButton = document.querySelector("#copyButton");
const wifiPassword = document.querySelector("#wifiPassword");
const printButton = document.querySelector("#printButton");
const calendarButton = document.querySelector("#calendarButton");

menuButton.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.querySelector("img").src = isOpen
        ? "assets/images/icon-close.svg"
        : "assets/images/icon-menu.svg";
});

copyButton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(wifiPassword.textContent);
        copyButton.textContent = "Copied";
    } catch {
        copyButton.textContent = "Retry";
    }
});

printButton.addEventListener("click", () => window.print());

calendarButton.addEventListener("click", () => {
    const calendar = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "BEGIN:VEVENT",
        "DTSTART:20260425T150000",
        "DTEND:20260429T110000",
        "SUMMARY:Stay at Maison Soleil",
        "LOCATION:12 Rue des Oliviers, Cassis",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([calendar], { type: "text/calendar" }));
    link.download = "maison-soleil-stay.ics";
    link.click();
    URL.revokeObjectURL(link.href);
});
