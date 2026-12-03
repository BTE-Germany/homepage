"use client";

import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/utils";

const OPTIONS: { locale: Locale; short: string; name: string }[] = [
    { locale: "de-DE", short: "DE", name: "Deutsch" },
    { locale: "en", short: "EN", name: "English" },
];

/** Two pixel keys, DE and EN. The active language is pressed in. */
export default function LanguageSwitcher({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
    const locale = useLocale() as Locale;
    const router = useRouter();
    const pathname = usePathname();
    const t = useTranslations("Navbar");
    const [pending, startTransition] = useTransition();

    function choose(next: Locale) {
        if (next === locale) return;
        // Same page in the other language; next-intl also remembers the choice in a cookie.
        startTransition(() => router.replace(`${pathname}${window.location.hash}`, { locale: next, scroll: false }));
    }

    return (
        <div role="group" aria-label={t("language")} className={cn("flex", pending && "opacity-60", className)}>
            {OPTIONS.map((o) => {
                const active = o.locale === locale;
                return (
                    <button
                        key={o.locale}
                        type="button"
                        lang={o.locale}
                        aria-pressed={active}
                        aria-label={o.name}
                        onClick={() => choose(o.locale)}
                        className={cn(
                            "label h-8 w-10 cursor-pointer text-xs transition-colors duration-150",
                            tone === "dark"
                                ? active
                                    ? "bg-sand text-kohle"
                                    : "text-sand/70 shadow-[inset_0_0_0_2px_color-mix(in_srgb,var(--color-sand)_30%,transparent)] hover:text-sand"
                                : active
                                  ? "bg-kohle text-sand"
                                  : "text-stein shadow-[inset_0_0_0_2px_color-mix(in_srgb,var(--color-kohle)_18%,transparent)] hover:text-kohle",
                        )}
                    >
                        {o.short}
                    </button>
                );
            })}
        </div>
    );
}
