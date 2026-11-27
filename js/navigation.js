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

    const themeToggle = document.getElementById("themeToggle");
    const applyTheme = (theme) => {
        const isDark = theme === "dark";
        document.body.classList.toggle("dark-theme", isDark);
        if (themeToggle) {
            themeToggle.textContent = isDark ? "☀️" : "🌙";
            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Увімкнути світлу тему" : "Увімкнути чорну тему"
            );
        }
    };

    const savedTheme = localStorage.getItem("theme");
    applyTheme(savedTheme === "dark" ? "dark" : "light");

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
            localStorage.setItem("theme", nextTheme);
            applyTheme(nextTheme);
        });
    }
})();

