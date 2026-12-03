import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

// A column inside a `<Row>`; its children stack vertically.
export function Col({ children, className }: { children?: ReactNode; className?: string }) {
    return <div className={cn("flex min-w-0 flex-1 flex-col gap-4", className)}>{children}</div>;
}
