import { formatModelName } from "./format-model-name";

// Марки в базі немає — лише назва від менеджера. Впізнаємо саме Audi (A4, Q7, S6, RS, e-tron, TT, R8, частину набрано
// кирилицею: «А6 С5»), щоб нова чужа модель («Kia») не отримала «Audi» сама собою.
const AUDI_MODEL = /^(?:audi\s+)?(?:[aаqк]\s?\d|s\d|sq\d|rs\s?[\dqе]|tt|r8|e[\s-]?tron|е[\s-]?трон|allroad)/i;

// Марки, які менеджери пишуть у назвах деталей без прив'язаних моделей (живий фід 2026-12-21: ford, bmw, skoda, seat…).
const OTHER_MAKE =
  /(?<![a-zа-яіїєґ])(?:bmw|бмв|mercedes|мерседес|benz|ford|форд|volkswagen|фольксваген|vw|touareg|туарег|skoda|шкода|seat|cupra|porsche|порше|cayenne|кайен|macan|panamera|lamborghini|bentley|toyota|тойота|lexus|nissan|infiniti|honda|mazda|mitsubishi|subaru|hyundai|kia|opel|renault|peugeot|citroen|fiat|volvo|chrysler|dodge|jeep|chevrolet|tesla|jaguar|land\s?rover|range\s?rover)(?![a-zа-яіїєґ])/i;

export const isAudiModel = (raw: string) => AUDI_MODEL.test(raw.trim());

/** Чи називає текст (назва деталі) іншу марку: «стартер ford», «решітка радіатора bmw». */
export const namesOtherMake = (text: string) => OTHER_MAKE.test(text);

/** Назва моделі для людей і Google: «Audi Q8 (2018–2023)», а чужа марка — без «Audi»: «TOUAREG (2018+)». */
export const brandedModelName = (raw: string) => (isAudiModel(raw) ? `Audi ${formatModelName(raw)}` : formatModelName(raw));
