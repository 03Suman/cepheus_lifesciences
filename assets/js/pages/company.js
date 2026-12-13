
document.addEventListener("cepheus:ready", initCompanyPage);
document.addEventListener("DOMContentLoaded", initCompanyPage);

function initCompanyPage() {
    const page = document.querySelector(".page-company");

    if (!page || page.dataset.companyInitialized === "true") return;

    page.dataset.companyInitialized = "true";

    const revealElements = page.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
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
}

