import { useEffect } from "react";
import type { FitVerdict } from "@/entities/product/model/fit-verdict";
import { trackFitShown } from "./track-fit";

/** Один показ на товар — те, що покупець побачив, відкривши його; зміну після вибору машини рахує fit_result_*. */
export const TrackFitShown = ({ state }: { state: FitVerdict["state"] }) => {
  useEffect(() => {
    trackFitShown(state);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- навмисно лише при монтуванні, див. вище
  }, []);

  return null;
};
