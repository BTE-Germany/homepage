import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import { getTranslations } from "next-intl/server";
import Page from "@/components/common/Page";
import SmartLink from "@/components/common/SmartLink";
import { ButtonLink } from "@/components/brand/Button";
import Reveal from "@/components/brand/Reveal";
import Tag from "@/components/brand/Tag";
import { ArrowLeft, ArrowRight } from "@/components/brand/icons";
import { GuideContent } from "@/components/guides/GuideContent";
import { GuideIcon } from "@/components/guides/guideIcons";
import { guideMdxComponents } from "@/components/guides/mdx/components";
import { getAllGuidesMeta, getGuideData, type GuideMeta } from "@/lib/guides/content";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/common/JsonLd";

type Params = { params: Promise<{ locale: string; guideId: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { locale, guideId } = await params;
    const guide = getGuideData(locale, guideId);
    if (!guide) return { robots: { index: false } };
    return pageMetadata({ locale, path: `/guides/${guide.id}`, title: guide.title, description: guide.description, type: "article" });
}

function NeighbourLink({ guide, direction, label }: { guide: GuideMeta; direction: "previous" | "next"; label: string }) {
    return (
        <SmartLink href={`/guides/${guide.id}`} className="group flex">
            <div className={`raised raised-hover flex w-full items-center gap-5 bg-papier p-5 sm:p-6 ${direction === "next" ? "flex-row-reverse text-right" : ""}`}>
                {direction === "previous" ? (
                    <ArrowLeft aria-hidden width={24} height={24} className="shrink-0 transition-transform duration-200 ease-snap group-hover:-translate-x-1.5" />
                ) : (
                    <ArrowRight aria-hidden width={24} height={24} className="shrink-0 transition-transform duration-200 ease-snap group-hover:translate-x-1.5" />
                )}
                <div className="min-w-0 flex-1">
                    <p className="label text-xs text-stein">{label}</p>
                    <p className="display mt-2 text-xl">{guide.title}</p>
                </div>
                <span className="frame hidden size-12 shrink-0 items-center justify-center bg-gold sm:flex">
                    <GuideIcon id={guide.id} />
                </span>
            </div>
        </SmartLink>
    );
}

export default async function GuideDetailPage({ params }: Params) {
    const { locale, guideId } = await params;
    const guide = getGuideData(locale, guideId);
    const t = await getTranslations({ locale, namespace: "Guides" });

    if (!guide) {
        return (
            <Page>
                <section className="container-bte flex min-h-[70svh] flex-col items-start justify-center gap-6 pt-[var(--nav-h)]">
                    <h1 className="display text-[clamp(2.5rem,5vw,4rem)]">{t("notFound.title")}</h1>
                    <p className="max-w-xl text-lg text-stein">{t("notFound.text")}</p>
                    <ButtonLink href="/guides" icon={ArrowLeft}>
                        {t("notFound.back")}
                    </ButtonLink>
                </section>
            </Page>
        );
    }

    const all = getAllGuidesMeta(locale);
    const index = all.findIndex((g) => g.id === guide.id);
    const previous = index > 0 ? all[index - 1] : null;
    const next = index < all.length - 1 ? all[index + 1] : null;

    const steps = await Promise.all(
        guide.steps.map(async (step) => {
            const { content } = await compileMDX({ source: step.body, components: guideMdxComponents });
            return { title: step.title, content };
        }),
    );

    return (
        <Page>
            <header className="container-bte pt-[calc(var(--nav-h)+3.5rem)] pb-14 sm:pt-[calc(var(--nav-h)+5rem)] sm:pb-20">
                <Reveal on="load">
                    <nav aria-label="Breadcrumb">
                        <ol className="label flex flex-wrap items-center gap-2 text-xs text-stein">
                            <li>
                                <SmartLink href="/guides" className="hover:text-kohle">
                                    {t("allGuides")}
                                </SmartLink>
                            </li>
                            <li aria-hidden>/</li>
                            <li>
                                <SmartLink href={`/guides#${guide.category}`} className="hover:text-kohle">
                                    {t(`${guide.category}.title`)}
                                </SmartLink>
                            </li>
                        </ol>
                    </nav>
                </Reveal>
                <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <Reveal as="h1" type="lines" on="load" delay={0.05} className="display text-[clamp(2.5rem,6vw,5.25rem)]">
                            {guide.title}
                        </Reveal>
                        <Reveal on="load" delay={0.2}>
                            <p className="mt-6 max-w-2xl text-lg text-stein sm:text-xl">{guide.description}</p>
                        </Reveal>
                    </div>
                    <Reveal on="load" delay={0.3} className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                        <span className="frame flex size-12 items-center justify-center bg-gold">
                            <GuideIcon id={guide.id} />
                        </span>
                        <Tag tone="outline">{t("readTime", { min: guide.readMinutes })}</Tag>
                        <Tag tone="outline">{t("steps", { count: guide.stepCount })}</Tag>
                    </Reveal>
                </div>
            </header>

            <BreadcrumbJsonLd
                locale={locale}
                items={[
                    { name: t("allGuides"), path: "/guides" },
                    { name: guide.title, path: `/guides/${guide.id}` },
                ]}
            />
            <GuideContent steps={steps} />

            {(previous || next) && (
                <nav aria-label={t("allGuides")} className="container-bte mt-16 grid gap-6 sm:grid-cols-2">
                    <div>{previous && <NeighbourLink guide={previous} direction="previous" label={t("previousGuide")} />}</div>
                    <div>{next && <NeighbourLink guide={next} direction="next" label={t("nextGuide")} />}</div>
                </nav>
            )}
        </Page>
    );
}
