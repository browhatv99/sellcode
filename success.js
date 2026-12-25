const params = new URLSearchParams(window.location.search);
const method = (params.get("method") || "").trim().toLowerCase();
const orderId = (params.get("order_id") || "").trim();

if (!orderId) {
  window.location.replace("./index.html");
} else {
  const productNames = {
    tidyflow: "TidyFlow Auto",
    pixelvault: "PixelVault Studio",
    clipvault: "ClipVault Pro",
    bundle: "All-in-One Bundle",
    TidyFlow: "TidyFlow Auto",
    PixelVault: "PixelVault Studio",
    ClipVault: "ClipVault Pro",
    DesktopToolkit: "All-in-One Bundle",
    MultipleApps: "Multiple apps"
  };
  const requestedProduct = (params.get("product") || "").trim();
  const productName = productNames[requestedProduct] || "Your product";
  const licenseKey = "SC-2026-XXXX-XXXX";
  const safeOrderId = orderId.slice(0, 80);
  const amountParam = (params.get("amount_thb") || "").trim();
  const parsedAmountTHB = /^\d+$/.test(amountParam) ? Number(amountParam) : NaN;
  const amountTHB = Number.isSafeInteger(parsedAmountTHB) ? parsedAmountTHB : null;
  const isPromptPay = method === "promptpay";

  document.querySelector("#productName").textContent = productName;
  document.querySelector("#orderId").textContent = safeOrderId;

  if (isPromptPay) {
    document.querySelector("#orderStatus").textContent = "PENDING SLIP VERIFICATION";
    document.querySelector("#orderStatus").classList.add("pending-status");
    document.querySelector("#successTitle").textContent = "Payment slip review pending";
    const intro = document.querySelector("#successIntro");
    const introProduct = document.createElement("strong");
    introProduct.id = "productName";
    introProduct.textContent = productName;
    intro.replaceChildren(
      document.createTextNode("We received the order details for "),
      introProduct,
      document.createTextNode(". Submit your payment slip so we can verify it before license delivery.")
    );
    document.querySelector("#licenseStatus").textContent = "License key pending approval";
    document.querySelector("#licenseNotice").textContent = "No active license key is issued until payment is verified.";
    document.querySelector("#licenseBadge").textContent = "PENDING";
    document.querySelector("#successNote").textContent =
      "The displayed sample key does not activate software. A license key is not issued automatically; manual slip verification is required first.";
    document.querySelector("#copySummary").hidden = false;
    if (amountTHB !== null) {
      const formattedAmount = `฿${new Intl.NumberFormat("en-US").format(amountTHB)} THB`;
      const amountElement = document.querySelector("#orderAmount");
      amountElement.textContent = `Amount: ${formattedAmount}`;
      amountElement.hidden = false;
    }

    document.querySelector("#copySummary").addEventListener("click", async () => {
      const summary = [
        `Payment slip submission`,
        `Order reference: ${safeOrderId}`,
        `Product: ${productName}`,
        amountTHB === null ? null : `Amount: ฿${new Intl.NumberFormat("en-US").format(amountTHB)} THB`
      ].filter(Boolean).join("\n");
      const status = document.querySelector("#summaryCopyStatus");

      try {
        await navigator.clipboard.writeText(summary);
        status.textContent = "Payment summary copied.";
      } catch {
        status.textContent = "Clipboard access is unavailable. Copy the order details above manually.";
      }
    });
  }

  const receipt = [
    "sellcode license receipt",
    `Order reference: ${safeOrderId}`,
    `Product: ${productName}`,
    amountTHB === null ? null : `Amount: ฿${new Intl.NumberFormat("en-US").format(amountTHB)} THB`,
    isPromptPay ? "Status: Pending slip verification" : null,
    `Sample license key: ${licenseKey}`,
    "",
    "This sample key is not an activation key. Manual verification is required before license delivery."
  ].filter(line => line !== null).join("\n");
  document.querySelector("#downloadButton").href =
    `data:text/plain;charset=utf-8,${encodeURIComponent(receipt)}`;

  document.querySelector("#copyKey").addEventListener("click", async () => {
    const status = document.querySelector("#copyStatus");

    try {
      await navigator.clipboard.writeText(licenseKey);
      status.textContent = "Sample key copied.";
    } catch {
      status.textContent = "Clipboard access is unavailable. Select the key and copy it manually.";
    }
  });
}
