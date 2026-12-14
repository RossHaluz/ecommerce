"use client";

import { useTranslations } from "next-intl";
import { TELEGRAM_CHANNEL_URL } from "@/entities/store/model/contacts";
import { FloatingCard } from "@/components/floating-card/floating-card";
import { FloatingCardClose } from "@/components/floating-card/floating-card-close";
import { floatingCardActionClass } from "@/components/floating-card/floating-card-action";
import { TelegramBadge } from "./telegram-badge";

export const ChannelPromptCard = ({ onJoin, onClose }: { onJoin: () => void; onClose: () => void }) => {
  const t = useTranslations("channelPrompt");

  return (
    <FloatingCard label={t("label")}>
      <div className="flex items-start gap-3 lg:gap-3.5">
        <TelegramBadge />
        <div className="flex flex-1 flex-col gap-1 lg:gap-1.5">
          <p className="m-0 text-base font-extrabold leading-tight lg:text-lg">{t("title")}</p>
          <p className="m-0 text-[13px] leading-snug text-[#484848] lg:text-sm lg:leading-normal">{t("text")}</p>
        </div>
        <FloatingCardClose label={t("close")} onClose={onClose} />
      </div>
      <a
        href={TELEGRAM_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onJoin}
        className={floatingCardActionClass}
      >
        {t("join")}
      </a>
    </FloatingCard>
  );
};
