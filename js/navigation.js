// Тінь шапки при скролі та мобільне бургер-меню
(function () {
    const mainHeader = document.getElementById("mainHeader");
    if (mainHeader) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 30) {
                mainHeader.classList.add("scrolled");
            } else {
                mainHeader.classList.remove("scrolled");
            }
        });
    }

    const burgerBtn = document.getElementById("burgerBtn");
    const mainNav = document.getElementById("mainNav");

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("open");
            burgerBtn.classList.toggle("open", isOpen);
            burgerBtn.setAttribute("aria-expanded", String(isOpen));
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("open");
                burgerBtn.classList.remove("open");
                burgerBtn.setAttribute("aria-expanded", "false");
            });
        });
    }
})();

