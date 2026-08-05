package expo.modules.progressslider

import kotlin.math.max
import kotlin.math.min
import kotlin.math.round

object ProgressSliderMath {
    fun normalize(value: Double, minimum: Double, maximum: Double): Double {
        val range = maximum - minimum
        if (range <= 0.0) return 0.0
        return (value - minimum) / range
    }

    fun clamp(value: Double, minimum: Double, maximum: Double): Double {
        val minVal = min(minimum, maximum)
        val maxVal = max(minimum, maximum)
        return max(minVal, min(maxVal, value))
    }

    fun roundToStep(value: Double, minimum: Double, step: Double): Double {
        if (step <= 0.0) return value
        val steps = round((value - minimum) / step)
        return minimum + steps * step
    }

    fun fractionToValue(fraction: Double, minimum: Double, maximum: Double): Double {
        return minimum + fraction * (maximum - minimum)
    }

    fun valueToFraction(value: Double, minimum: Double, maximum: Double): Double {
        return normalize(value, minimum, maximum)
    }

    fun thumbOffset(fraction: Float, trackWidth: Float, thumbDiameter: Float): Float {
        val availableWidth = max(0f, trackWidth - thumbDiameter)
        return fraction * availableWidth
    }

    fun trackProgress(fraction: Float, trackWidth: Float, thumbDiameter: Float): Float {
        val availableWidth = max(0f, trackWidth - thumbDiameter)
        return fraction * availableWidth + thumbDiameter / 2f
    }

    fun secondaryProgress(fraction: Float, trackWidth: Float): Float {
        return fraction * trackWidth
    }

    fun isInBounds(value: Double, minimum: Double, maximum: Double): Boolean {
        return value in minimum..maximum
    }
}
