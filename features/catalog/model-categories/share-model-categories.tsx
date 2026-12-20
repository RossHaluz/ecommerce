"use client";

import { useEffect } from "react";
import { useModelCategories } from "./model-categories-context";

/** Hands the page's model categories to the header menus for as long as the page is shown. */
export const ShareModelCategories = ({ slugs }: { slugs: readonly string[] }) => {
  const { share } = useModelCategories();

  useEffect(() => {
    share(slugs);
    return () => share(undefined);
  }, [share, slugs]);

  return null;
};
