package expo.modules.progressslider

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ExpoProgressSliderModule : Module() {
    override fun definition() = ModuleDefinition {
        Name("ExpoProgressSlider")

        View(ExpoProgressSliderView::class) {
            Events("onSlidingStart", "onValueChange", "onSlidingComplete")

            Prop("value", 0.0) { view: ExpoProgressSliderView, value: Double ->
                view.model.value = value
            }

            Prop("secondaryValue", 0.0) { view: ExpoProgressSliderView, secondaryValue: Double ->
                view.model.secondaryValue = secondaryValue
            }

            Prop("minimumValue", 0.0) { view: ExpoProgressSliderView, minimumValue: Double ->
                view.model.minimum = minimumValue
            }

            Prop("maximumValue", 1.0) { view: ExpoProgressSliderView, maximumValue: Double ->
                view.model.maximum = maximumValue
            }

            Prop("step", 0.0) { view: ExpoProgressSliderView, step: Double ->
                view.model.step = step
            }

            Prop("trackHeight", ProgressSliderDefaults.TrackHeight.toDouble()) {
                view: ExpoProgressSliderView,
                trackHeight: Double ->
                view.model.trackHeight = maxOf(0f, trackHeight.toFloat())
            }

            Prop("thumbRadius", (ProgressSliderDefaults.ThumbDiameter / 2f).toDouble()) {
                view: ExpoProgressSliderView,
                thumbRadius: Double ->
                view.model.thumbRadius = maxOf(0f, thumbRadius.toFloat())
            }

            Prop("disabled", false) { view: ExpoProgressSliderView, disabled: Boolean ->
                view.model.disabled = disabled
            }

            Prop("color") { view: ExpoProgressSliderView, color: Int? ->
                view.model.color = color
            }

            Prop("secondaryColor") { view: ExpoProgressSliderView, secondaryColor: Int? ->
                view.model.secondaryColor = secondaryColor
            }

            Prop("backgroundColor") { view: ExpoProgressSliderView, backgroundColor: Int? ->
                view.model.backgroundColor = backgroundColor
            }

            Prop("thumbColor") { view: ExpoProgressSliderView, thumbColor: Int? ->
                view.model.thumbColor = thumbColor
            }
        }
    }
}
