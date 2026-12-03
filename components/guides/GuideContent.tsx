"use client";

import { useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/components/common/SmoothScroll";
import { cn } from "@/lib/utils";

export type GuideContentStep = {
    title: string;
    content: ReactNode;
};

/** Steps of a guide with a sticky table of contents that follows along, and a reading progress bar. */
export function GuideContent({ steps }: { steps: GuideContentStep[] }) {
    const t = useTranslations("Guides");
    const root = useRef<HTMLDivElement>(null);
    const bar = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    useGSAP(
        () => {
            gsap.fromTo(
                bar.current,
                { scaleX: 0 },
                { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 30%", end: "bottom 70%", scrub: true } },
            );
            gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) =>
                ScrollTrigger.create({
                    trigger: el,
                    start: "top 45%",
                    end: "bottom 45%",
                    onToggle: (self) => self.isActive && setActive(i),
                }),
            );
        },
        { scope: root },
    );

    return (
        <div ref={root} className="container-bte grid gap-12 pb-12 lg:grid-cols-12 lg:gap-10">
            <div className="nav-follow fixed inset-x-0 top-[calc(var(--nav-h)+3px)] z-40 h-1 origin-left bg-gold" ref={bar} aria-hidden />

            <aside className="lg:col-span-3">
                <nav aria-label={t("onThisPage")} className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)]">
                    <p className="label text-xs text-stein">{t("onThisPage")}</p>
                    <ol className="mt-4 flex flex-col border-l-[3px] border-kohle/15">
                        {steps.map((step, i) => (
                            <li key={i}>
                                <a
                                    href={`#step-${i + 1}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToTarget(`#step-${i + 1}`);
                                        history.replaceState(null, "", `#step-${i + 1}`);
                                    }}
                                    aria-current={active === i ? "step" : undefined}
                                    className={cn(
                                        "-ml-[3px] flex gap-3 border-l-[3px] py-2 pl-4 text-[0.9375rem] transition-colors duration-200",
                                        active === i ? "border-gold font-semibold text-kohle" : "border-transparent text-stein hover:text-kohle",
                                    )}
                                >
                                    <span className="label pt-0.5 text-xs">{String(i + 1).padStart(2, "0")}</span>
                                    {step.title}
                                </a>
                            </li>
                        ))}
                    </ol>
                    <p className="label mt-6 text-xs text-stein">{t("progress.label")}</p>
                    <div className="mt-2 flex gap-1" aria-hidden>
                        {steps.map((_, i) => (
                            <span key={i} className={cn("h-2 flex-1 transition-colors duration-300", i <= active ? "bg-gras" : "bg-sand-2")} />
                        ))}
                    </div>
                </nav>
            </aside>

            <div data-steps className="flex min-w-0 flex-col gap-16 lg:col-span-8 lg:col-start-5">
                {steps.map((step, i) => (
                    <section key={i} id={`step-${i + 1}`} data-step className="scroll-mt-32">
                        <h2 className="flex items-center gap-4">
                            <span
                                className={cn(
                                    "frame flex size-12 shrink-0 items-center justify-center font-pixel text-base transition-colors duration-300",
                                    i <= active ? "bg-gold" : "bg-papier",
                                )}
                            >
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="display text-[clamp(1.5rem,2.6vw,2.25rem)]">{step.title}</span>
                        </h2>
                        <div className="guide-prose mt-8">{step.content}</div>
                    </section>
                ))}
            </div>
        </div>
    );
}
