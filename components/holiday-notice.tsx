import { getTranslations } from "next-intl/server";
import { currentHolidayClosure } from "@/entities/store/model/holiday-closures";

/** Серверний навмисно: дату звіряє рендер сторінки, а клієнтська гідратація порахувала б її інакше й зсунула б шапку. */
export const HolidayNotice = async () => {
  const closure = currentHolidayClosure(new Date());
  if (!closure) return null;

  const t = await getTranslations("holidayNotice");

  return (
    <p className="m-0 bg-[#FFF2F4] px-4 py-2 text-center text-[13px] leading-snug text-[#2E2E2E]">
      {t("text", { closedDays: closure.closedDays, shipsFrom: closure.shipsFrom })}
    </p>
  );
};
