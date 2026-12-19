
/* =========================================
   CONTACT PAGE
   Enquiry character counter
========================================= */

(function () {
    function initContactPage() {
        const form = document.querySelector("[data-contact-form]");

        if (!form || form.dataset.initialized === "true") return;

        const textarea = form.querySelector('textarea[name="query"]');

        if (!textarea) return;

        form.dataset.initialized = "true";

        const counter = document.createElement("small");

        counter.className = "text-muted d-block mt-2";
        counter.setAttribute("aria-live", "polite");

        textarea.insertAdjacentElement("afterend", counter);

        function updateCounter() {
            counter.textContent = `${textarea.value.length} characters`;
        }

        textarea.addEventListener("input", updateCounter);

        updateCounter();
    }

    document.addEventListener("DOMContentLoaded", initContactPage);
    document.addEventListener("cepheus:ready", initContactPage);
})();