"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { COVER, playAssemble, prefersReducedMotion, prepareAssemble } from "@/lib/pixelate";
import { CoordTag } from "@/components/brand/Tag";
import { cn } from "@/lib/utils";

export type Slide = { src: StaticImageData; place: string; lat: number; lng: number; alt?: string };

const INTERVAL = 6500;

/** The hero photos. Each change rebuilds the picture block by block. */
export default function HeroGallery({ slides, className }: { slides: Slide[]; className?: string }) {
    const root = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const imgs = useRef<(HTMLImageElement | null)[]>([]);
    const [index, setIndex] = useState(0);
    const indexRef = useRef(0);
    // True while a build runs, so two builds never draw on the canvas at once.
    const busy = useRef(true);
    const visible = useRef(true);
    const mounted = useRef(true);
    const timeline = useRef<gsap.core.Timeline | null>(null);

    const show = useCallback((i: number) => {
        indexRef.current = i;
        setIndex(i);
    }, []);

    const build = useCallback(async (i: number, background: string | null, onCovered?: () => void) => {
        const c = canvas.current;
        const img = imgs.current[i];
        if (!c || !img) throw new Error("not mounted");
        const state = await prepareAssemble(c, img, c.getBoundingClientRect().width > 700 ? 56 : 40, background);
        if (!mounted.current) return;
        await new Promise<void>((resolve) => {
            timeline.current = playAssemble(gsap, c, state, onCovered).eventCallback("onComplete", () => {
                c.style.display = "none";
                resolve();
            });
        });
    }, []);

    const goTo = useCallback(
        async (next: number) => {
            if (busy.current || next === indexRef.current) return;
            if (prefersReducedMotion()) return show(next);
            busy.current = true;
            try {
                await build(next, null, () => show(next));
            } catch {
                // Couldn't sample the photo: switch without the effect instead of getting stuck.
                if (canvas.current) canvas.current.style.display = "none";
                show(next);
            } finally {
                busy.current = false;
            }
        },
        [build, show],
    );

    useGSAP(
        () => {
            const c = canvas.current!;
            if (prefersReducedMotion()) {
                c.style.display = "none";
                busy.current = false;
                return;
            }
            build(0, COVER)
                .catch(() => (c.style.display = "none"))
                .finally(() => (busy.current = false));

            gsap.to("[data-parallax]", {
                yPercent: 8,
                ease: "none",
                scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
            });
            ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onToggle: (s) => (visible.current = s.isActive) });
        },
        { scope: root },
    );

    useEffect(() => {
        mounted.current = true;
        const id = setInterval(() => {
            if (!visible.current || document.visibilityState !== "visible") return;
            goTo((indexRef.current + 1) % slides.length);
        }, INTERVAL);
        return () => {
            mounted.current = false;
            clearInterval(id);
            timeline.current?.kill();
        };
    }, [goTo, slides.length]);

    const slide = slides[index];

    return (
        <div ref={root} className={cn("relative", className)}>
            <div className="notch relative size-full overflow-hidden bg-sand-2">
                <div data-parallax className="absolute -inset-y-[6%] inset-x-0">
                    {slides.map((s, i) => (
                        <Image
                            key={s.place}
                            ref={(el) => {
                                imgs.current[i] = el;
                            }}
                            src={s.src}
                            alt={s.alt ?? s.place}
                            fill
                            priority={i === 0}
                            loading={i === 0 ? undefined : "eager"}
                            placeholder="blur"
                            sizes="(min-width: 1024px) 60vw, 100vw"
                            className={cn("object-cover", i === index ? "opacity-100" : "opacity-0")}
                            aria-hidden={i !== index}
                        />
                    ))}
                </div>
                <canvas ref={canvas} aria-hidden className="pixel-cover pointer-events-none absolute inset-0 size-full" />
            </div>

            <div className="absolute bottom-4 left-4 flex items-center gap-3 sm:bottom-6 sm:left-6">
                <CoordTag key={slide.place} compact place={slide.place} lat={slide.lat} lng={slide.lng} className="animate-[bte-tag-in_360ms_var(--ease-snap)]" />
            </div>

            <div className="absolute top-3 right-3 flex gap-1 sm:top-auto sm:right-6 sm:bottom-6 sm:gap-2" role="group" aria-label="Slides">
                {slides.map((s, i) => (
                    <button
                        key={s.place}
                        type="button"
                        onClick={() => goTo(i)}
                        aria-label={s.place}
                        aria-current={i === index}
                        className="group grid size-7 cursor-pointer place-items-center"
                    >
                        <span
                            className={cn(
                                "block size-3 shadow-[0_0_0_2px_var(--color-kohle)] transition-[background-color,scale] duration-200 ease-snap group-hover:scale-125",
                                i === index ? "scale-125 bg-gold" : "bg-sand",
                            )}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
