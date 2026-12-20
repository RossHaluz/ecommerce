"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type Slugs = readonly string[] | undefined;

interface ModelCategoriesState {
  /** Slugs of the categories with the current page's model's parts; undefined outside model pages. */
  slugs: Slugs;
  share: (slugs: Slugs) => void;
}

const ModelCategoriesContext = createContext<ModelCategoriesState>({ slugs: undefined, share: () => {} });

/** The header lives in the layout, outside the page, so it learns the page's model categories only through here. */
export const ModelCategoriesProvider = ({ children }: { children: ReactNode }) => {
  const [slugs, share] = useState<Slugs>();
  const value = useMemo(() => ({ slugs, share }), [slugs]);
  return <ModelCategoriesContext.Provider value={value}>{children}</ModelCategoriesContext.Provider>;
};

export const useModelCategories = () => useContext(ModelCategoriesContext);
