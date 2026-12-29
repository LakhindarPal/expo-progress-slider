import { act, fireEvent, render } from "@testing-library/react";
import * as React from "react";

import ProgressSliderWeb from "../ProgressSlider.web";

function MockView({
  style,
  children,
  ...rest
}: {
  style?: Record<string, unknown> | Record<string, unknown>[];
  children?: React.ReactNode;
}) {
  const mergedStyle = Array.isArray(style) ? Object.assign({}, ...style.filter(Boolean)) : style;
  return (
    <div data-testid="slider-container" style={mergedStyle} {...rest}>
      {children}
    </div>
  );
}

jest.mock("react-native-web/dist/exports/View", () => ({ __esModule: true, default: MockView }), {
  virtual: true,
});
jest.mock(
  "react-native-web/dist/exports/processColor",
  () => ({ __esModule: true, default: (color: unknown) => color }),
  { virtual: true },
);
jest.mock("react-native", () => ({
  processColor: (color: unknown) => color,
  View: MockView,
}));

interface MockContext {
  filledColors: string[];
  clearRect: jest.Mock;
  beginPath: jest.Mock;
  roundRect: jest.Mock;
  arc: jest.Mock;
  fill: jest.Mock;
  setTransform: jest.Mock;
  fillStyle: string;
  shadowColor: string;
  shadowBlur: number;
  shadowOffsetY: number;
}

function installBrowserMocks() {
  const contexts: MockContext[] = [];
  const disconnect = jest.fn();
  const observe = jest.fn();
  const removeMediaListener = jest.fn();
  const addMediaListener = jest.fn();
  const rafCallbacks: FrameRequestCallback[] = [];
  let resizeCallback: ResizeObserverCallback | null = null;
  let mediaChangeCallback: (() => void) | null = null;
  let rafId = 1;

  const createCtx = (): MockContext => {
    const ctx: MockContext = {
      filledColors: [],
      clearRect: jest.fn(),
      beginPath: jest.fn(),
      roundRect: jest.fn(),
      arc: jest.fn(),
      fill: jest.fn(function (this: MockContext) {
        ctx.filledColors.push(this.fillStyle);
      }),
      setTransform: jest.fn(),
      fillStyle: "",
      shadowColor: "",
      shadowBlur: 0,
      shadowOffsetY: 0,
    };
    contexts.push(ctx);
    return ctx;
  };

  const getContextSpy = jest
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockImplementation(() => createCtx() as unknown as CanvasRenderingContext2D);

  const originalResizeObserver = globalThis.ResizeObserver;
  globalThis.ResizeObserver = class MockResizeObserver {
    constructor(cb: ResizeObserverCallback) {
      resizeCallback = cb;
    }
    observe = observe;
    unobserve = jest.fn();
    disconnect = disconnect;
  } as unknown as typeof ResizeObserver;

  const originalMatchMedia = window.matchMedia;
  const mediaAddListener = jest.fn((event: string, cb: () => void) => {
    if (event === "change") {
      mediaChangeCallback = cb;
    }
    addMediaListener(event, cb);
  });
  window.matchMedia = jest.fn().mockReturnValue({
    matches: false,
    media: "(prefers-color-scheme: dark)",
    addEventListener: mediaAddListener,
    removeEventListener: removeMediaListener,
  });

  const rafSpy = jest.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
    rafCallbacks.push(cb);
    return rafId++;
  });
  const cafSpy = jest.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});

  const originalPointerCapture = {
    set: HTMLCanvasElement.prototype.setPointerCapture,
    release: HTMLCanvasElement.prototype.releasePointerCapture,
    has: HTMLCanvasElement.prototype.hasPointerCapture,
  };
  const captured = new Set<number>();
  HTMLCanvasElement.prototype.setPointerCapture = jest.fn((id: number) => {
    captured.add(id);
  });
  HTMLCanvasElement.prototype.releasePointerCapture = jest.fn((id: number) => {
    captured.delete(id);
  });
  HTMLCanvasElement.prototype.hasPointerCapture = jest.fn((id: number) => captured.has(id));

  function flushRaf() {
    act(() => {
      const pending = rafCallbacks.splice(0, rafCallbacks.length);
      pending.forEach((cb) => cb(performance.now() + 200));
    });
  }

  function restore() {
    getContextSpy.mockRestore();
    globalThis.ResizeObserver = originalResizeObserver;
    window.matchMedia = originalMatchMedia;
    rafSpy.mockRestore();
    cafSpy.mockRestore();
    HTMLCanvasElement.prototype.setPointerCapture = originalPointerCapture.set;
    HTMLCanvasElement.prototype.releasePointerCapture = originalPointerCapture.release;
    HTMLCanvasElement.prototype.hasPointerCapture = originalPointerCapture.has;
  }

  return {
    contexts,
    flushRaf,
    triggerResize: (width: number, height: number) => {
      act(() => {
        resizeCallback?.(
          [{ contentRect: { width, height } } as unknown as ResizeObserverEntry],
          {} as ResizeObserver,
        );
      });
    },
    triggerMediaChange: () => {
      act(() => {
        mediaChangeCallback?.();
      });
    },
    disconnect,
    observe,
    addMediaListener,
    removeMediaListener,
    rafSpy,
    cafSpy,
    restore,
  };
}

