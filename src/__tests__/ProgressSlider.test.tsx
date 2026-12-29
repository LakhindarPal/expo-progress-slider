import * as React from "react";
import { processColor } from "react-native";

import type {
  NativeProgressSliderProps,
  ProgressSliderChangeEvent,
  ProgressSliderProps,
} from "../ProgressSlider.types";

import ProgressSlider from "../ProgressSlider";

const mockNativeView = jest.fn(() => null);

jest.mock("expo", () => ({
  requireNativeView: () => mockNativeView,
}));

function makeEvent(value: number): ProgressSliderChangeEvent {
  return { nativeEvent: { value } } as ProgressSliderChangeEvent;
}

// Lightweight hook runner so we can test ProgressSlider's wrapper logic
// without requiring react-test-renderer.
function createHarness() {
  const states: unknown[] = [];
  const effects: { fn: React.EffectCallback; deps: React.DependencyList | undefined }[] = [];
  let stateIndex = 0;
  let effectIndex = 0;

  const useStateSpy = jest.spyOn(React, "useState").mockImplementation(((
    init?: unknown,
  ): [unknown, React.Dispatch<React.SetStateAction<unknown>>] => {
    const idx = stateIndex++;
    if (!(idx in states)) {
      states[idx] = typeof init === "function" ? (init as () => unknown)() : init;
    }
    const setState: React.Dispatch<React.SetStateAction<unknown>> = (val) => {
      states[idx] =
        typeof val === "function" ? (val as (prev: unknown) => unknown)(states[idx]) : val;
    };
    return [states[idx], setState];
  }) as typeof React.useState);

  const useEffectSpy = jest.spyOn(React, "useEffect").mockImplementation((fn, deps) => {
    const idx = effectIndex++;
    const prev = effects[idx];
    const changed =
      !prev ||
      !deps ||
      !prev.deps ||
      deps.length !== prev.deps.length ||
      deps.some((d, i) => !Object.is(d, prev.deps?.[i]));
    effects[idx] = { fn, deps };
    if (changed) {
      fn();
    }
  });

  function render(props: ProgressSliderProps): NativeProgressSliderProps {
    stateIndex = 0;
    effectIndex = 0;
    const element = ProgressSlider(props) as React.ReactElement<NativeProgressSliderProps>;
    return element.props;
  }

  function cleanup() {
    useStateSpy.mockRestore();
    useEffectSpy.mockRestore();
  }

  return { render, cleanup };
}

describe("ProgressSlider (native wrapper)", () => {
  it("forwards default prop values and default layout height", () => {
    const harness = createHarness();
    try {
      const props = harness.render({});

      expect(props.value).toBe(0);
      expect(props.minimumValue).toBe(0);
      expect(props.maximumValue).toBe(1);
      expect(props.step).toBe(0);
      expect(props.secondaryValue).toBe(0);
      expect(props.trackHeight).toBe(4);
      expect(props.thumbRadius).toBe(10);
      expect(props.disabled).toBe(false);
      expect(props.style).toEqual([{ height: 48, width: "100%" }, undefined]);
    } finally {
      harness.cleanup();
    }
  });

  it("clamps negative trackHeight and thumbRadius to 0", () => {
    const harness = createHarness();
    try {
      const props = harness.render({ trackHeight: -6, thumbRadius: -10 });

      expect(props.trackHeight).toBe(0);
      expect(props.thumbRadius).toBe(0);
      expect(props.style).toEqual([{ height: 48, width: "100%" }, undefined]);
    } finally {
      harness.cleanup();
    }
  });

  it("expands default height when thumbDiameter or trackHeight exceeds 48", () => {
    const harness = createHarness();
    try {
      const largeThumbProps = harness.render({ thumbRadius: 30 });
      expect(largeThumbProps.style).toEqual([{ height: 60, width: "100%" }, undefined]);

      const largeTrackProps = harness.render({ trackHeight: 72, thumbRadius: 10 });
      expect(largeTrackProps.style).toEqual([{ height: 72, width: "100%" }, undefined]);
    } finally {
      harness.cleanup();
    }
  });

  it("forwards color props through processColor", () => {
    const harness = createHarness();
    try {
      const props = harness.render({
        color: "#3498db",
        secondaryColor: "#2980b9",
        backgroundColor: "#bdc3c7",
        thumbColor: "#e74c3c",
      });

      expect(props.color).toBe(processColor("#3498db"));
      expect(props.secondaryColor).toBe(processColor("#2980b9"));
      expect(props.backgroundColor).toBe(processColor("#bdc3c7"));
      expect(props.thumbColor).toBe(processColor("#e74c3c"));
    } finally {
      harness.cleanup();
    }
  });

  it("keeps dragged value during drag and resets cleanly if disabled mid-drag", () => {
    const harness = createHarness();
    const onSlidingStart = jest.fn();
    const onValueChange = jest.fn();
    const onSlidingComplete = jest.fn();
    try {
      let props = harness.render({
        value: 0.2,
        onSlidingStart,
        onValueChange,
        onSlidingComplete,
      });

      props.onSlidingStart?.(makeEvent(0.2));
      props.onValueChange?.(makeEvent(0.7));
      expect(onSlidingStart).toHaveBeenCalledWith(0.2);
      expect(onValueChange).toHaveBeenCalledWith(0.7);

      // Re-render while dragging with unchanged external value
      props = harness.render({
        value: 0.2,
        onSlidingStart,
        onValueChange,
        onSlidingComplete,
      });
      expect(props.value).toBe(0.7);

      // Disable mid-drag -> clears dragging state and syncs back to external value
      harness.render({
        value: 0.2,
        disabled: true,
        onSlidingStart,
        onValueChange,
        onSlidingComplete,
      });
      props = harness.render({
        value: 0.2,
        disabled: true,
        onSlidingStart,
        onValueChange,
        onSlidingComplete,
      });
      expect(props.value).toBe(0.2);
      // Native owns emitting onSlidingComplete so wrapper must not duplicate it
      expect(onSlidingComplete).not.toHaveBeenCalled();
    } finally {
      harness.cleanup();
    }
  });

  it("forwards onSlidingComplete and resumes syncing with external value", () => {
    const harness = createHarness();
    const onSlidingComplete = jest.fn();
    try {
      let props = harness.render({ value: 0.1, onSlidingComplete });

      props.onSlidingStart?.(makeEvent(0.1));
      props.onValueChange?.(makeEvent(0.6));
      props.onSlidingComplete?.(makeEvent(0.8));

      expect(onSlidingComplete).toHaveBeenCalledWith(0.8);

      // Next render with new external value should reflect the external value (not dragging state)
      props = harness.render({ value: 0.3, onSlidingComplete });
      expect(props.value).toBe(0.3);
    } finally {
      harness.cleanup();
    }
  });
});
