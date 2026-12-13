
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
