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

interface ProgressSliderWebInstance {
  model: ProgressSliderModel;
  displayState: ProgressSliderDisplayState;
  layout: ProgressSliderLayout;
  gesture?: ProgressSliderGesture;
  accessibility?: ProgressSliderAccessibility;
  resizeObserver?: ResizeObserver;
  animationFrameId: number | null;
  invalidate: () => void;
}

export default function ProgressSliderWeb(props: ProgressSliderProps): React.JSX.Element {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const propsRef = React.useRef<ProgressSliderProps>(props);
  const instanceRef = React.useRef<ProgressSliderWebInstance | null>(null);

  React.useEffect(() => {
    propsRef.current = props;
  });

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const instance: ProgressSliderWebInstance = {
      model: new ProgressSliderModel(),
      displayState: new ProgressSliderDisplayState(),
      layout: new ProgressSliderLayout(),
      animationFrameId: null,
      invalidate: () => {},
    };
    const { model, displayState, layout } = instance;

    const paint = () => {
      instance.animationFrameId = null;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        return;
      }

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!displayState.isDragging && displayState.animationTarget !== displayState.displayValue) {
        if (prefersReducedMotion) {
          displayState.displayValue = displayState.animationTarget;
        } else {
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

            instance.invalidate();
          }
        }
      }

      const isDark =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      layout.update(width, height, model, displayState);
      ProgressSliderRenderer.draw(ctx, model, layout, isDark, width, height);
    };

    instance.invalidate = () => {
      if (instance.animationFrameId === null) {
        instance.animationFrameId = requestAnimationFrame(paint);
      }
    };

    const events = new ProgressSliderEvents(
      (v: number) => propsRef.current.onSlidingStart?.(v),
      (v: number) => propsRef.current.onValueChange?.(v),
      (v: number) => propsRef.current.onSlidingComplete?.(v),
      () => instance.invalidate(),
    );

    instance.gesture = new ProgressSliderGesture(canvas, model, displayState, events);
    instance.gesture.attach();

    instance.accessibility = new ProgressSliderAccessibility(canvas, model, displayState, events);
    instance.accessibility.attach();
    instance.accessibility.updateAria();

    const resizeObserver = new ResizeObserver((entries) => {
      if (entries.length > 0) {
        const dpr = window.devicePixelRatio || 1;
        const rect = entries[0].contentRect;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        instance.invalidate();
      }
    });
    resizeObserver.observe(canvas);
    instance.resizeObserver = resizeObserver;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleDarkChange = () => instance.invalidate();
    mediaQuery.addEventListener("change", handleDarkChange);

    instanceRef.current = instance;
    instance.invalidate();

    return () => {
      if (instance.animationFrameId !== null) {
        cancelAnimationFrame(instance.animationFrameId);
      }
      instance.gesture?.detach();
      instance.accessibility?.detach();
      instance.resizeObserver?.disconnect();
      mediaQuery.removeEventListener("change", handleDarkChange);
      instanceRef.current = null;
    };
  }, []);

  React.useEffect(() => {
    const instance = instanceRef.current;
    if (!instance) {
      return;
    }

    const { model, displayState } = instance;
    model.value = props.value ?? 0;
    model.secondaryValue = props.secondaryValue ?? 0;
    model.minimum = props.minimumValue ?? 0;
    model.maximum = props.maximumValue ?? 1;
    model.step = props.step ?? 0;
    model.trackHeight = Math.max(0, props.trackHeight ?? ProgressSliderDefaults.TrackHeight);
    model.thumbRadius = Math.max(0, props.thumbRadius ?? ProgressSliderDefaults.ThumbDiameter / 2);
    model.disabled = props.disabled ?? false;
    model.color = props.color;
    model.secondaryColor = props.secondaryColor;
    model.backgroundColor = props.backgroundColor;
    model.thumbColor = props.thumbColor;

    if (model.disabled && displayState.isDragging) {
      displayState.isDragging = false;
      propsRef.current.onSlidingComplete?.(displayState.displayValue);
      displayState.displayValue = model.value;
      displayState.animationTarget = model.value;
    } else if (!displayState.isDragging && displayState.animationTarget !== model.value) {
      displayState.animationTarget = model.value;
      displayState.animationStartValue = displayState.displayValue;
      displayState.animationStartTime = performance.now();
    } else if (displayState.isDragging) {
      displayState.animationTarget = model.value;
    }

    instance.invalidate();
    instance.accessibility?.updateAria();
  }, [
    props.value,
    props.secondaryValue,
    props.minimumValue,
    props.maximumValue,
    props.step,
    props.trackHeight,
    props.thumbRadius,
    props.disabled,
    props.color,
    props.secondaryColor,
    props.backgroundColor,
    props.thumbColor,
  ]);

  const trackHeight = Math.max(0, props.trackHeight ?? ProgressSliderDefaults.TrackHeight);
  const thumbDiameter =
    Math.max(0, props.thumbRadius ?? ProgressSliderDefaults.ThumbDiameter / 2) * 2;
  const touchHeight = Math.max(ProgressSliderDefaults.TouchTarget, thumbDiameter, trackHeight);

  return (
    <View style={[{ height: touchHeight, width: "100%" }, props.style]}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          cursor: props.disabled ? "not-allowed" : "pointer",
          opacity: props.disabled ? ProgressSliderDefaults.DisabledOpacity : 1,
          touchAction: "pan-y",
        }}
      />
    </View>
  );
}
