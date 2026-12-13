
/* ==========================================
   CEPHEUS LIFESCIENCES - CAREERS PAGE JS
========================================== */

(function () {

    "use strict";

    const CAREER_EMAIL = "director@cepheuslifesciences.com";


    function initializeCareersPage() {

        const page = document.querySelector(".page-careers");

        if (!page || page.dataset.careersInitialized === "true") {
            return;
        }

        page.dataset.careersInitialized = "true";


        /* =====================================
           ELEMENTS
        ====================================== */

        const form = document.getElementById("careerApplicationForm");

        const positionSelect = document.getElementById("careerPosition");

        const emailButton = document.getElementById("careerEmailSubmit");

        const whatsappButton = document.getElementById("careerWhatsappSubmit");


        if (!form || !positionSelect) {
            return;
        }


        /* =====================================
           CONFIGURATION
        ====================================== */

        function getConfig() {

            return window.CEPHEUS_CONFIG || window.cfg || {};

        }


        function getWhatsAppNumber() {

            const config = getConfig();

            return String(config.whatsappNumber || "")
                .replace(/\D/g, "");

        }


        /* =====================================
           APPLICATION DETAILS
        ====================================== */

        function getApplicationData() {

            const firstName = document.getElementById("careerFirstName").value.trim();

            const lastName = document.getElementById("careerLastName").value.trim();

            const email = document.getElementById("careerEmail").value.trim();

            const phone = document.getElementById("careerPhone").value.trim();

            const position = positionSelect.value;

            const message = document.getElementById("careerMessage").value.trim();


            return {
                firstName,
                lastName,
                email,
                phone,
                position,
                message
            };

        }


        /* =====================================
           BUILD APPLICATION MESSAGE
        ====================================== */

        function buildApplicationMessage(data) {

            return [
                "CAREER APPLICATION - CEPHEUS LIFESCIENCES",
                "",
                "Dear Recruitment Team,",
                "",
                "I would like to apply for the following position.",
                "",
                "Position: " + data.position,
                "Applicant Name: " + data.firstName + " " + data.lastName,
                "Email: " + data.email,
                "Phone: " + data.phone,
                "",
                "Brief Introduction:",
                data.message || "Not provided",
                "",
                "I would appreciate the opportunity to be considered for this position.",
                "",
                "Regards,",
                data.firstName + " " + data.lastName

            ].join("\n");

        }


        /* =====================================
           EMAIL APPLICATION
        ====================================== */

        function sendEmailApplication(data) {

            const subject = "Career Application - " + data.position;

            const body = buildApplicationMessage(data);

            const mailtoURL =
                "mailto:" + CAREER_EMAIL +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            window.location.href = mailtoURL;

        }


        /* =====================================
           WHATSAPP APPLICATION
        ====================================== */

        function sendWhatsAppApplication(data) {

            const whatsappNumber = getWhatsAppNumber();

            if (!whatsappNumber || whatsappNumber.length < 10) {

                alert(
                    "WhatsApp contact is not configured. " +
                    "Your email application will open instead."
                );

                sendEmailApplication(data);

                return;

            }

            const message = buildApplicationMessage(data);

            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(message);

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

        }


        /* =====================================
           FORM VALIDATION
        ====================================== */

        function validateApplication() {

            if (!form.reportValidity()) {
                return false;
            }

            if (!positionSelect.value) {

                alert("Please select the position you want to apply for.");

                positionSelect.focus();

                return false;

            }

            return true;

        }


        /* =====================================
           APPLY BUTTON - AUTO SELECT POSITION
        ====================================== */

        page.querySelectorAll("[data-apply-position]").forEach(button => {

            button.addEventListener("click", function () {

                const position = this.dataset.applyPosition;

                const matchingOption = Array.from(positionSelect.options)
                    .find(option => option.value === position);

                if (matchingOption) {

                    positionSelect.value = position;

                    positionSelect.dispatchEvent(
                        new Event("change", { bubbles: true })
                    );

                }

                document.getElementById("career-application")
                    ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                setTimeout(() => {

                    document.getElementById("careerFirstName")?.focus({
                        preventScroll: true
                    });

                }, 500);

            });

        });


        /* =====================================
           EMAIL BUTTON / FORM SUBMIT
        ====================================== */

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!validateApplication()) {
                return;
            }

            const data = getApplicationData();

            sendEmailApplication(data);

        });


        /* =====================================
           WHATSAPP BUTTON
        ====================================== */

        whatsappButton?.addEventListener("click", function () {

            if (!validateApplication()) {
                return;
            }

            const data = getApplicationData();

            sendWhatsAppApplication(data);

        });


        /* =====================================
           REVEAL ANIMATION
        ====================================== */

        const revealElements = page.querySelectorAll(".reveal");

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


        if (prefersReducedMotion) {

            revealElements.forEach(element => {
                element.classList.add("is-visible");
            });

        } else if ("IntersectionObserver" in window) {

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


        /* =====================================
           EXTERNAL LINK SECURITY
        ====================================== */

        page.querySelectorAll('a[target="_blank"]').forEach(link => {

            link.rel = "noopener noreferrer";

        });

    }


    document.addEventListener(
        "DOMContentLoaded",
        initializeCareersPage
    );

    document.addEventListener(
        "cepheus:ready",
        initializeCareersPage
    );

})();
