"use client";

import { useEffect } from "react";
import { trackDeferredEvent } from "@/lib/analytics/gtag";
import { inpEventParams } from "@/lib/analytics/inp-event";

/** Real phones' slowest tap goes to GA4 with the element behind it — Clarity shows only that taps are slow, not where. */
export const ReportInp = () => {
  useEffect(() => {
    // Loaded after hydration so the measuring code never competes with the first photo.
    import("web-vitals/attribution").then(({ onINP }) =>
      onINP((metric) => trackDeferredEvent("inp", inpEventParams(metric)))
    );
  }, []);

  return null;
};
