// Спільне для прогрівів кешу: обхід каталогу з API і запит до сайту, що поступається живим відвідувачам.
import os from "node:os";

const PAGE_SIZE = 100;
// Сервер має 1 процесор: вище цього навантаження чекаємо, щоб живі відвідувачі не стояли в черзі за прогрівом.
const MAX_LOAD = 2;

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Усі товари магазину сторінками по 100: { products, page, totalPages }. */
export async function* catalogPages(backendUrl, storeId) {
  for (let page = 1, totalPages = 1; page <= totalPages; page++) {
    const res = await fetch(`${backendUrl}/api/product/${storeId}?page=${page}&pageSize=${PAGE_SIZE}`);
    if (!res.ok) throw new Error(`product list page ${page}: ${res.status}`);
    const { products, meta } = (await res.json()).data;
    totalPages = meta.totalPages;
    yield { products, page, totalPages };
  }
}

/** Один запит до сайту; повертає стан кешу Next (HIT / MISS / STALE) або код відповіді. */
export async function warm(url, headers = {}) {
  while (os.loadavg()[0] > MAX_LOAD) await sleep(30_000);
  const res = await fetch(url, { headers });
  await res.arrayBuffer();
  return res.headers.get("x-nextjs-cache") ?? String(res.status);
}
