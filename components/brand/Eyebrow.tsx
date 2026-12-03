import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Pixel eyebrow above a headline: a small square and one line of Silkscreen. */
export default function Eyebrow({ children, className, square = "bg-current" }: { children: ReactNode; className?: string; square?: string }) {
    return (
        <p className={cn("label flex items-center gap-2.5", className)}>
            <span aria-hidden className={cn("size-2 shrink-0", square)} />
            {children}
        </p>
    );
}
