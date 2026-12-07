
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".site-header .menu");
    const header = document.querySelector(".site-header");

    if (!btn || !header) return;

    const fecharMenu = () => {
        header.classList.remove("menu-open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Abrir menu");
    };

    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Abrir menu");

    btn.addEventListener("click", () => {
        const aberto = header.classList.toggle("menu-open");

        btn.setAttribute("aria-expanded", String(aberto));
        btn.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );
    });

    header.querySelectorAll(".header-navigation a").forEach(link => {
        link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            fecharMenu();
        }
    });
});
