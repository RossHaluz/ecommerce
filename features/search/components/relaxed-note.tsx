import { useTranslations } from "next-intl";

/** За всіма словами нічого не знайшлося — кажемо, без якого слова показано список, щоб це не виглядало як збіг. */
export const RelaxedNote = ({ dropped }: { dropped: string[] }) => {
  const t = useTranslations("search");

  return (
    <p className="m-0 rounded-lg bg-[#FFF6E5] px-4 py-3 text-[15px] leading-6 text-[#2E2E2E] [overflow-wrap:anywhere]">
      {t("relaxedNote", { words: dropped.join(", ") })}
    </p>
  );
};
