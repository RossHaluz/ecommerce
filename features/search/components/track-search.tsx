"use client";

import { useEffect } from "react";
import { trackSearch } from "../model/track-search";

interface TrackSearchProps {
  query: string;
  results: number;
  withinModel: boolean;
}

export const TrackSearch = ({ query, results, withinModel }: TrackSearchProps) => {
  useEffect(() => {
    trackSearch(query, results, withinModel);
  }, [query, results, withinModel]);

  return null;
};
