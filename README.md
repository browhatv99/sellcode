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

The storefront uses Stripe test Payment Links. Set each link's post-payment redirect in Stripe to the matching URL below so Stripe returns to `success.html` with the Checkout Session ID:

| Product | Stripe return URL |
| --- | --- |
| TidyFlow Auto | `https://browhatv99.github.io/sellcode/success.html?order_id={CHECKOUT_SESSION_ID}&product=TidyFlow` |
| PixelVault Studio | `https://browhatv99.github.io/sellcode/success.html?order_id={CHECKOUT_SESSION_ID}&product=PixelVault` |
| ClipVault Pro | `https://browhatv99.github.io/sellcode/success.html?order_id={CHECKOUT_SESSION_ID}&product=ClipVault` |
| All-in-One Bundle | `https://browhatv99.github.io/sellcode/success.html?order_id={CHECKOUT_SESSION_ID}&product=DesktopToolkit` |

The links are in Stripe test mode. The success page reads `order_id` and `product` from the return URL. Its sample license key and receipt do not verify payment, issue real licenses, or provide app installers. Cart checkout supports a single product or the bundle; for multiple individual products, choose one product or switch to the all-in-one bundle.
