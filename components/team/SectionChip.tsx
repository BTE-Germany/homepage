"use client";

import type { CSSProperties } from "react";
import { scrollToTarget } from "@/components/common/SmoothScroll";

export function SectionChip({ id, label, color, count }: { id: string; label: string; color: string; count: number }) {
    return (
        <a
            href={`#${id}`}
            onClick={(e) => {
                e.preventDefault();
                scrollToTarget(`#${id}`);
                history.replaceState(null, "", `#${id}`);
            }}
            className="raised flex h-11 items-center gap-2.5 bg-papier px-4 text-[0.9375rem] font-semibold [font-stretch:108%]"
            style={{ "--c": color } as CSSProperties}
        >
            <span aria-hidden className="size-3 bg-[var(--c)]" />
            {label}
            <span className="label text-xs text-stein">{count}</span>
        </a>
    );
}
