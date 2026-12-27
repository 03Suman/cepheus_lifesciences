(() => {
  "use strict";
  const cfg = window.CEPHEUS_CONFIG || {};
  const body = document.body;

  async function loadPartials() {
    const nodes = [...document.querySelectorAll("[data-include]")];
    await Promise.all(nodes.map(async node => {
      const path = node.dataset.include;
      try {
        const response = await fetch(path, { credentials: "same-origin" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        node.outerHTML = await response.text();
      } catch (error) {
        console.error(`Could not load ${path}`, error);
        node.innerHTML = '<div class="container py-3"><p role="alert">Navigation could not load. Please refresh.</p></div>';
      }
    }));
    document.dispatchEvent(new CustomEvent("cepheus:partials-ready"));
  }

  
function setupDrawer() {

    const drawer = document.querySelector(".drawer");
    const openBtn = document.querySelector(".menu-toggle");
    const closeBtn = document.querySelector(".drawer-close");
    const backdrop = document.querySelector("[data-drawer-backdrop]");

    if (!drawer || !openBtn) return;

    const close = (restoreFocus = false) => {

        body.classList.remove("drawer-open");

        drawer.setAttribute("aria-hidden", "true");
        openBtn.setAttribute("aria-expanded", "false");

        backdrop?.setAttribute("aria-hidden", "true");

        if (restoreFocus) {
            openBtn.focus();
        }

    };

    const open = () => {

        body.classList.add("drawer-open");

        drawer.setAttribute("aria-hidden", "false");
        openBtn.setAttribute("aria-expanded", "true");

        backdrop?.setAttribute("aria-hidden", "false");

        // Always start drawer from the top
        drawer.scrollTop = 0;

        closeBtn?.focus();

    };

    openBtn.addEventListener("click", open);

    closeBtn?.addEventListener("click", () => close(true));

    backdrop?.addEventListener("click", () => close(true));

    drawer.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => close());

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            body.classList.contains("drawer-open")
        ) {
            close(true);
        }

    });

}


  function setupConfig() {
    const login = cfg.employeeLoginUrl || "https://sh056.webhostingservices.com:2096/";
    document.querySelectorAll("[data-employee-login]").forEach(a=>a.href=login);
    const email = cfg.contactEmail || "director@cepheuslifesciences.com";
    document.querySelectorAll("[data-contact-email]").forEach(a=>{a.href=`mailto:${email}`;a.textContent=email;});
    document.querySelectorAll("[data-phone]").forEach(a=>{
      if(cfg.phoneDial){a.href=`tel:${cfg.phoneDial}`;}
      else {a.removeAttribute("href");a.setAttribute("aria-disabled","true");}
    });
    document.querySelectorAll("[data-phone-text]").forEach(el=>el.textContent=cfg.phoneDisplay || "Phone number to be confirmed");
    document.querySelectorAll("[data-address]").forEach(el=>el.textContent=cfg.officeAddress || "Kolkata, West Bengal, India");
    document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
  }

  // function setupWhatsApp() {
  //   document.addEventListener("click", event => {
  //     const link = event.target.closest("[data-whatsapp]");
  //     if (!link) return;
  //     event.preventDefault();
  //     const number = String(cfg.whatsappNumber || "").replace(/\\D/g, "");
  //     const message = link.dataset.message ||
  //       "Hello Cepheus Lifesciences, I would like to know more about your products and services.";
  //     if (number.length >= 10 && !number.includes("XXXXXXXX")) {
  //       window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,
  //         "_blank", "noopener,noreferrer");
  //       return;
  //     }
  //     const recipient = cfg.contactEmail || "director@cepheuslifesciences.com";
  //     const subject = link.dataset.subject || "Enquiry for Cepheus Lifesciences";
  //     window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  //   });
  // }


