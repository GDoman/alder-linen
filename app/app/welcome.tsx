import { View, ScrollView } from "react-native";
import { Image } from "expo-image";
import { Svg, Path } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useShop } from "../src/store";
import { hero } from "../src/images";
import { Button, LinkText, T, Logo, c, shell, useFit } from "../src/ui";
function Apple() {
  return (
    <Svg width={21} height={23} viewBox="0 0 24 24">
      <Path
        fill="white"
        d="M17 0c.3 2-1.6 5-4.6 5 0-2 2-4.8 4.6-5M20.9 8c-3.1-4-7.5-1.3-8.9-1.3S6.2 4 3.6 8.6C.4 14 6 24 8.7 24c1.7 0 1.8-1 3.8-1s2.5 1 4 1c1.9 0 4.5-4.1 5.2-6.5-5.3-2.1-4.7-7.1-.8-9.5"
      />
    </Svg>
  );
}
function Google() {
  return (
    <Svg width={21} height={21} viewBox="0 0 24 24">
      <Path
        fill="#4285F4"
        d="M23 12q0-1-.3-2H12v4.4h6a6 6 0 0 1-2.4 3.4l3.6 2.8Q23 17.6 23 12"
      />
      <Path
        fill="#34A853"
        d="M19.2 20.6 15.6 17.8Q9 21 5.6 14.2L2 17Q7 27 19.2 20.6"
      />
      <Path fill="#FBBC04" d="M5.6 14.2a8 8 0 0 1 0-4.4L2 7q-2.7 5 0 10Z" />
      <Path fill="#EA4335" d="M2 7Q8-4 20 4l-3.3 3.2Q10 2 5.6 9.8Z" />
    </Svg>
  );
}
export default function Welcome() {
  const { act } = useShop();
  const { p, height, w } = useFit();
  const safe = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ backgroundColor: c.paper }}
      contentContainerStyle={{
        ...shell,
        flexGrow: 1,
        paddingBottom: safe.bottom + 12,
      }}
    >
      <Image
        source={hero}
        contentPosition="right center"
        style={{
          height: Math.min(height * 0.36, w * 0.86),
          width: "100%",
          borderBottomLeftRadius: 36,
          borderBottomRightRadius: 36,
        }}
      />
      <View
        style={{
          flexGrow: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: p,
          paddingTop: 22,
          paddingBottom: 24,
          gap: 12,
        }}
      >
        <Logo size={23} />
        <T
          b
          size={w < 360 ? 29 : 34}
          accessibilityRole="header"
          style={{ textAlign: "center" }}
        >
          Make room for you.
        </T>
        <T
          color={c.muted}
          size={16}
          style={{ textAlign: "center", maxWidth: 305, lineHeight: 23 }}
        >
          Find furniture to live with, from the first morning coffee to the last
          page at night.
        </T>
      </View>
      <View style={{ paddingHorizontal: p + 4, gap: 10 }}>
        <Button
          text="Continue with Google (demo)"
          icon={<Google />}
          action={() => act({ type: "login", identity: "Google" })}
          variant="outline"
        />
        <Button
          text="Continue with Apple (demo)"
          icon={<Apple />}
          action={() => act({ type: "login", identity: "Apple" })}
          variant="black"
        />
        <LinkText
          title="Continue as guest"
          action={() => act({ type: "login", identity: "Guest" })}
        />
        <T style={{ textAlign: "center" }} size={12} color={c.muted}>
          Demo sign-in only. No real accounts or charges.
        </T>
      </View>
    </ScrollView>
  );
}
