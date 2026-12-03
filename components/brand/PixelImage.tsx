"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { playAssemble, prefersReducedMotion, prepareAssemble, COVER } from "@/lib/pixelate";
import { cn } from "@/lib/utils";

type Props = {
    src: StaticImageData | string;
    alt: string;
    sizes?: string;
    priority?: boolean;
    className?: string;
    imageClassName?: string;
    /** When to build the image: as it scrolls into view, right away, or never. */
    reveal?: "scroll" | "load" | "none";
    /** Approximate block size in CSS pixels. */
    cell?: number;
    /** Overlay content, e.g. a coordinate tag. */
    children?: ReactNode;
    notch?: boolean;
    width?: number;
    height?: number;
};

/** A photo that assembles itself block by block. See "Motion" in the CI. */
export default function PixelImage({
    src,
    alt,
    sizes = "100vw",
    priority,
    className,
    imageClassName,
    reveal = "scroll",
    cell = 44,
    children,
    notch = true,
    width,
    height,
}: Props) {
    const root = useRef<HTMLDivElement>(null);
    const img = useRef<HTMLImageElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);

    useGSAP(
        () => {
            const c = canvas.current;
            const el = img.current;
            if (!c || !el || reveal === "none") return;
            if (prefersReducedMotion()) {
                c.style.display = "none";
                gsap.from(el, { autoAlpha: 0, duration: 0.2 });
                return;
            }

            let killed = false;
            const play = async () => {
                try {
                    const state = await prepareAssemble(c, el, cell, COVER);
                    if (!killed) playAssemble(gsap, c, state);
                } catch {
                    // Broken image or no size: just show whatever there is.
                    c.style.display = "none";
                }
            };

            if (reveal === "load") {
                play();
            } else {
                ScrollTrigger.create({ trigger: root.current, start: "top 82%", once: true, onEnter: () => play() });
            }
            return () => {
                killed = true;
            };
        },
        { scope: root },
    );

    return (
        <div ref={root} className={cn("relative overflow-hidden bg-sand-2", notch && "notch", className)}>
            <Image
                ref={img}
                src={src}
                alt={alt}
                sizes={sizes}
                priority={priority}
                placeholder={typeof src === "string" ? undefined : "blur"}
                {...(width && height ? { width, height } : { fill: true })}
                className={cn("object-cover", width && height ? "h-auto w-full" : "", imageClassName)}
            />
            {reveal !== "none" && <canvas ref={canvas} aria-hidden className="pixel-cover pointer-events-none absolute inset-0 size-full" />}
            {children}
        </div>
    );
}
