"use client";

import { IconArrowUp } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

export default function BackToTop() {
    const t = useTranslations("Common");

    return (
        <div className="flex justify-center py-12">
            <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold uppercase text-muted-foreground transition-colors hover:text-foreground hover:bg-card cursor-pointer"
            >
                <IconArrowUp size={18} />
                {t("backToTop")}
            </button>
        </div>
    );
}
