import type {
  ColorValue,
  NativeSyntheticEvent,
  ProcessedColorValue,
  StyleProp,
  ViewStyle,
} from "react-native";

export interface ProgressSliderEventPayload {
  value: number;
}

export type ProgressSliderChangeEvent = NativeSyntheticEvent<ProgressSliderEventPayload>;

export interface NativeProgressSliderProps {
  value: number;
  secondaryValue: number;

  minimumValue: number;
  maximumValue: number;

  color: ProcessedColorValue | null | undefined;
  secondaryColor: ProcessedColorValue | null | undefined;
  backgroundColor: ProcessedColorValue | null | undefined;
  thumbColor: ProcessedColorValue | null | undefined;

  step: number;
  trackHeight: number;
  thumbRadius: number;
  disabled: boolean;

  onSlidingStart?: (event: ProgressSliderChangeEvent) => void;
  onValueChange?: (event: ProgressSliderChangeEvent) => void;
  onSlidingComplete?: (event: ProgressSliderChangeEvent) => void;

  style?: StyleProp<ViewStyle>;
}

export interface ProgressSliderProps {
  /** Current value of the slider. Default: `0`. */
  value?: number;
  /** Value of the secondary (e.g. buffered) progress indicator. Default: `0`. */
  secondaryValue?: number;

  /** Minimum allowable value. Default: `0`. */
  minimumValue?: number;
  /** Maximum allowable value. Default: `1`. */
  maximumValue?: number;

  /** Color of the active value track (also used as the thumb color when `thumbColor` is unset). */
  color?: ColorValue;
  /** Color of the secondary (buffered) track. */
  secondaryColor?: ColorValue;
  /** Color of the inactive background track. */
  backgroundColor?: ColorValue;
  /** Color of the thumb. Falls back to `color`, then white. */
  thumbColor?: ColorValue;

  /** Step interval for snapping and haptics when `> 0`. Default: `0`. */
  step?: number;
  /** Thickness of the progress bar track. Default: `4`. */
  trackHeight?: number;
  /** Radius of the draggable thumb. Default: `10`. */
  thumbRadius?: number;
  /** Disables interaction and dims the slider. Default: `false`. */
  disabled?: boolean;

  /** Callback invoked when the user begins dragging. */
  onSlidingStart?: (value: number) => void;
  /** Callback invoked continuously as the user drags. */
  onValueChange?: (value: number) => void;
  /** Callback invoked when the user releases the slider. */
  onSlidingComplete?: (value: number) => void;

  style?: StyleProp<ViewStyle>;
}
