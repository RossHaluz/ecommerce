"use client";
import { FC } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

interface ListLoadErrorProps {
  onRetry: () => void;
}

/** Плашка над списком, що лишився на екрані: збій мережі не має виглядати як «сайт зламався». */
export const ListLoadError: FC<ListLoadErrorProps> = ({ onRetry }) => {
  const t = useTranslations("common");

  return (
    <div
      role="alert"
      className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#FFF2F4] px-4 py-3 text-sm font-semibold text-[#C0092A]"
    >
      <span>{t("loadError")}</span>
      <Button type="button" size="sm" onClick={onRetry} className="min-h-11">
        {t("retry")}
      </Button>
    </div>
  );
};
