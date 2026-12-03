// Vectorises public/logo.png (32x32 pixel art at 8px per pixel) into SVGs.
// usage: node scripts/gen-globe.cjs   (needs sharp, which ships with Next.js)
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.join(__dirname, "..");
const N = 32;
const P = 8;

function toSvg(grid, size) {
    const byColor = {};
    for (let y = 0; y < size; y++) {
        let x = 0;
        while (x < size) {
            const c = grid[y][x];
            let l = 1;
            while (x + l < size && grid[y][x + l] === c) l++;
            if (c) (byColor[c] ??= []).push(`M${x} ${y}h${l}v1h-${l}z`);
            x += l;
        }
    }
    const paths = Object.entries(byColor).map(([c, d]) => `<path fill="${c}" d="${d.join("")}"/>`).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">${paths}</svg>`;
}

(async () => {
    const { data, info } = await sharp(path.join(root, "public/logo.png")).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const grid = [...Array(N)].map((_, y) =>
        [...Array(N)].map((_, x) => {
            const i = ((y * P + 4) * info.width + (x * P + 4)) * 4;
            if (data[i + 3] < 128) return null;
            return "#" + [data[i], data[i + 1], data[i + 2]].map((v) => v.toString(16).padStart(2, "0")).join("");
        }),
    );
    fs.writeFileSync(path.join(root, "public/brand/globe.svg"), toSvg(grid, N));

    // Outlined variant for dark backgrounds: one sandstone pixel around the silhouette.
    const M = N + 2;
    const outlined = [...Array(M)].map((_, y) => [...Array(M)].map((_, x) => grid[y - 1]?.[x - 1] ?? null));
    const ring = outlined.map((row, y) =>
        row.map((c, x) => (c ? c : [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => outlined[y + dy]?.[x + dx]) ? "#F4ECDD" : null)),
    );
    fs.writeFileSync(path.join(root, "public/brand/globe-outline.svg"), toSvg(ring, M));
    console.log("ok");
})();
