"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/pixelate";
import { cn } from "@/lib/utils";

/**
 * An endless strip. It drifts on its own and speeds up (or turns around) with
 * the scroll velocity, so it reacts to the reader. Children are rendered twice.
 */
export function Marquee({ children, className, speed = 50, label }: { children: ReactNode; className?: string; speed?: number; label?: string }) {
    const root = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const el = track.current;
            if (!el || prefersReducedMotion()) return;
            const setX = gsap.quickSetter(el, "x", "px");
            let x = 0;
            let direction = 1;
            let boost = 1;
            let visible = false;

            const st = ScrollTrigger.create({
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                onToggle: (self) => (visible = self.isActive),
                onUpdate: (self) => {
                    const v = self.getVelocity();
                    if (Math.abs(v) > 10) direction = Math.sign(v);
                    boost = Math.max(boost, 1 + Math.min(Math.abs(v) / 300, 6));
                },
            });

            const tick = (_: number, delta: number) => {
                if (!visible) return;
                const half = el.scrollWidth / 2;
                boost += (1 - boost) * 0.06;
                x -= (speed * direction * boost * delta) / 1000;
                x = ((x % half) - half) % half;
                setX(x);
            };
            gsap.ticker.add(tick);
            return () => {
                st.kill();
                gsap.ticker.remove(tick);
            };
        },
        { scope: root },
    );

    return (
        <div ref={root} className={cn("relative flex overflow-hidden", className)} aria-label={label} role={label ? "group" : undefined}>
            <div ref={track} className="flex shrink-0 whitespace-nowrap will-change-transform">
                <div className="flex shrink-0">{children}</div>
                <div className="flex shrink-0" aria-hidden>
                    {children}
                </div>
            </div>
        </div>
    );
}

/** A marquee of words separated by pixel squares. */
export default function Ticker({ items, label, className, speed = 50 }: { items: string[]; label?: string; className?: string; speed?: number }) {
    return (
        <div className={className}>
            {label && <span className="sr-only">{`${label}: ${items.join(", ")}`}</span>}
            <Marquee speed={speed}>
                <span aria-hidden className="flex">
                    {items.map((item, i) => (
                        <span key={i} className="flex items-center gap-6 pr-6">
                            <span>{item}</span>
                            <span className="size-2.5 bg-current" />
                        </span>
                    ))}
                </span>
            </Marquee>
        </div>
    );
}
