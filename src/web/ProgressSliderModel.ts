import { ColorValue } from "react-native";

export class ProgressSliderModel {
  value: number = 0;
  minimum: number = 0;
  maximum: number = 1;
  secondaryValue: number = 0;
  step: number = 0;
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
  animationFrameId: number | null = null;
}
