import SwiftUI

class ProgressSliderGesture {
    private var model: ProgressSliderModel
    private var displayState: ProgressSliderDisplayState
    private let thumbDiameter: CGFloat
    private let isRTL: Bool
    
    private var events: ProgressSliderEvents
    private let hapticGenerator = UIImpactFeedbackGenerator(style: .light)
    
    init(
        model: ProgressSliderModel,
        displayState: ProgressSliderDisplayState,
        events: ProgressSliderEvents,
        thumbDiameter: CGFloat,
        isRTL: Bool
    ) {
        self.model = model
        self.displayState = displayState
        self.events = events
        self.thumbDiameter = thumbDiameter
        self.isRTL = isRTL
    }
    
    func begin(location: CGPoint, width: CGFloat) {
        if model.disabled { return }
        hapticGenerator.prepare()
        if !displayState.isDragging {
            displayState.isDragging = true
            events.emitSlidingStart(value: displayState.displayValue)
        }
        updateValue(location: location, width: width)
    }
    
    func move(location: CGPoint, width: CGFloat) {
        if model.disabled {
            end()
            return
        }
        if displayState.isDragging {
            updateValue(location: location, width: width)
        }
    }
    
    func end() {
        if displayState.isDragging {
            displayState.isDragging = false
            events.emitSlidingComplete(value: displayState.displayValue)
            displayState.displayValue = model.value
        }
    }
    
    func cancel() {
        end()
    }
    
    private func updateValue(location: CGPoint, width: CGFloat) {
        let availableWidth = Swift.max(0, width - thumbDiameter)
        var fraction = availableWidth > 0 ? (location.x - thumbDiameter / 2.0) / availableWidth : 0
        fraction = Swift.max(0, Swift.min(1, fraction))
        
        if isRTL {
            fraction = 1.0 - fraction
        }
        
        let rawValue = ProgressSliderMath.fractionToValue(fraction: fraction, minimum: model.minimum, maximum: model.maximum)
        let steppedValue = ProgressSliderMath.clamp(
            value: ProgressSliderMath.roundToStep(value: rawValue, minimum: model.minimum, step: model.step),
            minimum: model.minimum,
            maximum: model.maximum
        )
        
        if displayState.displayValue != steppedValue {
            if model.step > 0 && displayState.isDragging {
                hapticGenerator.impactOccurred()
            }
            displayState.displayValue = steppedValue
            events.emitValueChange(value: steppedValue)
        }
    }
}
