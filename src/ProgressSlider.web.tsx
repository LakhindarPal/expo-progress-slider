import * as React from "react";
import { View } from "react-native";

import { ProgressSliderProps } from "./ProgressSlider.types";
import { ProgressSliderAccessibility } from "./web/ProgressSliderAccessibility";
import { ProgressSliderDefaults } from "./web/ProgressSliderDefaults";
import { ProgressSliderEvents } from "./web/ProgressSliderEvents";
import { ProgressSliderGesture } from "./web/ProgressSliderGesture";
import { ProgressSliderLayout } from "./web/ProgressSliderLayout";
import { ProgressSliderModel, ProgressSliderDisplayState } from "./web/ProgressSliderModel";
import { ProgressSliderRenderer } from "./web/ProgressSliderRenderer";

export default function ProgressSliderWeb(props: ProgressSliderProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const propsRef = React.useRef(props);
  propsRef.current = props;

  const instances = React.useRef<{
    model: ProgressSliderModel;
    displayState: ProgressSliderDisplayState;
    layout: ProgressSliderLayout;
    gesture?: ProgressSliderGesture;
    accessibility?: ProgressSliderAccessibility;
    resizeObserver?: ResizeObserver;
    animationFrameId?: number | null;
    invalidate: () => void;
  } | null>(null);

  if (!instances.current) {
    instances.current = {
      model: new ProgressSliderModel(),
      displayState: new ProgressSliderDisplayState(),
      layout: new ProgressSliderLayout(),
      invalidate: () => {},
    };
  }

  const { model, displayState, layout } = instances.current;

  const paint = React.useCallback(() => {
    instances.current!.animationFrameId = null;
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    if (!displayState.isDragging && displayState.animationTarget !== displayState.displayValue) {
      const elapsed = performance.now() - displayState.animationStartTime;
      const duration = ProgressSliderDefaults.AnimationDuration;

      if (elapsed >= duration) {
        displayState.displayValue = displayState.animationTarget;
      } else {
        const t = elapsed / duration;
        const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        displayState.displayValue =
          displayState.animationStartValue +
          (displayState.animationTarget - displayState.animationStartValue) * ease;

        instances.current!.invalidate();
      }
    }

    const isDark =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    layout.update(
      canvas.width / (window.devicePixelRatio || 1),
      canvas.height / (window.devicePixelRatio || 1),
      model,
      displayState,
    );
    ProgressSliderRenderer.draw(ctx, model, displayState, layout, isDark);
  }, []);

  React.useEffect(() => {
    instances.current!.invalidate = () => {
      if (instances.current!.animationFrameId == null) {
        instances.current!.animationFrameId = requestAnimationFrame(paint);
      }
    };
  }, [paint]);

  React.useEffect(() => {
    model.value = props.value;
    model.secondaryValue = props.secondaryValue ?? 0;
    model.minimum = props.minimumValue ?? 0;
    model.maximum = props.maximumValue ?? 1;
    model.step = props.step ?? 0;
    model.color = props.color;
    model.secondaryColor = props.secondaryColor;
    model.backgroundColor = props.backgroundColor;
    model.thumbColor = props.thumbColor;

    if (!displayState.isDragging && displayState.animationTarget !== model.value) {
      displayState.animationTarget = model.value;
      displayState.animationStartValue = displayState.displayValue;
      displayState.animationStartTime = performance.now();
    } else if (displayState.isDragging) {
      displayState.animationTarget = model.value;
    }

    instances.current!.invalidate();
    instances.current!.accessibility?.updateAria();
  }, [
    props.value,
    props.secondaryValue,
    props.minimumValue,
    props.maximumValue,
    props.step,
    props.color,
    props.secondaryColor,
    props.backgroundColor,
    props.thumbColor,
  ]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const events = new ProgressSliderEvents(
      (v: number) => propsRef.current.onSlidingStart?.({ nativeEvent: { value: v } }),
      (v: number) => propsRef.current.onValueChange?.({ nativeEvent: { value: v } }),
      (v: number) => propsRef.current.onSlidingComplete?.({ nativeEvent: { value: v } }),
      () => instances.current!.invalidate(),
    );

    instances.current!.gesture = new ProgressSliderGesture(canvas, model, displayState, events);
    instances.current!.gesture.attach();

    instances.current!.accessibility = new ProgressSliderAccessibility(
      canvas,
      model,
      displayState,
      events,
    );
    instances.current!.accessibility.attach();
    instances.current!.accessibility.updateAria();

    const dpr = window.devicePixelRatio || 1;
    const resizeObserver = new ResizeObserver((entries) => {
      if (entries.length > 0) {
        const rect = entries[0].contentRect;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        instances.current!.invalidate();
      }
    });
    resizeObserver.observe(canvas);
    instances.current!.resizeObserver = resizeObserver;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleDarkChange = () => instances.current!.invalidate();
    mediaQuery.addEventListener("change", handleDarkChange);

    instances.current!.invalidate();

    return () => {
      if (instances.current!.animationFrameId != null) {
        cancelAnimationFrame(instances.current!.animationFrameId);
      }
      instances.current!.gesture?.detach();
      instances.current!.accessibility?.detach();
      instances.current!.resizeObserver?.disconnect();
      mediaQuery.removeEventListener("change", handleDarkChange);
    };
  }, []);

  const touchHeight = Math.max(
    ProgressSliderDefaults.TouchTarget,
    ProgressSliderDefaults.ThumbDiameter,
  );

  return (
    <View style={[{ height: touchHeight, width: "100%" }, props.style]}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          cursor: "pointer",
          touchAction: "pan-y",
        }}
      />
    </View>
  );
}
