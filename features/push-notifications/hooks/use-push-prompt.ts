"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/gtag";
import { isAskDue, readAskedAt, rememberAskedAt } from "@/lib/prompts/asked-at";
import { mayInterrupt } from "@/lib/prompts/may-interrupt";
import { ensurePushSubscription, isPushSupported } from "../lib/browser-push";
import { ASK_AGAIN_DAYS } from "../model/push-prompt";

const STORAGE_KEY = "pushPromptAskedAt";

/**
 * The browser's own «Show notifications» window, as on allo.ua — but on the second page of a visit, not at once:
 * a window met on arrival is dismissed unread, and Chrome hides sites whose requests keep being dismissed.
 */
export function usePushPrompt() {
  const locale = useLocale();
  const pathname = usePathname();
  const [firstPath] = useState(pathname);

  // Already allowed earlier: keep the subscription alive (a cleared browser or a new key needs a new one).
  useEffect(() => {
    if (isPushSupported() && Notification.permission === "granted") ensurePushSubscription(locale).catch(() => {});
  }, [locale]);

  useEffect(() => {
    if (pathname === firstPath || !mayInterrupt(pathname) || !isPushSupported()) return;
    if (Notification.permission !== "default" || !isAskDue(readAskedAt(STORAGE_KEY), Date.now(), ASK_AGAIN_DAYS)) return;
    rememberAskedAt(STORAGE_KEY);
    Notification.requestPermission()
      .then((permission) => {
        trackEvent("push_permission", { result: permission });
        if (permission === "granted") return ensurePushSubscription(locale);
      })
      .catch(() => {});
  }, [pathname, firstPath, locale]);
}
