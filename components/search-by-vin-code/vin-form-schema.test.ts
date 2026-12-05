import { describe, expect, it } from "vitest";
import { buildVinFormSchema } from "./vin-form-schema";

const schema = buildVinFormSchema({ vinLength: "vin-length", vinOrParts: "vin-or-parts", phoneInvalid: "phone" });
const PHONE = "+380 671 23 45 67";
const VIN = "WAUZZZ4M0KD000000";

const errorsOf = (values: { vinCode: string; phone: string; desc?: string }) => {
  const result = schema.safeParse(values);
  return result.success ? [] : result.error.issues.map((issue) => `${issue.path.join(".")}:${issue.message}`);
};

describe("VIN form", () => {
  it("accepts a VIN without a description", () => {
    expect(errorsOf({ vinCode: VIN, phone: PHONE, desc: "" })).toEqual([]);
  });

  it("accepts a described part without a VIN — people who know the part should not be turned away", () => {
    expect(errorsOf({ vinCode: "", phone: PHONE, desc: "фара Q7 4M ліва" })).toEqual([]);
  });

  it("asks for a VIN or a description when both are empty", () => {
    expect(errorsOf({ vinCode: "", phone: PHONE, desc: "  " })).toEqual(["desc:vin-or-parts"]);
  });

  it("still rejects an incomplete VIN", () => {
    expect(errorsOf({ vinCode: "WAUZZZ", phone: PHONE, desc: "фара" })).toEqual(["vinCode:vin-length"]);
  });

  it("rejects a non-mobile phone", () => {
    expect(errorsOf({ vinCode: VIN, phone: "+380 441 23 45 67" })).toEqual(["phone:phone"]);
  });
});
