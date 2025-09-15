import React from "react";
import { View, Text, StyleSheet, Switch } from "react-native";
import { observer } from "mobx-react-lite";
import { settingsStore } from "../stores/SettingsStore";

const CATEGORIES = [
  "general",
  "business",
  "entertainment",
  "health",
  "science",
  "sports",
  "technology",
];

const SettingsScreen: React.FC = observer(() => {
  const unitIsMetric = settingsStore.state.temperatureUnit === "metric";
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Temperature Unit</Text>
      <View style={styles.row}>
        <Text style={styles.label}>
          {unitIsMetric ? "Celsius" : "Fahrenheit"}
        </Text>
        <Switch
          value={unitIsMetric}
          onValueChange={(v) =>
            settingsStore.setTemperatureUnit(v ? "metric" : "imperial")
          }
        />
      </View>

      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>
        Preferred Categories
      </Text>
      {CATEGORIES.map((cat) => {
        const selected = settingsStore.state.preferredCategories.includes(cat);
        return (
          <View key={cat} style={styles.row}>
            <Switch
              value={selected}
              onValueChange={() => settingsStore.toggleCategory(cat)}
            />
          </View>
        );
      })}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8fafc" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 8,
    color: "#0f172a",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  label: { fontSize: 16, color: "#0f172a" },
});

export default SettingsScreen;
