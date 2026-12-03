import { notFound } from "next/navigation";

// Unknown paths inside a language render the localized 404 (app/[locale]/not-found.tsx).
export default function CatchAll() {
    notFound();
}
