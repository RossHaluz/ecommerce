import type { ReactNode } from "react";
import type { Product } from "@/lib/types";
import type { SearchFacet } from "../model/types";
import { exactOeMatches } from "../model/exact-oe";
import { OeMatchCard } from "./oe-match/oe-match-card";
import { SearchEmptyState } from "./empty/search-empty-state";
import { NotExactCard } from "./empty/not-exact-card";
import { RefineChips } from "./refine/refine-chips";
import { TrackSearch } from "./track-search";

interface SearchResultsBodyProps {
  query: string;
  products: Product[];
  total: number;
  facets: SearchFacet[];
  /** Список товарів сторінки — його рендерить сама сторінка (пагінація, фільтри). */
  list: ReactNode;
  /** Пошук у межах моделі: її слаг, щоб уточнення лишались у ній. */
  modelSlug?: string;
}

/**
 * Спільне для загального пошуку й пошуку в межах моделі: кількість і «Уточніть», точний збіг за OE,
 * список, а внизу — заявка для тих, хто не знайшов свого. Порожньо — одразу заявка.
 */
export const SearchResultsBody = ({ query, products, total, facets, list, modelSlug }: SearchResultsBodyProps) => {
  const withinModel = Boolean(modelSlug);
  const found = products.length > 0;

  return (
    <>
      <TrackSearch query={query} results={found ? total : 0} withinModel={withinModel} />
      {found ? (
        <>
          <RefineChips query={query} total={total} facets={facets} modelSlug={modelSlug ?? null} />
          <OeMatchCard matches={exactOeMatches(products, query)} />
          {list}
          <NotExactCard query={query} />
        </>
      ) : (
        <SearchEmptyState query={query} withinModel={withinModel} />
      )}
    </>
  );
};
