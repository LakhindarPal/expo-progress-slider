package expo.modules.progressslider

import android.graphics.Color
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ExpoProgressSliderModule : Module() {
    override fun definition() = ModuleDefinition {
        Name("ExpoProgressSlider")

        View(ExpoProgressSliderView::class) {
            Events("onSlidingStart", "onValueChange", "onSlidingComplete")

            Prop("value") { view: ExpoProgressSliderView, value: Double ->
                view.model.value = value
            }

            Prop("secondaryValue") { view: ExpoProgressSliderView, secondaryValue: Double ->
                view.model.secondaryValue = secondaryValue
            }

            Prop("minimumValue") { view: ExpoProgressSliderView, minimumValue: Double ->
                view.model.minimum = minimumValue
            }

            Prop("maximumValue") { view: ExpoProgressSliderView, maximumValue: Double ->
                view.model.maximum = maximumValue
            }

            Prop("step") { view: ExpoProgressSliderView, step: Double ->
                view.model.step = step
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
