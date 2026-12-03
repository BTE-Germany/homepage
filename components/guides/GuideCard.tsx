import { getTranslations } from "next-intl/server";
import SmartLink from "@/components/common/SmartLink";
import { ArrowRight } from "@/components/brand/icons";
import type { GuideMeta } from "@/lib/guides/content";
import { GuideIcon } from "./guideIcons";
import { cn } from "@/lib/utils";

const TONES = ["bg-gold", "bg-gras text-papier", "bg-rot text-papier", "bg-ozean text-sand"];

export async function GuideCard({ guide, index, numbered }: { guide: GuideMeta; index: number; numbered?: boolean }) {
    const t = await getTranslations("Guides");

    return (
        <SmartLink href={`/guides/${guide.id}`} className="group flex h-full">
            <article className="raised raised-hover flex w-full flex-col bg-papier p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                    <span className={cn("frame flex size-14 items-center justify-center", TONES[index % TONES.length])}>
                        <GuideIcon id={guide.id} />
                    </span>
                    {numbered && (
                        <span className="display text-5xl leading-none text-kohle/12 transition-colors duration-300 group-hover:text-kohle">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                    )}
                </div>
                <h3 className="display mt-8 text-2xl">{guide.title}</h3>
                <p className="mt-3 flex-1 text-stein">{guide.description}</p>
                <div className="label mt-8 flex items-center justify-between gap-4 text-xs text-stein">
                    <span>
                        {t("readTime", { min: guide.readMinutes })} · {t("steps", { count: guide.stepCount })}
                    </span>
                    <ArrowRight aria-hidden width={24} height={24} className="text-kohle transition-transform duration-200 ease-snap group-hover:translate-x-1.5" />
                </div>
            </article>
        </SmartLink>
    );
}
