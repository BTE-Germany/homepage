"use client";

import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Heading from "@/components/animate-ui/primitives/texts/heading";
import { useTranslations } from "next-intl";

export type GuideContentStep = {
    title: string;
    content: ReactNode;
};

export function GuideContent({ guideTitle, steps }: { guideTitle: string; steps: GuideContentStep[]; }) {
    const t = useTranslations("Guides");
    const contentRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);

    // 0% once the content's top reaches the viewport top, 100% once its bottom reaches the viewport bottom.
    const { scrollYProgress } = useScroll({ target: contentRef, offset: ["start start", "end end"] });
    useMotionValueEvent(scrollYProgress, "change", (value) => {
        setProgress(Math.round(Math.min(Math.max(value, 0), 1) * 100));
    });

    return (
        <main className="min-w-0 flex-1">
            <div ref={contentRef} className="relative">
                <Heading size="half" inline>
                    {guideTitle}
                </Heading>

                <div className="mt-8 flex flex-col gap-12">
                    {steps.map((step, index) => (
                        <section key={index} id={`step-${index + 1}`} className="scroll-mt-28">
                            <h2 className="mb-6 flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary bg-background text-sm font-semibold text-primary-foreground">
                                    {index + 1}
                                </span>
                                <span className="text-xl font-bold md:text-2xl">{step.title}</span>
                            </h2>

                            <div className="prose prose-invert flex max-w-none flex-col gap-3 prose-headings:text-foreground prose-a:text-primary prose-p:my-0 prose-ul:my-0 prose-ol:my-0 prose-li:my-0.5 [&_li>ul]:my-1 [&_li>ol]:my-1 [&>iframe]:mx-auto [&>iframe]:aspect-video [&>iframe]:h-auto [&>iframe]:w-full [&>iframe]:max-w-xl [&>iframe]:rounded-lg">
                                {step.content}
                            </div>
                        </section>
                    ))}
                </div>
            </div>

            <div className="sticky bottom-0 z-20 mt-8 border-t border-border/70 bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/70">
                <div className="flex items-center justify-between gap-4 py-4">
                    <p className="text-sm font-medium">{t("progress.label")}</p>
                    <div className="flex flex-1 items-center gap-3">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
                        </div>
                        <span className="w-10 text-right text-sm text-muted-foreground">{progress}%</span>
                    </div>
                </div>
            </div>
        </main>
    );
}
