import { Entypo, FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { Href } from "expo-router";
import { OpaqueColorValue } from "react-native";

export const tabs: {
  name: string;
  title: string;
  Icon: ({
    color,
  }: {
    color?: string | OpaqueColorValue | undefined;
  }) => React.JSX.Element;
  href?: Href | null;
}[] = [
  {
    name: "home",
    title: "Home",
    Icon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
  },
  {
    name: "settings",
    title: "Settings",
    Icon: ({ color }) => <FontAwesome size={28} name="cog" color={color} />,
  },
  {
    name: "insights",
    title: "Insights",
    Icon: ({ color }) => (
      <MaterialIcons name="insights" size={24} color={color} />
    ),
  },
  {
    name: "subscriptions",
    title: "Subscription",
    Icon: ({ color }) => <Entypo name="thumbs-up" size={24} color={color} />,
  },
  {
    name: "onboardingRoute",
    title: "Onboarding",
    href: null, // hidden from tab bar
    Icon: ({ color }) => <Entypo name="thumbs-up" size={24} color={color} />,
  },
];
