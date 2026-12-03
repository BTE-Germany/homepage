import "server-only";
import prom from "@/lib/prometheus";

const BUILD_TEAM_API = "https://api.buildtheearth.net/api/v1/buildteams/374b0e08-9ef5-4d1c-9a5c-3dc204d9fd96";

/** Members of the build team, live from the BuildTheEarth API. 0 if it can't be reached. */
export async function getBuilderCount(): Promise<number> {
    try {
        const res = await fetch(BUILD_TEAM_API, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) });
        if (!res.ok) return 0;
        const json = await res.json();
        return json?._count?.members ?? 0;
    } catch {
        return 0;
    }
}

// Prometheus queries aren't fetch() calls, so Next.js can't cache them. Keep the last answer for 10 minutes.
let worldSize: { value: number; at: number } | null = null;
const WORLD_SIZE_TTL = 10 * 60 * 1000;

/** Size of the terra worlds in GB. Only reachable from inside our infrastructure, so 0 elsewhere. */
export async function getWorldSizeGb(): Promise<number> {
    if (worldSize && Date.now() - worldSize.at < WORLD_SIZE_TTL) return worldSize.value;
    const value = await queryWorldSizeGb();
    worldSize = { value, at: Date.now() };
    return value;
}

async function queryWorldSizeGb(): Promise<number> {
    try {
        const data = await Promise.race([
            prom.instantQuery('sum(mc_world_size{job=~"terra-."})'),
            new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 2500)),
        ]);
        const bytes = Number(data.result[0]?.value.value);
        return Number.isFinite(bytes) ? bytes / 1e9 : 0;
    } catch {
        return 0;
    }
}

export const PROJECT_START = new Date("2020-03-26");

export function yearsSinceStart(now = new Date()) {
    return Math.floor((now.getTime() - PROJECT_START.getTime()) / (365.25 * 24 * 3600 * 1000));
}
