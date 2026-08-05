import ExpoModulesCore

public class ExpoProgressSliderModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoProgressSlider")

    View(ExpoProgressSliderView.self) {
      Events("onSlidingStart", "onValueChange", "onSlidingComplete")

      Prop("value") { (view: ExpoProgressSliderView, value: Double) in
        view.model.value = value
      }
      
      Prop("secondaryValue") { (view: ExpoProgressSliderView, secondaryValue: Double) in
        view.model.secondaryValue = secondaryValue
      }
      
      Prop("minimumValue") { (view: ExpoProgressSliderView, minimumValue: Double) in
        view.model.minimum = minimumValue
      }
      
      Prop("maximumValue") { (view: ExpoProgressSliderView, maximumValue: Double) in
        view.model.maximum = maximumValue
      }
      
      Prop("step") { (view: ExpoProgressSliderView, step: Double) in
        view.model.step = step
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
