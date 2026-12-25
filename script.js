const PRODUCTS = {
  tidyflow: {
    name: "TidyFlow Auto",
    amountTHB: 720,
    qr: "assets/qr-tidyflow.png"
  },
  pixelvault: {
    name: "PixelVault Studio",
    amountTHB: 500,
    qr: "assets/qr-pixelvault.png"
  },
  clipvault: {
    name: "ClipVault Pro",
    amountTHB: 540,
    qr: "assets/qr-clipvault.png"
  },
  bundle: {
    name: "All-in-One Bundle",
    amountTHB: 1580,
    qr: "assets/qr-bundle.png"
  }
};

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
const toast = document.querySelector("#toast");
const themeButton = document.querySelector("#themeButton");
const promptPayModal = document.querySelector("#pp-modal");
const promptPayClose = document.querySelector("#pp-close");
const promptPayProductName = document.querySelector("#pp-product-name");
const promptPayAmount = document.querySelector("#pp-amount");
const promptPayQr = document.querySelector("#pp-qr");
const promptPayQrUnavailable = document.querySelector("#pp-qr-unavailable");
const promptPayOrderId = document.querySelector("#pp-order-id");
const promptPayCopyStatus = document.querySelector("#pp-copy-status");
const promptPayCopyButton = document.querySelector("#pp-copy-reference");
const promptPaySlipLink = document.querySelector(".pp-slip-link");
const promptPayConfirm = document.querySelector("#pp-confirm");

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

function formatTHB(amount) {
  return `฿${new Intl.NumberFormat("en-US").format(amount)}`;
}

function createOrderReference() {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "0");
  return `PP-${Date.now().toString(36).toUpperCase()}-${randomPart}`;
}

function openPromptPay(key) {
  const product = PRODUCTS[key];
  if (!product) {
    showToast("That product is not available");
    return;
  }

  const orderReference = createOrderReference();
  promptPayProductName.textContent = product.name;
  promptPayAmount.textContent = `${formatTHB(product.amountTHB)} THB`;
  promptPayOrderId.textContent = orderReference;
  promptPayCopyStatus.textContent = "";
  promptPayQrUnavailable.hidden = true;
  promptPayQr.hidden = false;
  promptPayQr.dataset.fallbackApplied = "false";
  promptPayQr.src = `./${product.qr}`;
  promptPayQr.alt = `PromptPay QR code for ${product.name}, ${formatTHB(product.amountTHB)}`;
  promptPayQr.onerror = () => {
    if (promptPayQr.dataset.fallbackApplied !== "true") {
      promptPayQr.dataset.fallbackApplied = "true";
      promptPayQr.src = "./assets/qr-promptpay.png";
      return;
    }

    promptPayQr.hidden = true;
    promptPayQrUnavailable.hidden = false;
  };
  promptPaySlipLink.href = "#submit-slip";

  const confirmationUrl = new URL("./success.html", window.location.href);
  confirmationUrl.searchParams.set("method", "promptpay");
  confirmationUrl.searchParams.set("order_id", orderReference);
  confirmationUrl.searchParams.set("product", key);
  confirmationUrl.searchParams.set("amount_thb", String(product.amountTHB));
  promptPayConfirm.href = confirmationUrl.href;

  if (!promptPayModal.open) promptPayModal.showModal();
}

function selectBundle() {
  cart.splice(0, cart.length, {
    name: PRODUCTS.bundle.name,
    price: PRODUCTS.bundle.amountTHB,
    product: "bundle",
    isBundle: true
  });
  renderCart();
  showToast("All-in-One Bundle added to your cart");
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
        <small>${formatTHB(item.price)} THB</small>
      </div>
      <button class="remove-item" type="button" data-index="${index}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");

  drawerFooter.hidden = false;
  cartUpsell.hidden = cart.some(item => item.isBundle);
  cartTotal.textContent = formatTHB(cart.reduce((sum, item) => sum + item.price, 0));
}

document.querySelectorAll("[data-pp-product]").forEach(button => {
  button.addEventListener("click", () => openPromptPay(button.dataset.ppProduct));
});

document.querySelectorAll(".cart-add-btn").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.bundle === "true") {
      selectBundle();
      return;
    }

    if (cart.some(item => item.isBundle)) {
      showToast("The bundle is already in your cart");
      return;
    }

    if (cart.some(item => item.product === button.dataset.product)) {
      showToast(`${button.dataset.name} is already in your cart`);
      return;
    }

    cart.push({
      name: button.dataset.name,
      price: Number(button.dataset.price),
      product: button.dataset.product
    });
    renderCart();
    showToast(`${button.dataset.name} added to your cart`);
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
  if (cart.length !== 1) {
    showToast("Choose one product or switch to the All-in-One Bundle");
    return;
  }
  closeCartDrawer();
  openPromptPay(cart[0].product);
});

promptPayClose.addEventListener("click", () => promptPayModal.close());
promptPayModal.addEventListener("click", event => {
  if (event.target === promptPayModal) promptPayModal.close();
});
promptPayCopyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptPayOrderId.textContent);
    promptPayCopyStatus.textContent = "Payment reference copied.";
  } catch {
    promptPayCopyStatus.textContent = "Clipboard access is unavailable. Select and copy the reference.";
  }
});
