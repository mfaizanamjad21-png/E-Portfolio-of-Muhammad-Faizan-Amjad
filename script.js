/* =========================================================
   PREMIUM PORTFOLIO JAVASCRIPT
   Features: Theme, Chat, EmailJS, Animations, Certificates,
             Smooth Scrolling, Back to Top, Navigation
========================================================= */

"use strict";

/* =========================================================
   1. CONFIGURATION
========================================================= */

const Portfolio = {
    themeKey: "faizan-portfolio-theme",
    popupDuration: 3500,
    animationThreshold: 0.15,

    // EmailJS public configuration.
    // If you refresh your EmailJS keys, replace this public key.
    emailJsPublicKey: "V56qwXcn1E9Q2_sZg",
    emailJsServiceId: "service_3updbqe",
    emailJsTemplateId: "template_9lub07u"
};

let popupTimer = null;
let isEmailFormSending = false;

/* =========================================================
   2. INITIALIZE ALL FEATURES
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    initializeEmailJS();
    initializeTheme();
    initializeChat();
    initializeEmailForm();
    initializeSmoothScroll();
    initializeScrollAnimations();
    initializeCertificateFilters();
    initializeBackToTop();
    initializeNavigation();
});

/* =========================================================
   3. EMAILJS INITIALIZATION
========================================================= */

function initializeEmailJS() {
    if (typeof emailjs === "undefined") {
        console.error(
            "EmailJS SDK is unavailable. Check that the EmailJS CDN script loads before script.js."
        );
        return false;
    }

    try {
        emailjs.init({
            publicKey: Portfolio.emailJsPublicKey
        });

        console.info("EmailJS initialized successfully.");
        return true;
    } catch (error) {
        console.error("EmailJS initialization failed:", error);
        return false;
    }
}

/* =========================================================
   4. DARK / LIGHT THEME
========================================================= */

function initializeTheme() {
    const toggleBtn = document.querySelector(".theme-toggle");
    const nav = document.querySelector("nav");
    const footer = document.querySelector("footer");

    if (!toggleBtn) return;

    let savedTheme = "light";

    try {
        savedTheme =
            localStorage.getItem(Portfolio.themeKey) || "light";
    } catch (error) {
        console.warn("Theme preference could not be loaded.", error);
    }

    function applyTheme(theme) {
        const isDark = theme === "dark";

        document.body.classList.toggle("dark-mode", isDark);
        nav?.classList.toggle("dark-mode", isDark);
        footer?.classList.toggle("dark-mode", isDark);

        toggleBtn.setAttribute("aria-pressed", String(isDark));

        const icon = toggleBtn.querySelector("i");

        if (icon) {
            icon.className = isDark
                ? "fa-solid fa-sun"
                : "fa-solid fa-moon";
        }

        try {
            localStorage.setItem(Portfolio.themeKey, theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.", error);
        }
    }

    applyTheme(savedTheme);

    toggleBtn.addEventListener("click", () => {
        const isDark =
            document.body.classList.contains("dark-mode");

        applyTheme(isDark ? "light" : "dark");
    });
}

/* =========================================================
   5. CHAT MODAL
========================================================= */

function initializeChat() {
    const modal = document.getElementById("chatPopup");
    const chatButton = document.querySelector(".chat-btn");

    if (!modal) return;

    // The button already has onclick="toggleChat()" in the HTML.
    // This listener adds keyboard support without toggling twice.
    chatButton?.addEventListener("keydown", (event) => {
        if (
            (event.key === "Enter" || event.key === " ") &&
            event.target !== chatButton
        ) {
            event.preventDefault();
            toggleChat();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            modal.classList.contains("show-chat")
        ) {
            closeChat();
        }
    });

    document.addEventListener("click", (event) => {
        if (!modal.classList.contains("show-chat")) return;

        const clickedInsideModal = modal.contains(event.target);
        const clickedChatButton =
            chatButton && chatButton.contains(event.target);

        if (!clickedInsideModal && !clickedChatButton) {
            closeChat();
        }
    });
}

function toggleChat() {
    const modal = document.getElementById("chatPopup");

    if (!modal) return;

    modal.classList.toggle("show-chat");
}

function closeChat() {
    document
        .getElementById("chatPopup")
        ?.classList.remove("show-chat");
}

/* =========================================================
   6. SUCCESS / ERROR POPUP
========================================================= */

function showPopup(message, isSuccess = true) {
    const popup = document.getElementById("submissionPopup");

    if (!popup) {
        // Keep feedback visible even if the confirmation popup is absent.
        window.alert(message);
        return;
    }

    const messageElement =
        popup.querySelector(".popup-content p");

    if (messageElement) {
        messageElement.textContent = message;
    }

    popup.classList.add("popup-show");
    popup.setAttribute("role", "alert");
    popup.setAttribute("aria-live", "polite");
    popup.dataset.status = isSuccess ? "success" : "error";

    clearTimeout(popupTimer);

    // Keep error messages visible until the visitor closes them.
    if (isSuccess) {
        popupTimer = setTimeout(() => {
            popup.classList.remove("popup-show");
            closeChat();
        }, Portfolio.popupDuration);
    }
}

function closePopup() {
    const popup = document.getElementById("submissionPopup");

    popup?.classList.remove("popup-show");

    clearTimeout(popupTimer);
    popupTimer = null;
}

/* =========================================================
   7. EMAILJS CONTACT FORM
========================================================= */

function initializeEmailForm() {
    const form = document.getElementById("contactForm");

    if (!form) return;

    const submitButton =
        form.querySelector('button[type="submit"]');

    if (!submitButton) {
        console.error("Contact form submit button was not found.");
        return;
    }

    const originalButtonHTML = submitButton.innerHTML;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (isEmailFormSending) return;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (typeof emailjs === "undefined") {
            showPopup(
                "The email service could not load. Please refresh the page or contact me directly at Mfaizanamjad21@gmail.com.",
                false
            );
            return;
        }

        isEmailFormSending = true;
        submitButton.disabled = true;
        submitButton.setAttribute("aria-busy", "true");
        submitButton.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Sending...';

        try {
            const response = await emailjs.sendForm(
                Portfolio.emailJsServiceId,
                Portfolio.emailJsTemplateId,
                form
            );

            console.info("EmailJS message sent:", response);

            form.reset();

            showPopup(
                "Thank you for reaching out! Your message was sent successfully. I'll get back to you soon.",
                true
            );
        } catch (error) {
            console.error("EmailJS submission failed:", error);

            showPopup(
                "Sorry, your message could not be sent. Please try again or email me directly at Mfaizanamjad21@gmail.com.",
                false
            );
        } finally {
            isEmailFormSending = false;
            submitButton.disabled = false;
            submitButton.removeAttribute("aria-busy");
            submitButton.innerHTML = originalButtonHTML;
        }
    });
}

