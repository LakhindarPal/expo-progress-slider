import { ColorValue, processColor } from "react-native";

import { ProgressSliderDefaults } from "./ProgressSliderDefaults";
import { ProgressSliderLayout } from "./ProgressSliderLayout";
import { ProgressSliderDisplayState, ProgressSliderModel } from "./ProgressSliderModel";

export class ProgressSliderRenderer {
  static draw(
    ctx: CanvasRenderingContext2D,
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
    layout: ProgressSliderLayout,
    isDark: boolean,
  ) {
    const { width, height } = layout.touchBounds;
    ctx.clearRect(0, 0, width, height);

    this.drawTrack(ctx, layout, model, isDark);
    this.drawSecondary(ctx, layout, model, isDark);
    this.drawPrimary(ctx, layout, model, isDark);
    this.drawThumb(ctx, layout, model, isDark);
  }

  private static drawTrack(
    ctx: CanvasRenderingContext2D,
    layout: ProgressSliderLayout,
    model: ProgressSliderModel,
    isDark: boolean,
  ) {
    const defaultColor = isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.1)";
    const color = this.getColor(model.backgroundColor, defaultColor);

    ctx.beginPath();
    ctx.roundRect(
      layout.trackRect.x,
      layout.trackRect.y,
      layout.trackRect.width,
      layout.trackRect.height,
      layout.trackRect.height / 2,
    );
    ctx.fillStyle = color;
    ctx.fill();
  }

  private static drawSecondary(
    ctx: CanvasRenderingContext2D,
    layout: ProgressSliderLayout,
    model: ProgressSliderModel,
    isDark: boolean,
  ) {
    if (layout.secondaryRect.width <= 0) {
      return;
    }

    const defaultColor = isDark ? "rgba(255, 255, 255, 0.4)" : "rgba(0, 0, 0, 0.2)";
    const color = this.getColor(model.secondaryColor, defaultColor);

    ctx.beginPath();
    ctx.roundRect(
      layout.secondaryRect.x,
      layout.secondaryRect.y,
      layout.secondaryRect.width,
      layout.secondaryRect.height,
      layout.secondaryRect.height / 2,
    );
    ctx.fillStyle = color;
    ctx.fill();
  }

  private static drawPrimary(
    ctx: CanvasRenderingContext2D,
    layout: ProgressSliderLayout,
    model: ProgressSliderModel,
    isDark: boolean,
  ) {
    if (layout.primaryRect.width <= 0) {
      return;
    }

    const color = this.getColor(model.color, "#007AFF");

    ctx.beginPath();
    ctx.roundRect(
      layout.primaryRect.x,
      layout.primaryRect.y,
      layout.primaryRect.width,
      layout.primaryRect.height,
      layout.primaryRect.height / 2,
    );
    ctx.fillStyle = color;
    ctx.fill();
  }

  private static drawThumb(
    ctx: CanvasRenderingContext2D,
    layout: ProgressSliderLayout,
    model: ProgressSliderModel,
    isDark: boolean,
  ) {
    const { ThumbDiameter } = ProgressSliderDefaults;
    const color = this.getColor(model.thumbColor, "#FFFFFF");

    ctx.beginPath();
    ctx.arc(layout.thumbCenter.x, layout.thumbCenter.y, ThumbDiameter / 2, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;
    ctx.fill();

    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
  }

  private static getColor(colorValue: ColorValue | undefined, defaultColor: string): string {
    if (colorValue == null) {
      return defaultColor;
    }
    const processed = processColor(colorValue);
    if (typeof processed === "string") {
      return processed;
    }
    if (typeof colorValue === "string") {
      return colorValue;
    }
    return defaultColor;
  }
}
