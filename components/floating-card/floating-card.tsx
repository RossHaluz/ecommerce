import type { ReactNode } from "react";

/** The white, shadowed card the site's small floating invitations sit in. */
export const FloatingCard = ({ label, children }: { label: string; children: ReactNode }) => (
  <aside
    aria-label={label}
    className="flex flex-col gap-3 rounded-2xl bg-[#FFFDFD] p-4 text-[#2E2E2E] shadow-[0_12px_40px_rgba(17,17,17,0.22)] lg:gap-3.5 lg:p-5"
  >
    {children}
  </aside>
);
