"use client";

import { useEffect } from "react";
import { INITIAL_BARS_STATE, nextBarsState } from "../model/bars-visibility";
import { BARS_ATTRIBUTE } from "../model/bar-classes";

// Поки відкритий пошук, клавіатура iOS прокручує сторінку — шапка з полем вводу не має тікати.
const isSearchOpen = () => Boolean(document.querySelector("[data-search-open]"));

/**
 * Один слухач скролу на сайт: ставить data-bars на <html>, а шапка й нижнє меню ховаються
 * через CSS. Так жодна панель не перерендерюється на кожен кадр скролу.
 */
export const HideBarsOnScroll = () => {
  useEffect(() => {
    const root = document.documentElement;
    let state = INITIAL_BARS_STATE;
    let frame = 0;

    const update = () => {
      frame = 0;
      state = isSearchOpen() ? { hidden: false, anchorY: window.scrollY } : nextBarsState(state, window.scrollY);
      root.toggleAttribute(BARS_ATTRIBUTE, state.hidden);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      root.removeAttribute(BARS_ATTRIBUTE);
    };
  }, []);

  return null;
};
