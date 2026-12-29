package expo.modules.progressslider

import android.content.Context
import androidx.compose.ui.platform.ComposeView
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView

class ExpoProgressSliderView(context: Context, appContext: AppContext) :
    ExpoView(context, appContext) {
    val model = ProgressSliderModel()
    val displayState = ProgressSliderDisplayState()

    val onSlidingStart by EventDispatcher<Map<String, Double>>()
    val onValueChange by EventDispatcher<Map<String, Double>>()
    val onSlidingComplete by EventDispatcher<Map<String, Double>>()

    init {
        val composeView =
            ComposeView(context).apply {
                setContent {
                    ProgressSlider(
                        model = model,
                        displayState = displayState,
                        onSlidingStart = { value -> onSlidingStart(mapOf("value" to value)) },
                        onValueChange = { value -> onValueChange(mapOf("value" to value)) },
                        onSlidingComplete = { value -> onSlidingComplete(mapOf("value" to value)) },
                    )
                }
            }

        addView(composeView, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
    }
}
