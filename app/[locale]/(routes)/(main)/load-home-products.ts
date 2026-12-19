import { fetchProducts } from "@/lib/api";

const PAGE_SIZE = 52;

/**
 * One cached request for the metadata and the page. A backend error throws, so ISR keeps the last good page:
 * swallowed, it cached a home page without a heading or links, and /page/N as 404s.
 */
export const loadHomeProducts = (page: number) => fetchProducts({ pageSize: PAGE_SIZE, page: String(page) });
