import type { ComponentType, SVGProps } from "react";
import { BookOpen, Download, Gamepad, Gps, Pencil, Scale, Trophy, Users } from "@/components/brand/icons";

/** One pixel icon per guide. Guides without an entry get the book. */
export const GUIDE_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
    "visit-the-server": Gamepad,
    plotsystem: Pencil,
    "become-a-builder": Trophy,
    "join-our-team": Users,
    modpack: Download,
    "build-a-plot": Pencil,
    "measuring-coordinates": Gps,
    "measure-height": Scale,
};

/** Renders the pixel icon of a guide. */
export function GuideIcon({ id, ...props }: { id: string } & SVGProps<SVGSVGElement>) {
    const Icon = GUIDE_ICONS[id] ?? BookOpen;
    return <Icon aria-hidden width={24} height={24} {...props} />;
}
