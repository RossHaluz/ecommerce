import { legacyPageRedirect } from "@/features/catalog/lib/legacy-page-redirect";
import { legacyFromRedirect } from "@/features/catalog/lib/legacy-from-redirect";
import { defaultLocaleRedirect } from "@/i18n/default-locale-redirect";
import type { UrlRewrite } from "./chain-redirects";

// /uk goes first: legacyPageRedirect recognises a list only without the uk prefix.
export const PERMANENT_REWRITES: readonly UrlRewrite[] = [defaultLocaleRedirect, legacyPageRedirect, legacyFromRedirect];
