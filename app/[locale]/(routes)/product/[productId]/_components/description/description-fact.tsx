import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const TONE = {
  positive: "bg-[#E8F5EC] text-[#008038]",
  waiting: "bg-[#FFF4E0] text-[#B45309]",
  muted: "bg-[#F2F2F2] text-[#6B6B6B]",
  brand: "bg-[#FBE9EC] text-[#C0092A]",
} as const;

export type FactTone = keyof typeof TONE;

/** Один факт опису: кругла іконка зліва, текст справа. */
export const DescriptionFact = ({ icon: Icon, tone, children }: { icon: LucideIcon; tone: FactTone; children: ReactNode }) => (
  <li className="flex items-start gap-3">
    <span className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full", TONE[tone])}>
      <Icon size={17} strokeWidth={2.2} aria-hidden />
    </span>
    <p className="m-0 text-sm lg:text-[15px] leading-relaxed text-[#484848]">{children}</p>
  </li>
);
