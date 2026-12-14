import { describe, it, expect } from "vitest";
import { AuthRequestError } from "../api/auth-api";
import { oneTapErrorKey } from "./one-tap-error";

describe("oneTapErrorKey", () => {
  it("explains an e-mail that already belongs to another account", () => {
    expect(oneTapErrorKey(new AuthRequestError({ reason: "email_taken" }))).toBe("googleErrors.email_taken");
  });

  it("blames Google for anything else, network included", () => {
    expect(oneTapErrorKey(new AuthRequestError({ reason: "network" }))).toBe("googleErrors.google");
    expect(oneTapErrorKey(new AuthRequestError({ reason: "invalid_input" }))).toBe("googleErrors.google");
    expect(oneTapErrorKey(new Error("boom"))).toBe("googleErrors.google");
  });
});
