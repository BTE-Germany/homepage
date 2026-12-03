import type { ComponentProps, ComponentType, ReactNode, SVGProps } from "react";
import SmartLink from "@/components/common/SmartLink";
import { cn } from "@/lib/utils";

type Variant = "gold" | "ozean" | "ghost" | "sand";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
    gold: "bg-gold text-kohle",
    ozean: "bg-ozean text-sand",
    ghost: "bg-transparent text-current [--frame:currentColor] hover:bg-current/10",
    sand: "bg-sand text-kohle",
};

const sizes: Record<Size, string> = {
    sm: "h-10 gap-2 px-4 text-[0.9375rem]",
    md: "h-12 gap-2.5 px-5 text-base",
    lg: "h-14 gap-3 px-6 text-lg",
};

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

type BaseProps = {
    variant?: Variant;
    size?: Size;
    icon?: Icon;
    iconRight?: Icon;
    className?: string;
    children: ReactNode;
};

export function buttonClass({ variant = "gold", size = "md", className }: Pick<BaseProps, "variant" | "size" | "className">) {
    return cn(
        "raised inline-flex shrink-0 cursor-pointer select-none items-center justify-center font-semibold whitespace-nowrap [font-stretch:112%]",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
    );
}

function Content({ icon: IconLeft, iconRight: IconRight, children }: Pick<BaseProps, "icon" | "iconRight" | "children">) {
    return (
        <>
            {IconLeft && <IconLeft aria-hidden width={24} height={24} className="-ml-1 shrink-0" />}
            <span>{children}</span>
            {IconRight && (
                <IconRight
                    aria-hidden
                    width={24}
                    height={24}
                    className="-mr-1 shrink-0 transition-transform duration-200 ease-snap group-hover/btn:translate-x-1"
                />
            )}
        </>
    );
}

/** The block button: a frame, a hard shadow, and a press that sinks into the shadow. */
export function ButtonLink({ href, variant, size, icon, iconRight, className, children, ...rest }: BaseProps & { href: string } & Omit<ComponentProps<"a">, "href" | "children">) {
    return (
        <SmartLink href={href} className={cn(buttonClass({ variant, size }), "group/btn", className)} {...rest}>
            <Content icon={icon} iconRight={iconRight}>
                {children}
            </Content>
        </SmartLink>
    );
}

export function Button({ variant, size, icon, iconRight, className, children, type = "button", ...rest }: BaseProps & Omit<ComponentProps<"button">, "children">) {
    return (
        <button type={type} className={cn(buttonClass({ variant, size }), "group/btn", className)} {...rest}>
            <Content icon={icon} iconRight={iconRight}>
                {children}
            </Content>
        </button>
    );
}
