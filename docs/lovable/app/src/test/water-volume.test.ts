import { describe, expect, it } from "vitest";
import { waterBrightness, waterVolume } from "@/components/water-volume";

describe("Sound approaching the river", () => {
  it("keeps case-study ambience quiet and muffled throughout reading", () => {
    for (const progress of [0, 0.5, 1, 2]) {
      expect(waterVolume(progress, true)).toBe(0.25);
      expect(waterBrightness(progress, true)).toBe(380);
    }
  });
  it("starts at 25% at the opening and reaches a maximum of 40% at the footer", () => {
    expect(waterVolume(0)).toBeCloseTo(0.25);
    expect(waterVolume(1)).toBeCloseTo(0.4);
    expect(waterVolume(-1)).toBeCloseTo(0.25);
    expect(waterVolume(2)).toBeCloseTo(0.4);
  });
  it("grows gradually with every step of the scroll and falls again on the way back", () => {
    const steps = Array.from({ length: 11 }, (_, i) => waterVolume(i / 10));
    for (let i = 1; i < steps.length; i++) {
      const ratio = (steps[i] ?? 0) / (steps[i - 1] ?? 1);
      expect(ratio).toBeGreaterThan(1);
      expect(ratio).toBeCloseTo(Math.pow(1.6, 0.1));
    }
    expect(waterVolume(0.5)).toBeCloseTo(Math.sqrt(0.25 * 0.4));
  });
  it("sounds muffled from far away and clear beside the stream", () => {
    expect(waterBrightness(0)).toBeCloseTo(380);
    expect(waterBrightness(1)).toBeCloseTo(3200);
    expect(waterBrightness(0.3)).toBeLessThan(waterBrightness(0.6));
  });
});
