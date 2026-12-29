Pod::Spec.new do |s|
  s.name           = 'ExpoProgressSlider'
  s.version        = '0.2.0'
  s.summary        = 'A native cross-platform progress slider'
  s.description    = 'A native cross-platform progress slider for React Native and Expo built with SwiftUI, Jetpack Compose, and HTML5 Canvas.'
  s.author         = 'Lakhindar Pal'
  s.homepage       = 'https://github.com/LakhindarPal/expo-progress-slider'
  s.platforms      = {
    :ios => '16.4',
    :tvos => '16.4'
  }
  s.source         = { git: 'https://github.com/LakhindarPal/expo-progress-slider.git' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  # Swift/Objective-C compatibility
  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift,hpp,cpp}"
  s.exclude_files = "Tests/**/*"
end
