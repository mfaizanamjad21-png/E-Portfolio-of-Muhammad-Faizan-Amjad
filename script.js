
/* =========================================================
   PREMIUM PORTFOLIO JAVASCRIPT
   Features: Theme, Chat, EmailJS, Animations, Certificates
========================================================= */

"use strict";


/* =========================================================
   GLOBAL CONFIGURATION
========================================================= */

const Portfolio = {
    themeKey: "faizan-portfolio-theme",
    popupDuration: 3000,
    animationThreshold: 0.15
};

let popupTimer = null;


/* =========================================================
   DOM INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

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
   1. ADVANCED DARK / LIGHT MODE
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
        console.warn("Theme preference could not be loaded.");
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
            console.warn("Theme preference could not be saved.");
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
   2. ADVANCED CHAT MODAL
========================================================= */

function initializeChat() {

    const modal = document.getElementById("chatPopup");
    const chatButton = document.querySelector(".chat-btn");

    if (!modal) return;

    // Keyboard support for floating chat button

    chatButton?.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            toggleChat();

        }

    });

    // Close chat with Escape

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("show-chat")
        ) {
            closeChat();
        }

    });

    // Close chat when clicking outside

    document.addEventListener("click", (event) => {

        if (!modal.classList.contains("show-chat")) return;

        const clickedInside =
            modal.contains(event.target);

        const clickedButton =
            chatButton?.contains(event.target);

        if (!clickedInside && !clickedButton) {
            closeChat();
        }

    });

}


// Open / close chat

function toggleChat() {

    const modal = document.getElementById("chatPopup");

    if (!modal) return;

    modal.classList.toggle("show-chat");

}


function closeChat() {

    const modal = document.getElementById("chatPopup");

    modal?.classList.remove("show-chat");

}


/* =========================================================
   3. SUCCESS / ERROR POPUP
========================================================= */

function showPopup(message, isSuccess = true) {

    const popup = document.getElementById("submissionPopup");

    if (!popup) return;

    const messageElement =
        popup.querySelector(".popup-content p");

    if (messageElement) {

        messageElement.textContent = message;

    }

    popup.classList.add("popup-show");

    popup.setAttribute("role", "alert");

    popup.setAttribute("aria-live", "polite");

    popup.dataset.status =
        isSuccess ? "success" : "error";

    clearTimeout(popupTimer);

    popupTimer = setTimeout(() => {

        popup.classList.remove("popup-show");

        closeChat();

    }, Portfolio.popupDuration);

}


function closePopup() {

    const popup = document.getElementById("submissionPopup");

    popup?.classList.remove("popup-show");

    clearTimeout(popupTimer);

    closeChat();

}


/* =========================================================
   4. ADVANCED EMAILJS CONTACT FORM
========================================================= */

function initializeEmailForm() {

    const form = document.getElementById("contactForm");

    if (!form) return;

    const submitButton =
        form.querySelector('button[type="submit"]');

    const originalButtonText =
        submitButton?.innerHTML || "Send Message";

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (!form.checkValidity()) {

            form.reportValidity();
            return;

        }

        // Check EmailJS availability

        if (typeof emailjs === "undefined") {

            showPopup(
                "Email service is currently unavailable. Please try again later.",
                false
            );

            return;

        }

        // Prevent multiple submissions

        if (submitButton) {

            submitButton.disabled = true;

            submitButton.innerHTML =
                '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

        }

        try {

            await emailjs.sendForm(
                "service_3updbqe",
                "template_9lub07u",
                form
            );

            form.reset();

            showPopup(
                "Thank you for reaching out! Your message was sent successfully. I'll get back to you soon.",
                true
            );

        } catch (error) {

            console.error("EmailJS submission error:", error);

            showPopup(
                "Sorry, your message could not be sent. Please try again or contact me by email.",
                false
            );

        } finally {

            if (submitButton) {

                submitButton.disabled = false;

                submitButton.innerHTML =
                    originalButtonText;

            }

        }

    });

}


/* =========================================================
   5. SMOOTH SCROLL NAVIGATION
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
   6. ADVANCED SCROLL REVEAL ANIMATIONS
========================================================= */

function initializeScrollAnimations() {

    const animatedElements = document.querySelectorAll(
        ".fade-in, .slide-up, .highlight, .project, .cert-card, .certificate, .language"
    );

    if (!animatedElements.length) return;

    // Fallback for older browsers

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
   7. ADVANCED CERTIFICATE FILTERING
========================================================= */

function initializeCertificateFilters() {

    const sortSelect =
        document.getElementById("certificate-sort");

    const certificateCards =
        document.querySelectorAll(".cert-card");

    const emptyMessage =
        document.getElementById("certificate-empty");

    // Optional search input

    const searchInput =
        document.getElementById("certificate-search");

    // Optional results counter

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
                !selectedCategory ||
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

    sortSelect?.addEventListener(
        "change",
        filterCertificates
    );

    searchInput?.addEventListener(
        "input",
        filterCertificates
    );

    // Initial state

    filterCertificates();

}


/* =========================================================
   8. BACK TO TOP BUTTON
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
            behavior: "smooth"

        });

    });

    updateButton();

}


/* =========================================================
   9. NAVIGATION SCROLL EFFECT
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

