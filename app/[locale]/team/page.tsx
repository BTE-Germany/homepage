import { getTranslations } from "next-intl/server";
import Heading from "@/components/animate-ui/primitives/texts/heading";
import { getTeam, TEAM_CATEGORIES } from "@/lib/team";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import { SectionChip } from "@/components/team/SectionChip";

export const revalidate = 3600;

export default async function TeamPage() {
    const t = await getTranslations("Team");
    const { members: team, colors } = await getTeam();
    const visible = TEAM_CATEGORIES.filter(({ key }) => team[key].length > 0);

    return (
        <div className="container mx-auto mt-42 md:mt-36 lg:mt-32 flex flex-col items-center gap-12 pb-16">
            <div className="flex flex-col items-center gap-6">
                <Heading inline>{t("title")}</Heading>
                <p>{t("subText")}</p>
            </div>
            <nav className="flex flex-wrap justify-center gap-2">
                {visible.map(({ key }) => (
                    <SectionChip key={key} id={key} label={t(`categories.${key}`)} color={colors[key]} />
                ))}
            </nav>
            {visible.map(({ key }) => {
                const color = colors[key];
                return (
                    <section key={key} id={key} className="relative w-full flex flex-col gap-6 scroll-mt-32">
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -inset-x-8 -top-6 h-32 -z-10 opacity-20 blur-2xl"
                            style={{ background: `radial-gradient(ellipse at top left, ${color}, transparent 55%)` }}
                        />
                        <div className="flex items-center gap-3">
                            <span className="h-8 w-1.5 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}` }} />
                            <h2 className="text-2xl font-bold uppercase" style={{ color }}>
                                {t(`categories.${key}`)}
                            </h2>
                            <span
                                className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                                style={{ backgroundColor: `${color}26`, color }}
                            >
                                {team[key].length}
                            </span>
                            <span className="h-px flex-1" style={{ background: `linear-gradient(to right, ${color}80, transparent)` }} />
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {team[key].map((m, i) => (
                                <TeamMemberCard key={m.id} name={m.name} avatar={m.avatar} color={color} index={i} />
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
