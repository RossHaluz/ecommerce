import { describe, expect, it } from "vitest";
import type { INPMetricWithAttribution } from "web-vitals/attribution";
import { inpEventParams } from "./inp-event";

const metric = (attribution: Partial<INPMetricWithAttribution["attribution"]>) =>
  ({
    value: 351.6,
    rating: "needs-improvement",
    attribution: {
      interactionTarget: "button[aria-label=\"Збільшити фото\"]",
      interactionType: "pointer",
      inputDelay: 12.4,
      processingDuration: 180.2,
      presentationDelay: 159,
      ...attribution,
    },
  }) as INPMetricWithAttribution;

describe("inpEventParams", () => {
  it("names the slow element and splits the time into JS and painting", () => {
    expect(inpEventParams(metric({}))).toEqual({
      value: 352,
      metric_rating: "needs-improvement",
      inp_target: "button[aria-label=\"Збільшити фото\"]",
      inp_type: "pointer",
      inp_input_delay: 12,
      inp_processing: 180,
      inp_presentation: 159,
    });
  });

  it("keeps the selector's end, the element itself, within GA4's 100 characters", () => {
    const target = `${"div>".repeat(40)}button.next`;
    const sent = inpEventParams(metric({ interactionTarget: target })).inp_target;

    expect(sent).toHaveLength(100);
    expect(sent.endsWith("button.next")).toBe(true);
  });

  it("still sends the timing when the element was removed before it could be named", () => {
    expect(inpEventParams(metric({ interactionTarget: "" })).inp_target).toBe("(unknown)");
  });
});
