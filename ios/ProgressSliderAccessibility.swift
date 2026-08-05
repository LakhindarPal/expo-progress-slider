import SwiftUI

struct ProgressSliderAccessibility: ViewModifier {
  @ObservedObject var model: ProgressSliderModel
  @ObservedObject var displayState: ProgressSliderDisplayState
  
  let events: ProgressSliderEvents
  
  func body(content: Content) -> some View {
    content
      .accessibilityRepresentation {
        Slider(
          value: Binding(
            get: { displayState.displayValue },
            set: { newValue in
              let steppedValue = ProgressSliderMath.clamp(
                  value: ProgressSliderMath.roundToStep(value: newValue, minimum: model.minimum, step: model.step),
                  minimum: model.minimum,
                  maximum: model.maximum
              )
              if displayState.displayValue != steppedValue {
                displayState.displayValue = steppedValue
                events.emitValueChange(value: steppedValue)
                events.emitSlidingComplete(value: steppedValue)
              }
            }
          ),
          in: model.minimum...model.maximum,
          step: model.step > 0 ? model.step : 0.0001
        )
      }
  }
}

extension View {
  func progressSliderAccessibility(
    model: ProgressSliderModel,
    displayState: ProgressSliderDisplayState,
    events: ProgressSliderEvents
  ) -> some View {
    modifier(ProgressSliderAccessibility(
      model: model,
      displayState: displayState,
      events: events
    ))
  }
}
