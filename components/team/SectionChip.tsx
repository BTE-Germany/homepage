"use client";

import type { CSSProperties } from "react";

export function SectionChip({ id, label, color }: { id: string; label: string; color: string }) {
    return (
        <a
            href={`#${id}`}
            onClick={(e) => {
                e.preventDefault();
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                history.replaceState(null, "", `#${id}`);
            }}
            className="rounded-full border px-4 py-1.5 text-sm font-semibold uppercase transition-colors border-[var(--c)] text-[var(--c)] hover:bg-[color-mix(in_srgb,var(--c)_20%,transparent)]"
            style={{ "--c": color } as CSSProperties}
        >
            {label}
        </a>
    );
}
