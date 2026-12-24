import { describe, expect, it } from "vitest";
import { HOLIDAY_CLOSURES, currentHolidayClosure, type HolidayClosure } from "./holiday-closures";

const christmas: HolidayClosure = {
  showFrom: "2026-12-24T00:00:00+02:00",
  showUntil: "2026-12-28T00:00:00+02:00",
  closedDays: "25–27.12",
  shipsFrom: "28.12",
};
const newYear: HolidayClosure = {
  showFrom: "2026-12-30T00:00:00+02:00",
  showUntil: "2027-01-04T00:00:00+02:00",
  closedDays: "31.12–3.01",
  shipsFrom: "4.01",
};
const at = (kyivTime: string) => new Date(`${kyivTime}+02:00`);

describe("currentHolidayClosure", () => {
  it("shows nothing before the notice starts", () => {
    expect(currentHolidayClosure(at("2026-12-23T23:59:59"), [christmas])).toBeNull();
  });

  it("shows the closure from its first moment", () => {
    expect(currentHolidayClosure(at("2026-12-24T00:00:00"), [christmas])).toBe(christmas);
  });

  it("keeps showing it through the days off", () => {
    expect(currentHolidayClosure(at("2026-12-27T21:30:00"), [christmas])).toBe(christmas);
  });

  // The first working morning: the shop answers again, a notice would only push the header down.
  it("hides it on the morning work resumes", () => {
    expect(currentHolidayClosure(at("2026-12-28T00:00:00"), [christmas])).toBeNull();
  });

  it("picks the closure whose window contains now", () => {
    expect(currentHolidayClosure(at("2027-01-01T12:00:00"), [christmas, newYear])).toBe(newYear);
    expect(currentHolidayClosure(at("2026-12-29T12:00:00"), [christmas, newYear])).toBeNull();
  });
});

// A typo in a date makes new Date() invalid, and every comparison with it is false: the notice would silently never show.
describe("HOLIDAY_CLOSURES", () => {
  it("gives every closure a valid window", () => {
    for (const closure of HOLIDAY_CLOSURES) {
      const from = new Date(closure.showFrom).getTime();
      const until = new Date(closure.showUntil).getTime();
      expect(from, closure.closedDays).not.toBeNaN();
      expect(until, closure.closedDays).not.toBeNaN();
      expect(from, closure.closedDays).toBeLessThan(until);
    }
  });
});
