import XCTest
@testable import ExpoProgressSlider

@MainActor
final class ProgressSliderLayoutAndGestureTests: XCTestCase {
    func testLayoutAppliesCustomDimensions() {
        let model = ProgressSliderModel()
        model.minimum = 0
        model.maximum = 1
        model.secondaryValue = 0.75

        let displayState = ProgressSliderDisplayState()
        displayState.displayValue = 0

        var layout = ProgressSliderLayout()
        layout.update(
            width: 200,
            height: 48,
            model: model,
            displayState: displayState,
            trackHeight: 12,
            thumbDiameter: 32
        )

        XCTAssertEqual(layout.trackRect.height, 12, accuracy: 0.001)
        XCTAssertEqual(layout.trackRect.origin.y, 18, accuracy: 0.001)
        XCTAssertEqual(layout.thumbCenter.x, 16, accuracy: 0.001)
        XCTAssertEqual(layout.secondaryRect.width, 150, accuracy: 0.001)

        displayState.displayValue = 1
        layout.update(
            width: 200,
            height: 48,
            model: model,
            displayState: displayState,
            trackHeight: 12,
            thumbDiameter: 32
        )
        XCTAssertEqual(layout.thumbCenter.x, 184, accuracy: 0.001)
    }

    func testGestureIgnoresInteractionWhenDisabled() {
        let model = ProgressSliderModel()
        model.value = 0.2
        model.disabled = true

        let displayState = ProgressSliderDisplayState()
        displayState.displayValue = 0.2

        var startCount = 0
        var changeCount = 0
        var completeCount = 0
        let events = ProgressSliderEvents(
            onSlidingStart: { _ in startCount += 1 },
            onValueChange: { _ in changeCount += 1 },
            onSlidingComplete: { _ in completeCount += 1 }
        )

        let gesture = ProgressSliderGesture(
            model: model,
            displayState: displayState,
            events: events,
            thumbDiameter: 20,
            isRTL: false
        )

        gesture.begin(location: CGPoint(x: 60, y: 24), width: 100)
        gesture.move(location: CGPoint(x: 90, y: 24), width: 100)
        gesture.end()

        XCTAssertEqual(startCount, 0)
        XCTAssertEqual(changeCount, 0)
        XCTAssertEqual(completeCount, 0)
        XCTAssertFalse(displayState.isDragging)
        XCTAssertEqual(displayState.displayValue, 0.2, accuracy: 0.001)
    }

    func testGestureEndsActiveDragWhenDisabledMidDrag() {
        let model = ProgressSliderModel()
        model.value = 0.2

        let displayState = ProgressSliderDisplayState()
        displayState.displayValue = 0.2

        var completedValue: Double?
        let events = ProgressSliderEvents(
            onSlidingStart: nil,
            onValueChange: nil,
            onSlidingComplete: { completedValue = $0 }
        )

        let gesture = ProgressSliderGesture(
            model: model,
            displayState: displayState,
            events: events,
            thumbDiameter: 0,
            isRTL: false
        )

        gesture.begin(location: CGPoint(x: 70, y: 24), width: 100)
        XCTAssertTrue(displayState.isDragging)

        model.disabled = true
        gesture.move(location: CGPoint(x: 95, y: 24), width: 100)

        XCTAssertFalse(displayState.isDragging)
        XCTAssertEqual(completedValue ?? -1, 0.7, accuracy: 0.001)
        XCTAssertEqual(displayState.displayValue, 0.2, accuracy: 0.001)
    }
}
