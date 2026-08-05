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
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.unit.dp
import kotlin.math.max

@Composable
fun ProgressSlider(
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
    onSlidingStart: ((Double) -> Unit)?,
    onValueChange: ((Double) -> Unit)?,
    onSlidingComplete: ((Double) -> Unit)?
) {
    val layout = remember { ProgressSliderLayout() }
    val isRtl = LocalLayoutDirection.current == LayoutDirection.Rtl
    val haptic = LocalHapticFeedback.current

    LaunchedEffect(model.value) {
        if (!displayState.isDragging) {
            displayState.displayValue = model.value
        }
    }

    val animatedValue by animateFloatAsState(
        targetValue = displayState.displayValue.toFloat(),
        animationSpec = tween(durationMillis = if (displayState.isDragging) 0 else ProgressSliderDefaults.AnimationDuration),
        label = "thumb_progress"
    )

    val renderState = ProgressSliderDisplayState().apply {
        this.displayValue = animatedValue.toDouble()
    }

    val primaryColor = MaterialTheme.colorScheme.primary
    val density = androidx.compose.ui.platform.LocalDensity.current

    val touchHeight = max(ProgressSliderDefaults.TouchTarget, ProgressSliderDefaults.ThumbDiameter)
    val trackHeightPx = with(density) { ProgressSliderDefaults.TrackHeight.dp.toPx() }
    val thumbDiameterPx = with(density) { ProgressSliderDefaults.ThumbDiameter.dp.toPx() }

    val events = remember(onSlidingStart, onValueChange, onSlidingComplete) {
        ProgressSliderEvents(
            onSlidingStart = onSlidingStart,
            onValueChange = onValueChange,
            onSlidingComplete = onSlidingComplete
        )
    }

    Canvas(
        modifier = Modifier
            .fillMaxWidth()
            .height(touchHeight.dp)
            .pointerInput(Unit) {
                detectSliderDragGestures(
                    model = model,
                    displayState = displayState,
                    events = events,
                    thumbDiameterPx = thumbDiameterPx,
                    isRtl = isRtl,
                    onHapticFeedback = {
                        haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                    }
                )
            }
            .progressSliderAccessibility(
                model = model,
                displayState = displayState,
                events = events
            )
    ) {
        layout.update(
            width = size.width,
            height = size.height,
            model = model,
            displayState = renderState,
            trackHeight = trackHeightPx,
            thumbDiameter = thumbDiameterPx,
            isRtl = isRtl
        )

        ProgressSliderRenderer.draw(
            scope = this,
            model = model,
            layout = layout,
            trackHeightPx = trackHeightPx,
            thumbDiameterPx = thumbDiameterPx,
            primaryColor = primaryColor
        )
    }
}
