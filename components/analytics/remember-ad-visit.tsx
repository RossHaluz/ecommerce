"use client";

import { useEffect } from "react";
import { rememberAdVisit } from "@/lib/analytics/ad-visit";

/** На вході з оголошення запам'ятовує це, щоб заявка чи повідомлення потім несли позначку «з реклами». */
export const RememberAdVisit = () => {
  useEffect(() => {
    try {
      rememberAdVisit(window.localStorage, window.location.href, Date.now());
    } catch {
      // Сховище заблоковане (приватний режим) — без позначки, сайт працює як завжди.
    }
  }, []);

  return null;
};
