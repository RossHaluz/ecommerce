import { describe, expect, it } from "vitest";
import { buildCallMeSchema } from "./call-me-schema";

const schema = buildCallMeSchema({ phoneRequired: "required", phoneInvalid: "invalid" });
const errorOf = (phone: string) => schema.safeParse({ phone }).error?.issues[0]?.message;

describe("buildCallMeSchema («Передзвоніть мені»)", () => {
  it("пропускає мобільний номер, ім'я необов'язкове", () => {
    expect(schema.safeParse({ phone: "+380 671 23 45 67" }).success).toBe(true);
    expect(schema.safeParse({ phone: "+380 671 23 45 67", name: "Олег" }).success).toBe(true);
  });

  it("порожнє поле й неправильний номер дають свої повідомлення мовою сторінки", () => {
    expect(errorOf("")).toBe("required");
    expect(errorOf("+380 441 23 45 67")).toBe("invalid");
    expect(errorOf("+380 671 23 45")).toBe("invalid");
  });
});
