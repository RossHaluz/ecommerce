// Нічний прогрів кешу стиснених фото. Запуск на сервері з /var/www/web (BACKEND_URL і STORE_ID — з .env).
import { catalogPages, sleep, warm } from "../warm-cache/catalog-walk.mjs";
import { isQuietHour, optimizerPaths } from "./optimizer-paths.mjs";

const { BACKEND_URL, STORE_ID } = process.env;
const SITE = process.env.WARM_SITE ?? "http://localhost:3000";
const PAUSE_MS = 300;

async function main() {
  if (!BACKEND_URL || !STORE_ID) throw new Error("BACKEND_URL and STORE_ID must be set");
  const tally = {};
  for await (const { products, page, totalPages } of catalogPages(BACKEND_URL, STORE_ID)) {
    for (const path of optimizerPaths(products, BACKEND_URL)) {
      if (!isQuietHour(new Date())) return console.log("ранок — зупиняюсь", tally);
      const state = await warm(`${SITE}${path}`, { accept: "image/avif,image/webp,*/*" });
      tally[state] = (tally[state] ?? 0) + 1;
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
