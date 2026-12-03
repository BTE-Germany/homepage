import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

export const isExternal = (href: string) => !href.startsWith("/") && !href.startsWith("#");

/**
 * Internal links go through the locale-aware router (keeps the /de prefix and plays the page wipe);
 * external ones open in a new tab.
 */
export default function SmartLink({ href, children, ...props }: Props) {
    if (isExternal(href)) {
        const newTab = href.startsWith("http");
        return (
            <a href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
                {children}
            </a>
        );
    }
    return (
        <Link href={href} {...props}>
            {children}
        </Link>
    );
}
