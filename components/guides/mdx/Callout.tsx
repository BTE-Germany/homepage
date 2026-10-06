import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CalloutVariant = "default" | "highlight";

// Highlighted note box used inside guide MDX content, e.g. `<Callout variant="highlight">`.
export function Callout({
    children,
    variant = "default",
}: {
    children?: ReactNode;
    variant?: CalloutVariant;
}) {
    return (
        <div
            className={cn(
                "rounded-lg border p-6",
                variant === "highlight"
                    ? "border-primary/20 bg-primary/10"
                    : "border-border/60 bg-background/70",
            )}
        >
            <div className="flex flex-col gap-2 text-muted-foreground [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
                {children}
            </div>
        </div>
    );
}
