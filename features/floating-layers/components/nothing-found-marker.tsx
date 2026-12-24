"use client";

import { useEffect } from "react";
import { NOTHING_FOUND_ATTRIBUTE } from "../model/nothing-found";

/** Позначає сторінку станом «нічого не знайдено» — плаваючі шари ховаються через CSS, без спільного стану. */
export const NothingFoundMarker = () => {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute(NOTHING_FOUND_ATTRIBUTE, "");
    return () => root.removeAttribute(NOTHING_FOUND_ATTRIBUTE);
  }, []);

  return null;
};
