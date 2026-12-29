import { ProgressSliderAccessibility } from "../ProgressSliderAccessibility";
import { ProgressSliderEvents } from "../ProgressSliderEvents";
import { ProgressSliderGesture } from "../ProgressSliderGesture";
import { ProgressSliderDisplayState, ProgressSliderModel } from "../ProgressSliderModel";

function createMockCanvas() {
  const listeners = new Map<string, Set<EventListener>>();
  const attributes = new Map<string, string>();
  const capturedPointers = new Set<number>();

  const canvas = {
    style: {} as CSSStyleDeclaration,
    addEventListener(type: string, listener: EventListener) {
      if (!listeners.has(type)) {
        listeners.set(type, new Set());
      }
      listeners.get(type)!.add(listener);
    },
    removeEventListener(type: string, listener: EventListener) {
      listeners.get(type)?.delete(listener);
    },
    dispatch(type: string, event: Record<string, unknown>) {
      listeners.get(type)?.forEach((listener) => listener(event as unknown as Event));
    },
    setAttribute(name: string, value: string) {
      attributes.set(name, value);
    },
    getAttribute(name: string) {
      return attributes.get(name);
    },
    getBoundingClientRect() {
      return { left: 0, width: 120, top: 0, height: 48 };
    },
    setPointerCapture: jest.fn((id: number) => {
      capturedPointers.add(id);
    }),
    releasePointerCapture: jest.fn((id: number) => {
      if (!capturedPointers.has(id)) {
        throw new Error("Pointer not captured");
      }
      capturedPointers.delete(id);
    }),
    hasPointerCapture(id: number) {
      return capturedPointers.has(id);
    },
  };

  return canvas;
}

