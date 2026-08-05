import { requireNativeView } from "expo";
import * as React from "react";
import { processColor } from "react-native";

import { ProgressSliderProps } from "./ProgressSlider.types";

const NativeView: React.ComponentType<any> = requireNativeView("ExpoProgressSlider");

export default function ProgressSlider(props: ProgressSliderProps) {
  const nativeProps = {
    ...props,
    color: processColor(props.color),
    secondaryColor: processColor(props.secondaryColor),
    backgroundColor: processColor(props.backgroundColor),
    thumbColor: processColor(props.thumbColor),
  };
  return <NativeView {...nativeProps} style={[{ height: 48, width: "100%" }, props.style]} />;
}
