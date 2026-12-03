"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Copy } from "@/components/brand/icons";
import { cn } from "@/lib/utils";

/** Small square copy button. Turns green with a check for a moment after copying. */
export default function CopyButton({ value, label, className }: { value: string; label: string; className?: string }) {
    const t = useTranslations("Common");
    const [copied, setCopied] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={async () => {
                try {
                    await navigator.clipboard.writeText(value);
                } catch {
                    return;
                }
                setCopied(true);
                clearTimeout(timer.current);
                timer.current = setTimeout(() => setCopied(false), 1800);
            }}
            className={cn(
                "raised flex size-12 shrink-0 cursor-pointer items-center justify-center transition-colors",
                copied ? "bg-gras text-papier" : "bg-papier text-kohle",
                className,
            )}
        >
            {copied ? <Check aria-hidden width={24} height={24} /> : <Copy aria-hidden width={24} height={24} />}
            <span className="sr-only" aria-live="polite">
                {copied ? t("copied") : ""}
            </span>
        </button>
    );
}
