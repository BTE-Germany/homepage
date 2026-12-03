"use client";

import { useRef } from "react";
import { gsap, useGSAP, EASE } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/pixelate";
import { cn } from "@/lib/utils";

/** The red "1:1" stamp. It thumps onto the photo once, and wobbles when you poke it. */
export default function Stamp({ label, className }: { label: string; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (prefersReducedMotion()) return;
        gsap.from(ref.current, { scale: 1.8, autoAlpha: 0, rotation: -32, duration: 0.5, ease: EASE.snap, delay: 1.2 });
    });

    const wobble = () => {
        if (prefersReducedMotion()) return;
        gsap.fromTo(ref.current, { rotation: -8 }, { keyframes: { rotation: [-14, -2, -10, -6, -8] }, duration: 0.5, ease: "steps(5)" });
    };

    return (
        <div ref={ref} className={cn("z-10", className)} style={{ transform: "rotate(-8deg)" }} onPointerEnter={wobble} aria-hidden>
            <div className="notch flex size-24 flex-col items-center justify-center bg-rot text-papier sm:size-28">
                <span className="display text-[2.25rem] sm:text-[2.75rem]">1:1</span>
                <span className="label text-[0.625rem] sm:text-[0.6875rem]">{label}</span>
            </div>
        </div>
    );
}
