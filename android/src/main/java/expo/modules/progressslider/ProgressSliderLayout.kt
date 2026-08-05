package expo.modules.progressslider

import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect

class ProgressSliderLayout {
    var trackRect = Rect.Zero
    var secondaryRect = Rect.Zero
    var primaryRect = Rect.Zero
    var thumbCenter = Offset.Zero
    var touchBounds = Rect.Zero
    var valueLabelPosition = Offset.Zero

    fun update(
        width: Float,
        height: Float,
        model: ProgressSliderModel,
        displayState: ProgressSliderDisplayState,
        trackHeight: Float,
        thumbDiameter: Float,
        isRtl: Boolean
    ) {
        val centerY = height / 2f
        val fraction =
            ProgressSliderMath.valueToFraction(displayState.displayValue, model.minimum, model.maximum).toFloat()
        val secondaryFraction =
            ProgressSliderMath.valueToFraction(model.secondaryValue, model.minimum, model.maximum).toFloat()

        var activeFraction = fraction
        var activeSecondaryFraction = secondaryFraction

        if (isRtl) {
            activeFraction = 1f - activeFraction
            activeSecondaryFraction = 1f - activeSecondaryFraction
        }

        trackRect = Rect(
            left = 0f,
            top = centerY - trackHeight / 2f,
            right = width,
            bottom = centerY + trackHeight / 2f
        )

        val primaryWidth = ProgressSliderMath.trackProgress(activeFraction, width, thumbDiameter)
        val thumbX = primaryWidth

        primaryRect = Rect(
            left = if (isRtl) width - primaryWidth else 0f,
            top = centerY - trackHeight / 2f,
            right = if (isRtl) width else primaryWidth,
            bottom = centerY + trackHeight / 2f
        )

        val secWidth = ProgressSliderMath.secondaryProgress(activeSecondaryFraction, width)
        secondaryRect = Rect(
            left = if (isRtl) width - secWidth else 0f,
            top = centerY - trackHeight / 2f,
            right = if (isRtl) width else secWidth,
            bottom = centerY + trackHeight / 2f
        )

        thumbCenter = Offset(x = thumbX, y = centerY)

        touchBounds = Rect(left = 0f, top = 0f, right = width, bottom = height)

        valueLabelPosition = Offset(x = thumbX, y = centerY - trackHeight - 16f)
    }
}
