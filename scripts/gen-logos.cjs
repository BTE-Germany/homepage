// Builds the logo lockups in brand/logo from the pixel globe and the brand fonts.
//
// usage: NODE_PATH=<dir with opentype.js@1> node scripts/gen-logos.cjs <fontDir>
//
// <fontDir> needs static TTF instances from Google Fonts:
//   Archivo_wdth_wght_125_800.ttf   (Archivo, width 125, weight 800)
//   Silkscreen_wght_400.ttf         (Silkscreen Regular)
const fs = require("fs");
const path = require("path");
const opentype = require("opentype.js");
const fontDir = process.argv[2];
const display = opentype.loadSync(path.join(fontDir, "Archivo_wdth_wght_125_800.ttf"));
const pixel = opentype.loadSync(path.join(fontDir, "Silkscreen_wght_400.ttf"));
const readInner = (f) => fs.readFileSync(path.join(__dirname, "../public/brand", f), "utf8").replace(/^<svg[^>]*>|<\/svg>$/g, "");
const GLOBE = { art: readInner("globe.svg"), units: 32 };
// On dark backgrounds the globe gets a one-pixel sandstone outline.
const GLOBE_OUTLINE = { art: readInner("globe-outline.svg"), units: 34 };

function textPath(font, text, size, tracking = 0) {
    let x = 0;
    let top = 0;
    const parts = [];
    const glyphs = font.stringToGlyphs(text);
    glyphs.forEach((g, i) => {
        const gp = g.getPath(x, 0, size);
        top = Math.min(top, gp.getBoundingBox().y1);
        parts.push(gp.toPathData(2));
        let adv = (g.advanceWidth / font.unitsPerEm) * size;
        if (i < glyphs.length - 1) adv += (font.getKerningValue(g, glyphs[i + 1]) / font.unitsPerEm) * size;
        x += adv + tracking * size;
    });
    return { d: parts.join(""), width: x - tracking * size, top: -top };
}

const capH = (font, size) => (font.tables.os2.sCapHeight / font.unitsPerEm) * size;

// Line 1 "BuildTheEarth", line 2 "GERMANY" in pixel type, tracked out to the same width.
const l1Size = 100;
const l1 = textPath(display, "BuildTheEarth", l1Size, -0.01);
const l1Cap = l1.top; // tallest ascender, so nothing gets clipped
const probe = textPath(pixel, "GERMANY", 100, 0);
const l2Size = (100 * l1.width * 0.7) / probe.width;
const l2Raw = textPath(pixel, "GERMANY", l2Size, 0);
const tracking = (l1.width - l2Raw.width) / (6 * l2Size);
const l2 = textPath(pixel, "GERMANY", l2Size, tracking);
const l2Cap = capH(pixel, l2Size);
const gap = 26;
const blockH = l1Cap + gap + l2Cap;
const ascTop = (display.tables.hhea.ascender / display.unitsPerEm) * l1Size;

function lockup(color, { stacked = false, globe = GLOBE } = {}) {
    if (!stacked) {
        const g = blockH * 1.18; // globe slightly taller than text block, optically centred
        const pad = g * 0.28;
        const tx = g + pad;
        const ty = (g - blockH) / 2;
        const w = tx + l1.width;
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${g.toFixed(1)}">` +
            `<g transform="scale(${(g / globe.units).toFixed(4)})" shape-rendering="crispEdges">${globe.art}</g>` +
            `<path fill="${color}" transform="translate(${tx.toFixed(1)} ${(ty + l1Cap).toFixed(1)})" d="${l1.d}"/>` +
            `<path fill="${color}" transform="translate(${tx.toFixed(1)} ${(ty + l1Cap + gap + l2Cap).toFixed(1)})" d="${l2.d}"/></svg>`;
    }
    const g = blockH * 2.2;
    const w = Math.max(l1.width, g);
    const gx = (w - g) / 2;
    const ty = g + blockH * 0.55;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${(ty + blockH).toFixed(1)}">` +
        `<g transform="translate(${gx.toFixed(1)} 0) scale(${(g / globe.units).toFixed(4)})" shape-rendering="crispEdges">${globe.art}</g>` +
        `<path fill="${color}" transform="translate(${((w - l1.width) / 2).toFixed(1)} ${(ty + l1Cap).toFixed(1)})" d="${l1.d}"/>` +
        `<path fill="${color}" transform="translate(${((w - l2.width) / 2).toFixed(1)} ${(ty + l1Cap + gap + l2Cap).toFixed(1)})" d="${l2.d}"/></svg>`;
}

function wordmark(color) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l1.width.toFixed(1)} ${blockH.toFixed(1)}">` +
        `<path fill="${color}" transform="translate(0 ${l1Cap.toFixed(1)})" d="${l1.d}"/>` +
        `<path fill="${color}" transform="translate(0 ${(l1Cap + gap + l2Cap).toFixed(1)})" d="${l2.d}"/></svg>`;
}

const out = path.join(__dirname, "../brand/logo");
const INK = "#202020";
const SAND = "#F4ECDD";
fs.writeFileSync(`${out}/bte-germany-lockup.svg`, lockup(INK));
fs.writeFileSync(`${out}/bte-germany-lockup-inverse.svg`, lockup(SAND, { globe: GLOBE_OUTLINE }));
fs.writeFileSync(`${out}/bte-germany-stacked.svg`, lockup(INK, { stacked: true }));
fs.writeFileSync(`${out}/bte-germany-stacked-inverse.svg`, lockup(SAND, { stacked: true, globe: GLOBE_OUTLINE }));
fs.writeFileSync(`${out}/bte-germany-wordmark.svg`, wordmark(INK));
fs.writeFileSync(`${out}/bte-germany-wordmark-inverse.svg`, wordmark(SAND));
fs.copyFileSync(path.join(__dirname, "../public/brand/globe.svg"), `${out}/bte-germany-globe.svg`);
fs.copyFileSync(path.join(__dirname, "../public/brand/globe-outline.svg"), `${out}/bte-germany-globe-outline.svg`);
fs.copyFileSync(`${out}/bte-germany-lockup.svg`, path.join(__dirname, "../public/brand/lockup.svg"));
fs.copyFileSync(`${out}/bte-germany-lockup-inverse.svg`, path.join(__dirname, "../public/brand/lockup-inverse.svg"));
console.log("ok", { l1: l1.width.toFixed(0), blockH: blockH.toFixed(0), ascTop: ascTop.toFixed(0) });
