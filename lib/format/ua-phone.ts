/** Маска поля й правило перевірки — одна пара: змінюєш формат, змінюєш обидва тут. */
export const UA_PHONE_MASK = "+380 999 99 99 99";

// Коди мобільних операторів: номер для Нової пошти завжди мобільний. Без цього «+380 097 19 35 41» (людина набрала свій
// 0 після +380, і остання цифра не влізла) проходив перевірку, і менеджер не міг додзвонитися (замовлення №320).
export const UA_MOBILE_CODES = ["39", "50", "63", "66", "67", "68", "73", "75", "77", "89", "91", "92", "93", "94", "95", "96", "97", "98", "99"];
export const UA_PHONE_PATTERN = new RegExp(`^\\+380 (?:${UA_MOBILE_CODES.join("|")})\\d \\d{2} \\d{2} \\d{2}$`);
/** Поле входу, де +380 — окремий напис: «67 123 45 67». */
export const UA_NATIONAL_PATTERN = new RegExp(`^(?:${UA_MOBILE_CODES.join("|")}) \\d{3} \\d{2} \\d{2}$`);

const digitsOf = (text: string) => text.replace(/\D/g, "");

/** Цифри після +380 з будь-якого запису. Нуль на початку — це «050…» за звичкою: кодів оператора з нуля немає. */
export function toNationalDigits(raw: string): string {
  const digits = digitsOf(raw);
  return (digits.startsWith("380") ? digits.slice(3) : digits).replace(/^0+/, "");
}

/** Цифри — на місця «9» шаблону. Як react-input-mask з maskChar={null}: після останньої цифри нічого не дописується. */
export function fillMask(mask: string, digits: string): string {
  let out = "";
  let used = 0;
  for (const char of mask) {
    if (used === digits.length && (char === "9" || used > 0)) break;
    out += char === "9" ? digits[used++] : char;
  }
  return out;
}

/**
 * Значення поля телефону після вводу. 9+ цифр за раз — це вставка чи автозаповнення: беремо їх із введеного,
 * бо маска вже обрізала «050 123 45 67» на останній цифрі.
 */
export function fitTypedPhone(mask: string, value: string, entered: string | null): string {
  if (!value) return value;
  const source = entered && digitsOf(entered).length >= 9 ? entered : value;
  return fillMask(mask, toNationalDigits(source));
}

/** Телефон з профілю («380671234567», «+380 67 123 45 67», «0671234567») — у формат маски; невідоме — порожньо. */
export function toMaskedPhone(phone: string | undefined): string {
  const national = toNationalDigits(phone ?? "");
  // Голі 9 цифр без 380 чи 0 можуть бути чужим номером (польським) — краще порожнє поле, ніж підставлене сміття.
  const hadPrefix = digitsOf(phone ?? "").length > national.length;
  return hadPrefix && national.length === 9 ? fillMask(UA_PHONE_MASK, national) : "";
}
