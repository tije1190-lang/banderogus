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

    // Підтримка свайпів на мобільних пристроях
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
})();

