import { copyFile, mkdir } from "node:fs/promises";

const destinationDirectory = new URL("../dist/assets/", import.meta.url);
await mkdir(destinationDirectory, { recursive: true });
await copyFile(
  new URL("../assets/qr-promptpay.jpg", import.meta.url),
  new URL("qr-promptpay.jpg", destinationDirectory)
);
