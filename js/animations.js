// Тінь шапки при скролі та анімація появи модулів (Scroll Reveal)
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

    const revealElements = document.querySelectorAll(".reveal");

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }
})();

