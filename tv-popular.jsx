import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../../database/database";
import { tv } from "../../services/tmdb";

export default function TVShowsScreen() {
  const [now, setNow] = useState([]);
  const [popular, setPopular] = useState([]);
  const [top, setTop] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTVShows();
  }, []);

  const loadTVShows = async () => {
    try {
      setLoading(true);
      const [nowData, popularData, topData, upcomingData] =
        await Promise.all([
          tv.nowPlaying(),
          tv.popular(),
          tv.topRated(),
          tv.upcoming(),
        ]);

      setNow(nowData);
      setPopular(popularData);
      setTop(topData);
      setUpcoming(upcomingData);
    } catch (error) {
      console.error("Error loading TV shows:", error);
    } finally {
      setLoading(false);
    }
  };

  const addFav = (item) => {
    try {
      const existing = db.getAllSync(
        "SELECT * FROM favorites WHERE media_id = ? AND media_type = ?",
        [item.id, "tv"]
      );

      if (existing.length === 0) {
        db.runSync(
          "INSERT INTO favorites (media_id, title, poster, media_type) VALUES (?, ?, ?, ?)",
          [item.id, item.title, item.poster, "tv"]
        );
        console.log("Added to favorites:", item.title);
      } else {
        console.log("Already in favorites:", item.title);
      }
    } catch (error) {
      console.error("Error adding to favorites:", error);
    }
  };

  const addWatch = (item) => {
    try {
      const existing = db.getAllSync(
        "SELECT * FROM watchlist WHERE media_id = ? AND media_type = ?",
        [item.id, "tv"]
      );

      if (existing.length === 0) {
        db.runSync(
          "INSERT INTO watchlist (media_id, title, poster, media_type) VALUES (?, ?, ?, ?)",
          [item.id, item.title, item.poster, "tv"]
        );
        console.log("Added to watchlist:", item.title);
      } else {
        console.log("Already in watchlist:", item.title);
      }
    } catch (error) {
      console.error("Error adding to watchlist:", error);
    }
  };

  const Section = ({ title, data }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {data.length === 0 ? (
        <Text style={styles.noData}>No TV shows available</Text>
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.poster }} style={styles.image} />
              <Text style={styles.title} numberOfLines={1}>
                {item.title}
              </Text>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => addFav(item)}
                >
                  <Text style={styles.actionText}>❤️ Fav</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => addWatch(item)}
                >
                  <Text style={styles.actionText}>👁 Watch</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e50914" />
        <Text style={styles.loadingText}>Loading TV shows...</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={[
        { key: "Airing Today", data: now },
        { key: "Popular", data: popular },
        { key: "Top Rated", data: top },
        { key: "On The Air", data: upcoming },
      ]}
      renderItem={({ item }) => (
        <Section title={item.key} data={item.data} />
      )}
      keyExtractor={(item) => item.key}
      showsVerticalScrollIndicator={false}
      refreshing={loading}
      onRefresh={loadTVShows}
    />
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  section: {
    marginVertical: 16,
    paddingHorizontal: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1a1a1a",
  },
  noData: {
    textAlign: "center",
    color: "#888",
    fontStyle: "italic",
    paddingVertical: 20,
  },
  card: {
    width: 150,
    marginRight: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 134,
    height: 200,
    borderRadius: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionButton: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  actionText: {
    fontSize: 12,
    color: "#333",
  },
});
