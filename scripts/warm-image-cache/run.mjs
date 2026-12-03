// Нічний прогрів кешу стиснених фото. Запуск на сервері з /var/www/web (BACKEND_URL і STORE_ID — з .env).
import os from "node:os";
import { isQuietHour, optimizerPaths } from "./optimizer-paths.mjs";

const { BACKEND_URL, STORE_ID } = process.env;
const SITE = process.env.WARM_SITE ?? "http://localhost:3000";
const PAGE_SIZE = 100;
const PAUSE_MS = 300;
// Сервер має 1 процесор: вище цього навантаження чекаємо, щоб живі відвідувачі не стояли в черзі за прогрівом.
const MAX_LOAD = 2;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchPage(page) {
  const res = await fetch(`${BACKEND_URL}/api/product/${STORE_ID}?page=${page}&pageSize=${PAGE_SIZE}`);
  if (!res.ok) throw new Error(`product list page ${page}: ${res.status}`);
  return (await res.json()).data;
}

async function warm(path) {
  while (os.loadavg()[0] > MAX_LOAD) await sleep(30_000);
  const res = await fetch(`${SITE}${path}`, { headers: { accept: "image/avif,image/webp,*/*" } });
  await res.arrayBuffer();
  return res.headers.get("x-nextjs-cache") ?? String(res.status);
}

async function main() {
  if (!BACKEND_URL || !STORE_ID) throw new Error("BACKEND_URL and STORE_ID must be set");
  const tally = {};
  for (let page = 1, totalPages = 1; page <= totalPages; page++) {
    const { products, meta } = await fetchPage(page);
    totalPages = meta.totalPages;
    for (const path of optimizerPaths(products, BACKEND_URL)) {
      if (!isQuietHour(new Date())) return console.log("ранок — зупиняюсь", tally);
      const state = await warm(path);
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
