
/* =========================================
   CEPHEUS LIFESCIENCES - PRODUCT PAGE
========================================= */

function initProductsPage() {

    const page = document.querySelector(".page-products");

    if (!page || page.dataset.productsInitialized === "true") {
        return;
    }

    page.dataset.productsInitialized = "true";


    /* =====================================
       IMAGE OPTIMIZATION
    ===================================== */

    page.querySelectorAll(".production-product-grid img").forEach(img => {
        img.loading = "lazy";
        img.decoding = "async";
    });


    /* =====================================
       PRODUCT IMAGE SLIDER
    ===================================== */

    page.querySelectorAll("[data-product-slider]").forEach(slider => {

        const slides = Array.from(
            slider.querySelectorAll(".product-slide")
        );

        const dots = Array.from(
            slider.querySelectorAll("[data-slide-to]")
        );

        const previousButton = slider.querySelector("[data-slider-prev]");
        const nextButton = slider.querySelector("[data-slider-next]");
        const counter = slider.querySelector(".product-image-counter");

        if (!slides.length) return;

        let currentIndex = 0;
        let pointerStartX = 0;
        let pointerEndX = 0;

        function showSlide(index) {

            currentIndex = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {
                slide.classList.toggle(
                    "is-active",
                    i === currentIndex
                );
            });

            dots.forEach((dot, i) => {

                const isActive = i === currentIndex;

                dot.classList.toggle("is-active", isActive);

                dot.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

            if (counter) {
                counter.textContent =
                    `${String(currentIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
            }
        }

        previousButton?.addEventListener("click", () => {
            showSlide(currentIndex - 1);
        });

        nextButton?.addEventListener("click", () => {
            showSlide(currentIndex + 1);
        });

        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                showSlide(index);
            });
        });


        /* Mobile swipe support */

        slider.addEventListener("pointerdown", event => {
            pointerStartX = event.clientX;
            pointerEndX = event.clientX;
        });

        slider.addEventListener("pointerup", event => {

            pointerEndX = event.clientX;

            const difference = pointerEndX - pointerStartX;

            if (Math.abs(difference) < 45) return;

            if (difference < 0) {
                showSlide(currentIndex + 1);
            } else {
                showSlide(currentIndex - 1);
            }
        });

        showSlide(0);
    });

    

    
    /* =========================================
      WHATSAPP PRODUCT ENQUIRY
    ========================================= */

    page.querySelectorAll("[data-product-enquiry]").forEach(button => {

        button.addEventListener("click", function () {

            const productName =
                this.dataset.productName || "Our Products";

            // Get WhatsApp number from config
            const number = String(
                window.CEPHEUS_CONFIG?.whatsappNumber || ""
            ).replace(/\D/g, "");

            if (number.length < 10) {
                alert("WhatsApp number is not configured.");
                return;
            }

            // Prepare product enquiry message
            const message = [
                "Hello Cepheus Lifesciences,",
                "",
                `I am interested in ${productName}.`,
                "",
                "Please share the product information and details.",
                "",
                "Thank you."
            ].join("\n");

            const encodedMessage = encodeURIComponent(message);

            // WhatsApp universal link
            const whatsappUrl =
                `https://wa.me/${number}?text=${encodedMessage}`;

            // Detect mobile device
            const isMobile =
                /Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(
                    navigator.userAgent
                );

            if (isMobile) {

                // MOBILE: Open WhatsApp app if installed.
                // Otherwise, browser will handle the link.
                window.location.href = whatsappUrl;

            } else {

                // DESKTOP: Open WhatsApp Web directly.
                const desktopUrl =
                    `https://web.whatsapp.com/send?phone=${number}&text=${encodedMessage}`;

                window.open(
                    desktopUrl,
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
    initProductsPage
);

document.addEventListener(
    "cepheus:ready",
    initProductsPage
);
