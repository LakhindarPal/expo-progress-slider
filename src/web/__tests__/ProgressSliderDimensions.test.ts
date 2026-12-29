import { ProgressSliderEvents } from "../ProgressSliderEvents";
import { ProgressSliderGesture } from "../ProgressSliderGesture";
import { ProgressSliderLayout } from "../ProgressSliderLayout";
import { ProgressSliderDisplayState, ProgressSliderModel } from "../ProgressSliderModel";
import { ProgressSliderRenderer } from "../ProgressSliderRenderer";

function createGestureCanvas(width: number) {
  const listeners = new Map<string, Set<EventListener>>();
  const capturedPointers = new Set<number>();

  return {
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
    getBoundingClientRect() {
      return { left: 0, width, top: 0, height: 48 };
    },
    setPointerCapture: jest.fn((id: number) => capturedPointers.add(id)),
    releasePointerCapture: jest.fn((id: number) => capturedPointers.delete(id)),
    hasPointerCapture: (id: number) => capturedPointers.has(id),
  };
}

describe("trackHeight and thumbRadius (Web)", () => {
  it("applies custom trackHeight and thumbRadius in layout", () => {
    const model = new ProgressSliderModel();
    model.trackHeight = 12;
    model.thumbRadius = 16; // diameter = 32
    model.minimum = 0;
    model.maximum = 1;

    const displayState = new ProgressSliderDisplayState();
    displayState.displayValue = 0;

    const layout = new ProgressSliderLayout();
    layout.update(200, 48, model, displayState);

    expect(layout.trackRect.height).toBe(12);
    expect(layout.trackRect.y).toBe(24 - 6);
    expect(layout.primaryRect.height).toBe(12);
    expect(layout.secondaryRect.height).toBe(12);
    // At fraction 0, thumb center x is thumbDiameter / 2 = 16
    expect(layout.thumbCenter.x).toBe(16);

    displayState.displayValue = 1;
    layout.update(200, 48, model, displayState);
    // At fraction 1, thumb center x is 200 - 16 = 184
    expect(layout.thumbCenter.x).toBe(184);
  });

  it("clamps negative trackHeight and thumbRadius to 0", () => {
    const model = new ProgressSliderModel();
    model.trackHeight = -8;
    model.thumbRadius = -5;

    const displayState = new ProgressSliderDisplayState();
    displayState.displayValue = 0.5;

    const layout = new ProgressSliderLayout();
    layout.update(200, 48, model, displayState);

    expect(layout.trackRect.height).toBe(0);
    expect(layout.primaryRect.height).toBe(0);
    expect(layout.secondaryRect.height).toBe(0);
    expect(layout.thumbCenter.x).toBe(100);
  });

  it("skips drawing the thumb when thumbRadius is 0", () => {
    const ctx = {
      clearRect: jest.fn(),
      beginPath: jest.fn(),
      roundRect: jest.fn(),
      fill: jest.fn(),
      arc: jest.fn(),
      fillStyle: "",
      shadowColor: "",
      shadowBlur: 0,
      shadowOffsetY: 0,
    };

    const model = new ProgressSliderModel();
    model.thumbRadius = 0;
    model.trackHeight = 6;
    const displayState = new ProgressSliderDisplayState();
    displayState.displayValue = 0.5;

    const layout = new ProgressSliderLayout();
    layout.update(100, 48, model, displayState);

    ProgressSliderRenderer.draw(
      ctx as unknown as CanvasRenderingContext2D,
      model,
      layout,
      false,
      100,
      48,
    );

    expect(ctx.arc).not.toHaveBeenCalled();
  });

  it("draws the thumb using the custom thumbRadius", () => {
    const ctx = {
      clearRect: jest.fn(),
      beginPath: jest.fn(),
      roundRect: jest.fn(),
      fill: jest.fn(),
      arc: jest.fn(),
      fillStyle: "",
      shadowColor: "",
      shadowBlur: 0,
      shadowOffsetY: 0,
    };

    const model = new ProgressSliderModel();
    model.thumbRadius = 14;
    const displayState = new ProgressSliderDisplayState();
    displayState.displayValue = 0.5;
    const layout = new ProgressSliderLayout();
    layout.update(100, 48, model, displayState);

    ProgressSliderRenderer.draw(
      ctx as unknown as CanvasRenderingContext2D,
      model,
      layout,
      false,
      100,
      48,
    );

    expect(ctx.arc).toHaveBeenCalledWith(50, 24, 14, 0, 2 * Math.PI);
  });

  it("uses thumbRadius in gesture drag fraction calculations", () => {
    // width = 100, thumbRadius = 20 (diameter = 40), availableWidth = 60
    // Pointer at x = 20 -> fraction = 0, x = 50 -> fraction = 0.5, x = 80 -> fraction = 1
    const canvas = createGestureCanvas(100);
    const model = new ProgressSliderModel();
    model.thumbRadius = 20;
    model.minimum = 0;
    model.maximum = 100;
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

    canvas.dispatch("pointerdown", { isPrimary: true, pointerId: 1, clientX: 20 });
    expect(displayState.displayValue).toBe(0);

    canvas.dispatch("pointermove", { isPrimary: true, pointerId: 1, clientX: 50 });
    expect(displayState.displayValue).toBe(50);

    canvas.dispatch("pointermove", { isPrimary: true, pointerId: 1, clientX: 80 });
    expect(displayState.displayValue).toBe(100);

    canvas.dispatch("pointerup", { isPrimary: true, pointerId: 1, clientX: 80 });
    gesture.detach();
  });

  it("clamps negative thumbRadius to 0 during gesture dragging", () => {
    const canvas = createGestureCanvas(100);
    const model = new ProgressSliderModel();
    model.thumbRadius = -10;
    model.minimum = 0;
    model.maximum = 100;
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

    canvas.dispatch("pointerdown", { isPrimary: true, pointerId: 1, clientX: 25 });
    expect(displayState.displayValue).toBe(25);

    canvas.dispatch("pointerup", { isPrimary: true, pointerId: 1, clientX: 25 });
    gesture.detach();
  });
});
