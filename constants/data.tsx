import { Entypo, FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { Href } from "expo-router";
import { OpaqueColorValue } from "react-native";

export const tabs: {
  name: string;
  title: string;
  tabBarIcon: ({
    color,
  }: {
    color: string | OpaqueColorValue | undefined;
  }) => React.JSX.Element;
  href?: Href | null;
}[] = [
  {
    name: "home",
    title: "Home",
    tabBarIcon: ({ color }) => (
      <FontAwesome size={28} name="home" color={color} />
    ),
  },
  {
    name: "settings",
    title: "Settings",
    tabBarIcon: ({ color }) => (
      <FontAwesome size={28} name="cog" color={color} />
    ),
  },
  {
    name: "insights",
    title: "Insights",
    tabBarIcon: ({ color }) => (
      <MaterialIcons name="insights" size={24} color={color} />
    ),
  },
  {
    name: "subscriptions",
    title: "Subscription",
    tabBarIcon: ({ color }) => (
      <Entypo name="thumbs-up" size={24} color={color} />
    ),
  },
  {
    name: "onboardingRoute",
    title: "Onboarding",
    href: null, // hidden from tab bar
    tabBarIcon: ({ color }) => (
      <Entypo name="thumbs-up" size={24} color={color} />
    ),
  },
];
