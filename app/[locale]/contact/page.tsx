import type { Metadata } from "next";
import type { ComponentType, SVGProps } from "react";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/common/Page";
import PageHeader from "@/components/common/PageHeader";
import CopyButton from "@/components/common/CopyButton";
import { ButtonLink } from "@/components/brand/Button";
import Reveal from "@/components/brand/Reveal";
import { Discord, InfoBox, Mail, MessageText, Phone, Shield, Terminal } from "@/components/brand/icons";

type Contact = {
    key: "info" | "moderation" | "general" | "social";
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    tone: string;
    person?: string;
    email: string;
    phone?: { label: string; href: string };
    text?: string;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Meta.contact" });
    return pageMetadata({ locale, path: "/contact", title: t("title"), description: t("description") });
}

export default async function ContactPage() {
    const t = await getTranslations("Contact");

    const contacts: Contact[] = [
        { key: "info", icon: InfoBox, tone: "bg-gold", email: "info@bte-germany.de", text: t("infoText") },
        { key: "moderation", icon: Shield, tone: "bg-rot text-papier", email: "moderation@bte-germany.de", text: t("moderationText") },
        {
            key: "general",
            icon: Terminal,
            tone: "bg-ozean text-sand",
            person: "Robin Ferch",
            email: "robin.ferch@bte-germany.de",
            phone: { label: "+49 157 91478206", href: "tel:+4915791478206" },
        },
        { key: "social", icon: MessageText, tone: "bg-gras text-papier", person: "Moritz B.", email: "moritz@bte-germany.de" },
    ];

    return (
        <Page>
            <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("subText")} />

            <div className="container-bte flex flex-col gap-8">
                <Reveal className="on-dark frame grid gap-8 bg-ozean p-8 text-sand sm:p-10 lg:grid-cols-12 lg:items-center">
                    <span className="frame flex size-20 items-center justify-center bg-gold text-kohle lg:col-span-1">
                        <Discord aria-hidden width={48} height={48} />
                    </span>
                    <div className="lg:col-span-7 lg:col-start-3">
                        <h2 className="display text-[clamp(2rem,3.4vw,3rem)]">{t("discordTitle")}</h2>
                        <p className="mt-3 max-w-xl text-lg text-sand/80">{t("discordText")}</p>
                    </div>
                    <ButtonLink href="https://discord.com/invite/btegermany" icon={Discord} className="justify-self-start lg:col-span-3 lg:justify-self-end">
                        {t("discordCta")}
                    </ButtonLink>
                </Reveal>

                <Reveal type="stagger" className="grid gap-8 md:grid-cols-2">
                    {contacts.map(({ key, icon: Icon, tone, person, email, phone, text }) => (
                        <article key={key} className="frame flex min-w-0 flex-col bg-papier p-6 sm:p-7">
                            <span className={`frame flex size-12 items-center justify-center ${tone}`}>
                                <Icon aria-hidden width={24} height={24} />
                            </span>
                            <h2 className="label mt-7 text-xs text-stein">{t(key)}</h2>
                            {person && <p className="display mt-3 text-2xl">{person}</p>}
                            {text && <p className="mt-3 text-stein">{text}</p>}
                            <div className="mt-auto flex flex-col gap-3 pt-8">
                                <div className="flex items-center gap-3">
                                    <a
                                        href={`mailto:${email}`}
                                        className="raised flex h-12 min-w-0 flex-1 items-center gap-2.5 bg-sand px-4 text-[0.9375rem] font-semibold"
                                        aria-label={`${t("write")}: ${email}`}
                                    >
                                        <Mail aria-hidden width={24} height={24} className="shrink-0" />
                                        <span className="truncate">{email}</span>
                                    </a>
                                    <CopyButton value={email} label={t("copyEmail")} />
                                </div>
                                {phone && (
                                    <a href={phone.href} className="link flex items-center gap-2.5 self-start text-[0.9375rem] font-semibold">
                                        <Phone aria-hidden width={24} height={24} />
                                        {phone.label}
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </Reveal>
            </div>
        </Page>
    );
}
