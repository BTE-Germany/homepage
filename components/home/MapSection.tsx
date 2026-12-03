import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/brand/Button";
import Eyebrow from "@/components/brand/Eyebrow";
import PixelMap from "@/components/brand/PixelMap";
import Reveal from "@/components/brand/Reveal";
import { ExternalLink } from "@/components/brand/icons";
import { CITIES } from "@/lib/cities";
import CityRotator from "./CityRotator";

export default async function MapSection() {
    const t = await getTranslations("Home.map");

    return (
        <section className="on-dark bg-tiefsee text-sand" aria-labelledby="map-title">
            <div className="container-bte grid gap-14 py-24 sm:py-32 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                    <Reveal>
                        <Eyebrow className="text-sand/60" square="bg-gold">
                            {t("eyebrow")}
                        </Eyebrow>
                    </Reveal>
                    <Reveal as="h2" type="lines" id="map-title" className="display mt-6 text-[clamp(2.5rem,5vw,4.5rem)]">
                        {t("title", { count: CITIES.length })}
                    </Reveal>
                    <Reveal>
                        <p className="mt-7 max-w-md text-lg text-sand/75">{t("paragraph")}</p>
                    </Reveal>
                    <Reveal>
                        <p className="display mt-10 text-[clamp(1.375rem,2.2vw,1.75rem)] leading-tight">
                            {t("buildingIn")} <CityRotator />
                        </p>
                    </Reveal>
                    <Reveal type="stagger" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-sand/75">
                        <span className="flex items-center gap-2">
                            <span aria-hidden className="size-3 bg-gold" />
                            {t("legendBuilt")}
                        </span>
                        <span className="flex items-center gap-2">
                            <span aria-hidden className="size-3 bg-rot" />
                            {t("legendHot")}
                        </span>
                        <span className="flex items-center gap-2">
                            <span aria-hidden className="size-3 bg-sand/15" />
                            {t("legendLand")}
                        </span>
                    </Reveal>
                    <Reveal className="mt-10">
                        <ButtonLink href="https://map.bte-germany.de" variant="ghost" iconRight={ExternalLink}>
                            {t("liveMap")}
                        </ButtonLink>
                    </Reveal>
                </div>
                <div className="mx-auto w-full max-w-xl lg:col-span-6 lg:col-start-7">
                    <PixelMap tone="dark" />
                </div>
            </div>
        </section>
    );
}
