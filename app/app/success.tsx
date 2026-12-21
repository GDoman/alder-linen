import { router, Redirect } from "expo-router";
import { View } from "react-native";
import { Check } from "lucide-react-native";
import { useShop } from "../src/store";
import { Button, LinkText, Page, T, c, center } from "../src/ui";
import { Lines } from "../src/order-ui";
export default function Success() {
  const { s } = useShop(),
    o = s.orders[0];
  if (!o || o.status !== "Confirmed") return <Redirect href="/orders" />;
  return (
    <Page
      bottom={
        <>
          <Button
            text="View my orders"
            action={() => router.dismissTo("/orders")}
          />
          <LinkText
            title="Continue shopping"
            action={() => router.dismissTo("/")}
          />
        </>
      }
    >
      <View style={{ ...center, paddingVertical: 40, gap: 14 }}>
        <View
          style={{
            ...center,
            width: 70,
            height: 70,
            borderRadius: 35,
            backgroundColor: c.wash,
          }}
        >
          <Check size={34} color={c.green} />
        </View>
        <T
          b
          size={28}
          accessibilityRole="header"
          style={{ textAlign: "center" }}
        >
          Order confirmed
        </T>
        <T color={c.muted}>
          #{o.number} · {o.method}
        </T>
        <T color={c.muted} size={14}>
          Demo only. No payment taken.
        </T>
      </View>
      <Lines bag={o.lines} />
    </Page>
  );
}
