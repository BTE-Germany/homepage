import Image from "next/image";
import { cn } from "@/lib/utils";

export function GuideImageCard({ src, alt, caption, className }: { src: string; alt: string; caption?: string; className?: string }) {
    return (
        <figure className={cn("frame m-0 inline-flex max-w-lg flex-col bg-papier", className)}>
            <Image src={src} alt={alt} width={1920} height={1080} sizes="(min-width: 1024px) 32rem, 100vw" className="h-auto max-h-96 w-full object-cover" />
            {caption ? <figcaption className="border-t-[3px] border-kohle p-4 text-sm text-stein">{caption}</figcaption> : null}
        </figure>
    );
}
