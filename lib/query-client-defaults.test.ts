import { describe, expect, it } from "vitest";
import { queryClientDefaults } from "./query-client-defaults";

describe("queryClientDefaults", () => {
  it("never schedules garbage-collection timers on the server", () => {
    expect(queryClientDefaults(true).queries?.gcTime).toBe(Infinity);
  });

  it("keeps unused data for 30 minutes in the browser", () => {
    expect(queryClientDefaults(false).queries?.gcTime).toBe(30 * 60 * 1000);
  });
});
