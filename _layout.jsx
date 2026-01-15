import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { View } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: true,
        headerStyle: {
          backgroundColor: "#1a1a1a",
        },
        headerTintColor: "#fff",
        tabBarStyle: {
          backgroundColor: "#1a1a1a",
          borderTopColor: "#333",
        },
        tabBarActiveTintColor: "#e50914",
        tabBarInactiveTintColor: "#888",
        tabBarIcon: ({ color, size }) => {
          if (route.name === "index") return <Ionicons name="film-outline" size={size} color={color} />;
          if (route.name === "tv-popular") return <Ionicons name="tv-outline" size={size} color={color} />;
          if (route.name === "favorites") return <Ionicons name="heart-outline" size={size} color={color} />;
          if (route.name === "watchlist") return <Ionicons name="list-outline" size={size} color={color} />;
          return <View />;
        },
      })}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: "Movies",
          headerTitle: "TMDB Movies"
        }} 
      />
      <Tabs.Screen 
        name="tv-popular" 
        options={{ 
          title: "TV Shows",
          headerTitle: "TMDB TV Shows"
        }} 
      />
      <Tabs.Screen 
        name="favorites" 
        options={{ 
          title: "Favorites",
          headerTitle: "My Favorites"
        }} 
      />
      <Tabs.Screen 
        name="watchlist" 
        options={{ 
          title: "Watchlist",
          headerTitle: "My Watchlist"
        }} 
      />
    </Tabs>
  );
}