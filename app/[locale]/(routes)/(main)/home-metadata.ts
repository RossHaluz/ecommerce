import type { Metadata } from "next";
import { getAllProducts } from "@/actions/get-data";
import { listPagePath } from "@/features/catalog/lib/list-page-path";
import { requirePageInRange } from "@/features/catalog/server/list-page";
import { forListPage } from "@/lib/seo/list-page-metadata";
import { buildPageMetadata } from "@/lib/seo/page-seo";
import { withSocialPreview } from "@/lib/seo/social-preview";

export async function homeMetadata({ locale, page = 1 }: { locale: string; page?: number }): Promise<Metadata> {
  // Перша сторінка існує завжди; для /page/N — 404, якщо стільки сторінок немає (той самий запит, що й у списку).
  if (page > 1) {
    const data = await getAllProducts({ pageSize: 52, page: String(page) });
    requirePageInRange(page, Number(data?.meta?.totalPages ?? 1));
  }
  return withSocialPreview(await forListPage(await buildPageMetadata(locale, "home", listPagePath("/", page)), locale, page), locale);
}
