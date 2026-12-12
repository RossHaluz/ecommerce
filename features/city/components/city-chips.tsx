import { cn } from "@/lib/utils";
import type { ChosenCity } from "../model/chosen-city";
import { POPULAR_CITIES } from "../model/popular-cities";

interface CityChipsProps {
  current: ChosenCity | null;
  onPick: (city: ChosenCity) => void;
  label: string;
}

export const CityChips = ({ current, onPick, label }: CityChipsProps) => (
  <ul aria-label={label} className="m-0 flex list-none flex-wrap gap-2 p-0">
    {POPULAR_CITIES.map((city) => {
      const picked = city.ref === current?.ref;
      return (
        <li key={city.ref}>
          <button
            type="button"
            aria-pressed={picked}
            onClick={() => onPick(city)}
            className={cn(
              "h-11 rounded-[10px] border-[1.5px] px-4 text-[15px] font-bold transition-colors",
              picked
                ? "border-[#C0092A] bg-[#FFF1F3] text-[#C0092A]"
                : "border-[#CFCFCF] bg-white text-[#2E2E2E] hover:border-[#2E2E2E]",
            )}
          >
            {city.name}
          </button>
        </li>
      );
    })}
  </ul>
);
