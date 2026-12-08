// Form submission feedback
const signupForm = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");

if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nameInput = document.getElementById("fullName").value.trim();
    formMessage.textContent = `Thanks, ${nameInput || "friend"}! Your sign-up preview is recorded.`;
    signupForm.reset();
  });
}

// 4. Automatic Slideshow
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;

function showSlide(index) {
  if (slides.length === 0) return;
  currentSlide = (index + slides.length) % slides.length;

  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    if (dots[i]) {
      dots[i].classList.remove("active-dot");
    }
  }

  slides[currentSlide].classList.add("active");
  if (dots[currentSlide]) {
    dots[currentSlide].classList.add("active-dot");
  }
}

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () {
    const targetIndex = Number(this.getAttribute("data-index"));
    showSlide(targetIndex);
  });
}

setInterval(function () {
  showSlide(currentSlide + 1);
}, 3500);

// 6. Progress Bar Animation
const progressFills = document.querySelectorAll(".progress-fill");
const progressValues = document.querySelectorAll(".progress-value");
const animateProgressBtn = document.getElementById("animateProgressBtn");

function runProgressBars() {
  for (let i = 0; i < progressFills.length; i++) {
    const target = Number(progressFills[i].getAttribute("data-target")) || 0;
    progressFills[i].style.width = "0%";
    if (progressValues[i]) {
      progressValues[i].textContent = "0%";
    }

    setTimeout(function () {
      progressFills[i].style.width = target + "%";
      if (progressValues[i]) {
        progressValues[i].textContent = target + "%";
      }
    }, 80);
  }
}

window.addEventListener("load", runProgressBars);

if (animateProgressBtn) {
  animateProgressBtn.addEventListener("click", runProgressBars);
}

// 7. Collapsible Sections
const triggers = document.querySelectorAll(".collapsible-trigger");

for (let i = 0; i < triggers.length; i++) {
  triggers[i].addEventListener("click", function () {
    const panel = this.nextElementSibling;
    const icon = this.querySelector(".icon");
    const isExpanded = this.getAttribute("aria-expanded") === "true";

    this.setAttribute("aria-expanded", String(!isExpanded));
    panel.classList.toggle("open");

    if (icon) {
      icon.textContent = isExpanded ? "+" : "−";
    }
  });
}