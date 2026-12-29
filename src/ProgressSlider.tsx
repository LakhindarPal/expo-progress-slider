import { requireNativeView } from "expo";
import * as React from "react";
import { processColor } from "react-native";

import type {
  NativeProgressSliderProps,
  ProgressSliderChangeEvent,
  ProgressSliderProps,
} from "./ProgressSlider.types";

const NativeView = requireNativeView<NativeProgressSliderProps>("ExpoProgressSlider");

const DEFAULT_TRACK_HEIGHT = 4;
const DEFAULT_THUMB_RADIUS = 10;
const DEFAULT_TOUCH_TARGET = 48;

export default function ProgressSlider({
  value = 0,
  minimumValue = 0,
  maximumValue = 1,
  step = 0,
  secondaryValue = 0,
  trackHeight = DEFAULT_TRACK_HEIGHT,
  thumbRadius = DEFAULT_THUMB_RADIUS,
  disabled = false,
  color,
  secondaryColor,
  backgroundColor,
  thumbColor,
  onSlidingStart,
  onValueChange,
  onSlidingComplete,
  style,
}: ProgressSliderProps): React.JSX.Element {
  const [dragValue, setDragValue] = React.useState<number | null>(null);

  if (disabled && dragValue !== null) {
    setDragValue(null);
  }

  const effectiveValue = !disabled && dragValue !== null ? dragValue : value;
  const clampedTrackHeight = Math.max(0, trackHeight);
  const clampedThumbRadius = Math.max(0, thumbRadius);
  const defaultHeight = Math.max(DEFAULT_TOUCH_TARGET, clampedThumbRadius * 2, clampedTrackHeight);

  const nativeProps: NativeProgressSliderProps = {
    value: effectiveValue,
    minimumValue,
    maximumValue,
    step,
    secondaryValue,
    trackHeight: clampedTrackHeight,
    thumbRadius: clampedThumbRadius,
    disabled,
    color: processColor(color),
    secondaryColor: processColor(secondaryColor),
    backgroundColor: processColor(backgroundColor),
    thumbColor: processColor(thumbColor),

    onSlidingStart: (e: ProgressSliderChangeEvent) => {
      setDragValue(e.nativeEvent.value);
      onSlidingStart?.(e.nativeEvent.value);
    },
    onValueChange: (e: ProgressSliderChangeEvent) => {
      setDragValue(e.nativeEvent.value);
      onValueChange?.(e.nativeEvent.value);
    },
    onSlidingComplete: (e: ProgressSliderChangeEvent) => {
      setDragValue(null);
      onSlidingComplete?.(e.nativeEvent.value);
    },
    style: [{ height: defaultHeight, width: "100%" }, style],
  };

  return <NativeView {...nativeProps} />;
}
