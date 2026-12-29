import { ProgressSlider } from "expo-progress-slider";
import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, Switch, useColorScheme } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  const [defaultValue, setDefaultValue] = useState(0.5);
  const [bufferedValue, setBufferedValue] = useState(0.3);
  const [customColorValue, setCustomColorValue] = useState(0.6);
  const [inheritedThumbValue, setInheritedThumbValue] = useState(0.45);
  const [steppedValue, setSteppedValue] = useState(40);
  const [sizedValue, setSizedValue] = useState(0.55);
  const [slimValue, setSlimValue] = useState(0.65);
  const [callbackValue, setCallbackValue] = useState(0.25);
  const [callbackStatus, setCallbackStatus] = useState("Idle");
  const [toggleValue, setToggleValue] = useState(0.5);
  const [isDisabled, setIsDisabled] = useState(true);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const themeStyles = isDark ? darkStyles : lightStyles;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, themeStyles.container]}>
        <ScrollView style={[styles.container, themeStyles.container]}>
          <Text style={[styles.header, themeStyles.text]}>Progress Slider</Text>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Default (0 to 1)</Text>
            <ProgressSlider
              value={defaultValue}
              onValueChange={setDefaultValue}
              style={styles.slider}
            />
            <Text style={[styles.valueText, themeStyles.text]}>
              Value: {defaultValue.toFixed(2)}
            </Text>
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Secondary Value (Buffering)</Text>
            <ProgressSlider
              value={bufferedValue}
              secondaryValue={0.75}
              onValueChange={setBufferedValue}
              style={styles.slider}
            />
            <Text style={[styles.valueText, themeStyles.text]}>
              Value: {bufferedValue.toFixed(2)} / Buffered: 0.75
            </Text>
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Custom Colors (All 4 Props)</Text>
            <ProgressSlider
              value={customColorValue}
              secondaryValue={0.8}
              onValueChange={setCustomColorValue}
              color="#fc0d00ff"
              secondaryColor="#f77c76ff"
              backgroundColor="#FF3B3033"
              thumbColor="#FF9500"
              style={styles.slider}
            />
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>
              Thumb Inherits color (No thumbColor)
            </Text>
            <ProgressSlider
              value={inheritedThumbValue}
              secondaryValue={0.7}
              onValueChange={setInheritedThumbValue}
              color="#3498db"
              secondaryColor="#2980b955"
              backgroundColor="#bdc3c7"
              style={styles.slider}
            />
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Stepped (0 to 100, step 10)</Text>
            <ProgressSlider
              value={steppedValue}
              onValueChange={setSteppedValue}
              minimumValue={0}
              maximumValue={100}
              step={10}
              style={styles.slider}
            />
            <Text style={[styles.valueText, themeStyles.text]}>Value: {steppedValue}</Text>
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>
              Custom Size (trackHeight: 10, thumbRadius: 14)
            </Text>
            <ProgressSlider
              value={sizedValue}
              secondaryValue={0.8}
              onValueChange={setSizedValue}
              trackHeight={10}
              thumbRadius={14}
              color="#8e44ad"
              style={styles.slider}
            />
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>
              Slim Bar (trackHeight: 6, thumbRadius: 0)
            </Text>
            <ProgressSlider
              value={slimValue}
              secondaryValue={0.85}
              onValueChange={setSlimValue}
              trackHeight={6}
              thumbRadius={0}
              color="#27ae60"
              style={styles.slider}
            />
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Sliding Callbacks</Text>
            <ProgressSlider
              value={callbackValue}
              onSlidingStart={(val) => setCallbackStatus(`Start: ${val.toFixed(2)}`)}
              onValueChange={(val) => {
                setCallbackValue(val);
                setCallbackStatus(`Dragging: ${val.toFixed(2)}`);
              }}
              onSlidingComplete={(val) => setCallbackStatus(`Complete: ${val.toFixed(2)}`)}
              style={styles.slider}
            />
            <Text style={[styles.valueText, themeStyles.text]}>{callbackStatus}</Text>
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <View style={styles.row}>
              <Text style={[styles.groupHeader, themeStyles.text, styles.rowTitle]}>Disabled</Text>
              <Switch value={isDisabled} onValueChange={setIsDisabled} />
            </View>
            <ProgressSlider
              value={toggleValue}
              secondaryValue={0.85}
              onValueChange={setToggleValue}
              disabled={isDisabled}
              style={styles.slider}
            />
            <Text style={[styles.valueText, themeStyles.text]}>
              {isDisabled ? "Disabled" : `Enabled (${toggleValue.toFixed(2)})`}
            </Text>
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Live Stream (Non-seekable)</Text>
            <ProgressSlider
              value={1}
              maximumValue={1}
              disabled
              color="#e74c3c"
              style={styles.slider}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    fontSize: 30,
    margin: 20,
    fontWeight: "bold",
  },
  group: {
    margin: 20,
    borderRadius: 10,
    padding: 20,
  },
  groupHeader: {
    fontSize: 18,
    marginBottom: 15,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  rowTitle: {
    marginBottom: 0,
  },
  slider: {
    width: "100%",
  },
  valueText: {
    marginTop: 15,
    fontSize: 16,
    textAlign: "center",
  },
});

const lightStyles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
  },
  group: {
    backgroundColor: "#ffffff",
  },
  text: {
    color: "#000000",
  },
});

const darkStyles = StyleSheet.create({
  container: {
    backgroundColor: "#121212",
  },
  group: {
    backgroundColor: "#1e1e1e",
  },
  text: {
    color: "#ffffff",
  },
});
