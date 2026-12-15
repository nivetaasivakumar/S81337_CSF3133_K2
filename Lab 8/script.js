// Set current footer year automatically
const yearSpan = document.getElementById("yearSpan");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Service inquiry buttons: save selected service and go to contact.html
const serviceButtons = document.querySelectorAll(".select-service-btn");
serviceButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const chosenService = btn.getAttribute("data-service");
    localStorage.setItem("selectedService", chosenService);
    window.location.href = "contact.html";
  });
});

// Contact page: pre-fill service if coming from Services page
const serviceSelect = document.getElementById("serviceTopic");
if (serviceSelect) {
  const savedService = localStorage.getItem("selectedService");
  if (savedService) {
    serviceSelect.value = savedService;
    localStorage.removeItem("selectedService");
  }
}

// Contact form validation and confirmation message
const inquiryForm = document.getElementById("inquiryForm");
const formAlert = document.getElementById("formAlert");

if (inquiryForm && formAlert) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formAlert.classList.add("d-none");

    if (!inquiryForm.checkValidity()) {
      inquiryForm.classList.add("was-validated");
      return;
    }

    const nameVal = document.getElementById("fullName").value.trim();
    const topicVal = document.getElementById("serviceTopic").value;

    formAlert.textContent = `Thank you, ${nameVal}! Your inquiry regarding "${topicVal}" has been recorded.`;
    formAlert.classList.remove("d-none");
    inquiryForm.reset();
    inquiryForm.classList.remove("was-validated");
  });
}
