import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FullscreenControlProps {
  label: string;
  onClick: () => void;
  className: string;
  children: ReactNode;
}

export const FullscreenControl = ({ label, onClick, className, children }: FullscreenControlProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={cn("absolute z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-2xl text-white", className)}
  >
    {children}
  </button>
);
