"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let lenis: Lenis | null = null;

/** Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll() {
    const pathname = usePathname();

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis?.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tick);
            lenis?.destroy();
            lenis = null;
        };
    }, []);

    useEffect(() => {
        // Respect anchors like /guides#join; otherwise every new page starts at the top.
        const target = window.location.hash ? document.querySelector(decodeURIComponent(window.location.hash)) : null;
        if (target instanceof HTMLElement) lenis?.scrollTo(target, { immediate: true, force: true, offset: -96 });
        else lenis?.scrollTo(0, { immediate: true, force: true });
        // New page, new layout: let every trigger measure again once it has painted.
        const id = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(id);
    }, [pathname]);

    return null;
}

/** Stops page scrolling, e.g. while the mobile menu is open. */
export function setScrollLocked(locked: boolean) {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    if (locked) lenis?.stop();
    else lenis?.start();
}

export function scrollToTarget(target: string | HTMLElement | number) {
    if (lenis) lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : -96 });
    else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
    else (typeof target === "string" ? document.querySelector(target) : target)?.scrollIntoView({ behavior: "smooth" });
}
