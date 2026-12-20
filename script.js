const themeButton = document.getElementById("themeButton");
const detailsButtons = document.querySelectorAll(".details-button");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeButton.textContent = "Tema: escuro";
    themeButton.setAttribute("aria-label", "Ativar tema claro");
}

themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    themeButton.textContent = isDark ? "Tema: escuro" : "Tema: claro";
    themeButton.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

detailsButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".course-card");
        const details = card.querySelector(".course-details");
        const isOpen = button.getAttribute("aria-expanded") === "true";

        details.hidden = isOpen;
        button.setAttribute("aria-expanded", String(!isOpen));
        button.textContent = isOpen ? "Ver detalhes" : "Ocultar detalhes";
    });
});
