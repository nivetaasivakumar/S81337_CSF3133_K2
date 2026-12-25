document.addEventListener("DOMContentLoaded", () => {
  // 1. Auto-update footer year
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Close mobile navbar menu after clicking a link
  const navCollapse = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight active nav link while scrolling
  const sections = document.querySelectorAll("header[id], section[id]");
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  });

  // 4. Pre-select room type when clicking a card's "Book" button
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenRoom = btn.getAttribute("data-room");
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });

  // 5. Bootstrap form validation & success alert
  const form = document.getElementById("bookingForm");
  const alertBox = document.getElementById("formAlert");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        event.stopPropagation();
        if (alertBox) alertBox.classList.add("d-none");
      } else {
        if (alertBox) {
          alertBox.classList.remove("d-none");
          alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        form.reset();
        form.classList.remove("was-validated");
        return;
      }
      form.classList.add("was-validated");
    });
  }
});