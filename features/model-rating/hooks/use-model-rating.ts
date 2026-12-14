"use client";

import { useEffect, useState } from "react";
import { onModelPicked } from "@/features/car-model/lib/model-picked-signal";
import { isAskDue, readAskedAt, rememberAskedAt } from "@/lib/prompts/asked-at";
import { RATE_AGAIN_DAYS, type Stars } from "../model/model-rating";
import { trackModelRating } from "../model/track-model-rating";

const STORAGE_KEY = "modelRatingAskedAt";
const THANKS_MS = 2500;

/** After a model is picked: which one, the stars chosen so far, and whether it was already sent. */
export const useModelRating = () => {
  const [model, setModel] = useState<string | null>(null);
  const [stars, setStars] = useState<Stars | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(
    () =>
      onModelPicked((modelName) => {
        if (!isAskDue(readAskedAt(STORAGE_KEY), Date.now(), RATE_AGAIN_DAYS)) return;
        rememberAskedAt(STORAGE_KEY);
        setStars(null);
        setSent(false);
        setModel(modelName);
      }),
    [],
  );

  useEffect(() => {
    if (!sent) return;
    const timer = window.setTimeout(() => setModel(null), THANKS_MS);
    return () => window.clearTimeout(timer);
  }, [sent]);

  return {
    model,
    stars,
    sent,
    choose: setStars,
    send: () => {
      if (!model || !stars) return;
      trackModelRating(stars, model);
      setSent(true);
    },
    close: () => setModel(null),
  };
};
