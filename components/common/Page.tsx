import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps every page so route changes play the pixel wipe (see globals.css).
 * It has to sit in each page, not the layout: layouts persist across navigations.
 */
export default function Page({ children }: { children: ReactNode }) {
    return (
        <ViewTransition enter="page-enter" exit="page-exit" default="none">
            <div>{children}</div>
        </ViewTransition>
    );
}
