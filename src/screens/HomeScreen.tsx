import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Dimensions,
  RefreshControl,
} from "react-native";
import { observer } from "mobx-react-lite";
import WeatherCard from "../components/WeatherCard";
import NewsCard from "../components/NewsCard";
import { newsStore } from "../stores/NewsStore";
import { weatherStore } from "../stores/WeatherStore";
import { settingsStore } from "../stores/SettingsStore";
import { filterNewsByWeather } from "../utils/filterNewsByWeather";

const HomeScreen: React.FC = observer(() => {
  const unit = settingsStore.state.temperatureUnit;

  useEffect(() => {
    // Load weather for Chennai by default. In production, you could use geolocation to get user's city.
    const load = async () => {
      await weatherStore.loadByCity("Chennai");
    };
    load();
  }, []);

  useEffect(() => {
    newsStore.load(settingsStore.state.preferredCategories);
  }, [settingsStore.state.preferredCategories.join(",")]);

  const tempC = weatherStore.getCurrentTemperature("metric");
  const filtered = filterNewsByWeather(newsStore.articles, tempC);

  const isLoading = newsStore.loading || weatherStore.loading;

  return (
    <View style={styles.container}>
      <FlatList
        ListHeaderComponent={
          <>
            <Text style={styles.header}>Weather</Text>
            <WeatherCard weatherStore={weatherStore} unit={unit} />
            <Text style={styles.header}>News</Text>
          </>
        }
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NewsCard article={item} />}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={() =>
              newsStore.load(settingsStore.state.preferredCategories)
            }
          />
        }
        ListEmptyComponent={
          isLoading ? (
            <ActivityIndicator style={{ marginTop: 24 }} />
          ) : (
            <Text style={styles.empty}>
              No articles found for current weather.
            </Text>
          )
        }
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" },
  listContent: { padding: 16, paddingBottom: 48 },
  header: {
    fontSize: 20,
    fontWeight: "800",
    marginVertical: 10,
    color: "#0f172a",
  },
  empty: { textAlign: "center", color: "#64748b", marginTop: 16 },
});

export default HomeScreen;
