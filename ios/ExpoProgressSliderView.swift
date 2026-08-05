import ExpoModulesCore
import SwiftUI

class ExpoProgressSliderView: ExpoView {
  let model = ProgressSliderModel()
  let displayState = ProgressSliderDisplayState()
  
  let onSlidingStart = EventDispatcher()
  let onValueChange = EventDispatcher()
  let onSlidingComplete = EventDispatcher()
  
  private var hostingController: UIHostingController<ProgressSliderView>?

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    clipsToBounds = true
    
    let swiftUIView = ProgressSliderView(
      model: model,
      displayState: displayState,
      onSlidingStart: { [weak self] value in
        self?.onSlidingStart(["value": value])
      },
      onValueChange: { [weak self] value in
        self?.onValueChange(["value": value])
      },
      onSlidingComplete: { [weak self] value in
        self?.onSlidingComplete(["value": value])
      }
    )
    
    let controller = UIHostingController(rootView: swiftUIView)
    controller.view.backgroundColor = .clear
    
    addSubview(controller.view)
    self.hostingController = controller
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    hostingController?.view.frame = bounds
  }
}
