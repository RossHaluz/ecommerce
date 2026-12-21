import { describe, expect, it } from "vitest";
import { UA_NATIONAL_PATTERN, UA_PHONE_MASK, UA_PHONE_PATTERN, fillMask, fitTypedPhone, toMaskedPhone } from "./ua-phone";

const NATIONAL_MASK = "99 999 99 99";

// Як react-input-mask дописує натиснуту цифру в кінець поля, а потім віддає значення нашому хуку.
function typeKeys(mask: string, keys: string): string {
  const prefixDigits = fillMask(mask, "").replace(/\D/g, "").length;
  let value = "";
  for (const key of keys) {
    const typed = value.replace(/\D/g, "").slice(prefixDigits) + key;
    value = fitTypedPhone(mask, fillMask(mask, typed), key);
  }
  return value;
}

describe("fitTypedPhone (поле телефону)", () => {
  it("нуль, набраний першим після +380, відкидається — «0501234567» дає правильний номер", () => {
    const phone = typeKeys(UA_PHONE_MASK, "0501234567");
    expect(phone).toBe("+380 501 23 45 67");
    expect(UA_PHONE_PATTERN.test(phone)).toBe(true);
    expect(fitTypedPhone(UA_PHONE_MASK, "+380 0", "0")).toBe("+380 ");
  });

  it("вставка чи автозаповнення цілого номера не губить останню цифру", () => {
    expect(fitTypedPhone(UA_PHONE_MASK, "+380 050 12 34 56", "0501234567")).toBe("+380 501 23 45 67");
    expect(fitTypedPhone(UA_PHONE_MASK, "+380 380 50 12 34", "+380 50 123 45 67")).toBe("+380 501 23 45 67");
  });

  it("поле входу, де +380 — окремий напис, поводиться так само", () => {
    expect(typeKeys(NATIONAL_MASK, "0673834283")).toBe("67 383 42 83");
    expect(fitTypedPhone(NATIONAL_MASK, "05 012 34 56", "0501234567")).toBe("50 123 45 67");
    expect(UA_NATIONAL_PATTERN.test(typeKeys(NATIONAL_MASK, "0673834283"))).toBe(true);
  });

  it("звичайний набір і порожнє поле не чіпає", () => {
    expect(typeKeys(UA_PHONE_MASK, "50123")).toBe("+380 501 23");
    expect(fitTypedPhone(UA_PHONE_MASK, "+380 501 2", "2")).toBe("+380 501 2");
    expect(fitTypedPhone(UA_PHONE_MASK, "", null)).toBe("");
  });
});

describe("UA_NATIONAL_PATTERN (вхід за номером)", () => {
  it("пропускає номер з кодом оператора й не пропускає нуль на початку", () => {
    expect(UA_NATIONAL_PATTERN.test("67 123 45 67")).toBe(true);
    expect(UA_NATIONAL_PATTERN.test("09 719 35 41")).toBe(false);
    expect(UA_NATIONAL_PATTERN.test("12 345 67 89")).toBe(false);
  });
});

describe("toMaskedPhone", () => {
  it("будь-який запис українського номера — у формат маски, який пропускає перевірка", () => {
    for (const raw of ["380671234567", "+380 67 123 45 67", "0671234567", "+380 671 23 45 67"]) {
      const masked = toMaskedPhone(raw);
      expect(masked).toBe("+380 671 23 45 67");
      expect(UA_PHONE_PATTERN.test(masked)).toBe(true);
    }
  });

  it("номер з кодом оператора проходить перевірку", () => {
    for (const phone of ["+380 671 23 45 67", "+380 971 93 54 10", "+380 501 23 45 67", "+380 631 23 45 67"]) {
      expect(UA_PHONE_PATTERN.test(phone)).toBe(true);
    }
  });

  // Регресія: замовлення №320 — «+380 097 19 35 41», нуль після +380 і загублена остання цифра.
  it("не пропускає нуль після +380 і номер без коду мобільного оператора", () => {
    for (const phone of ["+380 097 19 35 41", "+380 123 45 67 89", "+380 441 23 45 67", "+380 67 123 45 6"]) {
      expect(UA_PHONE_PATTERN.test(phone)).toBe(false);
    }
  });

  it("невідомий чи неповний номер — порожньо, щоб людина ввела сама, а не бачила сміття в масці", () => {
    expect(toMaskedPhone(undefined)).toBe("");
    expect(toMaskedPhone("12345")).toBe("");
    expect(toMaskedPhone("+48 600 123 456")).toBe("");
    expect(toMaskedPhone("600123456")).toBe("");
  });
});
