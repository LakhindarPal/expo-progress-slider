package expo.modules.progressslider

import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.disabled
import androidx.compose.ui.semantics.progressBarRangeInfo
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.setProgress

fun Modifier.progressSliderAccessibility(
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
    events: ProgressSliderEvents,
): Modifier =
    this.semantics {
        val min = model.minimum.toFloat()
        val max = maxOf(min, model.maximum.toFloat())
        val range = max - min
        val steps =
            if (model.step > 0 && range > 0f) {
                maxOf(0, (range / model.step.toFloat()).toInt() - 1)
            } else {
                0
            }

        progressBarRangeInfo =
            ProgressBarRangeInfo(
                current = displayState.displayValue.toFloat().coerceIn(min, max),
                range = min..max,
                steps = steps,
            )

        if (model.disabled) {
            disabled()
        }

        setProgress { newValue ->
            if (model.disabled || model.maximum <= model.minimum) return@setProgress false
            val steppedValue =
                ProgressSliderMath.clamp(
                    ProgressSliderMath.roundToStep(newValue.toDouble(), model.minimum, model.step),
                    model.minimum,
                    model.maximum,
                )
            if (displayState.displayValue != steppedValue) {
                displayState.displayValue = steppedValue
                events.emitValueChange(steppedValue)
                events.emitSlidingComplete(steppedValue)
            }
            true
        }
    }
