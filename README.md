# sellcode

A static storefront for locally running desktop software.

## Local development

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Vite uses a relative asset base so the built site works from a GitHub Pages project path or a custom domain. Product artwork is stored in `assets/`.

GitHub Actions builds `dist/` and deploys it to GitHub Pages whenever changes are pushed to `main`.

## PromptPay checkout

Product purchase buttons open a PromptPay QR modal with these prices: TidyFlow Auto (฿720), PixelVault Studio (฿500), ClipVault Pro (฿540), or the All-in-One Bundle (฿1,580). The product-specific QR files are optional; add the following local assets to `assets/`:

- `qr-tidyflow.png`
- `qr-pixelvault.png`
- `qr-clipvault.png`
- `qr-bundle.png`

If a product-specific image is missing, the modal tries `assets/qr-promptpay.png`. Add this generic fallback image before accepting payments; without it, the modal shows a QR-unavailable notice. Use real PromptPay QR images that match the displayed recipient and amount.

This static site does not verify payment slips or issue active license keys automatically. Customers must submit their slip for manual verification. The success page accepts `method`, `order_id`, `product`, and `amount_thb` query parameters; a displayed sample key and downloadable receipt are non-activating placeholders. Connect the “Submit your payment slip” link to a real submission channel before launch. Cart checkout supports one individual product or the bundle; for multiple individual products, choose one product or switch to the bundle.
