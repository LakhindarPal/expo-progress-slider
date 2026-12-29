import { ColorValue } from "react-native";

import { ProgressSliderDefaults } from "./ProgressSliderDefaults";

export class ProgressSliderModel {
  value: number = 0;
  minimum: number = 0;
  maximum: number = 1;
  secondaryValue: number = 0;
  step: number = 0;
  trackHeight: number = ProgressSliderDefaults.TrackHeight;
  thumbRadius: number = ProgressSliderDefaults.ThumbDiameter / 2;
  disabled: boolean = false;
  color?: ColorValue;
  secondaryColor?: ColorValue;
  backgroundColor?: ColorValue;
  thumbColor?: ColorValue;
}

export class ProgressSliderDisplayState {
  displayValue: number = 0;
  isDragging: boolean = false;

  animationTarget: number = 0;
  animationStartValue: number = 0;
  animationStartTime: number = 0;
}
