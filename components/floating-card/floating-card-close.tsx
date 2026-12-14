import { X } from "lucide-react";

// 44 px tap area, pulled into the card's corner so the small cross does not push the text aside.
export const FloatingCardClose = ({ label, onClose }: { label: string; onClose: () => void }) => (
  <button
    type="button"
    onClick={onClose}
    aria-label={label}
    className="-mr-2.5 -mt-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#6B6B6B] hover:bg-[#F2F2F2]"
  >
    <X size={18} strokeWidth={2.2} aria-hidden />
  </button>
);
