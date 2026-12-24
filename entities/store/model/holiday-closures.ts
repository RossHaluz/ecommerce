/** Святкові вихідні магазину: банер над шапкою показує той запис, у вікні якого зараз. */
export type HolidayClosure = {
  /** Київський час із поясом. Банер видно з showFrom включно до showUntil — першого робочого ранку — не включно. */
  showFrom: string;
  showUntil: string;
  /** Числа однакові в uk/ru/pl, тож підписи живуть тут, а не в перекладах. */
  closedDays: string;
  shipsFrom: string;
};

export const HOLIDAY_CLOSURES: readonly HolidayClosure[] = [
  { showFrom: "2026-12-24T00:00:00+02:00", showUntil: "2026-12-28T00:00:00+02:00", closedDays: "25–27.12", shipsFrom: "28.12" },
];

export const currentHolidayClosure = (
  now: Date,
  closures: readonly HolidayClosure[] = HOLIDAY_CLOSURES,
): HolidayClosure | null =>
  closures.find((closure) => now >= new Date(closure.showFrom) && now < new Date(closure.showUntil)) ?? null;
