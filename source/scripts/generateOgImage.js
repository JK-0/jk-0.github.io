/**
 * Rasterizes public/og-image.svg -> public/og-image.png (1200x630) for use as the
 * Open Graph / Twitter social-share image (social platforms don't render SVG).
 *
 * Requires @resvg/resvg-js (it loads font files explicitly, so it works even when
 * fontconfig isn't configured):
 *     npm i -D @resvg/resvg-js
 *     npm run og
 */
const fs = require("fs");
const path = require("path");

let Resvg;
try {
  ({ Resvg } = require("@resvg/resvg-js"));
} catch (_) {
  console.error("Missing dependency. Install it first:  npm i -D @resvg/resvg-js");
  process.exit(1);
}

const fontDirs = [
  "/usr/share/fonts",
  "/usr/local/share/fonts",
  path.join(process.env.HOME || "", ".fonts"),
].filter((d) => d && fs.existsSync(d));

const svgPath = path.join(__dirname, "..", "public", "og-image.svg");
const outPath = path.join(__dirname, "..", "public", "og-image.png");

const svg = fs.readFileSync(svgPath);
const resvg = new Resvg(svg, {
  fitTo: { mode: "width", value: 1200 },
  font: {
    fontDirs,
    loadSystemFonts: true,
    defaultFontFamily: "DejaVu Sans",
  },
});
fs.writeFileSync(outPath, resvg.render().asPng());
console.log("Wrote", outPath);
