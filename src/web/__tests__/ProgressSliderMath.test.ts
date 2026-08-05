import { ProgressSliderMath } from "../ProgressSliderMath";

describe("ProgressSliderMath", () => {
  describe("clamp", () => {
    it("should clamp a value within bounds", () => {
      expect(ProgressSliderMath.clamp(5, 0, 10)).toBe(5);
      expect(ProgressSliderMath.clamp(-1, 0, 10)).toBe(0);
      expect(ProgressSliderMath.clamp(11, 0, 10)).toBe(10);
    });

    it("should handle min > max by swapping", () => {
      expect(ProgressSliderMath.clamp(5, 10, 0)).toBe(5);
      expect(ProgressSliderMath.clamp(-1, 10, 0)).toBe(0);
      expect(ProgressSliderMath.clamp(11, 10, 0)).toBe(10);
    });
  });

  describe("fractionToValue", () => {
    it("should convert fraction to value", () => {
      expect(ProgressSliderMath.fractionToValue(0.5, 0, 10)).toBe(5);
      expect(ProgressSliderMath.fractionToValue(0, 0, 10)).toBe(0);
      expect(ProgressSliderMath.fractionToValue(1, 0, 10)).toBe(10);
    });

    it("should handle non-zero minimums", () => {
      expect(ProgressSliderMath.fractionToValue(0.5, 10, 20)).toBe(15);
      expect(ProgressSliderMath.fractionToValue(0, 10, 20)).toBe(10);
      expect(ProgressSliderMath.fractionToValue(1, 10, 20)).toBe(20);
    });

    it("should handle min > max gracefully", () => {
      expect(ProgressSliderMath.fractionToValue(0.5, 20, 10)).toBe(15);
      expect(ProgressSliderMath.fractionToValue(0, 20, 10)).toBe(20);
      expect(ProgressSliderMath.fractionToValue(1, 20, 10)).toBe(10);
    });
  });

  describe("valueToFraction", () => {
    it("should convert value to fraction", () => {
      expect(ProgressSliderMath.valueToFraction(5, 0, 10)).toBe(0.5);
      expect(ProgressSliderMath.valueToFraction(0, 0, 10)).toBe(0);
      expect(ProgressSliderMath.valueToFraction(10, 0, 10)).toBe(1);
    });

    it("should handle out of bounds values", () => {
      expect(ProgressSliderMath.valueToFraction(-5, 0, 10)).toBe(-0.5);
      expect(ProgressSliderMath.valueToFraction(15, 0, 10)).toBe(1.5);
    });

    it("should return 0 when min == max", () => {
      expect(ProgressSliderMath.valueToFraction(5, 10, 10)).toBe(0);
    });
  });

  describe("roundToStep", () => {
    it("should round to nearest step", () => {
      expect(ProgressSliderMath.roundToStep(5.4, 0, 1)).toBe(5);
      expect(ProgressSliderMath.roundToStep(5.5, 0, 1)).toBe(6);
    });

    it("should offset by minimum", () => {
      // With min 2, step 3: possible values are 2, 5, 8, 11
      expect(ProgressSliderMath.roundToStep(4, 2, 3)).toBe(5);
      expect(ProgressSliderMath.roundToStep(6, 2, 3)).toBe(5);
      expect(ProgressSliderMath.roundToStep(7, 2, 3)).toBe(8);
    });

    it("should return original value when step is <= 0", () => {
      expect(ProgressSliderMath.roundToStep(5.5, 0, 0)).toBe(5.5);
      expect(ProgressSliderMath.roundToStep(5.5, 0, -1)).toBe(5.5);
    });
  });

  describe("thumbOffset", () => {
    it("should calculate thumb offset based on available track width", () => {
      expect(ProgressSliderMath.thumbOffset(0, 100, 20)).toBe(0);
      expect(ProgressSliderMath.thumbOffset(0.5, 100, 20)).toBe(40);
      expect(ProgressSliderMath.thumbOffset(1, 100, 20)).toBe(80);
    });

    it("should return 0 if track width is less than thumb diameter", () => {
      expect(ProgressSliderMath.thumbOffset(0.5, 10, 20)).toBe(0);
    });
  });

  describe("trackProgress", () => {
    it("should calculate track progress accounting for half thumb diameter", () => {
      // availableWidth = 80. fraction * 80 + 10.
      expect(ProgressSliderMath.trackProgress(0, 100, 20)).toBe(10);
      expect(ProgressSliderMath.trackProgress(0.5, 100, 20)).toBe(50);
      expect(ProgressSliderMath.trackProgress(1, 100, 20)).toBe(90);
    });

    it("should return half thumb diameter if track width is less than thumb diameter", () => {
      expect(ProgressSliderMath.trackProgress(0.5, 10, 20)).toBe(10);
    });
  });

  describe("secondaryProgress", () => {
    it("should calculate secondary progress covering the full track width", () => {
      expect(ProgressSliderMath.secondaryProgress(0, 100)).toBe(0);
      expect(ProgressSliderMath.secondaryProgress(0.5, 100)).toBe(50);
      expect(ProgressSliderMath.secondaryProgress(1, 100)).toBe(100);
    });
  });

  describe("isInBounds", () => {
    it("should check if value is within bounds inclusively", () => {
      expect(ProgressSliderMath.isInBounds(5, 0, 10)).toBe(true);
      expect(ProgressSliderMath.isInBounds(0, 0, 10)).toBe(true);
      expect(ProgressSliderMath.isInBounds(10, 0, 10)).toBe(true);
    });

    it("should return false for out of bounds values", () => {
      expect(ProgressSliderMath.isInBounds(-1, 0, 10)).toBe(false);
      expect(ProgressSliderMath.isInBounds(11, 0, 10)).toBe(false);
    });
  });
});
