// ===============================
// EmailJS: Contact Form Submission
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      emailjs
        .sendForm("service_3updbqe", "template_9lub07u", this)
        .then(() => {
          // Keep chat open
          document.getElementById("chatPopup").classList.add("show-chat");

          // Show success popup
          showSuccess();

          // Reset form
          this.reset();
        })
        .catch(() => {
          // Keep chat open even on error
          document.getElementById("chatPopup").classList.add("show-chat");

          // Show error popup
          showError();
        });
    });
  }
});

// ===============================
// Success Popup
// ===============================

function showSuccess() {
  const popup = document.getElementById("submissionPopup");
  popup.classList.add("show");

  setTimeout(() => popup.classList.add("hide"), 1800);
  setTimeout(() => popup.classList.remove("show", "hide"), 2400);
}

// ===============================
// Error Popup
// ===============================

function showError() {
  const popup = document.getElementById("submissionPopup");
  popup.classList.add("show-error");

  setTimeout(() => popup.classList.add("hide-error"), 1800);
  setTimeout(() => popup.classList.remove("show-error", "hide-error"), 2400);
}

// ===============================
// Close Popup Button
// ===============================

function closePopup() {
  const popup = document.getElementById("submissionPopup");
  popup.classList.remove("show", "hide", "show-error", "hide-error");
}

// ===============================
// Chat Modal Toggle
// ===============================

function toggleChat() {
  const popup = document.getElementById("chatPopup");
  popup.classList.toggle("show-chat");
}
