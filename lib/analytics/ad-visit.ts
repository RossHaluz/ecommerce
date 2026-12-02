/** Звідки прийшов відвідувач — так менеджер бачить, які звернення принесла реклама. */
export type AdSource = "google-ads";

/** Позначка в повідомленні менеджеру: коротка, щоб клієнт не спіткнувся об неї у своєму тексті. */
export const AD_SOURCE_MARK: Record<AdSource, string> = { "google-ads": "Google" };

const KEY = "audiparts:ad-visit";
// Тиждень-два між кліком по оголошенню і зверненням — звичайна справа для деталі за кілька тисяч гривень.
const REMEMBER_MS = 30 * 24 * 60 * 60 * 1000;

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Google Ads сам дописує gclid (gbraid/wbraid — для iOS); utm — якщо мітки колись поставлять руками. */
export function adSourceFromUrl(href: string): AdSource | null {
  let params: URLSearchParams;
  try {
    params = new URL(href).searchParams;
  } catch {
    return null;
  }
  if (["gclid", "gbraid", "wbraid"].some((key) => params.get(key))) return "google-ads";
  const utm = (key: string) => params.get(key)?.toLowerCase();
  return utm("utm_source") === "google" && ["cpc", "ppc", "paid"].includes(utm("utm_medium") ?? "") ? "google-ads" : null;
}

/** Запам'ятовує візит із реклами; звичайний візит не стирає попередній — заслуга лишається за рекламою. */
export function rememberAdVisit(storage: StorageLike, href: string, now: number) {
  const source = adSourceFromUrl(href);
  if (source) storage.setItem(KEY, JSON.stringify({ source, at: now }));
}

/** Джерело останнього візиту з реклами за 30 днів; null — не було або давно. */
export function rememberedAdSource(storage: StorageLike, now: number): AdSource | null {
  try {
    const saved = JSON.parse(storage.getItem(KEY) ?? "null") as { source?: string; at?: number } | null;
    if (!saved || saved.source !== "google-ads" || typeof saved.at !== "number") return null;
    return now - saved.at <= REMEMBER_MS ? saved.source : null;
  } catch {
    return null;
  }
}

/** Те саме в браузері; приватний режим чи заблоковане сховище — просто без позначки. */
export function browserAdSource(): AdSource | null {
  try {
    return rememberedAdSource(window.localStorage, Date.now());
  } catch {
    return null;
  }
}

/** Текст для месенджера з позначкою джерела: «… арт. 8530 (Google)». */
export const withAdMark = (text: string, source: AdSource | null) => (source ? `${text} (${AD_SOURCE_MARK[source]})` : text);
