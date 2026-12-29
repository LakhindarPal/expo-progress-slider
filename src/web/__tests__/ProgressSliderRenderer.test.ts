import { ProgressSliderLayout } from "../ProgressSliderLayout";
import { ProgressSliderDisplayState, ProgressSliderModel } from "../ProgressSliderModel";
import { ProgressSliderRenderer } from "../ProgressSliderRenderer";

function drawAndCaptureColors(model: ProgressSliderModel, isDark = false, displayValue = 0.5) {
  const filledColors: string[] = [];
  const ctx = {
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    roundRect: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(function (this: { fillStyle: string }) {
      filledColors.push(this.fillStyle);
    }),
    fillStyle: "",
    shadowColor: "",
    shadowBlur: 0,
    shadowOffsetY: 0,
  };

  const displayState = new ProgressSliderDisplayState();
  displayState.displayValue = displayValue;
  const layout = new ProgressSliderLayout();
  layout.update(100, 48, model, displayState);

  ProgressSliderRenderer.draw(
    ctx as unknown as CanvasRenderingContext2D,
    model,
    layout,
    isDark,
    100,
    48,
  );

  return filledColors;
}

function drawWithModel(model: ProgressSliderModel) {
  const filledColors = drawAndCaptureColors(model);
  // Thumb is always the last fill call
  return filledColors[filledColors.length - 1];
}

describe("ProgressSliderRenderer colors and fallback", () => {
  it("uses thumbColor when both thumbColor and color are provided", () => {
    const model = new ProgressSliderModel();
    model.color = "#3498db";
    model.thumbColor = "#ff9500";
    expect(drawWithModel(model)).toBe("#ff9500");
  });

  it("uses thumbColor when color is not provided", () => {
    const model = new ProgressSliderModel();
    model.thumbColor = "#ff9500";
    expect(drawWithModel(model)).toBe("#ff9500");
  });

  it("falls back to color when thumbColor is not provided", () => {
    const model = new ProgressSliderModel();
    model.color = "#3498db";
    expect(drawWithModel(model)).toBe("#3498db");
  });

  it("falls back to white when neither thumbColor nor color is provided", () => {
    const model = new ProgressSliderModel();
    expect(drawWithModel(model)).toBe("#FFFFFF");
  });

  it("renders background, secondary, primary, and thumb colors in order", () => {
    const model = new ProgressSliderModel();
    model.secondaryValue = 0.8;
    model.backgroundColor = "#bdc3c7";
    model.secondaryColor = "#2980b9";
    model.color = "#3498db";
    model.thumbColor = "#e74c3c";

    expect(drawAndCaptureColors(model)).toEqual(["#bdc3c7", "#2980b9", "#3498db", "#e74c3c"]);
  });

  it("uses light and dark theme defaults when no colors are specified", () => {
    const model = new ProgressSliderModel();
    model.secondaryValue = 0.8;

    expect(drawAndCaptureColors(model, false)).toEqual([
      "rgba(0, 0, 0, 0.1)",
      "rgba(0, 0, 0, 0.2)",
      "#007AFF",
      "#FFFFFF",
    ]);

    expect(drawAndCaptureColors(model, true)).toEqual([
      "rgba(255, 255, 255, 0.2)",
      "rgba(255, 255, 255, 0.4)",
      "#007AFF",
      "#FFFFFF",
    ]);
  });
});
