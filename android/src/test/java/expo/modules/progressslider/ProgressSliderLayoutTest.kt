package expo.modules.progressslider

import org.junit.Assert.assertEquals
import org.junit.Test

class ProgressSliderLayoutTest {
    @Test
    fun update_appliesCustomDimensionsInLtr() {
        val model =
            ProgressSliderModel().apply {
                minimum = 0.0
                maximum = 1.0
                secondaryValue = 0.75
            }
        val displayState =
            ProgressSliderDisplayState().apply {
                displayValue = 0.0
            }
        val layout = ProgressSliderLayout()

        layout.update(
            width = 200f,
            height = 48f,
            model = model,
            displayState = displayState,
            trackHeight = 12f,
            thumbDiameter = 32f,
            isRtl = false,
        )

        assertEquals(12f, layout.trackRect.height, 1e-5f)
        assertEquals(18f, layout.trackRect.top, 1e-5f)
        assertEquals(16f, layout.thumbCenter.x, 1e-5f)
        assertEquals(16f, layout.primaryRect.width, 1e-5f)
        assertEquals(150f, layout.secondaryRect.width, 1e-5f)

        displayState.displayValue = 1.0
        layout.update(
            width = 200f,
            height = 48f,
            model = model,
            displayState = displayState,
            trackHeight = 12f,
            thumbDiameter = 32f,
            isRtl = false,
        )
        assertEquals(184f, layout.thumbCenter.x, 1e-5f)
    }

    @Test
    fun update_mirrorsRectsInRtl() {
        val model =
            ProgressSliderModel().apply {
                minimum = 0.0
                maximum = 1.0
                secondaryValue = 0.75
            }
        val displayState =
            ProgressSliderDisplayState().apply {
                displayValue = 0.25
            }
        val layout = ProgressSliderLayout()

        layout.update(
            width = 200f,
            height = 48f,
            model = model,
            displayState = displayState,
            trackHeight = 4f,
            thumbDiameter = 0f,
            isRtl = true,
        )

        assertEquals(150f, layout.thumbCenter.x, 1e-5f)
        assertEquals(50f, layout.primaryRect.left, 1e-5f)
        assertEquals(200f, layout.primaryRect.right, 1e-5f)
        assertEquals(150f, layout.secondaryRect.left, 1e-5f)
        assertEquals(200f, layout.secondaryRect.right, 1e-5f)
    }

    @Test
    fun update_handlesZeroOrInvertedRange() {
        val model =
            ProgressSliderModel().apply {
                minimum = 10.0
                maximum = 10.0
            }
        val displayState =
            ProgressSliderDisplayState().apply {
                displayValue = 10.0
            }
        val layout = ProgressSliderLayout()

        layout.update(
            width = 100f,
            height = 48f,
            model = model,
            displayState = displayState,
            trackHeight = 0f,
            thumbDiameter = 0f,
            isRtl = false,
        )

        assertEquals(0f, layout.trackRect.height, 1e-5f)
        assertEquals(0f, layout.thumbCenter.x, 1e-5f)
    }
}
