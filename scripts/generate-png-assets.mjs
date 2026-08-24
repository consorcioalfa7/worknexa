// Convert SVG brand assets to PNG for maximum social platform compatibility.
// OG image must be PNG/JPG for Twitter/Facebook/LinkedIn; apple-touch-icon
// must be PNG for iOS.
import sharp from "sharp";
import { readFileSync, writeFileSync, unlinkSync } from "fs";
import { join } from "path";

const pub = join(process.cwd(), "public");

async function main() {
  // OG image: 1200x630 PNG (Twitter/Facebook/LinkedIn do not reliably render SVG OG)
  const ogSvg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#7c5cff"/>
      <stop offset="0.55" stop-color="#5b8cff"/>
      <stop offset="1" stop-color="#21d4fd"/>
    </linearGradient>
    <radialGradient id="bg" cx="0.2" cy="0.1" r="0.9">
      <stop offset="0" stop-color="#1a1530"/>
      <stop offset="1" stop-color="#06060a"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <g stroke="#ffffff" stroke-opacity="0.04" stroke-width="1">
    <path d="M0 157 H1200 M0 315 H1200 M0 472 H1200 M200 0 V630 M400 0 V630 M600 0 V630 M800 0 V630 M1000 0 V630"/>
  </g>
  <g transform="translate(180 195)">
    <g stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M0 30 L60 220 L160 60 L260 220 L320 30"/>
    </g>
    <g fill="url(#g)">
      <circle cx="0" cy="30" r="11"/>
      <circle cx="160" cy="60" r="11"/>
      <circle cx="320" cy="30" r="11"/>
      <circle cx="60" cy="220" r="9" opacity="0.85"/>
      <circle cx="260" cy="220" r="9" opacity="0.85"/>
    </g>
  </g>
  <text x="600" y="510" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="72" font-weight="700" letter-spacing="-2" fill="#ffffff">WorkNexa</text>
  <text x="600" y="560" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="500" letter-spacing="2" fill="#a0a8c0">BUSINESS AUTOMATION SOFTWARE</text>
</svg>`;
  await sharp(Buffer.from(ogSvg)).png({ quality: 90, compressionLevel: 9 }).toFile(join(pub, "og.png"));
  console.log("OK og.png (1200x630)");

  // apple-touch-icon: 180x180 PNG (iOS does not accept SVG)
  const appleSvg = readFileSync(join(pub, "apple-touch-icon.svg"));
  await sharp(appleSvg, { density: 144 })
    .resize(180, 180, { fit: "contain" })
    .png()
    .toFile(join(pub, "apple-touch-icon.png"));
  console.log("OK apple-touch-icon.png (180x180)");

  // favicon-32.png
  const favSvg = readFileSync(join(pub, "favicon.svg"));
  await sharp(favSvg, { density: 144 })
    .resize(32, 32, { fit: "contain" })
    .png()
    .toFile(join(pub, "favicon-32.png"));
  console.log("OK favicon-32.png (32x32)");

  // icon-192.png and icon-512.png for PWA manifest
  const iconSvg = readFileSync(join(pub, "icon.svg"));
  await sharp(iconSvg, { density: 144 })
    .resize(192, 192, { fit: "contain" })
    .png()
    .toFile(join(pub, "icon-192.png"));
  await sharp(iconSvg, { density: 144 })
    .resize(512, 512, { fit: "contain" })
    .png()
    .toFile(join(pub, "icon-512.png"));
  console.log("OK icon-192.png, icon-512.png");
}

main().catch((e) => { console.error(e); process.exit(1); });
