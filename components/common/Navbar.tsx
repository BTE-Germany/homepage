"use client";

import Image from "next/image";
import { usePathname } from "@/i18n/navigation";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import LogoAnimated from "@/public/logo_animated.gif";
import SmartLink, { isExternal } from "./SmartLink";
import LanguageSwitcher from "./LanguageSwitcher";
import { setScrollLocked } from "./SmoothScroll";
import { ButtonLink } from "@/components/brand/Button";
import { Close, ExternalLink, Menu, Play, User } from "@/components/brand/icons";
import { cn } from "@/lib/utils";

type NavRoute = { href: string; label: string };

function useHideOnScroll() {
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 8);
            if (Math.abs(y - last) < 6) return;
            setHidden(y > last && y > 160);
            last = y;
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return { hidden, scrolled };
}

export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
    return (
        <span className={cn("group/logo flex items-center gap-3", className)}>
            <span className="relative size-8 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/globe.svg" alt="" width={32} height={32} className="pixelated size-8 group-hover/logo:invisible" />
                <Image src={LogoAnimated} alt="" width={32} height={32} unoptimized className="pixelated invisible absolute inset-0 size-8 group-hover/logo:visible" />
            </span>
            <span className={cn("display text-[1.0625rem] leading-none tracking-[-0.01em]", tone === "dark" ? "text-sand" : "text-kohle")}>
                BTE Germany
            </span>
        </span>
    );
}

function NavLink({ route, active, onNavigate }: { route: NavRoute; active: boolean; onNavigate?: () => void }) {
    const external = isExternal(route.href);
    return (
        <SmartLink
            href={route.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className="group/nav relative flex h-10 items-center gap-1 px-1 text-[0.9375rem] font-semibold [font-stretch:108%]"
        >
            <span>{route.label}</span>
            {external && <ExternalLink aria-hidden width={24} height={24} className="-my-2 size-4 opacity-60" />}
            <span
                aria-hidden
                className={cn(
                    "absolute inset-x-1 bottom-1 h-1 origin-left bg-gold transition-transform duration-300 ease-[steps(4)]",
                    active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100",
                )}
            />
        </SmartLink>
    );
}

export default function Navbar() {
    const t = useTranslations("Navbar");
    const tc = useTranslations("Common");
    const pathname = usePathname();
    const { hidden, scrolled } = useHideOnScroll();

    const [open, setOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const navHidden = hidden && !open;

    // Let elements that sit under the bar (e.g. the guide progress bar) follow it.
    useEffect(() => {
        document.documentElement.dataset.nav = navHidden ? "hidden" : "shown";
    }, [navHidden]);

    const routes: NavRoute[] = [
        { href: "/guides", label: t("guides") },
        { href: "/history", label: t("history") },
        { href: "/team", label: t("team") },
        { href: "/contact", label: t("contact") },
        { href: "https://map.bte-germany.de", label: t("map") },
        { href: "https://shop.bte-germany.de", label: t("shop") },
    ];
    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

    useEffect(() => {
        setScrollLocked(open);
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                menuButton.current?.focus();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    // Close the menu whenever the route changes.
    const [lastPath, setLastPath] = useState(pathname);
    if (pathname !== lastPath) {
        setLastPath(pathname);
        setOpen(false);
    }

    return (
        <>
            <a href="#main" className="label sr-only z-[60] bg-gold px-4 py-3 text-kohle focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
                {tc("skipToContent")}
            </a>
            <header
                className={cn(
                    "fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] transition-[translate,background-color,box-shadow] duration-300 ease-glide",
                    navHidden ? "-translate-y-full" : "translate-y-0",
                    scrolled || open ? "bg-sand" : "bg-sand/0",
                    // The bottom rule would peek out over the top edge while the bar is hidden.
                    (scrolled || open) && !navHidden && "shadow-[0_3px_0_0_var(--color-kohle)]",
                )}
            >
                <nav className="container-bte flex h-full items-center justify-between gap-6" aria-label={t("menu")}>
                    <SmartLink href="/" aria-label={t("home")} className="-m-2 p-2">
                        <Logo />
                    </SmartLink>

                    <div className="hidden items-center gap-5 lg:flex">
                        {routes.map((r) => (
                            <NavLink key={r.href} route={r} active={isActive(r.href)} />
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <LanguageSwitcher className="hidden sm:flex" />
                        <SmartLink
                            href="https://account.bte-germany.de"
                            aria-label={t("account")}
                            className="hidden size-10 items-center justify-center transition-colors hover:bg-kohle hover:text-sand sm:flex"
                        >
                            <User aria-hidden width={24} height={24} />
                        </SmartLink>
                        <ButtonLink href="/guides/visit-the-server" size="sm" icon={Play} className="hidden md:inline-flex">
                            {t("play")}
                        </ButtonLink>
                        <button
                            ref={menuButton}
                            type="button"
                            onClick={() => setOpen((v) => !v)}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            className="label flex h-10 cursor-pointer items-center gap-2 px-2 lg:hidden"
                        >
                            {open ? <Close aria-hidden width={24} height={24} /> : <Menu aria-hidden width={24} height={24} />}
                            {open ? t("close") : t("menu")}
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="mobile-menu"
                        className="on-dark fixed inset-0 z-40 flex flex-col bg-ozean pt-[var(--nav-h)] text-sand lg:hidden"
                        initial={{ clipPath: "inset(0 0 100% 0)" }}
                        animate={{ clipPath: "inset(0 0 0% 0)" }}
                        exit={{ clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.42, ease: (p: number) => Math.round(p * 8) / 8 }}
                        data-lenis-prevent
                    >
                        <ul className="container-bte flex flex-1 flex-col justify-center gap-1 overflow-y-auto py-8">
                            {routes.map((r, i) => (
                                <motion.li
                                    key={r.href}
                                    initial={{ y: 24, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.18 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <SmartLink
                                        href={r.href}
                                        onClick={() => setOpen(false)}
                                        aria-current={isActive(r.href) ? "page" : undefined}
                                        className="display group flex items-center gap-4 py-2 text-[clamp(2.25rem,9vw,3.5rem)] aria-[current=page]:text-gold"
                                    >
                                        <span className="label w-8 text-sm text-sand/50">{String(i + 1).padStart(2, "0")}</span>
                                        {r.label}
                                        {isExternal(r.href) && <ExternalLink aria-hidden width={48} height={48} className="size-8 opacity-50" />}
                                    </SmartLink>
                                </motion.li>
                            ))}
                        </ul>
                        <div className="container-bte flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-sand/20 py-6">
                            <LanguageSwitcher tone="dark" />
                            <ButtonLink href="https://account.bte-germany.de" variant="sand" size="sm" icon={User}>
                                {t("account")}
                            </ButtonLink>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