/* =========================================================
   8. SMOOTH SCROLL NAVIGATION
========================================================= */

function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const target =
                document.getElementById(href.substring(1));

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",
                block: "start"
            });
        });
    });
}

/* =========================================================
   9. SCROLL REVEAL ANIMATIONS
========================================================= */

function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        ".fade-in, .slide-up, .highlight, .project, .cert-card, .certificate, .language"
    );

    if (!animatedElements.length) return;

    if (!("IntersectionObserver" in window)) {
        animatedElements.forEach((element) => {
            element.classList.add("animate");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("animate");
                    currentObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: Portfolio.animationThreshold,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    animatedElements.forEach((element) => {
        observer.observe(element);
    });
}

/* =========================================================
   10. CERTIFICATE FILTERING AND SEARCH
========================================================= */

function initializeCertificateFilters() {
    const sortSelect =
        document.getElementById("certificate-sort");

    const certificateCards =
        document.querySelectorAll(".cert-card");

    const emptyMessage =
        document.getElementById("certificate-empty");

    const searchInput =
        document.getElementById("certificate-search");

    const resultsCounter =
        document.getElementById("certificate-count");

    if (!certificateCards.length) return;

    function filterCertificates() {
        const selectedCategory =
            sortSelect?.value || "all";

        const searchTerm =
            searchInput?.value.trim().toLowerCase() || "";

        let visibleCount = 0;

        certificateCards.forEach((card) => {
            const category = card.dataset.category || "";

            const title =
                card.querySelector("h3")?.textContent.toLowerCase() || "";

            const description =
                card.querySelector("p")?.textContent.toLowerCase() || "";

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const matchesSearch =
                title.includes(searchTerm) ||
                description.includes(searchTerm);

            const shouldShow =
                matchesCategory && matchesSearch;

            card.classList.toggle(
                "show-certificate",
                shouldShow
            );

            card.hidden = !shouldShow;

            if (shouldShow) visibleCount++;
        });

        if (emptyMessage) {
            emptyMessage.hidden = visibleCount > 0;

            if (visibleCount === 0) {
                emptyMessage.textContent =
                    "No certificates found. Try another category or search.";
            }
        }

        if (resultsCounter) {
            resultsCounter.textContent =
                `${visibleCount} certificate${visibleCount !== 1 ? "s" : ""} found`;
        }
    }

    sortSelect?.addEventListener("change", filterCertificates);
    searchInput?.addEventListener("input", filterCertificates);

    filterCertificates();
}

/* =========================================================
   11. BACK TO TOP BUTTON
========================================================= */

function initializeBackToTop() {
    const backToTop =
        document.getElementById("back-to-top");

    if (!backToTop) return;

    function updateButton() {
        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );
    }

    window.addEventListener(
        "scroll",
        updateButton,
        { passive: true }
    );

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"
        });
    });

    updateButton();
}

/* =========================================================
   12. NAVIGATION SCROLL EFFECT
========================================================= */

function initializeNavigation() {
    const nav = document.querySelector("nav");

    if (!nav) return;

    function updateNavigation() {
        nav.classList.toggle(
            "nav-scrolled",
            window.scrollY > 40
        );
    }

    window.addEventListener(
        "scroll",
        updateNavigation,
        { passive: true }
    );

    updateNavigation();
}
