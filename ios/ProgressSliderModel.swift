import Foundation
import SwiftUI

@MainActor
class ProgressSliderModel: ObservableObject {
    @Published var value: Double = 0
    @Published var minimum: Double = 0
    @Published var maximum: Double = 1
    @Published var secondaryValue: Double = 0
    @Published var step: Double = 0
    @Published var trackHeight: CGFloat = ProgressSliderDefaults.TrackHeight
    @Published var thumbRadius: CGFloat = ProgressSliderDefaults.ThumbDiameter / 2.0
    @Published var disabled: Bool = false

    @Published var color: UIColor?
    @Published var secondaryColor: UIColor?
    @Published var backgroundColor: UIColor?
    @Published var thumbColor: UIColor?
}

@MainActor
class ProgressSliderDisplayState: ObservableObject {
    @Published var displayValue: Double = 0
    @Published var isDragging: Bool = false
}
