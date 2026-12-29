import SwiftUI

struct ProgressSliderAccessibility: ViewModifier {
  @ObservedObject var model: ProgressSliderModel
  @ObservedObject var displayState: ProgressSliderDisplayState
  
  let events: ProgressSliderEvents
  
  func body(content: Content) -> some View {
    let isRangeValid = model.maximum > model.minimum
    let range = isRangeValid ? (model.maximum - model.minimum) : 1.0
    let upper = isRangeValid ? model.maximum : model.minimum + 1.0
    let step = model.step > 0 ? min(model.step, range) : max(range / 100.0, 0.0001)
    let clampedValue = ProgressSliderMath.clamp(
      value: displayState.displayValue,
      minimum: model.minimum,
      maximum: upper
    )

    content
      .accessibilityRepresentation {
        Slider(
          value: Binding(
            get: { clampedValue },
            set: { newValue in
              guard !model.disabled, isRangeValid else { return }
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
          in: model.minimum...upper,
          step: step
        )
        .disabled(model.disabled || !isRangeValid)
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
