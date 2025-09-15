import React from "react";
import { View, Text, StyleSheet, Linking, Pressable } from "react-native";
import { NewsArticle } from "../types";

interface Props {
  article: NewsArticle;
}

const NewsCard: React.FC<Props> = ({ article }) => {
  return (
    <Pressable onPress={() => Linking.openURL(article.url)}>
      <View style={styles.card}>
        <Text style={styles.kicker}>{article.source ?? "Top story"}</Text>
        <Text style={styles.title}>{article.title}</Text>
        {!!article.description && (
          <Text style={styles.desc}>{article.description}</Text>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#ffffff",
    marginVertical: 10,
    borderWidth: 0,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  kicker: {
    fontSize: 11,
    color: "#6b7280",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  title: { fontSize: 17, fontWeight: "700", color: "#0f172a" },
  desc: { fontSize: 14, color: "#334155", marginTop: 8, lineHeight: 20 },
});

export default NewsCard;
