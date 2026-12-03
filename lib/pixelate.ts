/**
 * "Block by block": helpers for the assemble effect. A photo is sampled into a
 * coarse grid of blocks, the blocks are placed in random order and then removed
 * again to reveal the full-resolution image underneath.
 */

export type BlockGrid = { cols: number; rows: number; colors: string[] };

/** Pick a grid with roughly square cells of about `cell` CSS pixels. */
export function gridFor(width: number, height: number, cell = 44) {
    const cols = Math.max(4, Math.round(width / cell));
    const rows = Math.max(3, Math.round(height / (width / cols)));
    return { cols, rows };
}

/** Average colour per cell of the part of `img` that `object-fit: cover` shows in a width × height box. */
export function sampleBlocks(img: HTMLImageElement, width: number, height: number, cols: number, rows: number): BlockGrid {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(width / iw, height / ih);
    const sw = width / scale;
    const sh = height / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;

    // Downscale in two passes so each cell gets a reasonable average.
    const mid = document.createElement("canvas");
    mid.width = cols * 4;
    mid.height = rows * 4;
    const mctx = mid.getContext("2d")!;
    mctx.imageSmoothingQuality = "high";
    mctx.drawImage(img, sx, sy, sw, sh, 0, 0, mid.width, mid.height);

    const small = document.createElement("canvas");
    small.width = cols;
    small.height = rows;
    const sctx = small.getContext("2d", { willReadFrequently: true })!;
    sctx.imageSmoothingQuality = "high";
    sctx.drawImage(mid, 0, 0, cols, rows);

    const data = sctx.getImageData(0, 0, cols, rows).data;
    const colors: string[] = [];
    for (let i = 0; i < data.length; i += 4) colors.push(`rgb(${data[i]} ${data[i + 1]} ${data[i + 2]})`);
    return { cols, rows, colors };
}

export function shuffledOrder(n: number) {
    const order = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
}

/** Turns an order (cell indices) into rank per cell. */
export function ranks(order: number[]) {
    const r = new Array<number>(order.length);
    order.forEach((cell, rank) => (r[cell] = rank));
    return r;
}

export type AssembleState = {
    grid: BlockGrid;
    placeRank: number[];
    clearRank: number[];
    /** Colour behind blocks that are not placed yet, or null for transparent. */
    background: string | null;
};

export function createAssemble(grid: BlockGrid, background: string | null): AssembleState {
    const n = grid.cols * grid.rows;
    return { grid, placeRank: ranks(shuffledOrder(n)), clearRank: ranks(shuffledOrder(n)), background };
}

/**
 * Draws one frame. `place` and `clear` run from 0 to 1: first blocks get placed,
 * then they get cleared to show the photo underneath.
 */
export function drawAssemble(canvas: HTMLCanvasElement, state: AssembleState, place: number, clear: number) {
    const ctx = canvas.getContext("2d")!;
    const { cols, rows, colors } = state.grid;
    const n = cols * rows;
    const placed = Math.round(place * n);
    const cleared = Math.round(clear * n);
    const cw = canvas.width / cols;
    const ch = canvas.height / rows;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < n; i++) {
        if (state.clearRank[i] < cleared) continue;
        const fill = state.placeRank[i] < placed ? colors[i] : state.background;
        if (!fill) continue;
        const x = i % cols;
        const y = Math.floor(i / cols);
        const x0 = Math.floor(x * cw);
        const y0 = Math.floor(y * ch);
        ctx.fillStyle = fill;
        ctx.fillRect(x0, y0, Math.ceil((x + 1) * cw) - x0, Math.ceil((y + 1) * ch) - y0);
    }
}

/** Size a canvas to its box at device resolution. Returns the CSS size. */
export function fitCanvas(canvas: HTMLCanvasElement) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    return { width: rect.width, height: rect.height };
}

/** Resolves once the image has pixels, rejects if it fails to load. */
export function whenLoaded(img: HTMLImageElement) {
    if (img.complete) return img.naturalWidth > 0 ? Promise.resolve() : Promise.reject(new Error("image failed to load"));
    return new Promise<void>((resolve, reject) => {
        img.addEventListener("load", () => resolve(), { once: true });
        img.addEventListener("error", () => reject(new Error("image failed to load")), { once: true });
    });
}

/** Colour of not-yet-placed blocks when an image builds up from nothing. */
export const COVER = "#e9ddc7";

/**
 * Samples `img` into blocks for `canvas`. `background` is the colour behind
 * unplaced blocks (COVER for a first build, null to build over another image).
 * The canvas must be visible so it can be measured.
 */
export async function prepareAssemble(canvas: HTMLCanvasElement, img: HTMLImageElement, cell: number, background: string | null) {
    await whenLoaded(img);
    const box = fitCanvas(canvas);
    if (box.width < 2 || box.height < 2) throw new Error("canvas has no size");
    const { cols, rows } = gridFor(box.width, box.height, cell);
    return createAssemble(sampleBlocks(img, box.width, box.height, cols, rows), background);
}

/**
 * Plays the effect: blocks get placed (0.42 s), `onCovered` runs, then the
 * blocks are cleared (0.5 s). The canvas is hidden when done.
 */
export function playAssemble(gsapApi: typeof import("gsap").gsap, canvas: HTMLCanvasElement, state: AssembleState, onCovered?: () => void) {
    const p = { place: 0, clear: 0 };
    const draw = () => drawAssemble(canvas, state, p.place, p.clear);
    canvas.style.display = "block";
    draw();
    canvas.style.background = "transparent";
    return gsapApi
        .timeline({ onComplete: () => (canvas.style.display = "none") })
        .to(p, { place: 1, duration: 0.42, ease: "steps(10)", onUpdate: draw })
        .add(() => onCovered?.())
        .to(p, { clear: 1, duration: 0.5, ease: "steps(12)", onUpdate: draw }, "+=0.06");
}

export const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
