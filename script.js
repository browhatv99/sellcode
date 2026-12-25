const cart = [];
const cartButton = document.querySelector("#cartButton");
const cartDrawer = document.querySelector("#cartDrawer");
const closeCart = document.querySelector("#closeCart");
const overlay = document.querySelector("#overlay");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const drawerCount = document.querySelector("#drawerCount");
const drawerFooter = document.querySelector("#drawerFooter");
const cartTotal = document.querySelector("#cartTotal");
const cartUpsell = document.querySelector("#cartUpsell");
const upgradeBundle = document.querySelector("#upgradeBundle");
const checkoutButton = document.querySelector("#checkoutButton");
const checkoutModal = document.querySelector("#checkoutModal");
const closeModal = document.querySelector("#closeModal");
const checkoutForm = document.querySelector("#checkoutForm");
const toast = document.querySelector("#toast");
const themeButton = document.querySelector("#themeButton");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeButton.setAttribute(
    "aria-label",
    document.body.classList.contains("dark") ? "Use light theme" : "Use dark theme"
  );
});

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("visible");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("visible");
  document.body.style.overflow = "";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

function getTotal() {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function selectBundle() {
  if (cart.some(item => item.isBundle)) {
    showToast("The full bundle is already in your cart");
    return;
  }

  cart.splice(0, cart.length, {
    name: "Desktop Toolkit Bundle",
    price: 44,
    detail: "Three app licenses",
    product: "DesktopToolkit",
    isBundle: true
  });
  renderCart();
  showToast("Your cart is now the three-app bundle");
}

function renderCart() {
  cartCount.textContent = cart.length;
  drawerCount.textContent = `(${cart.length})`;

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <span>◇</span>
        <strong>Your cart is empty</strong>
        <p>Add a product to get started.</p>
      </div>`;
    drawerFooter.hidden = true;
      cartUpsell.hidden = true;
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-thumb">&lt;/&gt;</div>
      <div class="cart-item-copy">
        <strong>${item.name}</strong>
        <small>$${item.price} · ${item.detail}</small>
      </div>
      <button class="remove-item" type="button" data-index="${index}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");

  drawerFooter.hidden = false;
  cartUpsell.hidden = cart.some(item => item.isBundle);
  cartTotal.textContent = `$${getTotal()}`;
  document.querySelector("#summaryTotal").textContent = `$${getTotal()}`;
  document.querySelector("#summaryName").textContent = `${cart.length} ${cart.length === 1 ? "product" : "products"}`;
}

document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.bundle === "true") {
      selectBundle();
      return;
    }

    if (cart.some(item => item.isBundle)) {
      showToast("This app is already included in your bundle");
      return;
    }

    if (cart.some(item => item.name === button.dataset.name)) {
      showToast(`${button.dataset.name} is already in your cart`);
      return;
    }

    cart.push({
      name: button.dataset.name,
      price: Number(button.dataset.price),
      detail: "Single-app license",
      product: button.dataset.product
    });
    renderCart();
    showToast(`${button.dataset.name} added to cart`);
  });
});

upgradeBundle.addEventListener("click", selectBundle);

cartItems.addEventListener("click", event => {
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) return;
  cart.splice(Number(removeButton.dataset.index), 1);
  renderCart();
});

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);

checkoutButton.addEventListener("click", () => {
  closeCartDrawer();
  checkoutModal.showModal();
});

closeModal.addEventListener("click", () => checkoutModal.close());

checkoutModal.addEventListener("click", event => {
  if (event.target === checkoutModal) checkoutModal.close();
});

checkoutForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!cart.length) {
    showToast("Add a product before continuing to checkout");
    return;
  }

  const product = cart.length === 1 ? cart[0].product : "MultipleApps";
  window.location.assign(`./success.html?order_id=TEST123&product=${encodeURIComponent(product)}`);
});
