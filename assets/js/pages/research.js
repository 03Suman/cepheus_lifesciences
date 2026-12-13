
/* ==========================================
   CEPHEUS LIFESCIENCES - RESEARCH PAGE JS
========================================== */

(function () {
    "use strict";

    function initializeResearchPage() {

        const page = document.querySelector(".page-research");

        if (!page || page.dataset.researchInitialized === "true") {
            return;
        }

        page.dataset.researchInitialized = "true";

        // Secure external links
        page.querySelectorAll('a[target="_blank"]').forEach(link => {
            link.rel = "noopener noreferrer";
        });

        // Respect reduced motion preference
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const revealElements = page.querySelectorAll(".reveal");

        if (prefersReducedMotion) {
            revealElements.forEach(element => {
                element.classList.add("is-visible");
            });

            return;
        }

        // Intersection Observer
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
        initializeResearchPage
    );

    document.addEventListener(
        "cepheus:ready",
        initializeResearchPage
    );

})();
