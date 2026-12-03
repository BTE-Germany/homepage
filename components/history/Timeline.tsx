"use client";

import { useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import PixelImage from "@/components/brand/PixelImage";
import { cn } from "@/lib/utils";

export type TimelineEntry = {
    date: string;
    image: StaticImageData;
    text: string;
    /** Logos and banners: show the whole image on a dark field instead of cropping it. */
    contain?: boolean;
};

const yearOf = (date: string) => date.match(/\d{4}/)?.[0] ?? "";
const stepEase = (p: number) => Math.round(p * 5) / 5;

/**
 * The history, entry by entry. A big year on the left follows along, and the
 * line on the right fills up block by block as you scroll.
 */
export default function Timeline({ entries, label }: { entries: TimelineEntry[]; label: string }) {
    const root = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    useGSAP(
        () => {
            gsap.fromTo(
                "[data-line-fill]",
                { scaleY: 0 },
                { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-entries]", start: "top 55%", end: "bottom 55%", scrub: 0.3 } },
            );
            gsap.utils.toArray<HTMLElement>("[data-entry]").forEach((el, i) =>
                ScrollTrigger.create({
                    trigger: el,
                    start: "top 55%",
                    end: "bottom 55%",
                    onToggle: (self) => self.isActive && setActive(i),
                }),
            );
        },
        { scope: root },
    );

    const year = yearOf(entries[active].date);

    return (
        <div ref={root} className="container-bte grid gap-10 lg:grid-cols-12">
            <div className="hidden lg:col-span-4 lg:block">
                <div className="sticky top-[calc(var(--nav-h)+3rem)]">
                    <p className="label text-xs text-stein">{label}</p>
                    <div className="relative mt-4 h-[clamp(4.5rem,7.5vw,7.5rem)] overflow-hidden">
                        <AnimatePresence initial={false} mode="popLayout">
                            <motion.p
                                key={year}
                                className="display absolute inset-0 text-[clamp(4.5rem,7.5vw,7.5rem)] leading-none"
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                exit={{ y: "-100%" }}
                                transition={{ duration: 0.4, ease: stepEase }}
                            >
                                {year}
                            </motion.p>
                        </AnimatePresence>
                    </div>
                    <p className="label mt-4 text-sm">{entries[active].date}</p>
                    <div className="mt-8 grid grid-cols-6 gap-1.5" aria-hidden>
                        {entries.map((_, i) => (
                            <span key={i} className={cn("aspect-square transition-colors duration-300", i <= active ? (i === active ? "bg-rot" : "bg-gold") : "bg-sand-2")} />
                        ))}
                    </div>
                </div>
            </div>

            <ol data-entries className="relative lg:col-span-8">
                <span aria-hidden className="absolute top-0 bottom-0 left-[11px] w-[6px] bg-sand-2" />
                <span aria-hidden data-line-fill className="absolute top-0 bottom-0 left-[11px] w-[6px] origin-top bg-gold" />
                {entries.map((entry, i) => (
                    <li key={i} data-entry className="relative grid gap-6 pb-20 pl-14 last:pb-0 sm:pl-16">
                        <span
                            aria-hidden
                            className={cn(
                                "frame absolute top-1 left-0 size-7 transition-colors duration-300",
                                i <= active ? "bg-gold" : "bg-papier",
                                i === active && "bg-rot",
                            )}
                        />
                        <p className="label text-sm">{entry.date}</p>
                        <PixelImage
                            src={entry.image}
                            alt=""
                            sizes="(min-width: 1024px) 55vw, 100vw"
                            className={cn("aspect-[16/9] w-full", entry.contain && "bg-tiefsee")}
                            imageClassName={entry.contain ? "object-contain p-[8%]" : undefined}
                        />
                        <p className="max-w-2xl text-lg">{entry.text}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
}
