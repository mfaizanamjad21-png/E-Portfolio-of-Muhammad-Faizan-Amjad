/* ===============================
   DARK MODE TOGGLE
=============================== */
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".theme-toggle");

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    document.querySelector("nav").classList.toggle("dark-mode");
    document.querySelector("footer").classList.toggle("dark-mode");
  });
});


/* ===============================
   CHAT MODAL
=============================== */
function toggleChat() {
  const modal = document.getElementById("chatPopup");
  modal.classList.toggle("show-chat");
}

function closeChat() {
  const modal = document.getElementById("chatPopup");
  modal.classList.remove("show-chat");
}


/* ===============================
   POPUP MESSAGE
=============================== */
function showPopup() {
  const popup = document.getElementById("submissionPopup");
  popup.classList.add("popup-show");

  // Auto-close popup + chat after 2 seconds
  setTimeout(() => {
    popup.classList.remove("popup-show");
    closeChat();
  }, 2000);
}

function closePopup() {
  const popup = document.getElementById("submissionPopup");
  popup.classList.remove("popup-show");
  closeChat();
}


/* ===============================
   EMAILJS FORM SUBMISSION
=============================== */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs
      .sendForm("service_3updbqe", "template_9lub07u", this)
      .then(() => {
        showPopup();
        this.reset();
      })
      .catch(() => {
        showPopup();
      });
  });
});


/* ===============================
   SMOOTH SCROLL (MODERN)
=============================== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});


/* ===============================
   ANIMATION ON SCROLL
=============================== */
const animatedElements = document.querySelectorAll(".fade-in, .slide-up");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
      }
    });
  },
  { threshold: 0.2 }
);

animatedElements.forEach(el => observer.observe(el));
