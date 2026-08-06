import type { StyleProp, ViewStyle, ColorValue } from "react-native";

export interface ProgressSliderProps {
  value: number;
  secondaryValue?: number;

  minimumValue?: number;
  maximumValue: number;

  color?: ColorValue;
  secondaryColor?: ColorValue;
  backgroundColor?: ColorValue;
  thumbColor?: ColorValue;

  step?: number;

  onSlidingStart?: (value: number) => void;
  onValueChange?: (value: number) => void;
  onSlidingComplete?: (value: number) => void;

  style?: StyleProp<ViewStyle>;
}
