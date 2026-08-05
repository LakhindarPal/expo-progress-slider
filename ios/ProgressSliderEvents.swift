import Foundation

struct ProgressSliderEvents {
    var onSlidingStart: ((Double) -> Void)?
    var onValueChange: ((Double) -> Void)?
    var onSlidingComplete: ((Double) -> Void)?

    func emitSlidingStart(value: Double) {
        onSlidingStart?(value)
    }

    func emitValueChange(value: Double) {
        onValueChange?(value)
    }

    func emitSlidingComplete(value: Double) {
        onSlidingComplete?(value)
    }
}
