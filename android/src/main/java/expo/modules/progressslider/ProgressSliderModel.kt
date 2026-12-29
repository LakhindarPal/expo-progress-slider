package expo.modules.progressslider

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableDoubleStateOf
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

class ProgressSliderModel {
    var value by mutableDoubleStateOf(0.0)
    var secondaryValue by mutableDoubleStateOf(0.0)
    var minimum by mutableDoubleStateOf(0.0)
    var maximum by mutableDoubleStateOf(1.0)
    var step by mutableDoubleStateOf(0.0)
    var trackHeight by mutableFloatStateOf(ProgressSliderDefaults.TrackHeight)
    var thumbRadius by mutableFloatStateOf(ProgressSliderDefaults.ThumbDiameter / 2f)
    var disabled by mutableStateOf(false)

    var color by mutableStateOf<Int?>(null)
    var secondaryColor by mutableStateOf<Int?>(null)
    var backgroundColor by mutableStateOf<Int?>(null)
    var thumbColor by mutableStateOf<Int?>(null)
}

class ProgressSliderDisplayState {
    var displayValue by mutableDoubleStateOf(0.0)
    var isDragging by mutableStateOf(false)
}
