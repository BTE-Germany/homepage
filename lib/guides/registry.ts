export type GuideCategory = "join" | "building";

export type GuideRegistryEntry = {
    id: string;
    category: GuideCategory;
};

// Non-translatable metadata for every guide. Order here defines the display order.
export const guideRegistry: GuideRegistryEntry[] = [
    { id: "visit-the-server", category: "join" },
    { id: "plotsystem", category: "join" },
    { id: "become-a-builder", category: "join" },
    { id: "join-our-team", category: "join" },
    { id: "modpack", category: "building" },
    { id: "build-a-plot", category: "building" },
    { id: "measuring-coordinates", category: "building" },
    { id: "measure-height", category: "building" },
];

export function getGuideCategory(id: string): GuideCategory | undefined {
    return guideRegistry.find((guide) => guide.id === id)?.category;
}
