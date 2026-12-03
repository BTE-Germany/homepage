import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/common/Page";
import PageHeader from "@/components/common/PageHeader";
import { ButtonLink } from "@/components/brand/Button";
import Reveal from "@/components/brand/Reveal";
import { ArrowRight } from "@/components/brand/icons";
import { SectionChip } from "@/components/team/SectionChip";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import { getTeam, TEAM_CATEGORIES } from "@/lib/team";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Meta.team" });
    return pageMetadata({ locale, path: "/team", title: t("title"), description: t("description") });
}

export default async function TeamPage() {
    const t = await getTranslations("Team");
    const { members: team, colors } = await getTeam();
    const visible = TEAM_CATEGORIES.filter(({ key }) => team[key].length > 0);

    return (
        <Page>
            <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("subText")}>
                <Reveal on="load" type="stagger" delay={0.35} className="mt-12 flex flex-wrap gap-4">
                    {visible.map(({ key }) => (
                        <SectionChip key={key} id={key} label={t(`categories.${key}`)} color={colors[key]} count={team[key].length} />
                    ))}
                </Reveal>
            </PageHeader>

            <div className="container-bte flex flex-col gap-24">
                {visible.map(({ key }) => (
                    <section key={key} id={key} aria-labelledby={`${key}-title`} className="scroll-mt-28">
                        <div className="flex items-end justify-between gap-6 border-b-[3px] border-kohle pb-4">
                            <h2 id={`${key}-title`} className="display flex items-center gap-4 text-[clamp(1.75rem,3vw,2.5rem)]">
                                <span aria-hidden className="size-4" style={{ background: colors[key] }} />
                                {t(`categories.${key}`)}
                            </h2>
                            <span className="label text-xs text-stein">{t("members", { count: team[key].length })}</span>
                        </div>
                        <Reveal as="ul" type="stagger" className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                            {team[key].map((m) => (
                                <li key={m.id}>
                                    <TeamMemberCard name={m.name} avatar={m.avatar} color={colors[key]} />
                                </li>
                            ))}
                        </Reveal>
                    </section>
                ))}

                <Reveal className="frame grid gap-6 bg-gold p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-8">
                        <h2 className="display text-[clamp(2rem,4vw,3.25rem)]">{t("joinTitle")}</h2>
                        <p className="mt-4 max-w-xl text-lg">{t("joinText")}</p>
                    </div>
                    <div className="lg:col-span-4 lg:justify-self-end">
                        <ButtonLink href="/guides/join-our-team" variant="sand" iconRight={ArrowRight}>
                            {t("joinCta")}
                        </ButtonLink>
                    </div>
                </Reveal>
            </div>
        </Page>
    );
}
