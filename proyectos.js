// Opens and closes the project details. Only one project is open at a time.
const toggles = document.querySelectorAll("[data-project-toggle]");

function setOpen(toggle, open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.firstChild.textContent = open ? "Leer menos" : "Leer más";
    document.getElementById(toggle.getAttribute("aria-controls")).hidden = !open;
}

toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
        const willOpen = toggle.getAttribute("aria-expanded") !== "true";
        toggles.forEach((other) => setOpen(other, other === toggle && willOpen));
    });
});
