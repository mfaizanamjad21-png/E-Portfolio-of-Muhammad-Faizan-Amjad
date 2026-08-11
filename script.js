// ===========================
// Chat Popup Toggle
// ===========================
function toggleChat() {
  const popup = document.getElementById("chatPopup");
  popup.classList.toggle("show-chat");
}

// ===========================
// Form Submission Popup
// ===========================

// Show the thank‑you popup
function showPopup() {
  const popup = document.getElementById("submissionPopup");
  popup.classList.add("popup-show");
}

// Close the popup
function closePopup() {
  const popup = document.getElementById("submissionPopup");
  popup.classList.remove("popup-show");
}

// Handle form submission
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent page reload

  showPopup();        // Show thank‑you message
  this.reset();       // Clear form fields
});
