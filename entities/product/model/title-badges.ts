// Те, чим майже однакові деталі відрізняються («фара ліва matrix q8 usa» проти «фара права laser»).
// Ті самі ознаки бекенд рахує для чипів «Уточніть» (controllers/search/title-facets.js).
const BADGES = [
  { key: "left", test: /(^|\s)лів/ },
  { key: "right", test: /(^|\s)прав/ },
  { key: "set", test: /комплект/ },
  { key: "matrix", test: /matrix/ },
  { key: "laser", test: /laser/ },
  { key: "fullLed", test: /full\s*led/ },
  { key: "facelift", test: /рест/ },
  { key: "usa", test: /usa/ },
] as const;

export type BadgeKey = (typeof BADGES)[number]["key"];

export const BADGE_KEYS: readonly BadgeKey[] = BADGES.map(({ key }) => key);

export const isBadgeKey = (value: string): value is BadgeKey => BADGE_KEYS.includes(value as BadgeKey);

// «дорест» / «до рест» — протилежна версія деталі, а не рестайлінг. Без lookbehind: старі iOS Safari на ньому падають.
const PRE_FACELIFT = /до\s?рест\S*/g;

// Більше трьох на фото вже не читаються.
const MAX_BADGES = 3;

/** Ключі бейджів для фото картки, у порядку важливості: сторона, тип, версія. */
export const titleBadges = (title: string): BadgeKey[] => {
  const lowered = title.toLowerCase().replace(PRE_FACELIFT, "");
  return BADGES.filter(({ test }) => test.test(lowered))
    .map(({ key }) => key)
    .slice(0, MAX_BADGES);
};
