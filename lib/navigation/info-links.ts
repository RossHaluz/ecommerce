/**
 * Інформаційні сторінки — один список для футера й мобільного меню. Підписи з `nav.*`.
 * «Про нас» і «Доставка й оплата» повернуться разом зі сторінками: їх ніколи не було,
 * посилання показували весь каталог, а тепер дають 404.
 */
export const INFO_LINKS = [
  { href: "/contacts", labelKey: "contacts" },
  { href: "/returns", labelKey: "returns" },
  { href: "/privacy", labelKey: "privacy" },
] as const;
