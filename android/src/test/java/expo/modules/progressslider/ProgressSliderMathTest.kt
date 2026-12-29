package expo.modules.progressslider

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class ProgressSliderMathTest {
    @Test
    fun clamp_boundsAndSwappedRange() {
        assertEquals(5.0, ProgressSliderMath.clamp(5.0, 0.0, 10.0), 1e-9)
        assertEquals(0.0, ProgressSliderMath.clamp(-1.0, 0.0, 10.0), 1e-9)
        assertEquals(10.0, ProgressSliderMath.clamp(11.0, 0.0, 10.0), 1e-9)
        assertEquals(5.0, ProgressSliderMath.clamp(5.0, 10.0, 0.0), 1e-9)
        assertEquals(0.0, ProgressSliderMath.clamp(-1.0, 10.0, 0.0), 1e-9)
        assertEquals(10.0, ProgressSliderMath.clamp(11.0, 10.0, 0.0), 1e-9)
    }

    @Test
    fun fractionToValue_standardAndOffset() {
        assertEquals(5.0, ProgressSliderMath.fractionToValue(0.5, 0.0, 10.0), 1e-9)
        assertEquals(15.0, ProgressSliderMath.fractionToValue(0.5, 10.0, 20.0), 1e-9)
        assertEquals(15.0, ProgressSliderMath.fractionToValue(0.5, 20.0, 10.0), 1e-9)
    }

    @Test
    fun valueToFraction_handlesEqualAndOutOfBounds() {
        assertEquals(0.5, ProgressSliderMath.valueToFraction(5.0, 0.0, 10.0), 1e-9)
        assertEquals(-0.5, ProgressSliderMath.valueToFraction(-5.0, 0.0, 10.0), 1e-9)
        assertEquals(1.5, ProgressSliderMath.valueToFraction(15.0, 0.0, 10.0), 1e-9)
        assertEquals(0.0, ProgressSliderMath.valueToFraction(5.0, 10.0, 10.0), 1e-9)
        assertEquals(0.0, ProgressSliderMath.valueToFraction(5.0, 10.0, 5.0), 1e-9)
    }

    @Test
    fun roundToStep_roundsWithOffsetAndIgnoresNonPositiveStep() {
        assertEquals(5.0, ProgressSliderMath.roundToStep(5.4, 0.0, 1.0), 1e-9)
        assertEquals(6.0, ProgressSliderMath.roundToStep(5.5, 0.0, 1.0), 1e-9)
        assertEquals(5.0, ProgressSliderMath.roundToStep(4.0, 2.0, 3.0), 1e-9)
        assertEquals(8.0, ProgressSliderMath.roundToStep(7.0, 2.0, 3.0), 1e-9)
        assertEquals(5.5, ProgressSliderMath.roundToStep(5.5, 0.0, 0.0), 1e-9)
        assertEquals(5.5, ProgressSliderMath.roundToStep(5.5, 0.0, -1.0), 1e-9)
    }

    @Test
    fun geometryHelpers_computeExpectedPositions() {
        assertEquals(40f, ProgressSliderMath.thumbOffset(0.5f, 100f, 20f), 1e-5f)
        assertEquals(0f, ProgressSliderMath.thumbOffset(0.5f, 10f, 20f), 1e-5f)
        assertEquals(10f, ProgressSliderMath.trackProgress(0f, 100f, 20f), 1e-5f)
        assertEquals(50f, ProgressSliderMath.trackProgress(0.5f, 100f, 20f), 1e-5f)
        assertEquals(90f, ProgressSliderMath.trackProgress(1f, 100f, 20f), 1e-5f)
        assertEquals(50f, ProgressSliderMath.secondaryProgress(0.5f, 100f), 1e-5f)
    }

    @Test
    fun isInBounds_checksInclusiveBounds() {
        assertTrue(ProgressSliderMath.isInBounds(0.0, 0.0, 10.0))
        assertTrue(ProgressSliderMath.isInBounds(5.0, 0.0, 10.0))
        assertTrue(ProgressSliderMath.isInBounds(10.0, 0.0, 10.0))
        assertFalse(ProgressSliderMath.isInBounds(-1.0, 0.0, 10.0))
        assertFalse(ProgressSliderMath.isInBounds(11.0, 0.0, 10.0))
    }
}
