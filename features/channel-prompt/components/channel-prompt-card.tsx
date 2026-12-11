"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { TELEGRAM_CHANNEL_URL } from "@/entities/store/model/contacts";
import { TelegramBadge } from "./telegram-badge";

export const ChannelPromptCard = ({ onJoin, onClose }: { onJoin: () => void; onClose: () => void }) => {
  const t = useTranslations("channelPrompt");

  return (
    <aside
      aria-label={t("label")}
      className="flex flex-col gap-3 rounded-2xl bg-[#FFFDFD] p-4 text-[#2E2E2E] shadow-[0_12px_40px_rgba(17,17,17,0.22)] lg:gap-3.5 lg:p-5"
    >
      <div className="flex items-start gap-3 lg:gap-3.5">
        <TelegramBadge />
        <div className="flex flex-1 flex-col gap-1 lg:gap-1.5">
          <p className="m-0 text-base font-extrabold leading-tight lg:text-lg">{t("title")}</p>
          <p className="m-0 text-[13px] leading-snug text-[#484848] lg:text-sm lg:leading-normal">{t("text")}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("close")}
          className="-mr-2.5 -mt-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#6B6B6B] hover:bg-[#F2F2F2]"
        >
          <X size={18} strokeWidth={2.2} aria-hidden />
        </button>
      </div>
      <a
        href={TELEGRAM_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onJoin}
        className="flex h-12 items-center justify-center rounded-[10px] bg-[#C0092A] text-[15px] font-extrabold text-[#FFFDFD] hover:bg-[#9A0721]"
      >
        {t("join")}
      </a>
    </aside>
  );
};
