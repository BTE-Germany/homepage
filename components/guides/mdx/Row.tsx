import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Places its `<Col>` children side by side (stacked on mobile).
export function Row({ children, className }: { children?: ReactNode; className?: string }) {
    return <div className={cn("flex flex-col gap-4 md:flex-row", className)}>{children}</div>;
}
