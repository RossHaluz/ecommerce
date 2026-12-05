/** Атрибут на <html>, який ставить HideBarsOnScroll. Класи нижче мусять згадувати те саме ім'я. */
export const BARS_ATTRIBUTE = "data-bars-hidden";

const SLIDE = "transition-transform duration-300 ease-out motion-reduce:transition-none";

// Лише телефон і планшет (< lg): на ПК шапка й так не заважає.
/** Шапка. */
export const HIDE_UP_ON_SCROLL = `${SLIDE} max-lg:[html[data-bars-hidden]_&]:-translate-y-full`;
/** Рядок моделі й фільтрів прилипає на top-16 під шапкою — їде вгору ще й на її висоту. */
export const HIDE_UNDER_HEADER_ON_SCROLL = `${SLIDE} max-lg:[html[data-bars-hidden]_&]:-translate-y-[calc(100%+4rem)]`;
/** Нижнє меню. */
export const HIDE_DOWN_ON_SCROLL = `${SLIDE} max-lg:[html[data-bars-hidden]_&]:translate-y-full`;