function setupWhatsApp() {

    document.addEventListener("click", function (event) {

        const link = event.target.closest("[data-whatsapp]");

        if (!link) return;

        event.preventDefault();

        // Get WhatsApp number
        const number = String(cfg.whatsappNumber || "")
            .replace(/\D/g, "");

        // Default message
        const message = link.dataset.message ||
            "Hello Cepheus Lifesciences, I would like to know more about your products and services.";

        // Validate number
        if (!number || number.length < 10 || number.includes("XXXXXXXX")) {

            alert("WhatsApp contact number is not configured. Please contact us by email.");

            window.location.href =
                `mailto:${cfg.contactEmail || "director@cepheuslifesciences.com"}`;

            return;
        }

        const encodedMessage = encodeURIComponent(message);

        // WhatsApp universal link
        const whatsappUrl =
            `https://wa.me/${number}?text=${encodedMessage}`;

        // Detect mobile device
        const isMobile =
            /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);

        if (isMobile) {

            // Mobile: let the operating system handle WhatsApp links.
            window.location.href = whatsappUrl;

        } else {

            // Desktop: open WhatsApp Web in a new tab.
            window.open(
                `https://web.whatsapp.com/send?phone=${number}&text=${encodedMessage}`,
                "_blank",
                "noopener,noreferrer"
            );

        }

    });
}


  function setupContactForms() {
    document.querySelectorAll("[data-contact-form]").forEach(form=>{
      form.addEventListener("submit",event=>{
        event.preventDefault();
        if(!form.reportValidity())return;
        const d=new FormData(form);
        const first=String(d.get("firstName")||"").trim();
        const last=String(d.get("lastName")||"").trim();
        const email=String(d.get("email")||"").trim();
        const phone=String(d.get("phone")||"").trim();
        const query=String(d.get("query")||"").trim();
        const recipient=cfg.contactEmail||"director@cepheuslifesciences.com";
        const subject=`Website enquiry from ${first} ${last}`.trim();
        const message=[`Name: ${first} ${last}`.trim(),`Email: ${email}`,`Phone: ${phone||"Not provided"}`,"","Enquiry:",query].join("\n");
        const feedback=form.querySelector(".form-feedback");
        if(feedback){feedback.textContent="Your email application should open with the enquiry drafted. Please review and send it.";feedback.setAttribute("role","status");}
        window.location.href=`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      });
    });
  }

  function setupReveal() {
    const items=document.querySelectorAll(".reveal");
    if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){
      items.forEach(el=>el.classList.add("visible"));return;
    }
    const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("visible");obs.unobserve(entry.target);}
    }),{threshold:.12,rootMargin:"0px 0px -25px 0px"});
    items.forEach(el=>observer.observe(el));
  }

  function setupNavigation() {
    const current=location.pathname.split("/").pop()||"index.html";
    document.querySelectorAll(".nav-links a,.drawer-links a").forEach(a=>{
      if(a.getAttribute("href")===current){a.classList.add("active");a.setAttribute("aria-current","page");}
    });
  }

   
/* =========================================
   READING PROGRESS + BACK TO TOP
========================================= */

function setupScrollUtilities() {

    // Prevent duplicate elements
    let progress = document.querySelector(".reading-progress");

    if (!progress) {

        progress = document.createElement("div");
        progress.className = "reading-progress";
        progress.setAttribute("aria-hidden", "true");

        document.body.prepend(progress);

    }

    let top = document.querySelector(".back-to-top");

    if (!top) {

        top = document.createElement("button");

        top.className = "back-to-top";
        top.type = "button";

        top.setAttribute("aria-label", "Back to top");

        top.innerHTML =
            '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';

        document.body.append(top);

    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    top.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });

    });

    let ticking = false;

    function update() {

        const documentHeight = Math.max(
            document.body.scrollHeight,
            document.documentElement.scrollHeight
        );

        const scrollableHeight = documentHeight - window.innerHeight;

        const currentScroll = window.scrollY;

        const percent = scrollableHeight > 0
            ? Math.min(100, Math.max(0, (currentScroll / scrollableHeight) * 100))
            : 0;

        progress.style.width = percent + "%";

        top.classList.toggle("is-visible", currentScroll > 500);

        ticking = false;

    }

    function requestUpdate() {

        if (!ticking) {

            requestAnimationFrame(update);

            ticking = true;

        }

    }

    window.addEventListener("scroll", requestUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestUpdate, {
        passive: true
    });

    // Recalculate after images and dynamically loaded content
    window.addEventListener("load", requestUpdate);

    document.addEventListener("load", requestUpdate, true);

    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(requestUpdate);

        resizeObserver.observe(document.body);

    }

    update();

}



/* =========================================
   MOBILE CONTACT BAR - DISMISS BEHAVIOUR
========================================= */

function setupMobileContactBar() {

    const contactBar = document.getElementById("mobileContactBar");
    const closeBtn = document.getElementById("closeMobileContact");

    if (!contactBar || !closeBtn) return;

    const STORAGE_KEY = "cepheus_mobile_contact_dismissed";

    // Detect an actual browser refresh
    const navigation = performance.getEntriesByType("navigation")[0];

    if (navigation && navigation.type === "reload") {
        sessionStorage.removeItem(STORAGE_KEY);
    }

    // Keep the bar hidden after navigating to another page
    if (sessionStorage.getItem(STORAGE_KEY) === "true") {
        contactBar.classList.add("is-dismissed");
        return;
    }

    closeBtn.addEventListener("click", function () {

        contactBar.classList.add("is-dismissed");

        sessionStorage.setItem(STORAGE_KEY, "true");

    });

}

   async function init() {

    await loadPartials();

    setupDrawer();
    setupConfig();
    setupWhatsApp();
    setupContactForms();

    setupReveal();
    setupNavigation();

    setupMobileContactBar();
    setupScrollUtilities();

    document.dispatchEvent(
        new CustomEvent("cepheus:ready")
    );

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        init,
        { once: true }
    );

} else {

    init();

}


})();
