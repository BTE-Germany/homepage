import { getTranslations } from "next-intl/server";
import Eyebrow from "@/components/brand/Eyebrow";
import Reveal from "@/components/brand/Reveal";
import { Gps, Scale, Wall } from "@/components/brand/icons";
import ScaleHouse from "./ScaleHouse";

/** "1:1 means 1:1": three facts, and a house that builds itself while you read them. */
export default async function About() {
    const t = await getTranslations("Home.about");
    const facts = [
        { key: "scale", icon: Scale },
        { key: "coords", icon: Gps },
        { key: "terrain", icon: Wall },
    ] as const;

    return (
        <section className="container-bte grid gap-12 py-24 sm:py-32 lg:grid-cols-12 lg:gap-16" aria-labelledby="about-title">
            <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
                    <ScaleHouse trigger="#about-facts" caption={t("facts.scale.title")} />
                </div>
            </div>

            <div className="lg:col-span-7">
                <Reveal>
                    <Eyebrow className="text-stein" square="bg-gras">
                        {t("eyebrow")}
                    </Eyebrow>
                </Reveal>
                <Reveal as="h2" type="lines" id="about-title" className="display mt-6 text-[clamp(2.75rem,6vw,5.5rem)]">
                    {t("title")}
                </Reveal>
                <Reveal>
                    <p className="mt-7 max-w-2xl text-lg sm:text-xl">{t("paragraph")}</p>
                </Reveal>

                <ol id="about-facts" className="mt-16 flex flex-col">
                    {facts.map(({ key, icon: Icon }, i) => (
                        <Reveal
                            as="li"
                            key={key}
                            className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t-[3px] border-kohle py-10 lg:min-h-[30vh] lg:py-12"
                        >
                            <span className="frame row-span-2 flex size-14 items-center justify-center bg-gold">
                                <Icon aria-hidden width={24} height={24} />
                            </span>
                            <h3 className="display flex items-baseline gap-4 text-[clamp(1.5rem,2.6vw,2.25rem)]">
                                <span className="label text-sm text-stein">{String(i + 1).padStart(2, "0")}</span>
                                {t(`facts.${key}.title`)}
                            </h3>
                            <p className="max-w-lg text-lg text-stein">{t(`facts.${key}.text`)}</p>
                        </Reveal>
                    ))}
                </ol>
            </div>
        </section>
    );
}
