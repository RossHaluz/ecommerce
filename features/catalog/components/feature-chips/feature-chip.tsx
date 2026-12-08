import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureChipProps {
  label: string;
  count?: number;
  selected: boolean;
  onToggle: () => void;
}

/** Кнопка-перемикач: вибрана — темна з хрестиком, доступна — з кількістю товарів. */
export const FeatureChip = ({ label, count, selected, onToggle }: FeatureChipProps) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onToggle}
    className={cn(
      "flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-bold",
      selected ? "bg-[#2E2E2E] text-white" : "border border-[#D6D6D6] bg-white text-[#2E2E2E] hover:border-[#C0092A] hover:text-[#C0092A]",
    )}
  >
    {label}
    {/* #8A8A8A на білому — 3,45:1, Lighthouse вимагає 4,5:1 для дрібного тексту. */}
    {count !== undefined && <span className={cn("font-semibold", selected ? "text-white/70" : "text-[#6B6B6B]")}>{count}</span>}
    {selected && <X size={14} strokeWidth={3} aria-hidden />}
  </button>
);