function mockCanvasRect(canvas: HTMLCanvasElement, width = 100, height = 48) {
  Object.defineProperty(canvas, "width", { configurable: true, writable: true, value: width });
  Object.defineProperty(canvas, "height", { configurable: true, writable: true, value: height });
  canvas.getBoundingClientRect = () =>
    ({
      left: 0,
      top: 0,
      width,
      height,
      right: width,
      bottom: height,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    }) as DOMRect;
}

function dispatchPointer(
  target: EventTarget,
  type: string,
  init: { isPrimary: boolean; pointerId: number; clientX: number },
) {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.assign(event, init);
  target.dispatchEvent(event);
}

describe("ProgressSliderWeb component", () => {
  let mocks: ReturnType<typeof installBrowserMocks>;

  beforeEach(() => {
    mocks = installBrowserMocks();
  });

  afterEach(() => {
    mocks.restore();
  });

  it("renders with default ARIA attributes, cursor, opacity, and height", () => {
    const { getByRole, getByTestId } = render(<ProgressSliderWeb />);
    const slider = getByRole("slider") as HTMLCanvasElement;
    const container = getByTestId("slider-container");

    expect(slider.getAttribute("aria-valuemin")).toBe("0");
    expect(slider.getAttribute("aria-valuemax")).toBe("1");
    expect(slider.getAttribute("aria-valuenow")).toBe("0");
    expect(slider.getAttribute("aria-disabled")).toBe("false");
    expect(slider.getAttribute("tabindex")).toBe("0");
    expect(slider.style.cursor).toBe("pointer");
    expect(slider.style.opacity).toBe("1");
    expect(container.style.height).toBe("48px");
  });

  it("expands container height for large thumbRadius or trackHeight and clamps negatives", () => {
    const { getByTestId, rerender } = render(<ProgressSliderWeb thumbRadius={30} />);
    expect(getByTestId("slider-container").style.height).toBe("60px");

    rerender(<ProgressSliderWeb trackHeight={64} thumbRadius={10} />);
    expect(getByTestId("slider-container").style.height).toBe("64px");

    rerender(<ProgressSliderWeb trackHeight={-8} thumbRadius={-5} />);
    expect(getByTestId("slider-container").style.height).toBe("48px");
  });

  it("skips thumb arc when thumbRadius is 0 and draws custom radius when > 0", () => {
    const { getByRole, rerender } = render(<ProgressSliderWeb value={0.5} thumbRadius={0} />);
    const canvas = getByRole("slider") as HTMLCanvasElement;
    mockCanvasRect(canvas, 100, 48);

    mocks.flushRaf();
    const zeroRadiusCtx = mocks.contexts[mocks.contexts.length - 1];
    expect(zeroRadiusCtx.arc).not.toHaveBeenCalled();

    rerender(<ProgressSliderWeb value={0.5} thumbRadius={14} />);
    mocks.flushRaf();
    const customRadiusCtx = mocks.contexts[mocks.contexts.length - 1];
    expect(customRadiusCtx.arc).toHaveBeenCalledWith(expect.any(Number), 24, 14, 0, 2 * Math.PI);
  });

  it("applies thumbColor -> color -> white fallback chain on rendered canvas", () => {
    const { getByRole, rerender } = render(<ProgressSliderWeb value={0.5} />);
    const canvas = getByRole("slider") as HTMLCanvasElement;
    mockCanvasRect(canvas, 100, 48);

    mocks.flushRaf();
    let ctx = mocks.contexts[mocks.contexts.length - 1];
    expect(ctx.filledColors[ctx.filledColors.length - 1]).toBe("#FFFFFF");

    rerender(<ProgressSliderWeb value={0.5} color="#3498db" />);
    mocks.flushRaf();
    ctx = mocks.contexts[mocks.contexts.length - 1];
    expect(ctx.filledColors[ctx.filledColors.length - 1]).toBe("#3498db");

    rerender(<ProgressSliderWeb value={0.5} color="#3498db" thumbColor="#ff9500" />);
    mocks.flushRaf();
    ctx = mocks.contexts[mocks.contexts.length - 1];
    expect(ctx.filledColors[ctx.filledColors.length - 1]).toBe("#ff9500");
  });

  it("disables interaction, updates styles/ARIA, and cancels active drags when disabled mid-drag", () => {
    const onSlidingStart = jest.fn();
    const onValueChange = jest.fn();
    const onSlidingComplete = jest.fn();

    const { getByRole, rerender } = render(
      <ProgressSliderWeb
        value={0.2}
        minimumValue={0}
        maximumValue={1}
        thumbRadius={0}
        onSlidingStart={onSlidingStart}
        onValueChange={onValueChange}
        onSlidingComplete={onSlidingComplete}
      />,
    );
    const canvas = getByRole("slider") as HTMLCanvasElement;
    mockCanvasRect(canvas, 100, 48);

    // Start dragging to 0.7
    act(() => {
      dispatchPointer(canvas, "pointerdown", { isPrimary: true, pointerId: 1, clientX: 70 });
    });
    expect(onSlidingStart).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith(0.7);

    // Disable mid-drag
    rerender(
      <ProgressSliderWeb
        value={0.2}
        minimumValue={0}
        maximumValue={1}
        thumbRadius={0}
        disabled
        onSlidingStart={onSlidingStart}
        onValueChange={onValueChange}
        onSlidingComplete={onSlidingComplete}
      />,
    );

    expect(onSlidingComplete).toHaveBeenCalledWith(0.7);
    expect(canvas.getAttribute("aria-disabled")).toBe("true");
    expect(canvas.getAttribute("tabindex")).toBe("-1");
    expect(canvas.getAttribute("aria-valuenow")).toBe("0.2");
    expect(canvas.style.cursor).toBe("not-allowed");
    expect(canvas.style.opacity).toBe("0.4");

    // Further pointer/keyboard events are ignored
    act(() => {
      dispatchPointer(canvas, "pointerdown", { isPrimary: true, pointerId: 2, clientX: 90 });
      fireEvent.keyDown(canvas, { key: "ArrowRight" });
    });
    expect(onSlidingStart).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onSlidingComplete).toHaveBeenCalledTimes(1);
  });

  it("cleans up observers, listeners, and animation frames on unmount", () => {
    const { unmount } = render(<ProgressSliderWeb value={0.5} />);
    expect(mocks.observe).toHaveBeenCalledTimes(1);
    expect(mocks.addMediaListener).toHaveBeenCalledTimes(1);

    unmount();
    expect(mocks.disconnect).toHaveBeenCalledTimes(1);
    expect(mocks.removeMediaListener).toHaveBeenCalledTimes(1);
    expect(mocks.cafSpy).toHaveBeenCalled();
  });

  it("resizes canvas on ResizeObserver updates and re-renders on color scheme changes", () => {
    const originalDpr = window.devicePixelRatio;
    Object.defineProperty(window, "devicePixelRatio", { configurable: true, value: 2 });
    try {
      const { getByRole } = render(<ProgressSliderWeb value={0.5} />);
      const canvas = getByRole("slider") as HTMLCanvasElement;
      const rafCallsBefore = mocks.rafSpy.mock.calls.length;

      mocks.triggerResize(200, 48);
      expect(canvas.width).toBe(400);
      expect(canvas.height).toBe(96);
      const resizeCtx = mocks.contexts[mocks.contexts.length - 1];
      expect(resizeCtx.setTransform).toHaveBeenCalledWith(2, 0, 0, 2, 0, 0);

      mocks.flushRaf();
      mocks.triggerMediaChange();
      expect(mocks.rafSpy.mock.calls.length).toBeGreaterThan(rafCallsBefore);
    } finally {
      Object.defineProperty(window, "devicePixelRatio", { configurable: true, value: originalDpr });
    }
  });

  it("forwards onSlidingComplete on normal pointerup", () => {
    const onSlidingComplete = jest.fn();
    const { getByRole } = render(
      <ProgressSliderWeb value={0.2} thumbRadius={0} onSlidingComplete={onSlidingComplete} />,
    );
    const canvas = getByRole("slider") as HTMLCanvasElement;
    mockCanvasRect(canvas, 100, 48);

    act(() => {
      dispatchPointer(canvas, "pointerdown", { isPrimary: true, pointerId: 1, clientX: 60 });
      dispatchPointer(canvas, "pointerup", { isPrimary: true, pointerId: 1, clientX: 60 });
    });

    expect(onSlidingComplete).toHaveBeenCalledWith(0.6);
  });
});
