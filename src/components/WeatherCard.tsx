import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { observer } from "mobx-react-lite";
import { WeatherStore } from "../stores/WeatherStore";
import { TemperatureUnit } from "../types";

interface Props {
  weatherStore: WeatherStore;
  unit: TemperatureUnit;
}

const WeatherCard: React.FC<Props> = observer(({ weatherStore, unit }) => {
  const temp = weatherStore.getCurrentTemperature(unit);
  const condition = weatherStore.getCurrentCondition();
  const cityName = weatherStore.getCityName();

  return (
    <View style={styles.card}>
      <Text style={styles.badge}>Now</Text>
      <Text style={styles.title}>{cityName ?? "Your location"}</Text>
      {temp == null ? (
        <Text style={styles.temp}>--</Text>
      ) : (
        <Text style={styles.temp}>
          {unit === "metric" ? `${temp.toFixed(1)}°C` : `${temp.toFixed(1)}°F`}
        </Text>
      )}
      <Text style={styles.cond}>{condition ?? ""}</Text>
      <View style={styles.forecastRow}>
        {weatherStore.forecast.map((f) => (
          <View key={f.date} style={styles.forecastItem}>
            <Text style={styles.forecastDay}>
              {new Date(f.date).toLocaleDateString(undefined, {
                weekday: "short",
              })}
            </Text>
            <Text style={styles.forecastTemp}>
              {unit === "metric"
                ? `${f.temperatureC.toFixed(0)}°C`
                : `${((f.temperatureC * 9) / 5 + 32).toFixed(0)}°F`}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 16,
    backgroundColor: "#0ea5e9",
    marginVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#0369a1",
    color: "#e0f2fe",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 12,
    marginBottom: 8,
  },
  title: { fontSize: 18, fontWeight: "700", color: "#e0f2fe" },
  temp: { fontSize: 44, fontWeight: "800", color: "#ffffff", marginTop: 6 },
  cond: { fontSize: 14, color: "#e0f2fe", marginTop: 4 },
  forecastRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  forecastItem: { alignItems: "center", flex: 1 },
  forecastDay: { fontSize: 12, color: "#dbeafe" },
  forecastTemp: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 4,
    color: "#ffffff",
  },
});

export default WeatherCard;
