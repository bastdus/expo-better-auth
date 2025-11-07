import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function AuthIndex() {
  return (
    <View>
      <Text>AuthIndex</Text>
      <Link href="/settings">Settings</Link>
    </View>
  );
}
