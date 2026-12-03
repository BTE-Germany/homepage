import "./globals.css";

// Only reached for requests outside a language segment (e.g. unknown files). Kept minimal and bilingual.
export default function GlobalNotFound() {
    return (
        <html lang="en">
            <body className="flex min-h-svh flex-col items-start justify-center gap-6 bg-sand p-8 font-sans text-kohle sm:p-16">
                <p className="font-mono text-sm uppercase tracking-widest">404</p>
                <h1 className="text-5xl font-extrabold [font-stretch:125%]">This chunk hasn&apos;t loaded yet.</h1>
                <p className="text-lg">Diese Seite gibt es nicht.</p>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- outside the app layout, a full page load is intended */}
                <a href="/" className="bg-gold px-5 py-3 font-semibold shadow-[0_0_0_3px_var(--color-kohle)]">
                    bte-germany.de
                </a>
            </body>
        </html>
    );
}
