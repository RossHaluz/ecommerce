import { useTranslations } from "next-intl";
import { CarFront, ChevronRight } from "lucide-react";

/** Машини ще не знаємо — питаємо тут же; пунктир той самий, що в «Оберіть свою Audi» над списком. */
export const FitChooseCar = ({ onChoose }: { onChoose: () => void }) => {
  const t = useTranslations("product.fit");

  return (
    <button
      type="button"
      onClick={onChoose}
      className="flex min-h-[48px] w-full items-center gap-2.5 rounded-xl border-2 border-dashed border-[#C0092A] bg-[#FFF7F8] px-3 py-2 text-left text-[15px] font-extrabold text-[#C0092A]"
    >
      <CarFront size={20} className="shrink-0" aria-hidden />
      <span className="min-w-0 flex-1">
        {t("question")}
        <span className="hidden font-normal text-[#484848] md:inline"> · {t("questionHint")}</span>
      </span>
      <ChevronRight size={18} className="shrink-0" aria-hidden />
    </button>
  );
};
