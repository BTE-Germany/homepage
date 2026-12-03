import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/common/Page";
import PageHeader from "@/components/common/PageHeader";
import { ButtonLink } from "@/components/brand/Button";
import Reveal from "@/components/brand/Reveal";
import { ArrowRight } from "@/components/brand/icons";
import ImageStrip from "@/components/history/ImageStrip";
import Timeline, { type TimelineEntry } from "@/components/history/Timeline";

import ImgPippen from "@/public/timeline_images/pippen.png";
import ImgBteglogo from "@/public/timeline_images/bteg_logo.png";
import ImgBeilstein from "@/public/timeline_images/beilstein.png";
import ImgSpark from "@/public/timeline_images/spark.png";
import ImgAnniversary from "@/public/timeline_images/bteg_anniversary.png";
import ImgMeersburg from "@/public/timeline_images/meersburg.png";
import ImgTelekom from "@/public/timeline_images/telekom.png";
import ImgBtegThumbnail from "@/public/timeline_images/bteg_thumbnail.jpg";
import ImgEntrup from "@/public/timeline_images/entrup.png";
import ImgAssociation from "@/public/timeline_images/verein.png";
import ImgBteGames from "@/public/timeline_images/bte_games.png";
import ImgExaroton from "@/public/timeline_images/exaroton.png";

const IMAGES = [
    { image: ImgPippen },
    { image: ImgBteglogo },
    { image: ImgBeilstein },
    { image: ImgSpark },
    { image: ImgAnniversary },
    { image: ImgMeersburg },
    { image: ImgTelekom },
    { image: ImgBtegThumbnail },
    { image: ImgEntrup },
    { image: ImgAssociation, contain: true },
    { image: ImgBteGames },
    { image: ImgExaroton, contain: true },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Meta.history" });
    return pageMetadata({ locale, path: "/history", title: t("title"), description: t("description") });
}

export default async function HistoryPage() {
    const t = await getTranslations("History");
    const entries: TimelineEntry[] = IMAGES.map((img, i) => ({
        ...img,
        date: t(`timeline.${i + 1}.date`),
        text: t(`timeline.${i + 1}.info`),
    }));

    return (
        <Page>
            <PageHeader eyebrow={t("hero.eyebrow")} title={t("hero.title")} lead={t("hero.subText")} />
            <ImageStrip />
            <div className="mt-24 sm:mt-32">
                <Timeline entries={entries} label={t("hero.title")} />
            </div>
            <section className="container-bte mt-32">
                <Reveal className="on-dark frame grid gap-8 bg-ozean p-8 text-sand sm:p-12 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-8">
                        <h2 className="display text-[clamp(2.25rem,4.5vw,4rem)]">{t("cta.title")}</h2>
                        <p className="mt-5 max-w-2xl text-lg text-sand/80">{t("cta.paragraph")}</p>
                    </div>
                    <div className="lg:col-span-4 lg:justify-self-end">
                        <ButtonLink href="/guides" iconRight={ArrowRight}>
                            {t("cta.joinNow")}
                        </ButtonLink>
                    </div>
                </Reveal>
            </section>
        </Page>
    );
}
