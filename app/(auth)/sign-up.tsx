import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function SignIin() {
  return (
    <View className="">
      <Text className="">Sign Up</Text>
      <Link href="/(auth)/sign-in">Login</Link>
    </View>
  );
}
