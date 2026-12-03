import { getLocale, getTranslations } from "next-intl/server";
import { localizedUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

function JsonLd({ data }: { data: object }) {
    // "<" is escaped so content can never close the script tag early.
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Organization and WebSite: name, logo and social profiles for search results and knowledge panels. */
export async function HomeJsonLd() {
    const locale = await getLocale();
    const t = await getTranslations("Meta");
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "Organization",
                        "@id": `${SITE_URL}/#organization`,
                        name: "BuildTheEarth Germany e.V.",
                        alternateName: [SITE_NAME, "BTE Germany", "BuildTheEarth Germany"],
                        url: SITE_URL,
                        logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-512.png`, width: 512, height: 512 },
                        email: "info@bte-germany.de",
                        foundingDate: "2020-03-26",
                        description: t("description"),
                        memberOf: { "@type": "Organization", name: "BuildTheEarth", url: "https://buildtheearth.net" },
                        sameAs: [
                            "https://bte-germany.org/",
                            "https://discord.com/invite/btegermany",
                            "https://www.youtube.com/@BTEGermany",
                            "https://www.twitch.tv/btegermany",
                            "https://www.instagram.com/btegermany/",
                            "https://www.tiktok.com/@btegermany",
                        ],
                    },
                    {
                        "@type": "WebSite",
                        "@id": `${SITE_URL}/#website`,
                        name: SITE_NAME,
                        alternateName: "BuildTheEarth Germany",
                        url: localizedUrl(locale, "/"),
                        inLanguage: locale,
                        publisher: { "@id": `${SITE_URL}/#organization` },
                    },
                ],
            }}
        />
    );
}

/** Breadcrumb trail below the home page, e.g. Guides › Visit the server. */
export async function BreadcrumbJsonLd({ locale, items }: { locale: string; items: { name: string; path: string }[] }) {
    const t = await getTranslations({ locale, namespace: "Navbar" });
    const trail = [{ name: t("home"), path: "/" }, ...items];
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: trail.map((item, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: item.name,
                    item: localizedUrl(locale, item.path),
                })),
            }}
        />
    );
}
