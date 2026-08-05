import Foundation
import CoreGraphics

struct ProgressSliderLayout {
    var trackRect: CGRect = .zero
    var secondaryRect: CGRect = .zero
    var primaryRect: CGRect = .zero
    var thumbCenter: CGPoint = .zero
    var touchBounds: CGRect = .zero
    var valueLabelPosition: CGPoint = .zero

    mutating func update(
        width: CGFloat,
        height: CGFloat,
        model: ProgressSliderModel,
        displayState: ProgressSliderDisplayState,
        trackHeight: CGFloat,
        thumbDiameter: CGFloat
    ) {
        let centerY = height / 2.0
        let fraction = ProgressSliderMath.valueToFraction(value: displayState.displayValue, minimum: model.minimum, maximum: model.maximum)
        let secondaryFraction = ProgressSliderMath.valueToFraction(value: model.secondaryValue, minimum: model.minimum, maximum: model.maximum)

        trackRect = CGRect(
            x: 0,
            y: centerY - trackHeight / 2.0,
            width: width,
            height: trackHeight
        )

        let primaryWidth = ProgressSliderMath.trackProgress(fraction: fraction, trackWidth: width, thumbDiameter: thumbDiameter)
        let thumbX = primaryWidth

        primaryRect = CGRect(
            x: 0,
            y: centerY - trackHeight / 2.0,
            width: primaryWidth,
            height: trackHeight
        )

        secondaryRect = CGRect(
            x: 0,
            y: centerY - trackHeight / 2.0,
            width: ProgressSliderMath.secondaryProgress(fraction: secondaryFraction, trackWidth: width),
            height: trackHeight
        )

        thumbCenter = CGPoint(x: thumbX, y: centerY)
        
        touchBounds = CGRect(x: 0, y: 0, width: width, height: height)
        
        valueLabelPosition = CGPoint(x: thumbX, y: centerY - trackHeight - 16)
    }
}
