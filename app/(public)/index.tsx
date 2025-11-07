import { Link, Redirect } from "expo-router";
import { Platform, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const isMobile = Platform.OS !== "web";

  // No need landing page on mobile app
  if (isMobile) {
    return <Redirect href="/sign-in" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to My App</Text>
      <Link href="/sign-in" style={styles.link}>
        <Text style={styles.linkText}>Sign In</Text>
      </Link>
      <Link href="/sign-up" style={styles.link}>
        <Text style={styles.linkText}>Sign Up</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  link: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    minWidth: 200,
    alignItems: "center",
  },
  linkText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
