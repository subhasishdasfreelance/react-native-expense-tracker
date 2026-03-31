import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-3xl font-bold text-blue-500">Hello world</Text>
      <Link href="/onboarding">
        <Text className="underline underline-offset-2 text-blue-500 text-2xl">
          Go to Onboarding
        </Text>
      </Link>
      <Link href="/tabs/home">
        <Text className="underline underline-offset-2 text-blue-500 text-2xl">
          Go to tabs
        </Text>
      </Link>
      <Link href="/(auth)/sign-up">
        <Text className="underline underline-offset-2 text-blue-500 text-2xl">
          Go to signup
        </Text>
      </Link>
      <Link href="/(auth)/sign-in">
        <Text className="underline underline-offset-2 text-blue-500 text-2xl">
          Go to sign in
        </Text>
      </Link>
      <Link href="/subscriptions/spotify">
        <Text className="underline underline-offset-2 text-blue-500 text-2xl">
          Spotify subscription
        </Text>
      </Link>
      <Link
        href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
      >
        <Text className="underline underline-offset-2 text-blue-500 text-2xl">
          Claude max subscription
        </Text>
      </Link>
    </View>
  );
}
