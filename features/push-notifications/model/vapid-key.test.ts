import { describe, it, expect } from "vitest";
import { vapidKeyBytes } from "./vapid-key";

describe("vapidKeyBytes", () => {
  it("reads base64url without padding, as the API sends it", () => {
    // 0xfb 0xff 0xbf → "-_-_" in base64url ("+/+/" in plain base64).
    expect(Array.from(vapidKeyBytes("-_-_"))).toEqual([0xfb, 0xff, 0xbf]);
    expect(Array.from(vapidKeyBytes("AQI"))).toEqual([1, 2]);
  });

  it("gives the 65 bytes of a real VAPID public key", () => {
    const key = "BNcRdreALRFXTkOOUHK1EtK2wtaz5Ry4YfYCA_0QTpQtUbVlUls0VJXg7A8u-Ts1XbjhazAkj7I99e8QcYP7DkM";
    const bytes = vapidKeyBytes(key);
    expect(bytes).toHaveLength(65);
    expect(bytes[0]).toBe(4);
  });
});
