import { fetchModelDetails, fetchProductsByModel } from "@/lib/api";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";

const PAGE_SIZE = 52;

/**
 * The model and its parts for the metadata and the page alike (one cached request each). An unknown address is
 * a real 404; a backend error throws, so ISR keeps the last good page instead of caching an empty noindex one.
 */
export const loadModelPage = (modelName: string, page: number) =>
  Promise.all([
    fetchModelDetails(modelName).catch(notFoundOn404),
    fetchProductsByModel(modelName, { pageSize: PAGE_SIZE, page: String(page) }),
  ]);
