import type { ReactNode } from "react";
import { InfoBox, Sparkles } from "@/components/brand/icons";
import { cn } from "@/lib/utils";

export type CalloutVariant = "default" | "highlight";

// Note box used inside guide MDX content, e.g. `<Callout variant="highlight">`.
export function Callout({ children, variant = "default" }: { children?: ReactNode; variant?: CalloutVariant }) {
    const Icon = variant === "highlight" ? Sparkles : InfoBox;
    return (
        <div className={cn("frame my-2 flex gap-4 p-5 sm:p-6", variant === "highlight" ? "bg-gold" : "bg-papier")}>
            <Icon aria-hidden width={24} height={24} className="mt-0.5 shrink-0" />
            <div className="flex min-w-0 flex-col gap-2 [&_p]:m-0 [&_strong]:font-pixel [&_strong]:font-normal [&_strong]:tracking-wide [&_strong]:uppercase">
                {children}
            </div>
        </div>
    );
}
