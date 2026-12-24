/** Атрибут на <html>, який ставить HideBarsOnScroll. Класи нижче мусять згадувати те саме ім'я. */
export const BARS_ATTRIBUTE = "data-bars-hidden";

const TIMING = "duration-300 ease-out motion-reduce:transition-none";
const SLIDE = `transition-transform ${TIMING}`;

// Лише телефон і планшет (< lg): на ПК шапка й так не заважає.
/** Шапка. */
export const HIDE_UP_ON_SCROLL = `${SLIDE} max-lg:[html[data-bars-hidden]_&]:-translate-y-full`;
/**
 * Рядок моделі й фільтрів (60 px) ховаємо sticky-`top` за край екрана, а не translate: translate забирав
 * ще не прилиплий рядок з його місця, і над чипами лишалась порожня смуга. На неприлиплий рядок top не діє.
 */
export const HIDE_UNDER_HEADER_ON_SCROLL = `transition-[top] ${TIMING} max-lg:[html[data-bars-hidden]_&]:-top-24`;
/** Нижнє меню. */
export const HIDE_DOWN_ON_SCROLL = `${SLIDE} max-lg:[html[data-bars-hidden]_&]:translate-y-full`;
/** Плаваюча кнопка над нижнім меню їде разом з ним: поки гортають товари вниз, не лежить на «у кошик». */
export const HIDE_FLOATING_ON_SCROLL = `${SLIDE} max-lg:[html[data-bars-hidden]_&]:translate-y-[calc(100%+6rem)]`;
