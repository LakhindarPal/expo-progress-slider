package expo.modules.progressslider

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import kotlin.math.max

@Composable
fun ProgressSlider(
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
    onSlidingStart: ((Double) -> Unit)?,
    onValueChange: ((Double) -> Unit)?,
    onSlidingComplete: ((Double) -> Unit)?,
) {
    val layout = remember { ProgressSliderLayout() }
    val isRtl = LocalLayoutDirection.current == LayoutDirection.Rtl
    val haptic = LocalHapticFeedback.current

    LaunchedEffect(model.value) {
        if (!displayState.isDragging) {
            displayState.displayValue = model.value
        }
    }

    val animatedValue by
        animateFloatAsState(
            targetValue = displayState.displayValue.toFloat(),
            animationSpec =
                tween(
                    durationMillis =
                        if (displayState.isDragging) 0 else ProgressSliderDefaults.AnimationDuration
                ),
            label = "thumb_progress",
        )

    val renderState = remember { ProgressSliderDisplayState() }

    val primaryColor = MaterialTheme.colorScheme.primary
    val density = androidx.compose.ui.platform.LocalDensity.current

    val trackHeightDp = max(0f, model.trackHeight)
    val thumbDiameterDp = max(0f, model.thumbRadius) * 2f
    val touchHeight = max(ProgressSliderDefaults.TouchTarget, max(thumbDiameterDp, trackHeightDp))
    val trackHeightPx = with(density) { trackHeightDp.dp.toPx() }
    val thumbDiameterPx = with(density) { thumbDiameterDp.dp.toPx() }

    val events =
        remember(onSlidingStart, onValueChange, onSlidingComplete) {
            ProgressSliderEvents(
                onSlidingStart = onSlidingStart,
                onValueChange = onValueChange,
                onSlidingComplete = onSlidingComplete,
            )
        }

    LaunchedEffect(model.disabled) {
        if (model.disabled && displayState.isDragging) {
            displayState.isDragging = false
            events.emitSlidingComplete(displayState.displayValue)
            displayState.displayValue = model.value
        }
    }

    Canvas(
        modifier =
            Modifier.fillMaxWidth()
                .height(touchHeight.dp)
                .graphicsLayer {
                    alpha = if (model.disabled) ProgressSliderDefaults.DisabledOpacity else 1f
                }
                .pointerInput(model.disabled, thumbDiameterPx) {
                    detectSliderDragGestures(
                        model = model,
                        displayState = displayState,
                        events = events,
                        thumbDiameterPx = thumbDiameterPx,
                        isRtl = isRtl,
                        onHapticFeedback = {
                            haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                        },
                    )
                }
                .progressSliderAccessibility(
                    model = model,
                    displayState = displayState,
                    events = events,
                )
    ) {
        renderState.displayValue = animatedValue.toDouble()
        layout.update(
            width = size.width,
            height = size.height,
            model = model,
            displayState = renderState,
            trackHeight = trackHeightPx,
            thumbDiameter = thumbDiameterPx,
            isRtl = isRtl,
        )

        ProgressSliderRenderer.draw(
            scope = this,
            model = model,
            layout = layout,
            trackHeightPx = trackHeightPx,
            thumbDiameterPx = thumbDiameterPx,
            primaryColor = primaryColor,
        )
    }
}
