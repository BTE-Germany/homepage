import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://bte-germany.de";
export const SITE_NAME = "BTE Germany";

type Locale = (typeof routing.locales)[number];

const PREFIX: Record<Locale, string> = { en: "", "de-DE": "/de" };
const OG_LOCALE: Record<Locale, string> = { en: "en_US", "de-DE": "de_DE" };

const asLocale = (locale: string): Locale => (routing.locales.includes(locale as Locale) ? (locale as Locale) : routing.defaultLocale);

/** Absolute URL of `path` (e.g. "/guides") in the given language. */
export function localizedUrl(locale: string, path: string) {
    const clean = path === "/" ? "" : path;
    return `${SITE_URL}${PREFIX[asLocale(locale)]}${clean}` || SITE_URL;
}

/** hreflang map for a path: every language, plus x-default (English). */
export function languageAlternates(path: string) {
    return {
        ...Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(l, path)])),
        "x-default": localizedUrl(routing.defaultLocale, path),
    };
}

/**
 * Metadata for one page: title, description, a self-referencing canonical,
 * hreflang alternates and Open Graph/Twitter cards in the page's language.
 */
export function pageMetadata({
    locale,
    path,
    title,
    description,
    absoluteTitle = false,
    type = "website",
}: {
    locale: string;
    path: string;
    title: string;
    description: string;
    /** Use the title as is, without the " · BTE Germany" suffix. */
    absoluteTitle?: boolean;
    type?: "website" | "article";
}): Metadata {
    const l = asLocale(locale);
    const url = localizedUrl(l, path);
    const image = { url: `/og/og-${l === "de-DE" ? "de" : "en"}.jpg`, width: 1200, height: 630, alt: title };

    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: url, languages: languageAlternates(path) },
        openGraph: {
            type,
            url,
            siteName: SITE_NAME,
            title,
            description,
            locale: OG_LOCALE[l],
            alternateLocale: routing.locales.filter((x) => x !== l).map((x) => OG_LOCALE[x]),
            images: [image],
        },
        twitter: { card: "summary_large_image", title, description, images: [image.url] },
    };
}
