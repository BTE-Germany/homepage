"use client";

import { useRef } from "react";
import { useLocale } from "next-intl";
import { gsap, ScrollTrigger, useGSAP, EASE } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/pixelate";

/** A number that counts up once when it scrolls into view. Server-rendered with the final value. */
export default function Counter({
    value,
    decimals = 0,
    suffix = "",
    compact = false,
}: {
    value: number;
    decimals?: number;
    suffix?: string;
    /** Show thousands as "20k". Used for large, rounded numbers so they fit their cell. */
    compact?: boolean;
}) {
    const locale = useLocale();
    const ref = useRef<HTMLSpanElement>(null);
    const format = (v: number) =>
        compact
            ? `${Math.round(v / 1000)}k${suffix}`
            : new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(v) + suffix;

    useGSAP(() => {
        const el = ref.current;
        if (!el || prefersReducedMotion()) return;
        const state = { v: 0 };
        el.textContent = format(0);
        ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () => gsap.to(state, { v: value, duration: 1.2, ease: EASE.glide, onUpdate: () => (el.textContent = format(state.v)) }),
        });
    });

    return (
        <span ref={ref} className="tabular-nums">
            {format(value)}
        </span>
    );
}