describe("Web disabled behavior", () => {
  describe("ProgressSliderGesture", () => {
    it("ignores pointer interactions when disabled", () => {
      const canvas = createMockCanvas();
      const model = new ProgressSliderModel();
      model.disabled = true;
      model.value = 0.2;
      const displayState = new ProgressSliderDisplayState();
      displayState.displayValue = 0.2;

      const onSlidingStart = jest.fn();
      const onValueChange = jest.fn();
      const onSlidingComplete = jest.fn();
      const events = new ProgressSliderEvents(onSlidingStart, onValueChange, onSlidingComplete);

      const gesture = new ProgressSliderGesture(
        canvas as unknown as HTMLCanvasElement,
        model,
        displayState,
        events,
      );
      gesture.attach();

      canvas.dispatch("pointerdown", { isPrimary: true, pointerId: 1, clientX: 60 });
      canvas.dispatch("pointermove", { isPrimary: true, pointerId: 1, clientX: 90 });
      canvas.dispatch("pointerup", { isPrimary: true, pointerId: 1, clientX: 90 });

      expect(canvas.setPointerCapture).not.toHaveBeenCalled();
      expect(canvas.releasePointerCapture).not.toHaveBeenCalled();
      expect(onSlidingStart).not.toHaveBeenCalled();
      expect(onValueChange).not.toHaveBeenCalled();
      expect(onSlidingComplete).not.toHaveBeenCalled();
      expect(displayState.isDragging).toBe(false);
      expect(displayState.displayValue).toBe(0.2);

      gesture.detach();
    });

    it("ends an active drag cleanly when disabled mid-drag", () => {
      const canvas = createMockCanvas();
      const model = new ProgressSliderModel();
      model.value = 0.2;
      const displayState = new ProgressSliderDisplayState();
      displayState.displayValue = 0.2;

      const onSlidingStart = jest.fn();
      const onValueChange = jest.fn();
      const onSlidingComplete = jest.fn();
      const events = new ProgressSliderEvents(onSlidingStart, onValueChange, onSlidingComplete);

      const gesture = new ProgressSliderGesture(
        canvas as unknown as HTMLCanvasElement,
        model,
        displayState,
        events,
      );
      gesture.attach();

      canvas.dispatch("pointerdown", { isPrimary: true, pointerId: 1, clientX: 60 });
      expect(displayState.isDragging).toBe(true);
      expect(onSlidingStart).toHaveBeenCalledTimes(1);

      const valueBeforeDisable = displayState.displayValue;
      model.disabled = true;
      canvas.dispatch("pointermove", { isPrimary: true, pointerId: 1, clientX: 100 });

      expect(displayState.isDragging).toBe(false);
      expect(onSlidingComplete).toHaveBeenCalledWith(valueBeforeDisable);
      expect(displayState.displayValue).toBe(0.2);

      canvas.dispatch("pointerup", { isPrimary: true, pointerId: 1, clientX: 100 });
      expect(canvas.releasePointerCapture).toHaveBeenCalledWith(1);
      expect(onSlidingComplete).toHaveBeenCalledTimes(1);

      gesture.detach();
    });

    it("does not throw on pointerup when pointer was not captured", () => {
      const canvas = createMockCanvas();
      const model = new ProgressSliderModel();
      const displayState = new ProgressSliderDisplayState();
      const events = new ProgressSliderEvents();

      const gesture = new ProgressSliderGesture(
        canvas as unknown as HTMLCanvasElement,
        model,
        displayState,
        events,
      );
      gesture.attach();

      expect(() => {
        canvas.dispatch("pointerup", { isPrimary: true, pointerId: 99, clientX: 50 });
      }).not.toThrow();
      expect(canvas.releasePointerCapture).not.toHaveBeenCalled();

      gesture.detach();
    });

    it("ignores pointermove when not dragging", () => {
      const canvas = createMockCanvas();
      const model = new ProgressSliderModel();
      const displayState = new ProgressSliderDisplayState();
      const onValueChange = jest.fn();
      const events = new ProgressSliderEvents(undefined, onValueChange);

      const gesture = new ProgressSliderGesture(
        canvas as unknown as HTMLCanvasElement,
        model,
        displayState,
        events,
      );
      gesture.attach();

      canvas.dispatch("pointermove", { isPrimary: true, pointerId: 1, clientX: 80 });
      expect(onValueChange).not.toHaveBeenCalled();
      expect(displayState.displayValue).toBe(0);

      gesture.detach();
    });
  });

  describe("ProgressSliderAccessibility", () => {
    it("updates aria-disabled and tabindex based on model.disabled", () => {
      const canvas = createMockCanvas();
      const model = new ProgressSliderModel();
      const displayState = new ProgressSliderDisplayState();
      const events = new ProgressSliderEvents();

      const a11y = new ProgressSliderAccessibility(
        canvas as unknown as HTMLCanvasElement,
        model,
        displayState,
        events,
      );
      a11y.attach();

      model.disabled = false;
      a11y.updateAria();
      expect(canvas.getAttribute("aria-disabled")).toBe("false");
      expect(canvas.getAttribute("tabindex")).toBe("0");

      model.disabled = true;
      a11y.updateAria();
      expect(canvas.getAttribute("aria-disabled")).toBe("true");
      expect(canvas.getAttribute("tabindex")).toBe("-1");

      a11y.detach();
    });

    it("ignores keyboard navigation when disabled", () => {
      const canvas = createMockCanvas();
      const model = new ProgressSliderModel();
      model.disabled = true;
      model.minimum = 0;
      model.maximum = 100;
      model.step = 10;
      const displayState = new ProgressSliderDisplayState();
      displayState.displayValue = 50;

      const onValueChange = jest.fn();
      const onSlidingComplete = jest.fn();
      const events = new ProgressSliderEvents(undefined, onValueChange, onSlidingComplete);

      const a11y = new ProgressSliderAccessibility(
        canvas as unknown as HTMLCanvasElement,
        model,
        displayState,
        events,
      );
      a11y.attach();

      const preventDefault = jest.fn();
      for (const key of ["ArrowRight", "ArrowLeft", "PageUp", "PageDown", "Home", "End"]) {
        canvas.dispatch("keydown", { key, preventDefault });
      }

      expect(preventDefault).not.toHaveBeenCalled();
      expect(onValueChange).not.toHaveBeenCalled();
      expect(onSlidingComplete).not.toHaveBeenCalled();
      expect(displayState.displayValue).toBe(50);

      a11y.detach();
    });

    it("supports keyboard navigation and focus styles when enabled", () => {
      const canvas = createMockCanvas();
      const model = new ProgressSliderModel();
      model.disabled = false;
      model.minimum = 0;
      model.maximum = 100;
      model.step = 5;
      const displayState = new ProgressSliderDisplayState();
      displayState.displayValue = 50;

      const onValueChange = jest.fn();
      const onSlidingComplete = jest.fn();
      const requestRender = jest.fn();
      const events = new ProgressSliderEvents(
        undefined,
        onValueChange,
        onSlidingComplete,
        requestRender,
      );

      const a11y = new ProgressSliderAccessibility(
        canvas as unknown as HTMLCanvasElement,
        model,
        displayState,
        events,
      );
      a11y.attach();

      canvas.dispatch("focus", {});
      expect(canvas.style.boxShadow).toBe("0 0 0 2px rgba(0, 122, 255, 0.5)");
      canvas.dispatch("blur", {});
      expect(canvas.style.boxShadow).toBe("none");

      const preventDefault = jest.fn();
      canvas.dispatch("keydown", { key: "ArrowRight", preventDefault });
      expect(displayState.displayValue).toBe(55);

      canvas.dispatch("keydown", { key: "ArrowLeft", preventDefault });
      expect(displayState.displayValue).toBe(50);

      canvas.dispatch("keydown", { key: "PageUp", preventDefault });
      expect(displayState.displayValue).toBe(100);

      canvas.dispatch("keydown", { key: "PageDown", preventDefault });
      expect(displayState.displayValue).toBe(50);

      canvas.dispatch("keydown", { key: "Home", preventDefault });
      expect(displayState.displayValue).toBe(0);

      canvas.dispatch("keydown", { key: "End", preventDefault });
      expect(displayState.displayValue).toBe(100);

      expect(preventDefault).toHaveBeenCalledTimes(6);
      expect(onValueChange).toHaveBeenCalledTimes(6);
      expect(onSlidingComplete).toHaveBeenCalledTimes(6);
      expect(requestRender).toHaveBeenCalledTimes(6);

      a11y.detach();
    });
  });
});
