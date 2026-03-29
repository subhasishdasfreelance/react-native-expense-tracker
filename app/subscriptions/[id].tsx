import { Link, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Id() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex-1 justify-center items-center">
      <Text className="">{id}</Text>
      <Link href="/">Go Back</Link>
    </View>
  );
}
