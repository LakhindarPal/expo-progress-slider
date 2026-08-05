export class ProgressSliderEvents {
  constructor(
    private onSlidingStart?: (value: number) => void,
    private onValueChange?: (value: number) => void,
    private onSlidingComplete?: (value: number) => void,
    private onRequestRender?: () => void,
  ) {}

  emitSlidingStart(value: number) {
    this.onSlidingStart?.(value);
  }

  emitValueChange(value: number) {
    this.onValueChange?.(value);
  }

  emitSlidingComplete(value: number) {
    this.onSlidingComplete?.(value);
  }

  requestRender() {
    this.onRequestRender?.();
  }
}
