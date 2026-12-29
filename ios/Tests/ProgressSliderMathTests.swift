import XCTest
@testable import ExpoProgressSlider

final class ProgressSliderMathTests: XCTestCase {
    func testClamp() {
        XCTAssertEqual(ProgressSliderMath.clamp(value: 5, minimum: 0, maximum: 10), 5)
        XCTAssertEqual(ProgressSliderMath.clamp(value: -1, minimum: 0, maximum: 10), 0)
        XCTAssertEqual(ProgressSliderMath.clamp(value: 11, minimum: 0, maximum: 10), 10)
        XCTAssertEqual(ProgressSliderMath.clamp(value: 5, minimum: 10, maximum: 0), 5)
    }

    func testFractionAndValueConversions() {
        XCTAssertEqual(ProgressSliderMath.fractionToValue(fraction: 0.5, minimum: 0, maximum: 10), 5)
        XCTAssertEqual(ProgressSliderMath.fractionToValue(fraction: 0.5, minimum: 10, maximum: 20), 15)
        XCTAssertEqual(ProgressSliderMath.valueToFraction(value: 5, minimum: 0, maximum: 10), 0.5)
        XCTAssertEqual(ProgressSliderMath.valueToFraction(value: 5, minimum: 10, maximum: 10), 0)
        XCTAssertEqual(ProgressSliderMath.valueToFraction(value: 5, minimum: 10, maximum: 5), 0)
    }

    func testRoundToStep() {
        XCTAssertEqual(ProgressSliderMath.roundToStep(value: 5.4, minimum: 0, step: 1), 5)
        XCTAssertEqual(ProgressSliderMath.roundToStep(value: 5.5, minimum: 0, step: 1), 6)
        XCTAssertEqual(ProgressSliderMath.roundToStep(value: 4, minimum: 2, step: 3), 5)
        XCTAssertEqual(ProgressSliderMath.roundToStep(value: 7, minimum: 2, step: 3), 8)
        XCTAssertEqual(ProgressSliderMath.roundToStep(value: 5.5, minimum: 0, step: 0), 5.5)
    }

    func testGeometryHelpers() {
        XCTAssertEqual(ProgressSliderMath.thumbOffset(fraction: 0.5, trackWidth: 100, thumbDiameter: 20), 40)
        XCTAssertEqual(ProgressSliderMath.thumbOffset(fraction: 0.5, trackWidth: 10, thumbDiameter: 20), 0)
        XCTAssertEqual(ProgressSliderMath.trackProgress(fraction: 0, trackWidth: 100, thumbDiameter: 20), 10)
        XCTAssertEqual(ProgressSliderMath.trackProgress(fraction: 0.5, trackWidth: 100, thumbDiameter: 20), 50)
        XCTAssertEqual(ProgressSliderMath.trackProgress(fraction: 1, trackWidth: 100, thumbDiameter: 20), 90)
        XCTAssertEqual(ProgressSliderMath.secondaryProgress(fraction: 0.5, trackWidth: 100), 50)
    }

    func testIsInBounds() {
        XCTAssertTrue(ProgressSliderMath.isInBounds(value: 0, minimum: 0, maximum: 10))
        XCTAssertTrue(ProgressSliderMath.isInBounds(value: 5, minimum: 0, maximum: 10))
        XCTAssertTrue(ProgressSliderMath.isInBounds(value: 10, minimum: 0, maximum: 10))
        XCTAssertFalse(ProgressSliderMath.isInBounds(value: -1, minimum: 0, maximum: 10))
        XCTAssertFalse(ProgressSliderMath.isInBounds(value: 11, minimum: 0, maximum: 10))
    }
}
