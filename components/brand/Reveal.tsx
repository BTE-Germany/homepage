"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP, EASE, FULL_MOTION, REDUCED_MOTION } from "@/lib/gsap";

gsap.registerPlugin(SplitText);

type Props = {
    children: ReactNode;
    as?: ElementType;
    className?: string;
    /**
     * lines:   headline lines slide up out of a mask
     * up:      the element glides up into place
     * stagger: every direct child glides up, one after another
     */
    type?: "lines" | "up" | "stagger";
    /** Start on scroll (default) or as soon as the page loads. */
    on?: "scroll" | "load";
    delay?: number;
    id?: string;
};

export default function Reveal({ children, as: Tag = "div", className, type = "up", on = "scroll", delay = 0, id }: Props) {
    const ref = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const el = ref.current;
            if (!el) return;
            const mm = gsap.matchMedia();
            const scrollTrigger = on === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined;

            mm.add(FULL_MOTION, () => {
                if (type === "lines") {
                    SplitText.create(el, {
                        type: "lines",
                        mask: "lines",
                        autoSplit: true,
                        linesClass: "reveal-line",
                        onSplit: (self) =>
                            gsap.from(self.lines, { yPercent: 115, duration: 0.9, ease: EASE.glide, stagger: 0.08, delay, scrollTrigger }),
                    });
                    gsap.set(el, { autoAlpha: 1 });
                } else {
                    const targets = type === "stagger" ? el.children : el;
                    gsap.fromTo(
                        targets,
                        { y: 32, autoAlpha: 0 },
                        { y: 0, autoAlpha: 1, duration: 0.8, ease: EASE.glide, stagger: 0.08, delay, scrollTrigger },
                    );
                }
            });
            mm.add(REDUCED_MOTION, () => {
                gsap.fromTo(type === "stagger" ? el.children : el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, scrollTrigger });
            });
        },
        { scope: ref },
    );

    return (
        <Tag ref={ref} className={className} id={id} data-reveal={type}>
            {children}
        </Tag>
    );
}
