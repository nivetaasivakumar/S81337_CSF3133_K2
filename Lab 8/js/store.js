document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotal = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const cartToastEl = document.getElementById("cartToast");
  const cartToastBody = document.getElementById("cartToastBody");
  const toast = cartToastEl ? new bootstrap.Toast(cartToastEl, { delay: 2000 }) : null;

  function updateCartUI() {
    if (cartBadge) {
      cartBadge.firstChild.textContent = cart.length;
    }

    if (!cartItemsList || !cartTotal) return;

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<li class="list-group-item text-muted text-center">Your cart is empty.</li>';
      cartTotal.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cartItemsList.innerHTML = "";
    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><span class="fw-semibold">RM ${item.price.toFixed(2)}</span>`;
      cartItemsList.appendChild(li);
    });

    cartTotal.textContent = `RM ${total.toFixed(2)}`;
  }

  // Add to Cart buttons
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const price = parseFloat(btn.getAttribute("data-price"));
      cart.push({ name, price });
      updateCartUI();

      if (toast && cartToastBody) {
        cartToastBody.textContent = `${name} added to cart!`;
        toast.show();
      }
    });
  });

  // Clear Cart button
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      updateCartUI();
    });
  }

  // Contact form feedback
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (contactSuccess) contactSuccess.classList.remove("d-none");
      contactForm.reset();
    });
  }
});