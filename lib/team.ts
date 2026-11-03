import { FALLBACK_TEAM } from "./teamFallback";

export type TeamCategory = "manager" | "moderator" | "dev" | "support" | "plot" | "socialMedia";

export type TeamMember = { id: string; name: string; avatar: string };

export const TEAM_CATEGORIES: { key: TeamCategory; envRole: string; color: string }[] = [
    { key: "manager", envRole: "DISCORD_ROLE_MANAGER", color: "#e91e63" },
    { key: "moderator", envRole: "DISCORD_ROLE_MODERATOR", color: "#e67e22" },
    { key: "dev", envRole: "DISCORD_ROLE_DEV", color: "#9537e1" },
    { key: "support", envRole: "DISCORD_ROLE_SUPPORT", color: "#f1c40f" },
    { key: "plot", envRole: "DISCORD_ROLE_PLOT", color: "#1f8b4c" },
    { key: "socialMedia", envRole: "DISCORD_ROLE_SOCIAL_MEDIA", color: "#2ecc71" },
];

type DiscordMember = {
    roles: string[];
    nick?: string | null;
    avatar?: string | null;
    user: { id: string; username: string; global_name?: string | null; avatar?: string | null; bot?: boolean };
};

async function fetchAllMembers(guildId: string, token: string): Promise<DiscordMember[]> {
    const members: DiscordMember[] = [];
    let after = "0";
    for (;;) {
        const res = await fetch(`https://discord.com/api/v10/guilds/${guildId}/members?limit=1000&after=${after}`, {
            headers: { Authorization: `Bot ${token}` },
            next: { revalidate: 3600 },
        });
        if (!res.ok) throw new Error(`Discord API responded with ${res.status}`);
        const page: DiscordMember[] = await res.json();
        members.push(...page);
        if (page.length < 1000) break;
        after = page[page.length - 1].user.id;
    }
    return members;
}

async function fetchRoles(guildId: string, token: string): Promise<{ id: string; color: number }[]> {
    const res = await fetch(`https://discord.com/api/v10/guilds/${guildId}/roles`, {
        headers: { Authorization: `Bot ${token}` },
        next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`Discord API responded with ${res.status}`);
    return res.json();
}

function avatarUrl(guildId: string, m: DiscordMember) {
    const { user } = m;
    if (m.avatar) return `https://cdn.discordapp.com/guilds/${guildId}/users/${user.id}/avatars/${m.avatar}.png?size=256`;
    if (user.avatar) return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256`;
    const index = Number((BigInt(user.id) >> BigInt(22)) % BigInt(6));
    return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
}

/** Each member is listed once, in the first (highest) category they hold a role for. */
export async function getTeam(): Promise<{ members: Record<TeamCategory, TeamMember[]>; colors: Record<TeamCategory, string> }> {
    const result = Object.fromEntries(TEAM_CATEGORIES.map((c) => [c.key, [] as TeamMember[]])) as Record<TeamCategory, TeamMember[]>;
    const guildId = process.env.DISCORD_GUILD_ID;
    const token = process.env.DISCORD_BOT_TOKEN;
    const colors = Object.fromEntries(TEAM_CATEGORIES.map((c) => [c.key, c.color])) as Record<TeamCategory, string>;
    if (!guildId || !token) return { members: fallbackMembers(), colors };

    try {
        const roles = await fetchRoles(guildId, token);
        for (const c of TEAM_CATEGORIES) {
            const role = roles.find((r) => r.id === process.env[c.envRole]);
            if (role && role.color) colors[c.key] = `#${role.color.toString(16).padStart(6, "0")}`;
        }
        const members = await fetchAllMembers(guildId, token);
        for (const m of members) {
            if (m.user.bot) continue;
            const category = TEAM_CATEGORIES.find((c) => {
                const roleId = process.env[c.envRole];
                return roleId && m.roles.includes(roleId);
            });
            if (!category) continue;
            result[category.key].push({
                id: m.user.id,
                name: m.nick || m.user.global_name || m.user.username,
                avatar: avatarUrl(guildId, m),
            });
        }
        for (const key of Object.keys(result) as TeamCategory[]) {
            result[key].sort((a, b) => a.name.localeCompare(b.name));
        }
    } catch (e) {
        console.error("Failed to load team from Discord", e);
    }
    const empty = Object.values(result).every((list) => list.length === 0);
    return { members: empty ? fallbackMembers() : result, colors };
}

function fallbackMembers(): Record<TeamCategory, TeamMember[]> {
    return Object.fromEntries(
        TEAM_CATEGORIES.map((c) => [
            c.key,
            FALLBACK_TEAM[c.key].map((m) => ({
                id: `fallback-${c.key}-${m.name}`,
                name: m.name,
                avatar: m.avatar || "https://cdn.discordapp.com/embed/avatars/0.png",
            })),
        ]),
    ) as Record<TeamCategory, TeamMember[]>;
}
