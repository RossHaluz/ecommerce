"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { surveyOptIn } from "../model/survey-opt-in";

type GoogleWindow = Window & {
  renderOptIn?: () => void;
  ___gcfg?: { lang: string };
  gapi?: { load: (name: string, done: () => void) => void; surveyoptin: { render: (params: object) => void } };
};

const SCRIPT_SRC = "https://apis.google.com/js/platform.js?onload=renderOptIn";

/** Google's own dialog asks the buyer to agree to a survey after delivery; answers become the shop's star rating in ads. */
export const GoogleReviewsOptIn = ({ order }: { order: { orderNumber: number; email?: string | null } }) => {
  const locale = useLocale();

  useEffect(() => {
    const params = surveyOptIn(order, new Date());
    if (!params || document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;

    const win = window as GoogleWindow;
    win.___gcfg = { lang: locale };
    win.renderOptIn = () => win.gapi?.load("surveyoptin", () => win.gapi?.surveyoptin.render(params));
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.head.appendChild(script);
  }, [order, locale]);

  return null;
};
