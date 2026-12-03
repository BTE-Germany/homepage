import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * URLs of the previous site (Pages Router, English at /, German at /de) that moved.
 * Permanent redirects keep old links and search rankings working.
 */
const MOVED: [from: string, to: string][] = [
    ["/join", "/guides"],
    ["/join/visit", "/guides/visit-the-server"],
    ["/join/apply", "/guides/become-a-builder"],
    ["/faq", "/guides"],
];

const EXTERNAL: [from: string, to: string][] = [
    ["/map", "https://map.bte-germany.de"],
    ["/store", "https://shop.bte-germany.de"],
    ["/store/:path*", "https://shop.bte-germany.de"],
    ["/profile", "https://account.bte-germany.de"],
    ["/profile/:path*", "https://account.bte-germany.de"],
    ["/legal", "https://bte-germany.org/impressum"],
    ["/privacy", "https://bte-germany.org/datenschutz"],
];

const nextConfig: NextConfig = {
    // Hosts that may open the dev server from another machine, e.g. over Tailscale.
    // Comma-separated, set in .env.local: DEV_ALLOWED_ORIGINS=100.x.y.z
    allowedDevOrigins: process.env.DEV_ALLOWED_ORIGINS?.split(",").map((h) => h.trim()).filter(Boolean),

    async redirects() {
        return [
            ...MOVED.flatMap(([from, to]) => [
                { source: from, destination: to, permanent: true },
                { source: `/en${from}`, destination: to, permanent: true },
                { source: `/de${from}`, destination: `/de${to}`, permanent: true },
            ]),
            ...EXTERNAL.flatMap(([from, to]) => [
                { source: from, destination: to, permanent: true },
                { source: `/en${from}`, destination: to, permanent: true },
                { source: `/de${from}`, destination: to, permanent: true },
            ]),
        ];
    },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
