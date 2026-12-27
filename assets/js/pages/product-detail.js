
/* =========================================
   SHARED PRODUCT DETAIL PAGE JS
   Used by Cepquil 3mg and Cepquil SR 10
========================================= */

(function () {

  "use strict";


  function initProductDetailPage() {

    const page = document.querySelector(".page-product-detail");

    if (
      !page ||
      page.dataset.productDetailInitialized === "true"
    ) {
      return;
    }

    page.dataset.productDetailInitialized = "true";


    /* =====================================
       PRIORITISE PRIMARY PRODUCT IMAGE
    ===================================== */

    const primary = page.querySelector(
      ".product-detail-image > img"
    );

    if (primary) {

      primary.loading = "eager";

      primary.fetchPriority = "high";

      primary.decoding = "async";

    }


    /* =====================================
       WHATSAPP PRODUCT ENQUIRY
    ===================================== */

    page.querySelectorAll("[data-product-enquiry]").forEach(button => {

      button.addEventListener("click", function () {

        const productName =
          this.dataset.productName || "Our Products";


        // Read WhatsApp number from config.js
        const number = String(
          window.CEPHEUS_CONFIG?.whatsappNumber || ""
        ).replace(/\D/g, "");


        // Product-specific message
        const message = [

          "Hello Cepheus Lifesciences,",

          "",

          `I am interested in ${productName}.`,

          "",

          "Please share the product information and details.",

          "",

          "Thank you."

        ].join("\n");


        /* =================================
           EMAIL FALLBACK
        ================================= */

        if (number.length < 10) {

          const email =
            window.CEPHEUS_CONFIG?.contactEmail ||
            "director@cepheuslifesciences.com";

          window.location.href =
            `mailto:${email}?subject=${encodeURIComponent(
              "Product Enquiry - " + productName
            )}&body=${encodeURIComponent(message)}`;

          return;

        }


        /* =================================
           WHATSAPP URL
        ================================= */

        const encodedMessage =
          encodeURIComponent(message);

        const isMobile =
          /Android|iPhone|iPad|iPod|Windows Phone|Mobile/i
            .test(navigator.userAgent);


        if (isMobile) {

          // Mobile:
          // Open WhatsApp app if installed and supported.
          // Otherwise browser handles the universal link.

          window.location.href =
            `https://wa.me/${number}?text=${encodedMessage}`;

        } else {

          // Desktop:
          // Open WhatsApp Web in a new tab.

          window.open(
            `https://web.whatsapp.com/send?phone=${number}&text=${encodedMessage}`,
            "_blank",
            "noopener,noreferrer"
          );

        }

      });

    });

  }


  /* =========================================
     INITIALIZE PAGE
  ========================================= */

  document.addEventListener(
    "DOMContentLoaded",
    initProductDetailPage
  );

  document.addEventListener(
    "cepheus:ready",
    initProductDetailPage
  );

})();





document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll("[data-product-detail-slider]").forEach(function (slider) {

        const slides = Array.from(
            slider.querySelectorAll(".product-detail-slide")
        );

        const prevBtn = slider.querySelector(".detail-slider-prev");
        const nextBtn = slider.querySelector(".detail-slider-next");
        const dotsContainer = slider.querySelector(".detail-slider-dots");
        const counter = slider.querySelector(".detail-slider-counter");

        if (!slides.length) return;

        let currentIndex = 0;
        let autoSlide = null;

        // Create navigation dots
        if (dotsContainer) {
            dotsContainer.innerHTML = "";

            slides.forEach(function (_, index) {
                const dot = document.createElement("button");

                dot.type = "button";
                dot.setAttribute("aria-label", `Show product image ${index + 1}`);

                dot.addEventListener("click", function () {
                    showSlide(index);
                    restartAutoSlide();
                });

                dotsContainer.appendChild(dot);
            });
        }

        const dots = dotsContainer
            ? Array.from(dotsContainer.children)
            : [];

        function showSlide(index) {

            currentIndex = (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {
                slide.classList.toggle("is-active", i === currentIndex);
            });

            dots.forEach(function (dot, i) {
                dot.classList.toggle("is-active", i === currentIndex);
            });

            if (counter) {
                counter.textContent =
                    `${currentIndex + 1} / ${slides.length}`;
            }
        }

        function nextSlide() {
            showSlide(currentIndex + 1);
        }

        function previousSlide() {
            showSlide(currentIndex - 1);
        }

        // Start only one timer
        function startAutoSlide() {

            if (slides.length <= 1 || autoSlide !== null) return;

            autoSlide = setInterval(nextSlide, 6000);
        }

        // Stop and clear the timer
        function stopAutoSlide() {

            if (autoSlide !== null) {
                clearInterval(autoSlide);
                autoSlide = null;
            }
        }

        function restartAutoSlide() {
            stopAutoSlide();
            startAutoSlide();
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                nextSlide();
                restartAutoSlide();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                previousSlide();
                restartAutoSlide();
            });
        }

        // Pause while user interacts with the gallery
        slider.addEventListener("mouseenter", stopAutoSlide);
        slider.addEventListener("mouseleave", startAutoSlide);

        slider.addEventListener("focusin", stopAutoSlide);

        slider.addEventListener("focusout", function () {
            if (!slider.contains(document.activeElement)) {
                startAutoSlide();
            }
        });

        // Initial display
        showSlide(0);
        startAutoSlide();

    });

});