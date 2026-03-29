import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function SignIin() {
  return (
    <View className="">
      <Text className="">Sign in</Text>
      <Link href="/(auth)/sign-up">Create account</Link>
    </View>
  );
}
