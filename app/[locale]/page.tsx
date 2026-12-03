import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Page from "@/components/common/Page";
import Ticker from "@/components/brand/Ticker";
import Hero from "@/components/home/Hero";
import Stats, { StatsSkeleton } from "@/components/home/Stats";
import About from "@/components/home/About";
import MapSection from "@/components/home/MapSection";
import JoinSteps from "@/components/home/JoinSteps";
import Community from "@/components/home/Community";
import { CITIES } from "@/lib/cities";
import { pageMetadata } from "@/lib/seo";
import { HomeJsonLd } from "@/components/common/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Meta" });
    return pageMetadata({ locale, path: "/", title: t("title"), description: t("description"), absoluteTitle: true });
}

export default async function Home() {
    const t = await getTranslations("Home.ticker");
    // A fixed, spread-out sample keeps the ticker the same on server and client.
    const tickerCities = CITIES.filter((_, i) => i % 11 === 0);

    return (
        <Page>
            <HomeJsonLd />
            <Hero />
            <Ticker items={tickerCities} label={t("label")} className="label bg-gold py-3.5 text-base text-kohle shadow-[0_-3px_0_0_var(--color-kohle),0_3px_0_0_var(--color-kohle)]" />
            <Suspense fallback={<StatsSkeleton />}>
                <Stats />
            </Suspense>
            <MapSection />
            <About />
            <JoinSteps />
            <Community />
        </Page>
    );
}
