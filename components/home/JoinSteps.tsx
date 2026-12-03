import { getTranslations } from "next-intl/server";
import Eyebrow from "@/components/brand/Eyebrow";
import Reveal from "@/components/brand/Reveal";
import SmartLink from "@/components/common/SmartLink";
import { ArrowRight, Gamepad, Pencil, Trophy } from "@/components/brand/icons";

const STEPS = [
    { key: "visit", href: "/guides/visit-the-server", icon: Gamepad, tone: "bg-gold" },
    { key: "plot", href: "/guides/plotsystem", icon: Pencil, tone: "bg-gras text-papier" },
    { key: "apply", href: "/guides/become-a-builder", icon: Trophy, tone: "bg-rot text-papier" },
] as const;

export default async function JoinSteps() {
    const t = await getTranslations("Home.join");

    return (
        <section className="container-bte py-24 sm:py-32" aria-labelledby="join-title">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                <Reveal className="lg:col-span-4 lg:pt-4">
                    <Eyebrow className="text-stein" square="bg-gold">
                        {t("eyebrow")}
                    </Eyebrow>
                </Reveal>
                <Reveal as="h2" type="lines" id="join-title" className="display text-[clamp(2.25rem,4.5vw,4rem)] lg:col-span-8">
                    {t("title")}
                </Reveal>
            </div>

            <Reveal as="ol" type="stagger" className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
                {STEPS.map(({ key, href, icon: Icon, tone }, i) => (
                    <li key={key} className="relative">
                        <SmartLink href={href} className="group flex h-full flex-col">
                            <div className="raised raised-hover flex h-full flex-col bg-papier p-6 sm:p-7">
                                <div className="flex items-start justify-between">
                                    <span className={`frame flex size-16 items-center justify-center ${tone}`}>
                                        <Icon aria-hidden width={48} height={48} className="size-10" />
                                    </span>
                                    <span className="display text-[3.5rem] leading-none text-kohle/12 transition-colors duration-300 group-hover:text-kohle">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                <h3 className="display mt-10 text-[1.75rem]">{t(`steps.${key}.title`)}</h3>
                                <p className="mt-3 flex-1 text-stein">{t(`steps.${key}.text`)}</p>
                                <span className="label mt-8 flex items-center gap-2 text-xs">
                                    {t("cta")}
                                    <ArrowRight aria-hidden width={24} height={24} className="transition-transform duration-200 ease-snap group-hover:translate-x-1.5" />
                                </span>
                            </div>
                        </SmartLink>
                        {i < STEPS.length - 1 && (
                            <span aria-hidden className="absolute top-14 -right-6 hidden w-6 justify-center md:flex lg:-right-10 lg:w-10">
                                <span className="flex gap-1">
                                    <span className="size-1.5 bg-kohle" />
                                    <span className="size-1.5 bg-kohle" />
                                    <span className="size-1.5 bg-kohle/40" />
                                </span>
                            </span>
                        )}
                    </li>
                ))}
            </Reveal>
        </section>
    );
}
