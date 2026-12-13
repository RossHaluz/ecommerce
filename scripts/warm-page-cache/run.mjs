// Прогрів кешу сторінок товарів після деплою: новий .next приходить без жодної зібраної сторінки,
// і перший клік по кожному товару чекав 0,5–2 с. Запуск на сервері з /var/www/web (BACKEND_URL і STORE_ID — з .env).
import { catalogPages, sleep, warm } from "../warm-cache/catalog-walk.mjs";
import { productPagePaths } from "./page-paths.mjs";

const { BACKEND_URL, STORE_ID } = process.env;
const SITE = process.env.WARM_SITE ?? "http://localhost:3000";
const PAUSE_MS = 300;

async function main() {
  if (!BACKEND_URL || !STORE_ID) throw new Error("BACKEND_URL and STORE_ID must be set");
  const tally = {};
  for await (const { products, page, totalPages } of catalogPages(BACKEND_URL, STORE_ID)) {
    for (const path of productPagePaths(products)) {
      const state = await warm(`${SITE}${path}`);
      tally[state] = (tally[state] ?? 0) + 1;
      // Without the address a «500: 4» in the tally could not be traced to a page.
      if (/^\d+$/.test(state) && state !== "200") console.log(`${state} ${path}`);
      if (state !== "HIT") await sleep(PAUSE_MS);
    }
    console.log(`сторінка ${page}/${totalPages}`, tally);
  }
  console.log("готово", tally);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
