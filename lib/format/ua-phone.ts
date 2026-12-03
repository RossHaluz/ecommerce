/** Маска поля й правило перевірки — одна пара: змінюєш формат, змінюєш обидва тут. */
export const UA_PHONE_MASK = "+380 999 99 99 99";

// Коди мобільних операторів: номер для Нової пошти завжди мобільний. Без цього «+380 097 19 35 41» (людина набрала свій
// 0 після +380, і остання цифра не влізла) проходив перевірку, і менеджер не міг додзвонитися (замовлення №320).
export const UA_MOBILE_CODES = ["39", "50", "63", "66", "67", "68", "73", "75", "77", "89", "91", "92", "93", "94", "95", "96", "97", "98", "99"];
export const UA_PHONE_PATTERN = new RegExp(`^\\+380 (?:${UA_MOBILE_CODES.join("|")})\\d \\d{2} \\d{2} \\d{2}$`);
/** Поле входу, де +380 — окремий напис: «67 123 45 67». */
export const UA_NATIONAL_PATTERN = new RegExp(`^(?:${UA_MOBILE_CODES.join("|")}) \\d{3} \\d{2} \\d{2}$`);

/** Телефон з профілю («380671234567», «+380 67 123 45 67», «0671234567») — у формат маски; невідоме — порожньо. */
export function toMaskedPhone(phone: string | undefined): string {
  const digits = (phone ?? "").replace(/\D/g, "");
  const national = digits.startsWith("380") ? digits.slice(3) : digits.startsWith("0") ? digits.slice(1) : "";
  if (national.length !== 9) return "";
  return `+380 ${national.slice(0, 3)} ${national.slice(3, 5)} ${national.slice(5, 7)} ${national.slice(7)}`;
}
