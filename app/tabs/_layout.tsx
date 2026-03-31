import { tabs } from "@/shared/constants/data";
import { colors, components } from "@/shared/constants/theme";
import { cn } from "@/shared/util/cn";
import { Tabs } from "expo-router";
import { styled } from "nativewind";
import { OpaqueColorValue, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

type TabIconProps = {
  focused: boolean;
  Icon: ({
    color,
  }: {
    color?: string | OpaqueColorValue | undefined;
  }) => React.JSX.Element;
};
const TabIcon = ({ focused, Icon }: TabIconProps) => {
  return (
    <View className={cn("tabs-pill", focused && "tabs-active")}>
      {/* <Image source={icon} className="tabs-glyph" /> */}
      <Icon color={focused ? "black" : "white"} />
    </View>
  );
};

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const tabBar = components.tabBar;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: Math.max(insets.bottom, tabBar.horizontalInset),
          height: tabBar.height,
          marginHorizontal: tabBar.horizontalInset,
          borderRadius: tabBar.radius,
          backgroundColor: colors.primary,
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarItemStyle: {
          paddingVertical: tabBar.height / 2 - tabBar.iconFrame / 1.6,
        },
        tabBarIconStyle: {
          width: tabBar.iconFrame,
          height: tabBar.iconFrame,
          alignItems: "center",
        },
      }}
    >
      {tabs.map(({ name, title, href, Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            href,
            title,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} Icon={Icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
