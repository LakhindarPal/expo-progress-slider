import SwiftUI

struct ProgressSliderView: View {
    @ObservedObject var model: ProgressSliderModel
    @ObservedObject var displayState: ProgressSliderDisplayState
    
    var onSlidingStart: ((Double) -> Void)?
    var onValueChange: ((Double) -> Void)?
    var onSlidingComplete: ((Double) -> Void)?
    
    @Environment(\.layoutDirection) var layoutDirection
    
    var body: some View {
        let isRTL = layoutDirection == .rightToLeft
        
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
                thumbDiameter: ProgressSliderDefaults.ThumbDiameter,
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
                    trackHeight: ProgressSliderDefaults.TrackHeight,
                    thumbDiameter: ProgressSliderDefaults.ThumbDiameter
                )
                
                ProgressSliderRenderer.draw(
                    context: &context,
                    model: model,
                    layout: layout,
                    trackHeight: ProgressSliderDefaults.TrackHeight,
                    thumbDiameter: ProgressSliderDefaults.ThumbDiameter
                )
            }
            .frame(height: max(ProgressSliderDefaults.TouchTarget, ProgressSliderDefaults.ThumbDiameter))
            .contentShape(Rectangle())
            .gesture(fullGesture)
            .progressSliderAccessibility(
                model: model,
                displayState: displayState,
                events: events
            )
        }
        .frame(height: max(ProgressSliderDefaults.TouchTarget, ProgressSliderDefaults.ThumbDiameter))
        .onReceive(model.$value) { newValue in
            if !displayState.isDragging {
                withAnimation(.linear(duration: ProgressSliderDefaults.AnimationDuration)) {
                    displayState.displayValue = newValue
                }
            }
        }
    }
}
