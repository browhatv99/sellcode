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

The checkout and `success.html` page are previews only. The displayed license key and downloadable receipt are demos; payment processing, real license issuance, and app installer downloads are not connected.
