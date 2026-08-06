import { requireNativeView } from "expo";
import * as React from "react";
import { processColor } from "react-native";

import { ProgressSliderProps } from "./ProgressSlider.types";

const NativeView: React.ComponentType<any> = requireNativeView("ExpoProgressSlider");

export default function ProgressSlider({
  value,
  onSlidingStart,
  onValueChange,
  onSlidingComplete,
  ...props
}: ProgressSliderProps) {
  const [isDragging, setIsDragging] = React.useState(false);
  const [sliderValue, setSliderValue] = React.useState(value);

  // Sync with external value only when NOT dragging
  React.useEffect(() => {
    if (!isDragging) {
      setSliderValue(value);
    }
  }, [value, isDragging]);

  const nativeProps = {
    ...props,
    value: isDragging ? sliderValue : value,
    color: processColor(props.color),
    secondaryColor: processColor(props.secondaryColor),
    backgroundColor: processColor(props.backgroundColor),
    thumbColor: processColor(props.thumbColor),

    onSlidingStart: (e: any) => {
      setIsDragging(true);
      setSliderValue(e.nativeEvent.value);
      onSlidingStart?.(e.nativeEvent.value);
    },
    onValueChange: (e: any) => {
      setSliderValue(e.nativeEvent.value);
      onValueChange?.(e.nativeEvent.value);
    },
    onSlidingComplete: (e: any) => {
      setIsDragging(false);
      setSliderValue(e.nativeEvent.value);
      onSlidingComplete?.(e.nativeEvent.value);
    },
  };

  return <NativeView {...nativeProps} style={[{ height: 48, width: "100%" }, props.style]} />;
}
