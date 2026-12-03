import type { ReactNode } from "react";
import Eyebrow from "@/components/brand/Eyebrow";
import Reveal from "@/components/brand/Reveal";
import { cn } from "@/lib/utils";

/** Header for sub pages: eyebrow, a big expanded headline and a lead. */
export default function PageHeader({
    eyebrow,
    title,
    lead,
    children,
    className,
}: {
    eyebrow: string;
    title: string;
    lead?: string;
    children?: ReactNode;
    className?: string;
}) {
    return (
        <header className={cn("container-bte pt-[calc(var(--nav-h)+4rem)] pb-14 sm:pt-[calc(var(--nav-h)+6rem)] sm:pb-20", className)}>
            <div className="grid items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <Reveal on="load">
                        <Eyebrow className="text-stein" square="bg-rot">
                            {eyebrow}
                        </Eyebrow>
                    </Reveal>
                    <Reveal as="h1" type="lines" on="load" delay={0.05} className="display mt-6 text-[clamp(2.75rem,7.5vw,6.5rem)]">
                        {title}
                    </Reveal>
                </div>
                {lead && (
                    <Reveal on="load" delay={0.25} className="lg:col-span-4 lg:pb-3">
                        <p className="text-lg text-stein">{lead}</p>
                    </Reveal>
                )}
            </div>
            {children}
        </header>
    );
}
