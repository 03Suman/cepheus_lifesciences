
/* ==========================================
   CEPHEUS LIFESCIENCES - INVESTOR PAGE JS
========================================== */

(function () {
    "use strict";

    function initializeInvestorPage() {

        const page = document.querySelector(".page-investor");

        if (!page || page.dataset.investorInitialized === "true") {
            return;
        }

        page.dataset.investorInitialized = "true";

        // Secure external links
        page.querySelectorAll('a[target="_blank"]').forEach(link => {
            link.rel = "noopener noreferrer";
        });

        // Reveal elements
        const revealElements = page.querySelectorAll(".reveal");

        // Respect reduced motion
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) {

            revealElements.forEach(element => {
                element.classList.add("is-visible");
            });

            return;
        }

        // Scroll reveal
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
                    rootMargin: "0px 0px -35px 0px"
                }
            );

            revealElements.forEach(element => {
                observer.observe(element);
            });

        } else {

            revealElements.forEach(element => {
                element.classList.add("is-visible");
            });

        }

    }

    document.addEventListener(
        "DOMContentLoaded",
        initializeInvestorPage
    );

    document.addEventListener(
        "cepheus:ready",
        initializeInvestorPage
    );

})();
