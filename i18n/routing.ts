import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: ["en", "de-DE"],
    defaultLocale: "en",
    // Same URLs as the previous site: English at the root, German under /de.
    // Every language needs its own URL so search engines can index both.
    localePrefix: { mode: "as-needed", prefixes: { "de-DE": "/de" } },
    // hreflang links are rendered in the page <head> (see lib/seo.ts).
    alternateLinks: false,
});
