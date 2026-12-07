import { useTranslations } from "next-intl";
import { PackageSearch, RefreshCw, ScanSearch } from "lucide-react";

const POINTS = [
  { key: "inspect", Icon: PackageSearch },
  { key: "returns", Icon: RefreshCw },
  { key: "vin", Icon: ScanSearch },
] as const;

/** Phone only: half of the visitors never scroll down to the full TrustList (Clarity, 2026-12-07), so the gist goes under the title. */
export const TrustStrip = () => {
  const t = useTranslations("advantages.short");

  return (
    <ul className="m-0 flex flex-wrap gap-x-3 gap-y-1.5 p-0 text-[13px] font-bold leading-5 text-[#008038] lg:hidden">
      {POINTS.map(({ key, Icon }) => (
        <li key={key} className="flex items-center gap-1">
          <Icon size={16} strokeWidth={2} className="shrink-0" aria-hidden />
          {t(key)}
        </li>
      ))}
    </ul>
  );
};
