import type { DefaultOptions } from "@tanstack/react-query";

const FIVE_MINUTES = 5 * 60 * 1000;
const THIRTY_MINUTES = 30 * 60 * 1000;

/**
 * На сервері gcTime лишаємо Infinity (як за замовчуванням у TanStack): скінченний gcTime ставить таймер на кожен запит,
 * таймер тримає контекст рендеру (~300 КБ на товар) ще 30 хв — і під обходом ботів процес вичерпував пам'ять і падав.
 */
export const queryClientDefaults = (onServer: boolean): DefaultOptions => ({
  queries: {
    // Той самий TTL, що й серверний `revalidate: 300` у lib/api/.
    staleTime: FIVE_MINUTES,
    gcTime: onServer ? Infinity : THIRTY_MINUTES,
    refetchOnWindowFocus: false,
  },
});
