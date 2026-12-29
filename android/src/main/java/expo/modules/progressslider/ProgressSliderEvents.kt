package expo.modules.progressslider

class ProgressSliderEvents(
    val onSlidingStart: ((Double) -> Unit)?,
    val onValueChange: ((Double) -> Unit)?,
    val onSlidingComplete: ((Double) -> Unit)?,
) {
    fun emitSlidingStart(value: Double) {
        onSlidingStart?.invoke(value)
    }

    fun emitValueChange(value: Double) {
        onValueChange?.invoke(value)
    }

    fun emitSlidingComplete(value: Double) {
        onSlidingComplete?.invoke(value)
    }
}
