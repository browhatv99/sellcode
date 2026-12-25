const params = new URLSearchParams(window.location.search);
const orderId = params.get("order_id");

if (!orderId) {
  window.location.replace("./index.html");
} else {
  const productNames = {
    TidyFlow: "TidyFlow Auto",
    PixelVault: "PixelVault Studio",
    ClipVault: "ClipVault Pro",
    DesktopToolkit: "Desktop Toolkit Bundle",
    MultipleApps: "Multiple apps"
  };
  const requestedProduct = params.get("product") || "";
  const productName = productNames[requestedProduct] || requestedProduct || "Your product";
  const licenseKey = "SC-2026-XXXX-XXXX";
  const safeOrderId = orderId.slice(0, 80);

  document.querySelector("#productName").textContent = productName;
  document.querySelector("#orderId").textContent = safeOrderId;

  const receipt = [
    "sellcode demo license receipt",
    `Demo order: ${safeOrderId}`,
    `Product: ${productName}`,
    `Demo license key: ${licenseKey}`,
    "",
    "This is a demo receipt. It is not a payment confirmation or an activation key."
  ].join("\n");
  document.querySelector("#downloadButton").href =
    `data:text/plain;charset=utf-8,${encodeURIComponent(receipt)}`;

  document.querySelector("#copyKey").addEventListener("click", async () => {
    const status = document.querySelector("#copyStatus");

    try {
      await navigator.clipboard.writeText(licenseKey);
      status.textContent = "Demo key copied.";
    } catch {
      status.textContent = "Clipboard access is unavailable. Select the key and copy it manually.";
    }
  });
}
