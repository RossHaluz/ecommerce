import { Link } from "@/i18n/routing";
import Arrow from "/public/images/arrow.svg";
import { cn } from "@/lib/utils";

interface PageArrowProps {
  href: string;
  label: string;
  direction: "previous" | "next";
  /** На першій/останній сторінці стрілка не веде нікуди — це не посилання. */
  disabled: boolean;
}

const BOX = "flex h-10 w-10 items-center justify-center rounded-md md:w-auto md:px-4";

export const PageArrow = ({ href, label, direction, disabled }: PageArrowProps) => {
  const icon = <Arrow size={24} className={cn(direction === "next" && "rotate-180")} />;

  if (disabled) {
    // Нікуди не веде — ховаємо від читалок і ШІ-агентів; aria-label на span без ролі Lighthouse вважає помилкою.
    return (
      <span aria-hidden className={cn(BOX, "text-gray-500")}>
        {icon}
      </span>
    );
  }
  return (
    <Link href={href} aria-label={label} rel={direction === "next" ? "next" : "prev"} className={cn(BOX, "hover:bg-accent")}>
      {icon}
    </Link>
  );
};
