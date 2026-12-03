// Ширини з журналу nginx: 640 і 384 — картки в списках, 1080 і 1920 — головне фото товару (телефон / комп'ютер).
export const WARM_WIDTHS = [640, 384, 1080, 1920];
const QUALITY = 75;

/** Ті самі адреси /_next/image, що просить браузер для першого фото товару, — інакше прогрів не влучить у його кеш. */
export function optimizerPaths(products, imageBase, widths = WARM_WIDTHS) {
  return products.flatMap((product) => {
    const file = product.images?.[0]?.url;
    if (!file) return [];
    const src = encodeURIComponent(`${imageBase}/products/${file}`);
    return widths.map((width) => `/_next/image?url=${src}&w=${width}&q=${QUALITY}`);
  });
}

/** Гріємо лише вночі за Києвом: стискання фото займає той самий єдиний процесор, що й сайт. */
export function isQuietHour(date, from = 1, to = 7) {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Kyiv", hour: "numeric", hourCycle: "h23" }).format(date));
  return hour >= from && hour < to;
}
