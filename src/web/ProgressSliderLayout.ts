import { ProgressSliderDefaults } from "./ProgressSliderDefaults";
import { ProgressSliderMath } from "./ProgressSliderMath";
import { ProgressSliderModel, ProgressSliderDisplayState } from "./ProgressSliderModel";

export class ProgressSliderLayout {
  trackRect: { x: number; y: number; width: number; height: number } = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  };
  thumbCenter: { x: number; y: number } = { x: 0, y: 0 };
  secondaryRect: { x: number; y: number; width: number; height: number } = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  };
  primaryRect: { x: number; y: number; width: number; height: number } = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  };
  touchBounds: { x: number; y: number; width: number; height: number } = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  };
  valueLabelPosition: { x: number; y: number } = { x: 0, y: 0 };

  update(
    width: number,
    height: number,
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
  ) {
    const trackHeight = ProgressSliderDefaults.TrackHeight;
    const thumbDiameter = ProgressSliderDefaults.ThumbDiameter;

    const centerY = height / 2;

    this.trackRect = {
      x: 0,
      y: centerY - trackHeight / 2,
      width,
      height: trackHeight,
    };

    const fraction = ProgressSliderMath.valueToFraction(
      displayState.displayValue,
      model.minimum,
      model.maximum,
    );
    const secondaryFraction = ProgressSliderMath.valueToFraction(
      model.secondaryValue,
      model.minimum,
      model.maximum,
    );

    const primaryWidth = ProgressSliderMath.trackProgress(fraction, width, thumbDiameter);
    const thumbX = primaryWidth;

    this.primaryRect = {
      x: 0,
      y: centerY - trackHeight / 2,
      width: primaryWidth,
      height: trackHeight,
    };

    this.secondaryRect = {
      x: 0,
      y: centerY - trackHeight / 2,
      width: ProgressSliderMath.secondaryProgress(secondaryFraction, width),
      height: trackHeight,
    };

    this.thumbCenter = {
      x: thumbX,
      y: centerY,
    };

    this.touchBounds = {
      x: 0,
      y: 0,
      width,
      height,
    };

    this.valueLabelPosition = { x: thumbX, y: centerY - trackHeight - 16 };
  }
}
