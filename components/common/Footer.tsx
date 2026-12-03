"use client";

import { useTranslations } from "next-intl";
import SmartLink from "./SmartLink";
import { scrollToTarget } from "./SmoothScroll";
import { ButtonLink } from "@/components/brand/Button";
import CopyAddress from "@/components/brand/CopyAddress";
import Reveal from "@/components/brand/Reveal";
import { ArrowRight, ArrowUp, Discord, Instagram, Tiktok, Twitch, Youtube } from "@/components/brand/icons";

const SOCIALS = [
    { name: "Discord", href: "https://discord.com/invite/btegermany", icon: Discord },
    { name: "YouTube", href: "https://www.youtube.com/@BTEGermany", icon: Youtube },
    { name: "Twitch", href: "https://www.twitch.tv/btegermany", icon: Twitch },
    { name: "Instagram", href: "https://www.instagram.com/btegermany/", icon: Instagram },
    { name: "TikTok", href: "https://www.tiktok.com/@btegermany", icon: Tiktok },
];

const CANCEL_MAIL =
    "mailto:info@bte-germany.de?subject=Vertragskündigung&body=Hiermit möchte ich folgenden Vertrag kündigen:%0D%0A%0D%0AVertrag: [Vertragsname]%0D%0A%0D%0ABitte bestätigen Sie mir die Kündigung schriftlich.%0D%0A%0D%0AMit freundlichen Grüßen,%0D%0A[Ihr Name]";

export default function Footer() {
    const t = useTranslations("Footer");
    const tn = useTranslations("Navbar");
    const th = useTranslations("Home.cta");
    const tc = useTranslations("Common");

    const columns = [
        {
            title: t("header.play"),
            links: [
                { label: t("guides.visit"), href: "/guides/visit-the-server" },
                { label: t("guides.builder"), href: "/guides/become-a-builder" },
                { label: t("guides.staff"), href: "/guides/join-our-team" },
                { label: tn("guides"), href: "/guides" },
            ],
        },
        {
            title: t("header.about"),
            links: [
                { label: tn("history"), href: "/history" },
                { label: tn("team"), href: "/team" },
                { label: tn("contact"), href: "/contact" },
                { label: t("external.association"), href: "https://bte-germany.org/" },
            ],
        },
        {
            title: t("header.more"),
            links: [
                { label: t("external.liveMap"), href: "https://map.bte-germany.de" },
                { label: tn("shop"), href: "https://shop.bte-germany.de" },
                { label: t("external.international"), href: "https://buildtheearth.net/de" },
                { label: t("external.map"), href: "https://buildtheearth.net/map" },
            ],
        },
    ];

    const legal = [
        { label: t("legalNotice"), href: "https://bte-germany.org/impressum" },
        { label: t("privacyPolicy"), href: "https://bte-germany.org/datenschutz" },
        {
            label: t("rules"),
            href: "https://docs.google.com/document/u/1/d/e/2PACX-1vS-K6CH3qNg-jGVmi6tbyIC_-Jw4uVDGMTeqIcv0108A4U5OQEH1dyea7VPep-nmKJPwD-2_Acg8sJW/pub",
        },
        { label: t("termsAndConditions"), href: "https://drive.google.com/file/d/1o5Ef-c0Dh0YvQjsj__Pzi082rHtm-_aN/view" },
        { label: t("cancelSubscription"), href: CANCEL_MAIL },
    ];

    return (
        <footer className="on-dark relative mt-24 overflow-hidden bg-tiefsee text-sand">
            {/* A row of blocks where the page meets the footer. */}
            <div aria-hidden className="flex h-4 w-full">
                {Array.from({ length: 48 }, (_, i) => (
                    <span key={i} className="flex-1" style={{ background: i % 7 === 3 ? "var(--color-gold)" : i % 11 === 5 ? "var(--color-rot)" : "var(--color-ozean)" }} />
                ))}
            </div>

            <div className="container-bte grid gap-12 pt-20 pb-16 lg:grid-cols-12">
                <Reveal className="lg:col-span-7">
                    <h2 className="display text-[clamp(2.75rem,6vw,5rem)]">{th("title")}</h2>
                    <p className="mt-5 max-w-xl text-lg text-sand/75">{th("paragraph")}</p>
                    <div className="mt-8 flex flex-wrap items-end gap-6">
                        <CopyAddress tone="dark" />
                        <ButtonLink href="/guides" variant="gold" size="md" iconRight={ArrowRight}>
                            {th("joinNow")}
                        </ButtonLink>
                    </div>
                </Reveal>

                <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5 lg:pt-3">
                    {columns.map((col) => (
                        <div key={col.title}>
                            <h3 className="label text-xs text-sand/55">{col.title}</h3>
                            <ul className="mt-4 flex flex-col gap-2.5">
                                {col.links.map((l) => (
                                    <li key={l.href}>
                                        <SmartLink href={l.href} className="text-[0.9375rem] text-sand/85 transition-colors hover:text-gold">
                                            {l.label}
                                        </SmartLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className="container-bte flex flex-wrap items-center justify-between gap-6 border-t-[3px] border-sand/15 py-8">
                <ul className="flex flex-wrap gap-2">
                    {SOCIALS.map((s) => (
                        <li key={s.name}>
                            <SmartLink
                                href={s.href}
                                aria-label={s.name}
                                className="flex size-12 items-center justify-center text-sand shadow-[inset_0_0_0_2px_color-mix(in_srgb,var(--color-sand)_22%,transparent)] transition-[background-color,color,translate] duration-200 ease-snap hover:-translate-y-1 hover:bg-gold hover:text-kohle"
                            >
                                <s.icon aria-hidden width={24} height={24} />
                            </SmartLink>
                        </li>
                    ))}
                </ul>
                <button
                    type="button"
                    onClick={() => scrollToTarget(0)}
                    className="label group flex cursor-pointer items-center gap-2 text-xs text-sand/70 hover:text-gold"
                >
                    <ArrowUp aria-hidden width={24} height={24} className="transition-transform duration-200 ease-snap group-hover:-translate-y-1" />
                    {tc("backToTop")}
                </button>
            </div>

            <div className="container-bte pb-8">
                <Reveal>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/lockup-inverse.svg" alt="BuildTheEarth Germany" className="h-auto w-full" />
                </Reveal>
                <div className="mt-8 flex flex-col-reverse gap-4 text-sm text-sand/60 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p>© {new Date().getFullYear()} BuildTheEarth Germany e.V.</p>
                        <p className="mt-1 text-xs text-sand/45">{t("notAffiliated")}</p>
                    </div>
                    <ul className="flex flex-wrap gap-x-5 gap-y-2">
                        {legal.map((l) => (
                            <li key={l.label}>
                                <SmartLink href={l.href} className="hover:text-gold">
                                    {l.label}
                                </SmartLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
}
