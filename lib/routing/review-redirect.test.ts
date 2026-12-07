import { describe, expect, it } from "vitest";
import { GOOGLE_REVIEW_URL, reviewRedirect } from "./review-redirect";

describe("reviewRedirect", () => {
  it("sends the short address from the SMS to the Google review dialog", () => {
    expect(reviewRedirect(new URL("https://audiparts.com.ua/vidguk"))).toBe(GOOGLE_REVIEW_URL);
    expect(reviewRedirect(new URL("https://audiparts.com.ua/vidguk/"))).toBe(GOOGLE_REVIEW_URL);
    expect(GOOGLE_REVIEW_URL).toContain("#lrd=0x47320786632e4335:0xe5ede7b1bbae0a9,3");
  });

  it("leaves every other page alone", () => {
    expect(reviewRedirect(new URL("https://audiparts.com.ua/"))).toBeNull();
    expect(reviewRedirect(new URL("https://audiparts.com.ua/product/vidguk-1"))).toBeNull();
  });
});
