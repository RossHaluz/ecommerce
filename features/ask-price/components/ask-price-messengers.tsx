"use client";

import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { MAIN_PHONE_HREF, TELEGRAM_URL, viberDraftUrl } from "@/entities/store/model/contacts";
import { browserAdSource, withAdMark } from "@/lib/analytics/ad-visit";
import { cn } from "@/lib/utils";

interface AskPriceMessengersProps {
  text: string;
  label: string;
  withCall?: boolean;
}

/** Хто не хоче лишати телефон — пише сам; у Viber текст уже набрано. */
export const AskPriceMessengers = ({ text, label, withCall = false }: AskPriceMessengersProps) => {
  const t = useTranslations("product");
  // Позначку реклами додаємо при кліку: сервер не бачить localStorage, і href у рендері розходився б із браузерним.
  const markAdSource = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.href = viberDraftUrl(withAdMark(text, browserAdSource()));
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm text-[#6B6B6B]">{label}</span>
      <div className={cn("grid gap-2", withCall ? "grid-cols-3" : "grid-cols-2")}>
        <a href={viberDraftUrl(text)} onClick={markAdSource} className="flex h-11 items-center justify-center rounded-lg bg-[#7360F2] font-extrabold text-white">
          Viber
        </a>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center rounded-lg bg-[#229ED9] font-extrabold text-white"
        >
          Telegram
        </a>
        {withCall && (
          <a href={MAIN_PHONE_HREF} className="flex h-11 items-center justify-center rounded-lg bg-[#484848] font-extrabold text-white">
            {t("call")}
          </a>
        )}
      </div>
    </div>
  );
};
