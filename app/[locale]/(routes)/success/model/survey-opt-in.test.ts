import { describe, expect, it } from "vitest";
import { surveyOptIn } from "./survey-opt-in";

const now = new Date("2026-12-04T20:00:00Z");

describe("surveyOptIn", () => {
  it("offers the survey for the order, with delivery expected five days out", () => {
    expect(surveyOptIn({ orderNumber: 1042, email: " buyer@example.com " }, now)).toEqual({
      merchant_id: 5916228756,
      order_id: "1042",
      email: "buyer@example.com",
      delivery_country: "UA",
      estimated_delivery_date: "2026-12-09",
    });
  });

  it.each([undefined, null, "", "   "])("offers nothing when the buyer left no email (%j)", (email) => {
    expect(surveyOptIn({ orderNumber: 1042, email }, now)).toBeNull();
  });
});
