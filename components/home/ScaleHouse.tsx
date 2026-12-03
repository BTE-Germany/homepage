"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/pixelate";

// A 12 block tall house. r = roof, w = wall, k = window, d = door, c = chimney.
const HOUSE = [
    ".....rrr.....",
    "....rrrrr.c..",
    "...rrrrrrrc..",
    "..rrrrrrrrr..",
    ".rrrrrrrrrrr.",
    "rrrrrrrrrrrrr",
    ".wwwwwwwwwww.",
    ".wkkwwwwwkkw.",
    ".wkkwwwwwkkw.",
    ".wwwwdddwwww.",
    ".wkkwdddwkkw.",
    ".wkkwdddwkkw.",
];

const H = HOUSE.length;
const W = HOUSE[0].length;

function color(ch: string, x: number, y: number) {
    const odd = (x + y) % 2 === 1;
    switch (ch) {
        case "r":
            return odd ? "#c42530" : "#e63c45";
        case "w":
            return odd ? "#e9ddc7" : "#fffbf3";
        case "k":
            return "#1d2a75";
        case "d":
            return "#202020";
        case "c":
            return "#6e675b";
        default:
            return null;
    }
}

// Blocks in build order: bottom row first, left to right.
const BLOCKS = HOUSE.flatMap((row, y) => [...row].map((ch, x) => ({ x, y, fill: color(ch, x, y) })))
    .filter((b): b is { x: number; y: number; fill: string } => b.fill !== null)
    .sort((a, b) => b.y - a.y || a.x - b.x);

/**
 * A house that builds itself block by block while you scroll through `trigger`,
 * next to a ruler. It makes "1 block = 1 metre" visible.
 */
export default function ScaleHouse({ trigger, caption }: { trigger: string; caption: string }) {
    const root = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState(H);

    useGSAP(
        () => {
            if (prefersReducedMotion()) return;
            const blocks = gsap.utils.toArray<SVGRectElement>("[data-block]");
            let shown = 0;
            const mm = gsap.matchMedia();
            const build = (scrollTrigger: ScrollTrigger.Vars) =>
                gsap
                    .timeline({ scrollTrigger })
                    .from(blocks, { autoAlpha: 0, y: -1.5, duration: 0.2, ease: "power2.in", stagger: 0.05 })
                    .eventCallback("onUpdate", function (this: gsap.core.Timeline) {
                        const placed = Math.round(this.progress() * blocks.length);
                        const next = placed === 0 ? 0 : H - BLOCKS[Math.min(placed, BLOCKS.length) - 1].y;
                        // Only re-render when the height in metres actually changes.
                        if (next !== shown) setHeight((shown = next));
                    });

            // Desktop: scrubbed against the facts column. Mobile: plays once when visible.
            mm.add("(min-width: 1024px)", () => {
                // The facts column lives outside this component, so look it up globally.
                build({ trigger: document.querySelector(trigger), start: "top 60%", end: "bottom 70%", scrub: 0.6 });
            });
            mm.add("(max-width: 1023px)", () => {
                build({ trigger: root.current, start: "top 75%", end: "+=1", toggleActions: "play none none none" }).duration(2.4);
            });
            setHeight(0);
        },
        { scope: root },
    );

    return (
        <div ref={root} className="frame bg-papier p-5 sm:p-7">
            <div className="flex items-stretch gap-4 sm:gap-6">
                {/* Ruler */}
                <div className="relative w-10 shrink-0" aria-hidden>
                    {Array.from({ length: H + 1 }, (_, i) => (
                        <div key={i} className="absolute right-0 flex items-center gap-1.5" style={{ bottom: `${(i / H) * 100}%`, transform: "translateY(50%)" }}>
                            {i % 4 === 0 && <span className="label text-[0.625rem] text-stein">{i}</span>}
                            <span className={i % 4 === 0 ? "h-[3px] w-3 bg-kohle" : "h-[2px] w-1.5 bg-kohle/40"} />
                        </div>
                    ))}
                    <div
                        className="absolute -right-3 flex items-center transition-[bottom] duration-150 ease-[steps(2)]"
                        style={{ bottom: `${(height / H) * 100}%`, transform: "translateY(50%)" }}
                    >
                        <span className="size-0 border-y-[6px] border-l-[8px] border-y-transparent border-l-rot" />
                    </div>
                </div>
                <svg viewBox={`-0.5 -0.5 ${W + 1} ${H + 1}`} className="block h-auto w-full" shapeRendering="crispEdges" role="img" aria-label={caption}>
                    <defs>
                        <pattern id="scale-grid" width="1" height="1" patternUnits="userSpaceOnUse" x="-0.5" y="-0.5">
                            <path d="M1 0H0V1" fill="none" stroke="rgb(32 32 32 / .08)" strokeWidth="0.05" />
                        </pattern>
                    </defs>
                    <rect x="-0.5" y="-0.5" width={W + 1} height={H + 1} fill="url(#scale-grid)" />
                    {BLOCKS.map((b) => (
                        <rect key={`${b.x}-${b.y}`} data-block x={b.x} y={b.y} width={1} height={1} fill={b.fill} />
                    ))}
                    <rect x="-0.5" y={H} width={W + 1} height="0.5" fill="#2d912c" />
                </svg>
            </div>
            <div className="mt-5 flex items-center justify-between gap-4 border-t-[3px] border-kohle pt-4">
                <span className="display text-3xl tabular-nums">{height} m</span>
                <span className="label text-right text-xs text-stein">{caption}</span>
            </div>
        </div>
    );
}
