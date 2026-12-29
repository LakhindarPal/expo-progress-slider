package expo.modules.progressslider

import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.PointerInputScope
import kotlin.math.max

suspend fun PointerInputScope.detectSliderDragGestures(
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
    events: ProgressSliderEvents,
    thumbDiameterPx: Float,
    isRtl: Boolean,
    onHapticFeedback: () -> Unit,
) {
    awaitEachGesture {
        val down = awaitFirstDown(requireUnconsumed = false)
        if (model.disabled) return@awaitEachGesture
        if (!displayState.isDragging) {
            displayState.isDragging = true
            events.emitSlidingStart(displayState.displayValue)
        }

        updateValue(
            pointerPosition = down.position.x,
            width = size.width.toFloat(),
            model = model,
            displayState = displayState,
            thumbDiameterPx = thumbDiameterPx,
            isRtl = isRtl,
            onHapticFeedback = onHapticFeedback,
            events = events,
        )

        down.consume()

        do {
            val event = awaitPointerEvent(PointerEventPass.Main)
            val changes = event.changes
            val change = changes.firstOrNull()

            if (model.disabled) {
                break
            }

            if (change != null && change.pressed) {
                if (displayState.isDragging) {
                    updateValue(
                        pointerPosition = change.position.x,
                        width = size.width.toFloat(),
                        model = model,
                        displayState = displayState,
                        thumbDiameterPx = thumbDiameterPx,
                        isRtl = isRtl,
                        onHapticFeedback = onHapticFeedback,
                        events = events,
                    )
                }
                change.consume()
            }
        } while (changes.any { it.pressed })

        if (displayState.isDragging) {
            displayState.isDragging = false
            events.emitSlidingComplete(displayState.displayValue)
            displayState.displayValue = model.value
        }
    }
}

private fun updateValue(
    pointerPosition: Float,
    width: Float,
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
    thumbDiameterPx: Float,
    isRtl: Boolean,
    onHapticFeedback: () -> Unit,
    events: ProgressSliderEvents,
) {
    val availableWidth = max(0f, width - thumbDiameterPx)
    var fraction =
        if (availableWidth > 0f) {
            (pointerPosition - thumbDiameterPx / 2f) / availableWidth
        } else {
            0f
        }

    fraction = max(0f, kotlin.math.min(1f, fraction))
    if (isRtl) {
        fraction = 1f - fraction
    }

    val rawValue =
        ProgressSliderMath.fractionToValue(fraction.toDouble(), model.minimum, model.maximum)
    val steppedValue =
        ProgressSliderMath.clamp(
            ProgressSliderMath.roundToStep(rawValue, model.minimum, model.step),
            model.minimum,
            model.maximum,
        )

    if (displayState.displayValue != steppedValue) {
        if (model.step > 0 && displayState.isDragging) {
            onHapticFeedback()
        }
        displayState.displayValue = steppedValue
        events.emitValueChange(steppedValue)
    }
}
