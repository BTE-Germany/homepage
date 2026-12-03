import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Page from "@/components/common/Page";
import PageHeader from "@/components/common/PageHeader";
import Reveal from "@/components/brand/Reveal";
import { GuideCard } from "@/components/guides/GuideCard";
import { getAllGuidesMeta } from "@/lib/guides/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Meta.guides" });
    return pageMetadata({ locale, path: "/guides", title: t("title"), description: t("description") });
}

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Guides" });
    const guides = getAllGuidesMeta(locale);
    const categories = [...new Set(guides.map((guide) => guide.category))];

    return (
        <Page>
            <PageHeader eyebrow={t("hero.eyebrow")} title={t("hero.title")} lead={t("hero.subText")} />
            <div className="container-bte flex flex-col gap-24 pb-12">
                {categories.map((category) => {
                    const items = guides.filter((g) => g.category === category);
                    return (
                        <section key={category} id={category} aria-labelledby={`${category}-title`} className="scroll-mt-28">
                            <div className="flex items-end justify-between gap-6 border-b-[3px] border-kohle pb-4">
                                <h2 id={`${category}-title`} className="display text-[clamp(1.75rem,3vw,2.5rem)]">
                                    {t(`${category}.title`)}
                                </h2>
                                <span className="label text-xs text-stein">{String(items.length).padStart(2, "0")}</span>
                            </div>
                            <Reveal as="ul" type="stagger" className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {items.map((guide, i) => (
                                    <li key={guide.id}>
                                        <GuideCard guide={guide} index={i} numbered={category === "join"} />
                                    </li>
                                ))}
                            </Reveal>
                        </section>
                    );
                })}
            </div>
        </Page>
    );
}
