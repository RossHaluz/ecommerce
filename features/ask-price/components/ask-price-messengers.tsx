"use client";

import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { MAIN_PHONE_HREF, TELEGRAM_URL, viberDraftUrl } from "@/entities/store/model/contacts";
import { TELEGRAM_BG, VIBER_BG } from "@/entities/store/ui/messenger-colors";
import { browserAdSource, withAdMark } from "@/lib/analytics/ad-visit";
import { cn } from "@/lib/utils";

const CHANNEL = "flex h-11 items-center justify-center rounded-lg font-extrabold text-white";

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
        <a href={viberDraftUrl(text)} onClick={markAdSource} className={cn(CHANNEL, VIBER_BG)}>
          Viber
        </a>
        <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className={cn(CHANNEL, TELEGRAM_BG)}>
          Telegram
        </a>
        {withCall && (
          <a href={MAIN_PHONE_HREF} className={cn(CHANNEL, "bg-[#484848]")}>
            {t("call")}
          </a>
        )}
      </div>
    </div>
  );
};
