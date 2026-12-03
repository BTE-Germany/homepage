import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "kohle" | "gold" | "sand" | "outline";

const tones: Record<Tone, string> = {
    kohle: "bg-kohle text-sand",
    gold: "bg-gold text-kohle",
    sand: "bg-sand text-kohle",
    outline: "text-current shadow-[inset_0_0_0_2px_currentColor]",
};

export default function Tag({ children, tone = "kohle", className }: { children: ReactNode; tone?: Tone; className?: string }) {
    return <span className={cn("label inline-flex h-7 items-center gap-2 px-2.5 text-xs whitespace-nowrap", tones[tone], className)}>{children}</span>;
}

/** Caption for a build: name of the place and its coordinates, the way you'd type them into /tpll. */
export function CoordTag({
    place,
    lat,
    lng,
    tone = "kohle",
    className,
    compact = false,
}: {
    place?: string;
    lat: number;
    lng: number;
    tone?: Tone;
    className?: string;
    /** Hide the coordinates on small screens when a place name is shown. */
    compact?: boolean;
}) {
    const fmt = (v: number, pos: string, neg: string) => `${Math.abs(v).toFixed(4)} ${v >= 0 ? pos : neg}`;
    return (
        <Tag tone={tone} className={className}>
            <span aria-hidden className="size-2 bg-rot" />
            {place && <span>{place}</span>}
            <span className={place && compact ? "hidden sm:inline" : undefined}>
                {place && "· "}
                {fmt(lat, "N", "S")} {fmt(lng, "E", "W")}
            </span>
        </Tag>
    );
}
