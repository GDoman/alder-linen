import { Stack, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { View, ActivityIndicator } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider, useShop } from "../src/store";
import { T, c, center } from "../src/ui";
export default function App() {
  return (
    <SafeAreaProvider>
      <Provider>
        <Shell />
      </Provider>
    </SafeAreaProvider>
  );
}
function Shell() {
  const route = usePathname();
  const { s, ready, quiet, notice, error } = useShop();
  const [loaded, fontError] = useFonts({
    Book: require("@expo-google-fonts/dm-sans/400Regular/DMSans_400Regular.ttf"),
    Bold: require("@expo-google-fonts/dm-sans/700Bold/DMSans_700Bold.ttf"),
    Extra: require("@expo-google-fonts/dm-sans/800ExtraBold/DMSans_800ExtraBold.ttf"),
  });
  if (!ready || (!loaded && !fontError))
    return (
      <View style={{ ...center, flex: 1, backgroundColor: c.paper }}>
        <ActivityIndicator color={c.green} />
      </View>
    );
  return (
    <View style={{ flex: 1, backgroundColor: c.paper }}>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: quiet ? "none" : "default",
          contentStyle: { backgroundColor: c.paper },
        }}
      >
        <Stack.Protected guard={!!s.identity}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="catalog" />
          <Stack.Screen name="product" />
          <Stack.Screen name="checkout" />
          <Stack.Screen name="orders" />
          <Stack.Screen name="success" options={{ gestureEnabled: false }} />
        </Stack.Protected>
        <Stack.Protected guard={!s.identity}>
          <Stack.Screen name="welcome" />
        </Stack.Protected>
      </Stack>
      {notice || error ? (
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            bottom: route === "/bag" ? 174 : 106,
            alignSelf: "center",
            maxWidth: "86%",
            backgroundColor: c.green,
            paddingVertical: 13,
            paddingHorizontal: 20,
            borderRadius: 24,
          }}
        >
          <T accessibilityLiveRegion="polite" color={c.white} size={14} b>
            {notice || "Storage unavailable. Changes last this session."}
          </T>
        </View>
      ) : null}
    </View>
  );
}
