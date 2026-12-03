"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { BUILT, GRID_HEIGHT, GRID_WIDTH, LAND } from "@/lib/germanyGrid";
import { gsap, useGSAP, EASE } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/pixelate";
import { cn } from "@/lib/utils";

const HOT = 3;
const GAP = 0.1;

type Tone = "light" | "dark";

/** Germany as a grid of blocks. Gold blocks have places under construction, red ones three or more. */
export default function PixelMap({ tone = "dark", className, interactive = true }: { tone?: Tone; className?: string; interactive?: boolean }) {
    const t = useTranslations("Home.map");
    const root = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState<number | null>(null);

    useGSAP(
        () => {
            if (prefersReducedMotion()) return;
            const built = gsap.utils.toArray<SVGRectElement>("[data-built]");
            const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
            tl.from("[data-land-clip]", { attr: { height: 0 }, duration: 0.6, ease: "steps(14)" }).from(
                built,
                { scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: EASE.snap, stagger: { amount: 1.1, from: "random" } },
                "-=0.15",
            );

            // Now and then a random block "pings", like someone placing a block somewhere.
            const ping = () => {
                const el = built[Math.floor(Math.random() * built.length)];
                gsap.fromTo(el, { scale: 1.9 }, { scale: 1, duration: 0.5, ease: "steps(4)", transformOrigin: "50% 50%" });
            };
            const interval = setInterval(() => tl.progress() === 1 && document.visibilityState === "visible" && ping(), 1400);
            return () => clearInterval(interval);
        },
        { scope: root },
    );

    const landColor = tone === "dark" ? "fill-sand/12" : "fill-kohle/10";
    const cell = active !== null ? BUILT[active] : null;

    return (
        <div ref={root} className={cn("relative", className)}>
            <svg
                viewBox={`0 0 ${GRID_WIDTH} ${GRID_HEIGHT}`}
                className="block h-auto w-full overflow-visible"
                role="img"
                aria-label={t("paragraph")}
                onPointerLeave={() => setActive(null)}
            >
                <defs>
                    <clipPath id="land-clip">
                        <rect data-land-clip x="0" y="0" width={GRID_WIDTH} height={GRID_HEIGHT} />
                    </clipPath>
                </defs>
                <g clipPath="url(#land-clip)" className={landColor} shapeRendering="crispEdges">
                    {LAND.map(([x, y]) => (
                        <rect key={`${x}-${y}`} x={x + GAP / 2} y={y + GAP / 2} width={1 - GAP} height={1 - GAP} />
                    ))}
                </g>
                <g shapeRendering="crispEdges">
                    {BUILT.map(([x, y, n], i) => (
                        <rect
                            key={i}
                            data-built
                            x={x + GAP / 2}
                            y={y + GAP / 2}
                            width={1 - GAP}
                            height={1 - GAP}
                            className={cn(n >= HOT ? "fill-rot" : "fill-gold", interactive && "cursor-crosshair")}
                            onPointerEnter={interactive ? () => setActive(i) : undefined}
                        />
                    ))}
                </g>
                {cell && (
                    <rect
                        x={cell[0] - 0.25}
                        y={cell[1] - 0.25}
                        width={1.5}
                        height={1.5}
                        className={cn("pointer-events-none fill-none", tone === "dark" ? "stroke-sand" : "stroke-kohle")}
                        strokeWidth={0.3}
                        shapeRendering="crispEdges"
                    />
                )}
            </svg>
            {cell && (
                <div
                    className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full pb-3"
                    style={{ left: `${((cell[0] + 0.5) / GRID_WIDTH) * 100}%`, top: `${(cell[1] / GRID_HEIGHT) * 100}%` }}
                >
                    <div className="frame bg-papier px-3 py-2 whitespace-nowrap text-kohle">
                        <p className="text-sm font-bold [font-stretch:112%]">{t("tooltip", { count: cell[2] })}</p>
                        <p className="label text-xs text-stein">
                            {cell[3].toFixed(2)} N · {cell[4].toFixed(2)} E
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
