import ExpoModulesCore

public class ExpoProgressSliderModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoProgressSlider")

    View(ExpoProgressSliderView.self) {
      Events("onSlidingStart", "onValueChange", "onSlidingComplete")

      Prop("value", 0.0) { (view: ExpoProgressSliderView, value: Double) in
        view.model.value = value
      }

      Prop("secondaryValue", 0.0) { (view: ExpoProgressSliderView, secondaryValue: Double) in
        view.model.secondaryValue = secondaryValue
      }

      Prop("minimumValue", 0.0) { (view: ExpoProgressSliderView, minimumValue: Double) in
        view.model.minimum = minimumValue
      }

      Prop("maximumValue", 1.0) { (view: ExpoProgressSliderView, maximumValue: Double) in
        view.model.maximum = maximumValue
      }

      Prop("step", 0.0) { (view: ExpoProgressSliderView, step: Double) in
        view.model.step = step
      }

      Prop("trackHeight", Double(ProgressSliderDefaults.TrackHeight)) { (view: ExpoProgressSliderView, trackHeight: Double) in
        view.model.trackHeight = CGFloat(max(0, trackHeight))
      }

      Prop("thumbRadius", Double(ProgressSliderDefaults.ThumbDiameter / 2.0)) { (view: ExpoProgressSliderView, thumbRadius: Double) in
        view.model.thumbRadius = CGFloat(max(0, thumbRadius))
      }

      Prop("disabled", false) { (view: ExpoProgressSliderView, disabled: Bool) in
        view.model.disabled = disabled
      }
      
      Prop("color") { (view: ExpoProgressSliderView, color: UIColor?) in
        view.model.color = color
      }
      
      Prop("secondaryColor") { (view: ExpoProgressSliderView, secondaryColor: UIColor?) in
        view.model.secondaryColor = secondaryColor
      }
      
      Prop("backgroundColor") { (view: ExpoProgressSliderView, backgroundColor: UIColor?) in
        view.model.backgroundColor = backgroundColor
      }
      
      Prop("thumbColor") { (view: ExpoProgressSliderView, thumbColor: UIColor?) in
        view.model.thumbColor = thumbColor
      }
    }
  }
}
