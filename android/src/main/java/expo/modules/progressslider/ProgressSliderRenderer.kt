package expo.modules.progressslider

import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope

object ProgressSliderRenderer {

    fun draw(
        scope: DrawScope,
        model: ProgressSliderModel,
        layout: ProgressSliderLayout,
        trackHeightPx: Float,
        thumbDiameterPx: Float,
        primaryColor: Color,
    ) {
        val trackColor = primaryColor.copy(alpha = 0.24f)
        val secondaryColor = primaryColor.copy(alpha = 0.54f)

        drawTrack(scope, layout, model, trackColor, trackHeightPx)
        drawSecondary(scope, layout, model, secondaryColor, trackHeightPx)
        drawPrimary(scope, layout, model, primaryColor, trackHeightPx)
        drawThumb(scope, layout, model, Color.White, thumbDiameterPx)
    }

    private fun drawTrack(
        scope: DrawScope,
        layout: ProgressSliderLayout,
        model: ProgressSliderModel,
        defaultColor: Color,
        trackHeightPx: Float,
    ) {
        val color = model.backgroundColor?.let { Color(it) } ?: defaultColor
        scope.drawLine(
            color = color,
            start = Offset(layout.trackRect.left, layout.trackRect.top + trackHeightPx / 2f),
            end = Offset(layout.trackRect.right, layout.trackRect.top + trackHeightPx / 2f),
            strokeWidth = trackHeightPx,
            cap = StrokeCap.Round,
        )
    }

    private fun drawSecondary(
        scope: DrawScope,
        layout: ProgressSliderLayout,
        model: ProgressSliderModel,
        defaultColor: Color,
        trackHeightPx: Float,
    ) {
        if (layout.secondaryRect.width <= 0f) return

        val color = model.secondaryColor?.let { Color(it) } ?: defaultColor
        scope.drawLine(
            color = color,
            start =
                Offset(layout.secondaryRect.left, layout.secondaryRect.top + trackHeightPx / 2f),
            end = Offset(layout.secondaryRect.right, layout.secondaryRect.top + trackHeightPx / 2f),
            strokeWidth = trackHeightPx,
            cap = StrokeCap.Round,
        )
    }

    private fun drawPrimary(
        scope: DrawScope,
        layout: ProgressSliderLayout,
        model: ProgressSliderModel,
        defaultColor: Color,
        trackHeightPx: Float,
    ) {
        if (layout.primaryRect.width <= 0f) return

        val color = model.color?.let { Color(it) } ?: defaultColor
        scope.drawLine(
            color = color,
            start = Offset(layout.primaryRect.left, layout.primaryRect.top + trackHeightPx / 2f),
            end = Offset(layout.primaryRect.right, layout.primaryRect.top + trackHeightPx / 2f),
            strokeWidth = trackHeightPx,
            cap = StrokeCap.Round,
        )
    }

    private fun drawThumb(
        scope: DrawScope,
        layout: ProgressSliderLayout,
        model: ProgressSliderModel,
        defaultColor: Color,
        thumbDiameterPx: Float,
    ) {
        if (thumbDiameterPx <= 0f) return
        val radius = thumbDiameterPx / 2f
        val color = (model.thumbColor ?: model.color)?.let { Color(it) } ?: defaultColor

        scope.drawCircle(
            color = Color.Black.copy(alpha = 0.25f),
            radius = radius,
            center = Offset(layout.thumbCenter.x, layout.thumbCenter.y + 2f),
        )
        scope.drawCircle(
            color = Color.Black.copy(alpha = 0.15f),
            radius = radius + 1f,
            center = Offset(layout.thumbCenter.x, layout.thumbCenter.y),
        )
        scope.drawCircle(
            color = color,
            radius = radius,
            center = layout.thumbCenter,
        )
    }
}
