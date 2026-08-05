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

  onSlidingStart?: (event: { nativeEvent: { value: number } }) => void;
  onValueChange?: (event: { nativeEvent: { value: number } }) => void;
  onSlidingComplete?: (event: { nativeEvent: { value: number } }) => void;

  style?: StyleProp<ViewStyle>;
}
