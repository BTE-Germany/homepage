// Builds the CI document: inlines icons and map data, then prints the PDF.
//
//   pnpm brand:pdf
//
// Needs a Chromium for Playwright (`pnpm exec playwright-core install chromium`)
// or CHROMIUM_PATH pointing to an existing Chrome/Chromium binary.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(dir, "../..");

const iconSvg = (name) =>
    fs
        .readFileSync(path.join(root, "node_modules/pixelarticons/svg", `${name}.svg`), "utf8")
        .replace("<svg ", '<svg class="ico" aria-hidden="true" ');

const ICON_SHEET = [
    "map", "map-pin", "compass", "book-open", "users", "user", "mail", "home",
    "discord", "youtube", "instagram", "tiktok", "copy", "check", "arrow-right", "external-link",
    "building", "castle", "tree", "flag", "trophy", "calendar", "clock", "search",
];

let html = fs.readFileSync(path.join(dir, "index.src.html"), "utf8");
html = html.replace(/<!--icon:([a-z0-9-]+)-->/g, (_, name) => iconSvg(name));
html = html.replace(/<!--icon(\d+):([a-z0-9-]+)-->/g, (_, size, name) =>
    iconSvg(name).replace('class="ico"', `style="width:${size}px; height:${size}px; fill:var(--kohle)"`),
);
html = html.replace(
    "<!-- ICONS -->",
    ICON_SHEET.map(
        (name) =>
            `<div class="frame" style="background:var(--papier); aspect-ratio:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2.5mm">${iconSvg(name).replace('class="ico"', 'style="width:12mm; height:12mm; fill:var(--kohle)"')}<span class="num muted" style="font-size:5.5pt">${name}</span></div>`,
    ).join(""),
);
fs.writeFileSync(path.join(dir, "index.html"), html);

// Map data, taken from the same generated file the website uses.
const grid = fs.readFileSync(path.join(root, "lib/germanyGrid.ts"), "utf8");
const pick = (re) => grid.match(re)[1];
fs.writeFileSync(
    path.join(dir, "germany.js"),
    `window.GERMANY = { w: ${pick(/GRID_WIDTH = (\d+)/)}, h: ${pick(/GRID_HEIGHT = (\d+)/)}, land: ${pick(/LAND: [^=]+= (\[.*?\]);/s)}, built: ${pick(/BUILT: [^=]+= (\[.*?\]);/s)} };\n`,
);

if (process.argv.includes("--html-only")) process.exit(0);

const { chromium } = require("playwright-core");
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage();
await page.goto(`file://${path.join(dir, "index.html")}`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
    path: path.join(dir, "BTE-Germany-Corporate-Identity.pdf"),
    width: "297mm",
    height: "210mm",
    printBackground: true,
    preferCSSPageSize: true,
});

if (process.argv.includes("--previews")) {
    // One PNG per page, handy for reviewing the layout.
    await page.setViewportSize({ width: 1123, height: 794 });
    await page.emulateMedia({ media: "print" });
    const pages = await page.$$(".page");
    fs.mkdirSync(path.join(dir, "previews"), { recursive: true });
    for (const [i, p] of pages.entries()) {
        await p.screenshot({ path: path.join(dir, "previews", `${String(i + 1).padStart(2, "0")}.png`) });
    }
}
await browser.close();
console.log("CI written to brand/ci/BTE-Germany-Corporate-Identity.pdf");
