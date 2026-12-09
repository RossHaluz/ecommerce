"use client";

import { useTranslations } from "next-intl";
import { Send } from "lucide-react";
import { TELEGRAM_CHANNEL_URL } from "@/entities/store/model/contacts";
import { trackEvent } from "@/lib/analytics/gtag";

type Placement = "sold" | "success" | "product";

/** Запрошення в канал, куди публікуються нові запчастини; `placement` обирає привід і позначає клік в аналітиці. */
export const ChannelInvite = ({ placement }: { placement: Placement }) => {
  const t = useTranslations("channel");

  return (
    <section className="flex flex-col gap-3 rounded-xl bg-[#EAF4FB] p-4 sm:flex-row sm:items-center">
      <p className="m-0 flex-1 text-[15px] leading-6 text-[#2E2E2E]">
        <span className="font-extrabold">{t("title")}</span> {t(placement)}
      </p>
      <a
        href={TELEGRAM_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("join_channel", { placement })}
        className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1E6FA8] px-5 font-extrabold text-white hover:bg-[#185C8C]"
      >
        <Send size={18} aria-hidden />
        {t("subscribe")}
      </a>
    </section>
  );
};
