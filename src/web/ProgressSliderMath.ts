export class ProgressSliderMath {
  static normalize(value: number, minimum: number, maximum: number): number {
    const range = maximum - minimum;
    if (range <= 0) {
      return 0;
    }
    return (value - minimum) / range;
  }

  static clamp(value: number, minimum: number, maximum: number): number {
    const min = Math.min(minimum, maximum);
    const max = Math.max(minimum, maximum);
    return Math.max(min, Math.min(max, value));
  }

  static roundToStep(value: number, minimum: number, step: number): number {
    if (step <= 0) {
      return value;
    }
    const steps = Math.round((value - minimum) / step);
    return minimum + steps * step;
  }

  static fractionToValue(fraction: number, minimum: number, maximum: number): number {
    return minimum + fraction * (maximum - minimum);
  }

  static valueToFraction(value: number, minimum: number, maximum: number): number {
    return this.normalize(value, minimum, maximum);
  }

  static thumbOffset(fraction: number, trackWidth: number, thumbDiameter: number): number {
    const availableWidth = Math.max(0, trackWidth - thumbDiameter);
    return fraction * availableWidth;
  }

  static trackProgress(fraction: number, trackWidth: number, thumbDiameter: number): number {
    const availableWidth = Math.max(0, trackWidth - thumbDiameter);
    return fraction * availableWidth + thumbDiameter / 2;
  }

  static secondaryProgress(fraction: number, trackWidth: number): number {
    return fraction * trackWidth;
  }

  static isInBounds(value: number, minimum: number, maximum: number): boolean {
    return value >= minimum && value <= maximum;
  }
}
