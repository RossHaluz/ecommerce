import { describe, expect, it } from "vitest";
import { UA_NATIONAL_PATTERN, UA_PHONE_PATTERN, toMaskedPhone } from "./ua-phone";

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
  });
});
