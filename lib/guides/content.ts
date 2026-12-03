import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { routing } from "@/i18n/routing";
import { guideRegistry, type GuideCategory } from "@/lib/guides/registry";

export type GuideStep = {
    title: string;
    body: string;
};

export type GuideFrontmatter = {
    title: string;
    description: string;
};

export type GuideMeta = GuideFrontmatter & {
    id: string;
    category: GuideCategory;
    /** Estimated reading time, at 200 words per minute. */
    readMinutes: number;
    stepCount: number;
};

export type GuideData = GuideMeta & {
    steps: GuideStep[];
};

const CONTENT_ROOT = path.join(process.cwd(), "content", "guides");

function resolveGuideFilePath(locale: string, id: string): string | null {
    const localePath = path.join(CONTENT_ROOT, locale, `${id}.mdx`);
    if (fs.existsSync(localePath)) return localePath;

    const fallbackPath = path.join(CONTENT_ROOT, routing.defaultLocale, `${id}.mdx`);
    if (fs.existsSync(fallbackPath)) return fallbackPath;

    return null;
}

function readMinutes(body: string): number {
    const words = body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
}

// Splits a guide's markdown body into steps at each `## ` heading.
function splitIntoSteps(body: string): GuideStep[] {
    const lines = body.replace(/\r\n/g, "\n").split("\n");
    const steps: GuideStep[] = [];
    let currentTitle: string | null = null;
    let currentLines: string[] = [];

    const pushCurrent = () => {
        if (currentTitle !== null) {
            steps.push({ title: currentTitle, body: currentLines.join("\n").trim() });
        }
    };

    for (const line of lines) {
        const headingMatch = /^##\s+(.+)$/.exec(line);
        if (headingMatch) {
            pushCurrent();
            currentTitle = headingMatch[1].trim();
            currentLines = [];
        } else {
            currentLines.push(line);
        }
    }
    pushCurrent();

    return steps;
}

export function getGuideData(locale: string, id: string): GuideData | null {
    const filePath = resolveGuideFilePath(locale, id);
    const category = guideRegistry.find((guide) => guide.id === id)?.category;
    if (!filePath || !category) return null;

    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);

    const steps = splitIntoSteps(content);
    return {
        id,
        category,
        title: data.title ?? id,
        description: data.description ?? "",
        readMinutes: readMinutes(content),
        stepCount: steps.length,
        steps,
    };
}

export function getAllGuidesMeta(locale: string): GuideMeta[] {
    return guideRegistry
        .map(({ id, category }) => {
            const filePath = resolveGuideFilePath(locale, id);
            if (!filePath) return null;

            const raw = fs.readFileSync(filePath, "utf-8");
            const { data, content } = matter(raw);

            return {
                id,
                category,
                title: data.title ?? id,
                description: data.description ?? "",
                readMinutes: readMinutes(content),
                stepCount: splitIntoSteps(content).length,
            } satisfies GuideMeta;
        })
        .filter((guide): guide is GuideMeta => guide !== null);
}
