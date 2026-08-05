import { NativeModule, requireNativeModule } from "expo";

declare class ProgressSliderNativeModule extends NativeModule<Record<string, never>> {}

export default requireNativeModule<ProgressSliderNativeModule>("ExpoProgressSlider");
