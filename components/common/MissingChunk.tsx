"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/pixelate";

const COLS = 10;
const ROWS = 8;
// The 4 × 4 chunk in the middle that never loaded.
const isHole = (x: number, y: number) => x >= 3 && x <= 6 && y >= 2 && y <= 5;
const TONES = ["bg-gras", "bg-tanne", "bg-gras", "bg-bernstein", "bg-gras", "bg-tanne"];

/** A patch of terrain with a chunk missing. Blocks keep trying to fill the hole and fall out again. */
export default function MissingChunk() {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (prefersReducedMotion()) return;
            const holes = gsap.utils.toArray<HTMLElement>("[data-hole]");
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
            tl.fromTo(holes, { y: -120, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, ease: "steps(5)", stagger: { each: 0.06, from: "random" } })
                .to(holes, { y: 160, autoAlpha: 0, duration: 0.4, ease: "steps(5)", stagger: { each: 0.04, from: "random" } }, "+=0.9");
        },
        { scope: root },
    );

    return (
        <div ref={root} aria-hidden className="frame grid aspect-[10/8] w-full grid-cols-10 gap-1 overflow-hidden bg-papier p-1">
            {Array.from({ length: COLS * ROWS }, (_, i) => {
                const x = i % COLS;
                const y = Math.floor(i / COLS);
                if (isHole(x, y)) {
                    return (
                        <span key={i} className="relative shadow-[inset_0_0_0_2px_color-mix(in_srgb,var(--color-rot)_45%,transparent)]">
                            <span data-hole className="absolute inset-0 bg-stein opacity-0" />
                        </span>
                    );
                }
                return <span key={i} className={y < 2 ? TONES[(x * 7 + y * 3) % TONES.length] : (x + y) % 3 === 0 ? "bg-stein" : "bg-kohle/70"} />;
            })}
        </div>
    );
}
