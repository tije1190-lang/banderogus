// Слайдер для секції «Життя компанії»
(function () {
    const track = document.getElementById("sliderTrack");
    const prevBtn = document.getElementById("sliderPrev");
    const nextBtn = document.getElementById("sliderNext");
    const dotsContainer = document.getElementById("sliderDots");
    const counter = document.getElementById("sliderCounter");
    const slider = document.getElementById("companySlider");

    if (!track || !prevBtn || !nextBtn || !dotsContainer || !slider) return;

    const slides = Array.from(track.children);
    if (slides.length === 0) return;

    let currentIndex = 0;
    let lastMaxIndex = -1;

    function getSlidesPerView() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 992) return 2;
        return 3;
    }

    function getMaxIndex() {
        return Math.max(0, slides.length - getSlidesPerView());
    }

    function renderDots(maxIndex) {
        if (maxIndex === lastMaxIndex) return;
        lastMaxIndex = maxIndex;
        dotsContainer.innerHTML = "";

        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "slider-dot";
            dot.setAttribute("aria-label", `Слайд ${i + 1}`);
            dot.addEventListener("click", () => goTo(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateSlider() {
        const perView = getSlidesPerView();
        const maxIndex = getMaxIndex();
        renderDots(maxIndex);

        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }

        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        const step = slides[0].getBoundingClientRect().width + gap;
        track.style.transform = `translateX(-${currentIndex * step}px)`;

        const dots = dotsContainer.querySelectorAll(".slider-dot");
        dots.forEach((dot, idx) => {
            dot.classList.toggle("active", idx === currentIndex);
        });

        if (counter) {
            if (perView === 1) {
                counter.textContent = `${currentIndex + 1} / ${slides.length}`;
            } else {
                const end = Math.min(slides.length, currentIndex + perView);
                counter.textContent = `${currentIndex + 1}–${end} / ${slides.length}`;
            }
        }
    }

    function goTo(index) {
        const maxIndex = getMaxIndex();
        if (index < 0) {
            currentIndex = maxIndex;
        } else if (index > maxIndex) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        updateSlider();
    }

    prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
    nextBtn.addEventListener("click", () => goTo(currentIndex + 1));

    let touchStartX = 0;
    slider.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    slider.addEventListener("touchend", (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
            goTo(diff > 0 ? currentIndex + 1 : currentIndex - 1);
        }
    }, { passive: true });

    window.addEventListener("resize", updateSlider);
    updateSlider();

    // Модальне вікно перегляду фото з деталями
    const photoModal = document.getElementById("photoModal");
    const photoModalClose = document.getElementById("photoModalClose");
    const photoModalPrev = document.getElementById("photoModalPrev");
    const photoModalNext = document.getElementById("photoModalNext");
    const photoModalImg = document.getElementById("photoModalImg");
    const photoModalTitle = document.getElementById("photoModalTitle");
    const photoModalSubtitle = document.getElementById("photoModalSubtitle");
    const photoModalDescription = document.getElementById("photoModalDescription");
    const photoModalCounter = document.getElementById("photoModalCounter");

    if (!photoModal || !photoModalImg) return;

    let activeModalItems = [];
    let activeModalIndex = 0;

    function renderPhotoModal(index) {
        if (activeModalItems.length === 0) return;
        activeModalIndex = (index + activeModalItems.length) % activeModalItems.length;
        const item = activeModalItems[activeModalIndex];

        photoModalImg.src = item.src;
        photoModalImg.alt = item.alt;

        if (photoModalTitle) {
            photoModalTitle.textContent = item.title;
        }
        if (photoModalSubtitle) {
            photoModalSubtitle.textContent = item.subtitle;
        }
        if (photoModalDescription) {
            photoModalDescription.textContent = item.description;
        }
        if (photoModalCounter) {
            photoModalCounter.textContent = `${activeModalIndex + 1} / ${activeModalItems.length}`;
        }
    }

    function openPhotoModal(items, index) {
        activeModalItems = items;
        renderPhotoModal(index);
        photoModal.classList.add("show");
        photoModal.setAttribute("aria-hidden", "false");
    }

    function closePhotoModal() {
        photoModal.classList.remove("show");
        photoModal.setAttribute("aria-hidden", "true");
    }

    function bindPhotoTriggers(triggers, buildItems) {
        const items = buildItems();
        triggers.forEach((trigger, idx) => {
            trigger.addEventListener("click", () => openPhotoModal(items, idx));
            trigger.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openPhotoModal(items, idx);
                }
            });
        });
    }

    const slidePhotoTriggers = slides
        .map((slide) => slide.querySelector(".slide-photo"))
        .filter(Boolean);

    bindPhotoTriggers(slidePhotoTriggers, () =>
        slides.map((slide) => {
            const img = slide.querySelector(".slide-photo img");
            const caption = slide.querySelector(".slide-caption");
            return {
                src: img ? img.getAttribute("src") || "" : "",
                alt: img ? img.getAttribute("alt") || "" : "",
                title: caption ? caption.textContent.trim() : "",
                subtitle: slide.dataset.subtitle || "",
                description: slide.dataset.description || "Деталі події курсів «Ген Надії»."
            };
        })
    );

    const teamCards = Array.from(document.querySelectorAll("#team .person-card"));
    const teamPhotoTriggers = teamCards
        .map((card) => card.querySelector(".person-photo"))
        .filter(Boolean);

    bindPhotoTriggers(teamPhotoTriggers, () =>
        teamCards.map((card) => {
            const img = card.querySelector(".person-photo img");
            const name = card.querySelector("h3");
            const role = card.querySelector(".person-role");
            const bio = card.querySelector(".person-bio");
            return {
                src: img ? img.getAttribute("src") || "" : "",
                alt: img ? img.getAttribute("alt") || "" : "",
                title: name ? name.textContent.trim() : "",
                subtitle: role ? role.textContent.trim() : "",
                description: card.dataset.description || (bio ? bio.textContent.trim() : "")
            };
        })
    );

    if (photoModalClose) {
        photoModalClose.addEventListener("click", closePhotoModal);
    }
    if (photoModalPrev) {
        photoModalPrev.addEventListener("click", () => renderPhotoModal(activeModalIndex - 1));
    }
    if (photoModalNext) {
        photoModalNext.addEventListener("click", () => renderPhotoModal(activeModalIndex + 1));
    }

    photoModal.addEventListener("click", (e) => {
        if (e.target === photoModal) {
            closePhotoModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (!photoModal.classList.contains("show")) return;
        if (e.key === "Escape") closePhotoModal();
        if (e.key === "ArrowLeft") renderPhotoModal(activeModalIndex - 1);
        if (e.key === "ArrowRight") renderPhotoModal(activeModalIndex + 1);
    });
})();

