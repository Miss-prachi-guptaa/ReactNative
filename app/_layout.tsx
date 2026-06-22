import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  StyleSheet
} from "react-native";

export default function RootLayout() {
  const properties = [
    { id: 1, title: "Modern Apartment", city: "Delhi", price: 7500000 },
    { id: 2, title: "Luxury Villa", city: "Mumbai", price: 25000000 },
    { id: 3, title: "Cozy Studio", city: "Bangalore", price: 4500000 },
    { id: 4, title: "Beach House", city: "Goa", price: 18000000 },
    { id: 5, title: "Penthouse Suite", city: "Hyderabad", price: 32000000 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>🏠 Find Your Dream Home</Text>

      <TextInput
        placeholder="Search properties..."
        placeholderTextColor="#888"
        style={styles.input}
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      <FlatList
        data={properties}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>

            <Text style={styles.city}>📍 {item.city}</Text>

            <Text style={styles.price}>
              ₹ {item.price.toLocaleString("en-IN")}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    padding: 16,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,

    elevation: 4,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },

  city: {
    fontSize: 15,
    color: "#6B7280",
    marginTop: 8,
  },

  price: {
    fontSize: 18,
    color: "#16A34A",
    fontWeight: "700",
    marginTop: 12,
  },
});
