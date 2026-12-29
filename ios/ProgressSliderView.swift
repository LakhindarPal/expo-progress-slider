import SwiftUI

struct ProgressSliderView: View {
    @ObservedObject var model: ProgressSliderModel
    @ObservedObject var displayState: ProgressSliderDisplayState
    
    var onSlidingStart: ((Double) -> Void)?
    var onValueChange: ((Double) -> Void)?
    var onSlidingComplete: ((Double) -> Void)?
    
    @Environment(\.layoutDirection) var layoutDirection
    @Environment(\.accessibilityReduceMotion) var reduceMotion
    
    var body: some View {
        let isRTL = layoutDirection == .rightToLeft
        let trackHeight = max(0, model.trackHeight)
        let thumbDiameter = max(0, model.thumbRadius) * 2.0
        let sliderHeight = max(ProgressSliderDefaults.TouchTarget, thumbDiameter, trackHeight)
        
        GeometryReader { geometry in
            let events = ProgressSliderEvents(
                onSlidingStart: onSlidingStart,
                onValueChange: onValueChange,
                onSlidingComplete: onSlidingComplete
            )
            
            let gestureHandler = ProgressSliderGesture(
                model: model,
                displayState: displayState,
                events: events,
                thumbDiameter: thumbDiameter,
                isRTL: isRTL
            )
            

            let fullGesture = DragGesture(minimumDistance: 0)
                .onChanged { value in
                    if !displayState.isDragging {
                        gestureHandler.begin(location: value.startLocation, width: geometry.size.width)
                    }
                    gestureHandler.move(location: value.location, width: geometry.size.width)
                }
                .onEnded { _ in
                    gestureHandler.end()
                }
            
            Canvas { context, size in
                var layout = ProgressSliderLayout()
                layout.update(
                    width: size.width,
                    height: size.height,
                    model: model,
                    displayState: displayState,
                    trackHeight: trackHeight,
                    thumbDiameter: thumbDiameter
                )
                
                ProgressSliderRenderer.draw(
                    context: &context,
                    model: model,
                    layout: layout,
                    trackHeight: trackHeight,
                    thumbDiameter: thumbDiameter
                )
            }
            .frame(height: sliderHeight)
            .contentShape(Rectangle())
            .opacity(model.disabled ? ProgressSliderDefaults.DisabledOpacity : 1.0)
            .allowsHitTesting(!model.disabled)
            .gesture(fullGesture)
            .progressSliderAccessibility(
                model: model,
                displayState: displayState,
                events: events
            )
        }
        .frame(height: sliderHeight)
        .onReceive(model.$disabled) { isDisabled in
            if isDisabled && displayState.isDragging {
                displayState.isDragging = false
                onSlidingComplete?(displayState.displayValue)
                displayState.displayValue = model.value
            }
        }
        .onReceive(model.$value) { newValue in
            if !displayState.isDragging {
                if reduceMotion {
                    displayState.displayValue = newValue
                } else {
                    withAnimation(.linear(duration: ProgressSliderDefaults.AnimationDuration)) {
                        displayState.displayValue = newValue
                    }
                }
            }
        }
    }
}
