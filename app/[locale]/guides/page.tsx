import Heading from "@/components/animate-ui/primitives/texts/heading";
import { GuideCard } from "@/components/guides/GuideCard";
import { getAllGuidesMeta } from "@/lib/guides/content";
import { getTranslations } from "next-intl/server";

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Guides" });
    const guides = getAllGuidesMeta(locale);
    const categories = [...new Set(guides.map((guide) => guide.category))];

    return (
        <div className="container mx-auto mt-42 md:mt-36 lg:mt-32 flex flex-col items-center gap-16">
            <div className="flex flex-col items-center gap-6">
                <Heading inline>{t("hero.title")}</Heading>
                <p>
                    {t("hero.subText")}
                </p>
            </div>
            {categories.map((category) => (
                <section id={category} key={category} className="flex flex-col items-center gap-10 w-full">
                    <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-4xl font-black uppercase">
                        {t(`${category}.title`)}
                    </h2>
                    <div className="flex flex-wrap justify-center gap-3 w-full text-center">
                        {guides
                            .filter((guide) => guide.category === category)
                            .map((guide) => (
                                <div
                                    key={guide.id}
                                    className="w-full sm:w-[calc(50%-0.375rem)] md:w-[calc(33.333%-0.5rem)]"
                                >
                                    {/* Calculate the width for each tutorial card as if it were in a grid */}
                                    <GuideCard id={guide.id} title={guide.title} description={guide.description} />
                                </div>
                            ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
