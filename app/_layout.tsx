import "@/global.css";
import { Stack } from "expo-router";
import { styled } from "nativewind";
import { View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function RootLayout() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-4 flex-1">
        <Stack screenOptions={{ headerShown: false, statusBarStyle: "dark" }} />
      </View>
    </SafeAreaView>
  );
}
