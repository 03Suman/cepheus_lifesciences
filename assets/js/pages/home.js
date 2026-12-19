/* Homepage performance and map/QR enhancements */
document.addEventListener("cepheus:ready", () => {
  const heroImage = document.querySelector(".hero-art img");
  if (heroImage) {
    heroImage.loading = "eager";
    heroImage.fetchPriority = "high";
    heroImage.decoding = "async";
  }

  document.querySelectorAll(".visual-panel img, .qr-image-link img").forEach(img => {
    img.loading = "lazy";
    img.decoding = "async";
  });

  document.querySelectorAll(".location-map-wrap iframe").forEach(map => {
    map.loading = "lazy";
    map.title = map.title || "Cepheus Lifesciences company location map";
  });
});



/* =========================================
   HOMEPAGE PRODUCT IMAGE SLIDER
========================================= */

(function () {

    function initHomeSlider() {

        document.querySelectorAll("[data-home-slider]").forEach(slider => {

            if (slider.dataset.initialized === "true") return;

            const slides = [...slider.querySelectorAll(".home-slide")];
            const prevBtn = slider.querySelector("[data-slider-prev]");
            const nextBtn = slider.querySelector("[data-slider-next]");
            const dots = [...slider.querySelectorAll("[data-slider-dots] button")];
            const counter = slider.querySelector("[data-slider-counter]");

            if (!slides.length) return;

            slider.dataset.initialized = "true";

            let currentIndex = 0;
            let autoSlide = null;
            let touchStartX = 0;

            const totalSlides = slides.length;

            function showSlide(index) {

                currentIndex = (index + totalSlides) % totalSlides;

                slides.forEach((slide, i) => {
                    const active = i === currentIndex;

                    slide.classList.toggle("active", active);
                    slide.setAttribute("aria-hidden", String(!active));
                });

                dots.forEach((dot, i) => {
                    const active = i === currentIndex;

                    dot.classList.toggle("active", active);
                    dot.setAttribute("aria-current", active ? "true" : "false");
                });

                if (counter) {
                    counter.textContent =
                        `${String(currentIndex + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;
                }

            }

            function nextSlide() {
                showSlide(currentIndex + 1);
            }

            function previousSlide() {
                showSlide(currentIndex - 1);
            }

            function stopAutoSlide() {
                if (autoSlide) {
                    clearInterval(autoSlide);
                    autoSlide = null;
                }
            }

            function startAutoSlide() {

                stopAutoSlide();

                if (totalSlides < 2) return;

                autoSlide = setInterval(() => {
                    if (!document.hidden) {
                        nextSlide();
                    }
                }, 4500);
            }

            function restartAutoSlide() {
                stopAutoSlide();
                startAutoSlide();
            }

            // Previous and next buttons

            prevBtn?.addEventListener("click", () => {
                previousSlide();
                restartAutoSlide();
            });

            nextBtn?.addEventListener("click", () => {
                nextSlide();
                restartAutoSlide();
            });

            // Dot navigation

            dots.forEach((dot, index) => {
                dot.addEventListener("click", () => {
                    showSlide(index);
                    restartAutoSlide();
                });
            });

            // Pause while hovering

            slider.addEventListener("mouseenter", stopAutoSlide);
            slider.addEventListener("mouseleave", startAutoSlide);

            // Touch swipe support

            slider.addEventListener("touchstart", event => {
                touchStartX = event.changedTouches[0].clientX;
                stopAutoSlide();
            }, { passive: true });

            slider.addEventListener("touchend", event => {

                const touchEndX = event.changedTouches[0].clientX;
                const difference = touchStartX - touchEndX;

                if (Math.abs(difference) > 45) {
                    if (difference > 0) {
                        nextSlide();
                    } else {
                        previousSlide();
                    }
                }

                startAutoSlide();

            }, { passive: true });

            // Keyboard navigation

            slider.addEventListener("keydown", event => {

                if (event.key === "ArrowRight") {
                    nextSlide();
                    restartAutoSlide();
                }

                if (event.key === "ArrowLeft") {
                    previousSlide();
                    restartAutoSlide();
                }

            });

            // Initial setup

            showSlide(0);
            startAutoSlide();

        });

    }

    document.addEventListener("DOMContentLoaded", initHomeSlider);
    document.addEventListener("cepheus:ready", initHomeSlider);

})();


