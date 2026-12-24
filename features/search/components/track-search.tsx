"use client";

import { useEffect } from "react";
import { trackSearch } from "../model/track-search";

interface TrackSearchProps {
  query: string;
  results: number;
  withinModel: boolean;
  relaxed: boolean;
}

export const TrackSearch = ({ query, results, withinModel, relaxed }: TrackSearchProps) => {
  useEffect(() => {
    trackSearch(query, results, withinModel, relaxed);
  }, [query, results, withinModel, relaxed]);

  return null;
};
