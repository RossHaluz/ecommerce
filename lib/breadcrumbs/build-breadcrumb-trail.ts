import latinToCyrillic from "@/utils/transliterate";
import { listBasePath, pageFromPath } from "@/features/catalog/lib/list-page-path";

export interface Crumb {
  label: string;
  /** null — поточна сторінка, не посилання. */
  href: string | null;
}

interface BuildBreadcrumbTrailOptions {
  path: string;
  locale?: string;
  searchValue?: string | null;
  /** Підпис останньої крихти на /…/page/N — «Сторінка 2»; без нього крихти лишаються як у першої сторінки. */
  pageLabel?: (page: number) => string;
  /** Справжня назва сегмента (переклад категорії); undefined — транслітом, як раніше. */
  segmentLabel?: (segment: string) => string | undefined;
}

const STRUCTURAL_SEGMENTS = new Set(["categories", "product", "search"]);

/**
 * Посилання кожного сегмента — це сам шлях до нього, тож `/categories/` і `/pl`
 * зберігаються без списку категорій. Інакше сервер (без категорій) і клієнт
 * (з категоріями) будували різні href — розбіжність гідратації.
 */
export function buildBreadcrumbTrail({
  path,
  locale,
  searchValue,
  pageLabel,
  segmentLabel,
}: BuildBreadcrumbTrailOptions): Crumb[] {
  // «page» і номер — не розділи сайту: транслітом вони ставали крихтами «Паге › 2».
  const page = pageFromPath(path);
  const basePath = listBasePath(path);
  const trail = segmentTrail(basePath, locale, searchValue, segmentLabel);
  if (!page || !pageLabel) return trail;

  // Список стає посиланням на свою першу сторінку, а поточною крихтою — номер сторінки.
  const listCrumbs = trail.map((crumb, index) => (index === trail.length - 1 ? { ...crumb, href: basePath } : crumb));
  return [...listCrumbs, { label: pageLabel(page), href: null }];
}

function segmentTrail(
  path: string,
  locale?: string,
  searchValue?: string | null,
  segmentLabel?: (segment: string) => string | undefined,
): Crumb[] {
  const visible: { segment: string; href: string }[] = [];
  let href = "";

  for (const part of path.split("/").filter(Boolean)) {
    href += `/${part}`;
    if (STRUCTURAL_SEGMENTS.has(part) || part === locale) continue;
    visible.push({ segment: part, href });
  }

  if (visible.length === 0) {
    return searchValue ? [{ label: searchValue, href: null }] : [];
  }

  return visible.map(({ segment, href }, index) => {
    const isCurrent = index === visible.length - 1;
    const label =
      isCurrent && visible.length === 1 && searchValue
        ? searchValue
        : segmentLabel?.(segment) ?? latinToCyrillic(segment);
    return { label, href: isCurrent ? null : href };
  });
}
