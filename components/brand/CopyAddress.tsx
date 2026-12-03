"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/pixelate";
import { cn } from "@/lib/utils";
import { Check, Copy } from "./icons";

const BURST_COLORS = ["#ffce00", "#e63c45", "#2d912c", "#1d2a75", "#ffaf36", "#202020"];

/** Pixel blocks pop out of `origin` like a block breaking in the game. */
function burst(origin: HTMLElement) {
    if (prefersReducedMotion()) return;
    const rect = origin.getBoundingClientRect();
    const layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    layer.style.cssText = `position:fixed;left:${rect.left + rect.width / 2}px;top:${rect.top + rect.height / 2}px;width:0;height:0;pointer-events:none;z-index:100`;
    document.body.appendChild(layer);

    const pieces = Array.from({ length: 14 }, (_, i) => {
        const p = document.createElement("span");
        const size = [8, 8, 12, 12, 16][i % 5];
        p.style.cssText = `position:absolute;left:${-size / 2}px;top:${-size / 2}px;width:${size}px;height:${size}px;background:${BURST_COLORS[i % BURST_COLORS.length]};box-shadow:0 0 0 2px #202020`;
        layer.appendChild(p);
        return p;
    });

    const tl = gsap.timeline({ onComplete: () => layer.remove() });
    pieces.forEach((p) => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
        const dist = 60 + Math.random() * 90;
        const x = Math.cos(angle) * dist;
        const peak = Math.sin(angle) * dist;
        tl.to(p, { x, duration: 0.75, ease: "power1.out" }, 0)
            .to(p, { y: peak, duration: 0.3, ease: "power2.out" }, 0)
            .to(p, { y: peak + 140 + Math.random() * 60, duration: 0.45, ease: "power2.in" }, 0.3)
            .to(p, { rotation: (Math.random() - 0.5) * 180, duration: 0.75, ease: "none" }, 0)
            .to(p, { autoAlpha: 0, duration: 0.15, ease: "steps(2)" }, 0.6);
    });
}

/**
 * The server address with a copy button. It is the most frequent action on
 * the site, so it gets the CI's signature feedback.
 */
export default function CopyAddress({
    address = "bte-germany.de",
    tone = "light",
    toast = "below",
    className,
}: {
    address?: string;
    tone?: "light" | "dark";
    /** Where the "copied" hint pops up. Use "above" when something clickable sits right below. */
    toast?: "above" | "below";
    className?: string;
}) {
    const t = useTranslations("Common");
    const [copied, setCopied] = useState(false);
    const button = useRef<HTMLButtonElement>(null);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    async function copy() {
        try {
            await navigator.clipboard.writeText(address);
        } catch {
            // Clipboard can be blocked (e.g. insecure context). Selecting the text lets people copy by hand.
            const range = document.createRange();
            range.selectNodeContents(button.current!.querySelector("[data-address]")!);
            const sel = window.getSelection();
            sel?.removeAllRanges();
            sel?.addRange(range);
            return;
        }
        if (!copied && button.current) burst(button.current);
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2200);
    }

    return (
        <div className={cn("relative inline-flex flex-col gap-2", className)}>
            <span className={cn("label text-xs", tone === "dark" ? "text-sand/70" : "text-stein")}>{t("serverAddress")}</span>
            <button
                ref={button}
                type="button"
                onClick={copy}
                className={cn(
                    "raised group/copy flex h-14 cursor-pointer items-stretch text-left",
                    tone === "dark" ? "bg-sand text-kohle" : "bg-papier text-kohle",
                )}
                aria-label={`${t("serverAddress")}: ${address}. ${t("copy")}`}
            >
                <span data-address className="flex items-center px-4 font-pixel text-base tracking-wide whitespace-nowrap uppercase sm:px-5 sm:text-lg">
                    {address}
                </span>
                <span
                    className={cn(
                        "flex flex-1 items-center justify-center gap-2 px-4 font-semibold sm:min-w-[8.5rem] sm:px-5 [font-stretch:112%] transition-colors duration-150",
                        copied ? "bg-gras text-papier" : "bg-gold text-kohle",
                    )}
                    style={{ boxShadow: "calc(var(--px) * -1) 0 0 0 var(--color-kohle)" }}
                >
                    {copied ? <Check aria-hidden width={24} height={24} /> : <Copy aria-hidden width={24} height={24} />}
                    <span aria-live="polite">{copied ? t("copied") : t("copy")}</span>
                </span>
            </button>
            {/* A small toast under the button. It floats, so it never shifts the layout around it. */}
            <span
                aria-hidden={!copied}
                className={cn(
                    "frame pointer-events-none absolute left-0 z-20 w-max max-w-[min(22rem,calc(100vw-3rem))] px-3 py-2 text-sm",
                    "transition-[opacity,translate] duration-200 ease-snap",
                    tone === "dark" ? "bg-sand text-kohle" : "bg-kohle text-sand",
                    toast === "above" ? "bottom-full mb-[-0.75rem]" : "top-full mt-4",
                    copied ? "translate-y-0 opacity-100" : toast === "above" ? "translate-y-1 opacity-0" : "-translate-y-1 opacity-0",
                )}
            >
                {t("copiedToast")}
            </span>
        </div>
    );
}
