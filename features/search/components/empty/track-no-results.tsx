"use client";

import { useEffect } from "react";
import { trackNoResults } from "../../model/track-no-results";

export const TrackNoResults = ({ query, withinModel }: { query: string; withinModel: boolean }) => {
  useEffect(() => {
    trackNoResults(query, withinModel);
  }, [query, withinModel]);

  return null;
};
