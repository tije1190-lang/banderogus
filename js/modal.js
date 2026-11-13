// Логіка модального вікна та форми реєстрації
(function () {
    const registrationButton = document.getElementById("registrationButton");
    const headerJoin = document.getElementById("headerJoin");
    const modal = document.getElementById("registrationModal");
    const closeButton = document.getElementById("closeButton");
    const registrationForm = document.getElementById("registrationForm");
    const success = document.getElementById("success");

    if (!modal || !registrationForm) return;

    function openRegistration(event) {
        event.preventDefault();
        modal.classList.add("show");
    }

    function closeRegistration() {
        modal.classList.remove("show");
    }

    if (registrationButton) {
        registrationButton.addEventListener("click", openRegistration);
    }

    if (headerJoin) {
        headerJoin.addEventListener("click", openRegistration);
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeRegistration);
    }

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeRegistration();
        }
    });

    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();
        registrationForm.style.display = "none";
        if (success) {
            success.style.display = "block";
        }
    });
})();

