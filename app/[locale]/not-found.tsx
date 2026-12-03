import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/brand/Button";
import Eyebrow from "@/components/brand/Eyebrow";
import { Home } from "@/components/brand/icons";
import MissingChunk from "@/components/common/MissingChunk";

export default async function NotFound() {
    const t = await getTranslations("NotFound");

    return (
        <section className="container-bte grid min-h-[80svh] items-center gap-14 pt-[calc(var(--nav-h)+4rem)] pb-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
                <Eyebrow className="text-stein" square="bg-rot">
                    {t("eyebrow")}
                </Eyebrow>
                <h1 className="display mt-6 text-[clamp(2.75rem,6vw,5.5rem)]">{t("title")}</h1>
                <p className="mt-6 max-w-md text-lg text-stein">{t("text")}</p>
                <ButtonLink href="/" icon={Home} className="mt-10">
                    {t("home")}
                </ButtonLink>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
                <MissingChunk />
            </div>
        </section>
    );
}
