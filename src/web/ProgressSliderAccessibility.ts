import { ProgressSliderEvents } from "./ProgressSliderEvents";
import { ProgressSliderMath } from "./ProgressSliderMath";
import { ProgressSliderDisplayState, ProgressSliderModel } from "./ProgressSliderModel";

export class ProgressSliderAccessibility {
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

    this.onKeyDown = this.onKeyDown.bind(this);
  }

  attach() {
    this.canvas.setAttribute("role", "slider");
    this.canvas.setAttribute("tabindex", "0");
    this.canvas.style.outline = "none";
    this.canvas.addEventListener("keydown", this.onKeyDown);

    this.canvas.addEventListener("focus", () => {
      this.canvas.style.boxShadow = "0 0 0 2px rgba(0, 122, 255, 0.5)";
    });
    this.canvas.addEventListener("blur", () => {
      this.canvas.style.boxShadow = "none";
    });
  }

  detach() {
    this.canvas.removeEventListener("keydown", this.onKeyDown);
  }

  updateAria() {
    this.canvas.setAttribute("aria-valuemin", this.model.minimum.toString());
    this.canvas.setAttribute("aria-valuemax", this.model.maximum.toString());
    this.canvas.setAttribute("aria-valuenow", this.displayState.displayValue.toString());
    this.canvas.setAttribute("aria-orientation", "horizontal");
    this.canvas.setAttribute("aria-disabled", String(this.model.disabled));
    this.canvas.setAttribute("tabindex", this.model.disabled ? "-1" : "0");

    this.canvas.setAttribute("aria-valuetext", `${this.displayState.displayValue}`);
  }

  private onKeyDown(e: KeyboardEvent) {
    if (this.model.disabled) {
      return;
    }
    let handled = false;
    let newValue = this.displayState.displayValue;
    const step =
      this.model.step > 0 ? this.model.step : (this.model.maximum - this.model.minimum) / 100;
    const pageStep = step * 10;

    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        newValue += step;
        handled = true;
        break;
      case "ArrowLeft":
      case "ArrowDown":
        newValue -= step;
        handled = true;
        break;
      case "PageUp":
        newValue += pageStep;
        handled = true;
        break;
      case "PageDown":
        newValue -= pageStep;
        handled = true;
        break;
      case "Home":
        newValue = this.model.minimum;
        handled = true;
        break;
      case "End":
        newValue = this.model.maximum;
        handled = true;
        break;
    }

    if (handled) {
      e.preventDefault();
      const steppedValue = ProgressSliderMath.clamp(
        ProgressSliderMath.roundToStep(newValue, this.model.minimum, this.model.step),
        this.model.minimum,
        this.model.maximum,
      );

      if (this.displayState.displayValue !== steppedValue) {
        this.displayState.displayValue = steppedValue;
        this.events.emitValueChange(steppedValue);
        this.events.emitSlidingComplete(steppedValue);
        this.events.requestRender();
        this.updateAria();
      }
    }
  }
}
