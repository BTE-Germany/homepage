import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware versions of Link, useRouter and usePathname: they add or strip the /de prefix.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
