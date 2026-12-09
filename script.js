
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".site-header .menu");
    const header = document.querySelector(".site-header");

    if (!btn || !header) return;

    const abrirMenu = () => {
        header.classList.add("menu-open");
        btn.setAttribute("aria-expanded", "true");
        btn.setAttribute("aria-label", "Fechar menu");
    };

    const fecharMenu = () => {
        header.classList.remove("menu-open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Abrir menu");
    };

    const menuEstaAberto = () => {
        return header.classList.contains("menu-open");
    };

    // Estado inicial
    fecharMenu();

    // Abrir e fechar pelo botão
    btn.addEventListener("click", () => {
        if (menuEstaAberto()) {
            fecharMenu();
        } else {
            abrirMenu();
        }
    });

    // Fechar ao clicar em um link do menu
    header.querySelectorAll(".header-navigation a").forEach(link => {
        link.addEventListener("click", fecharMenu);
    });

    // Fechar ao clicar fora do cabeçalho
    document.addEventListener("click", event => {
        if (
            menuEstaAberto() &&
            !header.contains(event.target)
        ) {
            fecharMenu();
        }
    });

    // Fechar com a tecla Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && menuEstaAberto()) {
            fecharMenu();
            btn.focus();
        }
    });

    // Se a tela voltar ao tamanho desktop, fecha o menu mobile
    window.addEventListener("resize", () => {
        if (window.innerWidth > 1000) {
            fecharMenu();
        }
    });
});
