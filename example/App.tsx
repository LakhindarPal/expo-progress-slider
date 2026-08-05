import { ProgressSlider } from "expo-progress-slider";
import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, useColorScheme } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  const [value1, setValue1] = useState(0.5);
  const [value2, setValue2] = useState(0.3);
  const [value3, setValue3] = useState(0.6);
  const [value4, setValue4] = useState(40);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const themeStyles = isDark ? darkStyles : lightStyles;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, themeStyles.container]}>
        <ScrollView style={[styles.container, themeStyles.container]}>
          <Text style={[styles.header, themeStyles.text]}>Progress Slider</Text>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Default</Text>
            <ProgressSlider
              value={value1}
              onValueChange={({ nativeEvent }) => setValue1(nativeEvent.value)}
              maximumValue={1}
              style={styles.slider}
            />
            <Text style={[styles.valueText, themeStyles.text]}>Value: {value1.toFixed(2)}</Text>
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Secondary Value</Text>
            <ProgressSlider
              value={value2}
              onValueChange={({ nativeEvent }) => setValue2(nativeEvent.value)}
              secondaryValue={0.7}
              maximumValue={1}
              style={styles.slider}
            />
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Custom Colors</Text>
            <ProgressSlider
              value={value3}
              secondaryValue={0.7}
              onValueChange={({ nativeEvent }) => setValue3(nativeEvent.value)}
              maximumValue={1}
              color="#fc0d00ff"
              secondaryColor="#f77c76ff"
              backgroundColor="#FF3B3033"
              thumbColor="#FF9500"
              style={styles.slider}
            />
          </View>

          <View style={[styles.group, themeStyles.group]}>
            <Text style={[styles.groupHeader, themeStyles.text]}>Stepped (0 to 100, step 10)</Text>
            <ProgressSlider
              value={value4}
              onValueChange={({ nativeEvent }) => setValue4(nativeEvent.value)}
              minimumValue={0}
              maximumValue={100}
              step={10}
              style={styles.slider}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { fontSize: 30, margin: 20, fontWeight: "bold" },
  group: { margin: 20, borderRadius: 10, padding: 20 },
  groupHeader: { fontSize: 18, marginBottom: 15, fontWeight: "600" },
  slider: { width: "100%" },
  valueText: { marginTop: 15, fontSize: 16, textAlign: "center" },
});

const lightStyles = StyleSheet.create({
  container: { backgroundColor: "#f5f5f5" },
  group: { backgroundColor: "#ffffff" },
  text: { color: "#000000" },
});

const darkStyles = StyleSheet.create({
  container: { backgroundColor: "#121212" },
  group: { backgroundColor: "#1e1e1e" },
  text: { color: "#ffffff" },
});
