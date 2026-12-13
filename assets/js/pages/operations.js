
/* ==========================================
   OPERATIONS PAGE JAVASCRIPT
========================================== */

(function () {
    "use strict";

    function initializeOperationsPage() {

        const page = document.querySelector(".page-operations");

        if (!page || page.dataset.operationsInitialized === "true") {
            return;
        }

        page.dataset.operationsInitialized = "true";

        const revealElements = page.querySelectorAll(".reveal");

        // Reveal animation
        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver(
                (entries, observerInstance) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("is-visible");

                            observerInstance.unobserve(entry.target);
                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );

            revealElements.forEach(element => {
                observer.observe(element);
            });

        } else {

            // Fallback for older browsers
            revealElements.forEach(element => {
                element.classList.add("is-visible");
            });

        }

    }

    // Normal page loading
    document.addEventListener("DOMContentLoaded", initializeOperationsPage);

    // Shared partial/header/footer loading support
    document.addEventListener("cepheus:ready", initializeOperationsPage);

})();
