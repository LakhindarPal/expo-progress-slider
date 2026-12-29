import { ProgressSliderEvents } from "./ProgressSliderEvents";
import { ProgressSliderMath } from "./ProgressSliderMath";
import { ProgressSliderDisplayState, ProgressSliderModel } from "./ProgressSliderModel";

export class ProgressSliderGesture {
  private canvas: HTMLCanvasElement;
  private model: ProgressSliderModel;
  private displayState: ProgressSliderDisplayState;

  private events: ProgressSliderEvents;

  constructor(
    canvas: HTMLCanvasElement,
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
    events: ProgressSliderEvents,
  ) {
    this.canvas = canvas;
    this.model = model;
    this.displayState = displayState;
    this.events = events;

    this.onPointerDown = this.onPointerDown.bind(this);
    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerUp = this.onPointerUp.bind(this);
  }

  attach() {
    this.canvas.addEventListener("pointerdown", this.onPointerDown);
    this.canvas.addEventListener("pointermove", this.onPointerMove);
    this.canvas.addEventListener("pointerup", this.onPointerUp);
    this.canvas.addEventListener("pointercancel", this.onPointerUp);
  }

  detach() {
    this.canvas.removeEventListener("pointerdown", this.onPointerDown);
    this.canvas.removeEventListener("pointermove", this.onPointerMove);
    this.canvas.removeEventListener("pointerup", this.onPointerUp);
    this.canvas.removeEventListener("pointercancel", this.onPointerUp);
  }

  private begin(clientX: number) {
    if (this.model.disabled) {
      return;
    }
    if (!this.displayState.isDragging) {
      this.displayState.isDragging = true;
      this.events.emitSlidingStart(this.displayState.displayValue);
    }
    this.updateValue(clientX);
  }

  private move(clientX: number) {
    if (this.model.disabled) {
      this.end();
      return;
    }
    if (this.displayState.isDragging) {
      this.updateValue(clientX);
    }
  }

  private end() {
    if (this.displayState.isDragging) {
      this.displayState.isDragging = false;
      this.events.emitSlidingComplete(this.displayState.displayValue);

      this.displayState.displayValue = this.model.value;
      this.events.requestRender();
    }
  }

  private updateValue(clientX: number) {
    const rect = this.canvas.getBoundingClientRect();
    const localX = clientX - rect.left;
    const width = rect.width;
    const thumbDiameter = Math.max(0, this.model.thumbRadius) * 2;

    const availableWidth = Math.max(0, width - thumbDiameter);
    let fraction = availableWidth > 0 ? (localX - thumbDiameter / 2) / availableWidth : 0;
    fraction = Math.max(0, Math.min(1, fraction));

    const rawValue = ProgressSliderMath.fractionToValue(
      fraction,
      this.model.minimum,
      this.model.maximum,
    );
    const steppedValue = ProgressSliderMath.clamp(
      ProgressSliderMath.roundToStep(rawValue, this.model.minimum, this.model.step),
      this.model.minimum,
      this.model.maximum,
    );

    if (this.displayState.displayValue !== steppedValue) {
      this.displayState.displayValue = steppedValue;
      this.events.emitValueChange(steppedValue);
      this.events.requestRender();
    }
  }

  private onPointerDown(e: PointerEvent) {
    if (this.model.disabled) {
      return;
    }
    if (e.isPrimary) {
      this.canvas.setPointerCapture(e.pointerId);
      this.begin(e.clientX);
    }
  }

  private onPointerMove(e: PointerEvent) {
    if (this.displayState.isDragging && e.isPrimary) {
      this.move(e.clientX);
    }
  }

  private onPointerUp(e: PointerEvent) {
    if (e.isPrimary) {
      if (this.canvas.hasPointerCapture(e.pointerId)) {
        this.canvas.releasePointerCapture(e.pointerId);
      }
      this.end();
    }
  }
}
