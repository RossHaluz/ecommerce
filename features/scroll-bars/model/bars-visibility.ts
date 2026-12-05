/** Біля верху сторінки панелі видно завжди: там ховати нічого, а прихована шапка лякає. */
export const ALWAYS_SHOWN_ABOVE_PX = 80;
/** Дрібний рух пальця чи «гумка» iOS не має смикати панелі. */
export const MIN_SCROLL_STEP_PX = 8;

export interface BarsState {
  hidden: boolean;
  /** Позиція, від якої міряємо наступний крок: оновлюється лише коли крок досить великий. */
  anchorY: number;
}

export const INITIAL_BARS_STATE: BarsState = { hidden: false, anchorY: 0 };

/** Вниз — ховаємо шапку й нижнє меню, вгору — повертаємо. */
export const nextBarsState = (state: BarsState, scrollY: number): BarsState => {
  if (scrollY <= ALWAYS_SHOWN_ABOVE_PX) return { hidden: false, anchorY: scrollY };
  const step = scrollY - state.anchorY;
  if (Math.abs(step) < MIN_SCROLL_STEP_PX) return state;
  return { hidden: step > 0, anchorY: scrollY };
};
