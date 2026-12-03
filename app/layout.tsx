import type { ReactNode } from "react";

// The document (<html lang>, fonts, providers) lives in app/[locale]/layout.tsx,
// so it follows the language in the URL. This root layout only passes through.
export default function RootLayout({ children }: { children: ReactNode }) {
    return children;
}
