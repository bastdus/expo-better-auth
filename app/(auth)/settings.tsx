import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Settings() {
  return (
    <View>
      <Text>Settings</Text>
      <Link href="/">(auth)/index</Link>
    </View>
  );
}
