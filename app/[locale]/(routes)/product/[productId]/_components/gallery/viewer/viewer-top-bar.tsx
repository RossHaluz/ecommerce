"use client";

import { useTranslations } from "next-intl";
import { FullscreenControl } from "./fullscreen-control";

interface ViewerTopBarProps {
  /** 1-based. */
  position: number;
  total: number;
  onClose: () => void;
}

/** The counter «3 / 9» and the close button. */
export const ViewerTopBar = ({ position, total, onClose }: ViewerTopBarProps) => {
  const t = useTranslations("a11y");

  return (
    <div className="relative flex h-14 shrink-0 items-center justify-center text-[15px] font-extrabold text-white">
      {total > 1 && (
        <span>
          {position} / {total}
        </span>
      )}
      <FullscreenControl label={t("close")} onClick={onClose} className="right-3 top-1.5">
        &#10005;
      </FullscreenControl>
    </div>
  );
};
