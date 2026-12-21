import { useRef, useState } from "react";
import { router } from "expo-router";
import { View } from "react-native";
import { CheckCircle2, Circle, ShoppingBag } from "lucide-react-native";
import { useShop } from "../src/store";
import { feeds, Method, totals } from "../src/state";
import { money } from "../src/catalog";
import { Button, Empty, Header, Hit, Page, T, c, row } from "../src/ui";
import { Bill, Lines } from "../src/order-ui";
export default function Checkout() {
  const { s, act } = useShop();
  const [method, set] = useState<Method>("Home delivery"),
    guard = useRef(false);
  const bill = totals(s.bag, method);
  function place() {
    if (guard.current || !bill.count) return;
    guard.current = true;
    act({
      type: "place",
      method,
      placed: new Date().toISOString().slice(0, 10),
    });
    router.replace("/success");
  }
  return (
    <Page
      header={<Header title="Checkout" goBack />}
      bottom={
        bill.count > 0 ? (
          <Button
            text={"Place order   ·   " + money(bill.total)}
            action={place}
          />
        ) : null
      }
    >
      {bill.count ? (
        <>
          <T b size={19} style={{ marginVertical: 14 }}>
            Delivery
          </T>
          {feeds.map((name, i) => {
            const Icon = name === method ? CheckCircle2 : Circle;
            return (
              <Hit
                key={name}
                label={name}
                selected={name === method}
                onPress={() => set(name)}
              >
                <View
                  style={{
                    ...row,
                    gap: 12,
                    padding: 15,
                    borderRadius: 17,
                    marginBottom: 9,
                    borderColor: name === method ? c.green : c.line,
                    borderWidth: 1,
                    backgroundColor: name === method ? c.wash : "transparent",
                  }}
                >
                  <Icon color={name === method ? c.green : c.muted} size={22} />
                  <View style={{ flex: 1, gap: 3 }}>
                    <T b>{name}</T>
                    <T size={14} color={c.muted}>
                      {i
                        ? "Alder & Linen Studio · Next day"
                        : "18 Sample Lane · 3–5 days"}
                    </T>
                  </View>
                  <T b>{i || bill.subtotal >= 50000 ? "Free" : "$29"}</T>
                </View>
              </Hit>
            );
          })}
          <T b size={19} style={{ marginVertical: 12 }}>
            Payment
          </T>
          <T color={c.muted}>Demo card •••• 4242 · No charge or shipment.</T>
          <T b size={19} style={{ marginTop: 24 }}>
            Your pieces
          </T>
          <Lines bag={s.bag} />
          <Bill bag={s.bag} method={method} />
        </>
      ) : (
        <Empty
          icon={ShoppingBag}
          title="Your bag is empty"
          subtitle="Choose a piece before checking out."
          button="Shop furniture"
          action={() => router.replace("/browse")}
        />
      )}
    </Page>
  );
}
