import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

// A column inside a `<Row>`; its children stack vertically.
export function Col({ children, className }: { children?: ReactNode; className?: string }) {
    return (
        <div
            className={cn(
                "flex min-w-0 flex-1 flex-col gap-3 [&>iframe]:mx-auto [&>iframe]:aspect-video [&>iframe]:h-auto [&>iframe]:w-full [&>iframe]:max-w-xl [&>iframe]:rounded-lg",
                className,
            )}
        >
            {children}
        </div>
    );
}
