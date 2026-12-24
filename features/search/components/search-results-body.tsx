import type { ReactNode } from "react";
import type { Product } from "@/lib/types";
import type { SearchFacet } from "../model/types";
import { exactOeMatches } from "../model/exact-oe";
import { vinInQuery } from "../model/vin-query";
import { OeMatchCard } from "./oe-match/oe-match-card";
import { SearchEmptyState } from "./empty/search-empty-state";
import { NotExactCard } from "./empty/not-exact-card";
import { RefineChips } from "./refine/refine-chips";
import { RelaxedNote } from "./relaxed-note";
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
  /** Слова, без яких знайдено список, коли за всіма разом не знайшлося нічого. */
  relaxedWithout?: string[];
}

/**
 * Спільне для загального пошуку й пошуку в межах моделі: кількість і «Уточніть», точний збіг за OE,
 * список, а внизу — заявка для тих, хто не знайшов свого. Порожньо — одразу заявка.
 */
export const SearchResultsBody = ({ query, products, total, facets, list, modelSlug, relaxedWithout }: SearchResultsBodyProps) => {
  const withinModel = Boolean(modelSlug);
  const found = products.length > 0;
  const dropped = relaxedWithout?.length ? relaxedWithout : null;

  return (
    <>
      <TrackSearch query={query} results={found ? total : 0} withinModel={withinModel} relaxed={Boolean(dropped)} />
      {found ? (
        <>
          {dropped && <RelaxedNote dropped={dropped} />}
          <RefineChips query={query} total={total} facets={facets} modelSlug={modelSlug ?? null} />
          <OeMatchCard matches={exactOeMatches(products, query)} />
          {list}
          <NotExactCard query={query} />
        </>
      ) : (
        <SearchEmptyState query={query} withinModel={withinModel} vin={vinInQuery(query)} />
      )}
    </>
  );
};
