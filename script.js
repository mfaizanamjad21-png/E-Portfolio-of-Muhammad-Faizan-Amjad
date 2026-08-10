// Chat popup toggle
function toggleChat() {
  const popup = document.getElementById("chatPopup");
  popup.classList.toggle("show-chat");
}

// Modal open
function openModal() {
  document.getElementById("modalOverlay").classList.add("show");
  document.getElementById("modalBox").classList.add("show");
}

// Modal close
function closeModal() {
  const modal = document.getElementById("modalBox");
  modal.classList.add("hide");

  setTimeout(() => {
    document.getElementById("modalOverlay").classList.remove("show");
    modal.classList.remove("show", "hide");
  }, 300);
}

// EmailJS Success Popup
function showSuccess() {
  const popup = document.getElementById("successPopup");
  popup.classList.add("show");

  setTimeout(() => {
    popup.classList.add("hide");
  }, 1800);

  setTimeout(() => {
    popup.classList.remove("show", "hide");
  }, 2400);
}

// EmailJS Form Submission
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Simulate EmailJS success
  showSuccess();
  openModal();

  setTimeout(() => {
    closeModal();
  }, 2000);
});
