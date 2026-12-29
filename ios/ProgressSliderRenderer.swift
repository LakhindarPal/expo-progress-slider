import SwiftUI

struct ProgressSliderRenderer {
    static func draw(
        context: inout GraphicsContext,
        model: ProgressSliderModel,
        layout: ProgressSliderLayout,
        trackHeight: CGFloat,
        thumbDiameter: CGFloat
    ) {
        drawTrack(context: &context, layout: layout, model: model, trackHeight: trackHeight)
        drawSecondary(context: &context, layout: layout, model: model, trackHeight: trackHeight)
        drawPrimary(context: &context, layout: layout, model: model, trackHeight: trackHeight)
        drawThumb(context: &context, layout: layout, model: model, thumbDiameter: thumbDiameter)
    }

    private static func drawTrack(context: inout GraphicsContext, layout: ProgressSliderLayout, model: ProgressSliderModel, trackHeight: CGFloat) {
        let path = Path(roundedRect: layout.trackRect, cornerRadius: trackHeight / 2)
        let defaultColor = Color(UIColor.systemGray5)
        let color = model.backgroundColor.map { Color(uiColor: $0) } ?? defaultColor
        context.fill(path, with: .color(color))
    }

    private static func drawSecondary(context: inout GraphicsContext, layout: ProgressSliderLayout, model: ProgressSliderModel, trackHeight: CGFloat) {
        if layout.secondaryRect.width <= 0 { return }
        let path = Path(roundedRect: layout.secondaryRect, cornerRadius: trackHeight / 2)
        let defaultColor = Color(UIColor.systemGray3)
        let color = model.secondaryColor.map { Color(uiColor: $0) } ?? defaultColor
        context.fill(path, with: .color(color))
    }

    private static func drawPrimary(context: inout GraphicsContext, layout: ProgressSliderLayout, model: ProgressSliderModel, trackHeight: CGFloat) {
        if layout.primaryRect.width <= 0 { return }
        let path = Path(roundedRect: layout.primaryRect, cornerRadius: trackHeight / 2)
        let color = model.color.map { Color(uiColor: $0) } ?? Color.accentColor
        context.fill(path, with: .color(color))
    }

    private static func drawThumb(context: inout GraphicsContext, layout: ProgressSliderLayout, model: ProgressSliderModel, thumbDiameter: CGFloat) {
        if thumbDiameter <= 0 { return }
        let rect = CGRect(
            x: layout.thumbCenter.x - thumbDiameter / 2,
            y: layout.thumbCenter.y - thumbDiameter / 2,
            width: thumbDiameter,
            height: thumbDiameter
        )
        let path = Path(ellipseIn: rect)
        let color = (model.thumbColor ?? model.color).map { Color(uiColor: $0) } ?? Color.white

        context.addFilter(.shadow(color: Color.black.opacity(0.25), radius: 3, x: 0, y: 2))
        context.addFilter(.shadow(color: Color.black.opacity(0.15), radius: 1, x: 0, y: 0))
        context.fill(path, with: .color(color))
    }
}
