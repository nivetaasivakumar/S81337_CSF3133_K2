// Coach contact button toggle
const contactBtn = document.getElementById("contact-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
  if (contactInfo.textContent === "") {
    contactInfo.textContent = "Email: danial.kampusfit@umt.edu.my | Gym Hours: Mon–Fri, 5:00 PM – 7:00 PM";
  } else {
    contactInfo.textContent = "";
  }
});

// Form completion progress bar (25% per completed field out of 4 fields)
const trackedFields = document.querySelectorAll(".tracked-field");
const progressBar = document.getElementById("form-progress-bar");
const formStatus = document.getElementById("form-status");
const membershipForm = document.getElementById("membership-form");
const submitFeedback = document.getElementById("submit-feedback");

function updateFormProgress() {
  let completedCount = 0;

  for (let i = 0; i < trackedFields.length; i++) {
    if (trackedFields[i].value.trim() !== "") {
      completedCount++;
    }
  }

  const percentage = completedCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    formStatus.textContent = "Ready to submit!";
  } else {
    formStatus.textContent = "";
  }
}

for (let i = 0; i < trackedFields.length; i++) {
  trackedFields[i].addEventListener("input", updateFormProgress);
  trackedFields[i].addEventListener("change", updateFormProgress);
}

membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  submitFeedback.textContent = "Thanks for signing up with KampusFit!";
});
