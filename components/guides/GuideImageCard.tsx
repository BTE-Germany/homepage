import Image from "next/image";
import { cn } from "@/lib/utils";

export function GuideImageCard({
    src,
    alt,
    caption,
    className,
}: {
    src: string;
    alt: string;
    caption?: string;
    className?: string;
}) {
    return (
        <div className={cn("inline-flex max-w-lg max-h-96 flex-col overflow-hidden rounded-lg border border-border/60 bg-background/70", className)}>
            <div className="overflow-hidden">
                <Image
                    src={src}
                    alt={alt}
                    width={1920}
                    height={1080}
                    style={{ width: "auto", height: "auto", maxWidth: "100%", maxHeight: "100%" }}
                />
            </div>
            {caption ? (
                <div className="border-t border-border/60 p-4 text-sm text-muted-foreground">
                    {caption}
                </div>
            ) : null}
        </div>
    );
}
