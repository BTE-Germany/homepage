import { getTranslations } from "next-intl/server";
import Counter from "@/components/brand/Counter";
import Eyebrow from "@/components/brand/Eyebrow";
import Reveal from "@/components/brand/Reveal";
import { CITIES } from "@/lib/cities";
import { getBuilderCount, getWorldSizeGb, yearsSinceStart } from "@/lib/stats";

type Stat = { value: number; label: string; decimals?: number; live?: boolean; compact?: boolean };

/** The project in four numbers, laid out like a table of blocks. Live where we have live data. */
export default async function Stats() {
    const t = await getTranslations("Home.stats");
    const [builders, worldSize] = await Promise.all([getBuilderCount(), getWorldSizeGb()]);

    const stats: Stat[] = [
        builders > 0 ? { value: builders, label: t("builders"), live: true } : { value: 1700, label: t("builders") },
        { value: CITIES.length, label: t("places") },
        worldSize > 0 ? { value: worldSize, label: t("worldSize"), decimals: 0, live: true } : { value: 20000, label: t("discord"), compact: true },
        { value: yearsSinceStart(), label: t("years") },
    ];

    return (
        <section className="container-bte py-24 sm:py-32" aria-labelledby="stats-title">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                <Reveal className="lg:col-span-4 lg:pt-4">
                    <Eyebrow className="text-stein">{t("eyebrow")}</Eyebrow>
                </Reveal>
                <Reveal as="h2" type="lines" className="display text-[clamp(2.25rem,4.5vw,4rem)] lg:col-span-8" id="stats-title">
                    {t("title")}
                </Reveal>
            </div>

            <Reveal type="stagger" className="mt-12 grid grid-cols-2 lg:grid-cols-4">
                {stats.map((s, i) => (
                    <div
                        key={s.label}
                        className="@container relative flex min-h-48 flex-col justify-between gap-8 p-5 shadow-[inset_0_0_0_3px_var(--color-kohle)] sm:min-h-56 sm:p-7 [&:not(:first-child)]:-ml-[3px] max-lg:[&:nth-child(n+3)]:-mt-[3px] max-lg:[&:nth-child(3)]:ml-0"
                    >
                        <p className="order-last -mt-5 text-[0.9375rem] font-medium text-stein sm:-mt-6">{s.label}</p>
                        <div aria-hidden className="label flex items-center justify-between gap-2 text-xs text-stein">
                            <span>{String(i + 1).padStart(2, "0")}</span>
                            {s.live && (
                                <span className="flex items-center gap-1.5 text-tanne">
                                    <span className="size-2 animate-[bte-blink_1.2s_steps(2)_infinite] bg-gras" />
                                    {t("live")}
                                </span>
                            )}
                        </div>
                        <p className="display text-[clamp(1.75rem,24cqi,4rem)] leading-none">
                            <Counter value={s.value} decimals={s.decimals} compact={s.compact} suffix={s.live || i === 1 || i === 3 ? "" : "+"} />
                        </p>
                    </div>
                ))}
            </Reveal>
        </section>
    );
}

/** Same frame as the stats while the live numbers load, so nothing jumps. */
export function StatsSkeleton() {
    return (
        <section className="container-bte py-24 sm:py-32" aria-hidden>
            <div className="h-[clamp(4.5rem,9vw,8rem)]" />
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }, (_, i) => (
                    <div
                        key={i}
                        className="min-h-48 animate-pulse bg-sand-2/50 shadow-[inset_0_0_0_3px_var(--color-kohle)] sm:min-h-56 [&:not(:first-child)]:-ml-[3px] max-lg:[&:nth-child(n+3)]:-mt-[3px] max-lg:[&:nth-child(3)]:ml-0"
                    />
                ))}
            </div>
        </section>
    );
}
