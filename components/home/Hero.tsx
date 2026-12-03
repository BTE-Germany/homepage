import { getTranslations } from "next-intl/server";
import Hero1 from "@/public/hero_images/heroimage1.png";
import Hero2 from "@/public/hero_images/heroimage2.png";
import Hero3 from "@/public/hero_images/heroimage3.png";
import Viaduct from "@/public/carousel_images/carousel1.png";
import { ButtonLink } from "@/components/brand/Button";
import CopyAddress from "@/components/brand/CopyAddress";
import Eyebrow from "@/components/brand/Eyebrow";
import Reveal from "@/components/brand/Reveal";
import { ArrowRight } from "@/components/brand/icons";
import HeroGallery, { type Slide } from "./HeroGallery";
import Stamp from "./Stamp";

const SLIDES: Slide[] = [
    { src: Hero1, place: "Brandenburger Tor", lat: 52.5163, lng: 13.3777 },
    { src: Hero2, place: "Zwinger, Dresden", lat: 51.053, lng: 13.7339 },
    { src: Hero3, place: "Schweriner Schloss", lat: 53.6241, lng: 11.4185 },
    { src: Viaduct, place: "Göltzschtalbrücke", lat: 50.6233, lng: 12.2408 },
];

export default async function Hero() {
    const t = await getTranslations("Home.hero");
    const tm = await getTranslations("Meta");
    const slides = SLIDES.map((s) => ({ ...s, alt: tm("imageAlt", { place: s.place }) }));

    return (
        <section className="container-bte grid gap-10 pt-[calc(var(--nav-h)+2.5rem)] pb-16 lg:min-h-[min(100svh,64rem)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-[calc(var(--nav-h)+1.5rem)] lg:pb-12">
            <div className="@container lg:col-span-5">
                <Reveal on="load">
                    <Eyebrow className="text-stein" square="bg-rot">
                        {t("eyebrow")}
                    </Eyebrow>
                </Reveal>
                <Reveal as="h1" type="lines" on="load" delay={0.05} className="display mt-6 text-[clamp(2.25rem,12.4cqi,5.25rem)]">
                    {t.rich("title", { mark: (chunks) => <span className="mark">{chunks}</span> })}
                </Reveal>
                <Reveal on="load" delay={0.3}>
                    <p className="mt-7 max-w-md text-lg text-stein sm:text-xl">{t("lead")}</p>
                </Reveal>
                <Reveal on="load" type="stagger" delay={0.42} className="mt-9 flex flex-wrap items-end gap-x-5 gap-y-2">
                    <CopyAddress toast="above" />
                    <ButtonLink href="/guides/become-a-builder" variant="ghost" iconRight={ArrowRight}>
                        {t("becomeBuilder")}
                    </ButtonLink>
                </Reveal>
                <Reveal on="load" delay={0.6}>
                    <p className="label mt-2 text-xs text-stein">{t("edition")}</p>
                </Reveal>
            </div>

            <div className="relative lg:col-span-7">
                <HeroGallery slides={slides} className="aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-auto lg:h-[min(calc(100svh-var(--nav-h)-5rem),46rem)]" />
                <Stamp label={t("stamp")} className="absolute -top-5 -left-3 sm:-top-7 sm:-left-7" />
            </div>
        </section>
    );
}
