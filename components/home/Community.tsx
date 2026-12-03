import { getTranslations } from "next-intl/server";
import CommunityImage from "@/public/community.png";
import { ButtonLink } from "@/components/brand/Button";
import Eyebrow from "@/components/brand/Eyebrow";
import PixelImage from "@/components/brand/PixelImage";
import Reveal from "@/components/brand/Reveal";
import { Discord, Youtube } from "@/components/brand/icons";

export default async function Community() {
    const t = await getTranslations("Home.community");
    const tm = await getTranslations("Meta");

    return (
        <section className="container-bte py-24 sm:py-32" aria-labelledby="community-title">
            <div className="grid lg:grid-cols-12 lg:items-center">
                <PixelImage
                    src={CommunityImage}
                    alt={tm("communityAlt")}
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="aspect-[16/10] w-full lg:col-span-8 lg:col-start-1 lg:row-start-1"
                />
                <Reveal className="on-dark frame relative z-10 -mt-16 mr-4 ml-4 bg-ozean p-7 text-sand sm:p-10 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:m-0">
                    <Eyebrow className="text-sand/60" square="bg-gold">
                        {t("eyebrow")}
                    </Eyebrow>
                    <h2 id="community-title" className="display mt-6 text-[clamp(2.125rem,3.6vw,3.25rem)]">
                        {t("title")}
                    </h2>
                    <p className="mt-5 text-lg text-sand/80">{t("paragraph")}</p>
                    <div className="mt-9 flex flex-wrap gap-4">
                        <ButtonLink href="https://discord.com/invite/btegermany" variant="gold" icon={Discord}>
                            {t("joinDiscord")}
                        </ButtonLink>
                        <ButtonLink href="https://www.youtube.com/@BTEGermany" variant="ghost" icon={Youtube}>
                            {t("youtube")}
                        </ButtonLink>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
