package expo.modules.progressslider

import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.setProgress
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.progressBarRangeInfo

fun Modifier.progressSliderAccessibility(
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
    events: ProgressSliderEvents
): Modifier = this.semantics {
    progressBarRangeInfo = ProgressBarRangeInfo(
        current = displayState.displayValue.toFloat(),
        range = model.minimum.toFloat()..model.maximum.toFloat(),
        steps = if (model.step > 0) ((model.maximum - model.minimum) / model.step).toInt() else 0
    )

    setProgress { newValue ->
        val steppedValue = ProgressSliderMath.clamp(
            ProgressSliderMath.roundToStep(newValue.toDouble(), model.minimum, model.step),
            model.minimum,
            model.maximum
        )
        if (displayState.displayValue != steppedValue) {
            displayState.displayValue = steppedValue
            events.emitValueChange(steppedValue)
            events.emitSlidingComplete(steppedValue)
        }
        true
    }
}
