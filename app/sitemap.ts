import type { MetadataRoute } from "next";
import { guideRegistry } from "@/lib/guides/registry";
import { languageAlternates, localizedUrl } from "@/lib/seo";
import { routing } from "@/i18n/routing";

const PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/guides", priority: 0.9, changeFrequency: "monthly" },
    ...guideRegistry.map(({ id }) => ({ path: `/guides/${id}`, priority: 0.8, changeFrequency: "monthly" as const })),
    { path: "/history", priority: 0.6, changeFrequency: "yearly" },
    { path: "/team", priority: 0.5, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
];

/** One entry per page and language, each listing all its language versions (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
    return PAGES.flatMap(({ path, priority, changeFrequency }) =>
        routing.locales.map((locale) => ({
            url: localizedUrl(locale, path),
            changeFrequency,
            priority,
            alternates: { languages: languageAlternates(path) },
        })),
    );
}
