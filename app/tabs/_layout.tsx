import { tabs } from "@/constants/data";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "blue",
        headerShown: false,
        tabBarShowLabel: false,
      }}
    >
      {tabs.map(({ name, title, tabBarIcon, href }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            href,
            title,
            tabBarIcon,
          }}
        />
      ))}
    </Tabs>
  );
}
