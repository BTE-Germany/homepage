import Link from "next/link";
import Heading from "@/components/animate-ui/primitives/texts/heading";
import { getAllGuidesMeta, getGuideData } from "@/lib/guides/content";
import { guideMdxComponents } from "@/components/guides/mdx/components";
import { GuideContent } from "@/components/guides/GuideContent";
import { compileMDX } from "next-mdx-remote/rsc";
import { getTranslations } from "next-intl/server";

export default async function GuideDetailPage({
    params,
}: {
    params: Promise<{ locale: string; guideId: string }>;
}) {
    const { locale, guideId } = await params;
    const guide = getGuideData(locale, guideId);
    const t = await getTranslations({ locale, namespace: "Guides" });

    if (!guide) {
        return (
            <div className="container mx-auto mt-36 flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center w-full">
                <Heading size="half" inline>Guide not found</Heading>
                <p className="max-w-xl text-sm text-muted-foreground">
                    The requested guide could not be found. Please choose one of the guides from the overview.
                </p>
                <Link href={`/${locale}/guides`} className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
                    Back to guides
                </Link>
            </div>
        );
    }

    const allGuides = getAllGuidesMeta(locale);
    const categories = [...new Set(allGuides.map((item) => item.category))];

    const steps = await Promise.all(
        guide.steps.map(async (step) => {
            const { content } = await compileMDX({
                source: step.body,
                components: guideMdxComponents,
            });
            return { title: step.title, content };
        }),
    );

    return (
        <div className="container mx-auto mt-24 flex flex-col gap-8 px-6 py-8 lg:flex-row lg:gap-10">
            <aside className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm lg:sticky lg:top-36 lg:h-fit">
                <div className="mt-4 flex flex-col gap-4">
                    {categories.map((category) => (
                        <section key={category} className="flex flex-col items-center gap-2 w-full">
                            <h2 className="text-lg font-semibold">
                                {t(`${category}.title`)}
                            </h2>

                            {allGuides
                                .filter((item) => item.category === category)
                                .map((item) => {
                                    const active = item.id === guide.id;
                                    return (
                                        <Link
                                            key={item.id}
                                            href={`/${locale}/guides/${item.id}`}
                                            className={`w-full text-center rounded-lg px-3 py-2 text-sm transition ${active ? "bg-primary text-primary-foreground" : "bg-background/70 hover:bg-muted"}`}
                                        >
                                            {item.title}
                                        </Link>
                                    );
                                })}
                        </section>
                    ))}
                </div>
            </aside>

            <GuideContent guideTitle={guide.title} steps={steps} />
        </div>
    );
}

