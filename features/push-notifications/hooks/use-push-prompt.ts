"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/gtag";
import { ensurePushSubscription, isPushSupported } from "../lib/browser-push";
import { isAskDue, isPushPlace, parseAskedAt } from "../model/push-prompt";

const STORAGE_KEY = "pushPromptAskedAt";

const readAskedAt = () => {
  try {
    return parseAskedAt(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

const rememberAsked = () => {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Private mode: the browser itself still remembers a «Block».
  }
};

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
    if (pathname === firstPath || !isPushPlace(pathname) || !isPushSupported()) return;
    if (Notification.permission !== "default" || !isAskDue(readAskedAt(), Date.now())) return;
    rememberAsked();
    Notification.requestPermission()
      .then((permission) => {
        trackEvent("push_permission", { result: permission });
        if (permission === "granted") return ensurePushSubscription(locale);
      })
      .catch(() => {});
  }, [pathname, firstPath, locale]);
}
