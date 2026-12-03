import type { Metadata, Viewport } from "next";
import { Archivo, Silkscreen } from "next/font/google";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import CookieNotice from "@/components/common/CookieNotice";
import SmoothScroll from "@/components/common/SmoothScroll";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { routing } from "@/i18n/routing";

const archivo = Archivo({
    variable: "--font-archivo",
    subsets: ["latin", "latin-ext"],
    axes: ["wdth"],
    display: "swap",
});

const silkscreen = Silkscreen({
    variable: "--font-silkscreen",
    subsets: ["latin", "latin-ext"],
    weight: "400",
    display: "swap",
});

type Props = Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Meta" });
    // Defaults; every page sets its own title, description, canonical and hreflang via lib/seo.ts.
    return {
        metadataBase: new URL(SITE_URL),
        title: { default: t("title"), template: `%s · ${SITE_NAME}` },
        description: t("description"),
        applicationName: SITE_NAME,
        icons: { icon: "/brand/globe.svg", apple: "/brand/apple-touch-icon.png" },
        robots: { index: true, follow: true, "max-image-preview": "large" },
    };
}

export const viewport: Viewport = {
    themeColor: "#f4ecdd",
};

export default async function LocaleLayout({ children, params }: Props) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();

    return (
        <html lang={locale} className={`${archivo.variable} ${silkscreen.variable}`}>
            <head>
                {/* Without JavaScript nothing animates in, so show everything right away. */}
                <noscript>
                    <style>{".pixel-cover{display:none}[data-reveal],[data-reveal] > *{visibility:visible!important;animation:none!important}"}</style>
                </noscript>
            </head>
            <body className="flex min-h-svh flex-col antialiased">
                <Script
                    src="https://umami.app.k8s.bteger.dev/script.js"
                    data-website-id="17126ad1-a8ec-4164-8606-5a548d1996e4"
                    strategy="afterInteractive"
                />
                <NextIntlClientProvider>
                    <SmoothScroll />
                    <Navbar />
                    <main id="main" className="flex-1">
                        {children}
                    </main>
                    <Footer />
                    <CookieNotice />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
