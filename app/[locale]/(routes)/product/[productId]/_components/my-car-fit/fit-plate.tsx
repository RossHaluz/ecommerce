import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";

// Знак на кольорі тримає контраст ≥ 3:1 з білим — його видно й на сонці.
const TONES = {
  yes: { box: "border-[#BFE5CB] bg-[#F1FAF4]", mark: "bg-[#008038]", glyph: <Check size={15} strokeWidth={3} /> },
  no: { box: "border-[#F0D9B0] bg-[#FFF8EC]", mark: "bg-[#B86E00]", glyph: "!" },
};

interface FitPlateProps {
  tone: keyof typeof TONES;
  title: string;
  onChange: () => void;
  children?: ReactNode;
}

/** Відповідь «підходить / може не підійти»: знак, машина й «змінити» однакові, різняться колір і дії під ними. */
export const FitPlate = ({ tone, title, onChange, children }: FitPlateProps) => {
  const t = useTranslations();
  const { box, mark, glyph } = TONES[tone];

  return (
    <div className={`flex flex-col gap-1.5 rounded-xl border p-3 ${box}`}>
      <div className="flex items-start gap-2.5">
        <span
          aria-hidden
          className={`mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white ${mark}`}
        >
          {glyph}
        </span>
        <p className="m-0 min-w-0 flex-1 text-[15px] font-extrabold leading-snug text-[#2E2E2E]">{title}</p>
        <button
          type="button"
          onClick={onChange}
          aria-label={t("myAudi.change")}
          className="-my-2.5 -mr-1.5 h-11 shrink-0 px-1.5 text-sm font-bold text-[#2E2E2E] underline underline-offset-2"
        >
          {t("product.fit.change")}
        </button>
      </div>
      {children}
    </div>
  );
};
