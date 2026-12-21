import { Tabs } from "expo-router";
import {
  House,
  LayoutGrid,
  Heart,
  ShoppingBag,
  UserRound,
} from "lucide-react-native";
import { c } from "../../src/ui";
import { useShop } from "../../src/store";
import { totals } from "../../src/state";
const tabs = [
  ["index", "Home", House],
  ["browse", "Browse", LayoutGrid],
  ["saved", "Saved", Heart],
  ["bag", "Bag", ShoppingBag],
  ["profile", "Profile", UserRound],
] as const;
export default function WebTabs() {
  const { s } = useShop();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.green,
        tabBarInactiveTintColor: "#696B63",
        tabBarStyle: {
          height: 69,
          backgroundColor: c.paper,
          borderTopColor: c.line,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: { fontFamily: "Bold", fontSize: 12 },
        tabBarBadgeStyle: { backgroundColor: c.green, color: c.white },
      }}
    >
      {tabs.map(([name, title, Icon]) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarBadge:
              name === "bag" ? totals(s.bag).count || undefined : undefined,
            tabBarIcon: ({ color, focused }) => (
              <Icon
                size={23}
                strokeWidth={focused ? 2.45 : 1.75}
                color={color}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
