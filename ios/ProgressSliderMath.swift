import Foundation
import CoreGraphics

struct ProgressSliderMath {
    static func normalize(value: Double, minimum: Double, maximum: Double) -> Double {
        let range = maximum - minimum
        if range <= 0 { return 0 }
        return (value - minimum) / range
    }

    static func clamp(value: Double, minimum: Double, maximum: Double) -> Double {
        let minVal = min(minimum, maximum)
        let maxVal = max(minimum, maximum)
        return Swift.max(minVal, Swift.min(maxVal, value))
    }

    static func roundToStep(value: Double, minimum: Double, step: Double) -> Double {
        if step <= 0 { return value }
        let steps = round((value - minimum) / step)
        return minimum + steps * step
    }

    static func fractionToValue(fraction: Double, minimum: Double, maximum: Double) -> Double {
        return minimum + fraction * (maximum - minimum)
    }

    static func valueToFraction(value: Double, minimum: Double, maximum: Double) -> Double {
        return normalize(value: value, minimum: minimum, maximum: maximum)
    }

    static func thumbOffset(fraction: Double, trackWidth: Double, thumbDiameter: Double) -> Double {
        let availableWidth = Swift.max(0, trackWidth - thumbDiameter)
        return fraction * availableWidth
    }

    static func trackProgress(fraction: Double, trackWidth: Double, thumbDiameter: Double) -> Double {
        let availableWidth = Swift.max(0, trackWidth - thumbDiameter)
        return fraction * availableWidth + (thumbDiameter / 2.0)
    }

    static func secondaryProgress(fraction: Double, trackWidth: Double) -> Double {
        return fraction * trackWidth
    }

    static func isInBounds(value: Double, minimum: Double, maximum: Double) -> Bool {
        return value >= minimum && value <= maximum
    }
}
