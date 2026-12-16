"use client";

import { useState } from "react";
import { stepPhoto } from "./photo-step";

/** Which photo the viewer shows, which side it slid in from, and whether it is zoomed; a new photo starts unzoomed. */
export const usePhotoStepper = (count: number, initialIndex: number) => {
  const [index, setIndex] = useState(initialIndex);
  const [back, setBack] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const show = (next: number) => {
    setBack(next < index);
    setZoomed(false);
    setIndex(next);
  };

  const step = (delta: number) => {
    setBack(delta < 0);
    setZoomed(false);
    setIndex((current) => stepPhoto(current, delta, count));
  };

  return { index, back, zoomed, show, step, toggleZoom: () => setZoomed((value) => !value) };
};
