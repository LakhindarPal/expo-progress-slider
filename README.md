# Expo Progress Slider

[![npm version](https://img.shields.io/npm/v/expo-progress-slider.svg?style=flat-square)](https://www.npmjs.com/package/expo-progress-slider)
[![npm downloads](https://img.shields.io/npm/dm/expo-progress-slider.svg?style=flat-square)](https://www.npmjs.com/package/expo-progress-slider)
[![license](https://img.shields.io/github/license/LakhindarPal/expo-progress-slider.svg?style=flat-square)](https://github.com/LakhindarPal/expo-progress-slider/blob/main/LICENSE)
[![platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android%20%7C%20Web-blue.svg?style=flat-square)](https://github.com/LakhindarPal/expo-progress-slider)

A performant, cross-platform, native progress slider for React Native and Expo. It provides a truly native experience on iOS and Android while offering identical functionality on the Web.

## Features

- **Native Performance**: Built using SwiftUI (iOS), Jetpack Compose (Android), and HTML5 Canvas (Web).
- **Smooth Dragging**: Encapsulated local dragging state prevents slider snapping when bound to async playback timers.
- **Secondary Progress**: Native support for secondary progress indicators (e.g., media buffering).
- **Stepped Snapping & Haptics**: Snap to step increments with native haptic feedback on gesture interaction.
- **Accessible**: Full native screen reader support (VoiceOver, TalkBack) and Web ARIA attributes.

## Installation

```bash
npx expo install expo-progress-slider
```

## Usage

```tsx
import { ProgressSlider } from "expo-progress-slider";
import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function App() {
  const [progress, setProgress] = useState(0.25);

  return (
    <View style={styles.container}>
      <Text>Progress: {progress.toFixed(2)}</Text>

      <ProgressSlider
        value={progress}
        minimumValue={0}
        maximumValue={1}
        step={0.05} // Optional snapping
        secondaryValue={0.5} // Optional buffered progress indicator
        trackHeight={4} // Optional track thickness
        thumbRadius={10} // Optional thumb radius (0 to hide)
        color="#3498db" // Active track (and thumb fallback)
        secondaryColor="#2980b9" // Buffered track
        backgroundColor="#bdc3c7" // Inactive track
        onValueChange={(val) => setProgress(val)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
});
```

### Media Player Integration

Because callbacks deliver raw numbers and dragging state is encapsulated, integrating with media players (like `react-native-track-player` or `expo-audio`) is completely smooth without needing extra local state:

```tsx
<ProgressSlider
  value={position}
  maximumValue={duration}
  secondaryValue={bufferedPosition}
  onValueChange={(val) => TrackPlayer.seekTo(val)}
/>
```

### Live Stream Integration

For non-seekable live streams, pin the bar at the end and disable interaction. For DVR streams, pass the sliding window as `minimumValue` and `maximumValue`:

```tsx
<ProgressSlider value={1} maximumValue={1} disabled color="#e74c3c" />
```

## API Reference

### Props

| Prop                | Type                      | Default          | Description                                                                                                                            |
| ------------------- | ------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `value`             | `number`                  | `0`              | The current value of the slider. While dragging is active, internal drag state is used; on release the slider syncs back to this prop. |
| `maximumValue`      | `number`                  | `1`              | The maximum allowable value.                                                                                                           |
| `minimumValue`      | `number`                  | `0`              | The minimum allowable value.                                                                                                           |
| `secondaryValue`    | `number`                  | `0`              | The value of a secondary progress indicator, typically used to show buffering or background progress.                                  |
| `step`              | `number`                  | `0`              | The step interval. If `> 0`, the slider will snap to multiples of this value and emit haptic feedback (iOS/Android) while dragging.    |
| `trackHeight`       | `number`                  | `4`              | The thickness of the progress bar track. Clamped to `>= 0`.                                                                            |
| `thumbRadius`       | `number`                  | `10`             | The radius of the draggable thumb. Set to `0` to hide the thumb. Clamped to `>= 0`.                                                    |
| `disabled`          | `boolean`                 | `false`          | Disables user interaction (touch, mouse, keyboard, and screen reader adjustments) and dims the slider.                                 |
| `color`             | `ColorValue`              | Platform Default | The color of the primary active value track (also used for the thumb if `thumbColor` is not set).                                      |
| `secondaryColor`    | `ColorValue`              | Platform Default | The color of the secondary (buffered) track indicator.                                                                                 |
| `backgroundColor`   | `ColorValue`              | Platform Default | The color of the inactive background track.                                                                                            |
| `thumbColor`        | `ColorValue`              | `color` / White  | The color of the thumb. Overrides the thumb color inherited from `color` (defaults to white if neither is set).                        |
| `onSlidingStart`    | `(value: number) => void` | `undefined`      | Callback invoked when the user presses down to begin dragging.                                                                         |
| `onValueChange`     | `(value: number) => void` | `undefined`      | Callback invoked continuously as the user drags the slider.                                                                            |
| `onSlidingComplete` | `(value: number) => void` | `undefined`      | Callback invoked when the user lifts their finger. Use this to sync your final state.                                                  |

## Architecture

This library is built with a deep focus on native performance and smooth interactions:

- **No JS rendering overhead:** The UI is completely handled by SwiftUI on iOS, Jetpack Compose on Android, and HTML Canvas on the Web.
- **Smooth drag state:** Local drag state keeps scrubbing responsive while syncing back to your React `value` prop on release.
- **Accessible by default:** Implements native `Slider` semantics for screen readers (VoiceOver/TalkBack) and ARIA attributes for Web.

```mermaid
graph LR
    Props[React Props] --> State[Native UI State]
    State --> Core[Platform Renderer]
    Core -.-> Gestures[Native Gesture Handler]
    Gestures -.-> Events[React Callbacks]
```

## License

MIT © [Lakhindar Pal](https://github.com/LakhindarPal)
