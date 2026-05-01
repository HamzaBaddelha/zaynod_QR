/*
  1) npm init -y
  2) npm i qrcode
  3) node generate-qr.js
*/

const QRCode = require("qrcode");

const LANDING_PAGE_URL = "https://your-domain.com/";
const OUTPUT_FILE = "zaynod-smart-link-qr.png";

async function generate() {
  if (LANDING_PAGE_URL.includes("your-domain.com")) {
    throw new Error("Set LANDING_PAGE_URL to your real deployed landing page URL first.");
  }

  const options = {
    errorCorrectionLevel: "H",
    margin: 2,
    width: 1200,
    color: {
      dark: "#111111",
      light: "#FFFFFF"
    }
  };

  await QRCode.toFile(OUTPUT_FILE, LANDING_PAGE_URL, options);
  console.log(`QR generated: ${OUTPUT_FILE}`);
  console.log(`Points to: ${LANDING_PAGE_URL}`);
}

generate().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
