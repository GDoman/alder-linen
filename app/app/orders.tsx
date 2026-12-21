import { useState } from "react";
import { router } from "expo-router";
import { View } from "react-native";
import { Image } from "expo-image";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react-native";
import { photos } from "../src/images";
import { byId, money } from "../src/catalog";
import { Order, max, totals } from "../src/state";
import { useShop } from "../src/store";
import { Bill, Lines } from "../src/order-ui";
import {
  Button,
  Header,
  Hit,
  LinkText,
  Page,
  Rule,
  Sheet,
  T,
  between,
  c,
  row,
} from "../src/ui";
function Entry({ o }: { o: Order }) {
  const { s, act, show } = useShop();
  const [expanded, set] = useState(false),
    [confirm, ask] = useState(false);
  const { count, total } = totals(o.lines, o.method);
  function repeat() {
    const excess = Object.entries(o.lines).some(
      ([id, n]) => (s.bag[id] || 0) + n > max,
    );
    act({ type: "buy", number: o.number });
    if (excess) show("Bag limited to 9 per piece. Check quantities.");
    router.push("/checkout");
  }
  return (
    <View>
      <View style={{ paddingVertical: 22, gap: 12 }}>
        <View style={{ ...between, flexWrap: "wrap" }}>
          <T b size={19}>
            Order #{o.number}
          </T>
          <T b size={14} color={o.status === "Cancelled" ? c.rust : c.green}>
            {o.status}
          </T>
        </View>
        <T color={c.muted} size={14}>
          {o.placed} · {count} {count === 1 ? "piece" : "pieces"} ·{" "}
          {money(total)}
        </T>
        <Hit
          label={(expanded ? "Hide" : "Show") + " order " + o.number}
          onPress={() => set(!expanded)}
        >
          <View style={{ ...row, gap: 10 }}>
            {Object.keys(o.lines)
              .slice(0, 2)
              .map((id) => (
                <Image
                  key={id}
                  source={photos[id]}
                  style={{ width: 63, height: 63, borderRadius: 12 }}
                />
              ))}
            <T style={{ flex: 1 }} size={14} numberOfLines={3}>
              {Object.keys(o.lines)
                .map((id) => byId(id)?.name)
                .join(", ")}
            </T>
            {expanded ? (
              <ChevronUp color={c.ink} size={20} />
            ) : (
              <ChevronDown color={c.ink} size={20} />
            )}
          </View>
        </Hit>
        {expanded && (
          <View>
            <Lines bag={o.lines} />
            <Bill bag={o.lines} method={o.method} />
            <T color={c.muted}>{o.method}</T>
            {o.status === "Confirmed" && (
              <LinkText
                title="Cancel order"
                color={c.rust}
                action={() => ask(true)}
              />
            )}
          </View>
        )}
        <Button
          text="Buy again"
          action={repeat}
          icon={<ArrowRight color={c.white} size={18} />}
        />
      </View>
      <Rule />
      <Sheet
        title={"Cancel #" + o.number + "?"}
        open={confirm}
        close={() => ask(false)}
      >
        <T style={{ marginBottom: 20 }}>
          The order will stay in your history as cancelled.
        </T>
        <Button
          text="Confirm cancellation"
          action={() => {
            act({ type: "cancel", number: o.number });
            ask(false);
          }}
        />
        <LinkText title="Keep order" action={() => ask(false)} />
      </Sheet>
    </View>
  );
}
export default function Orders() {
  const { s } = useShop();
  return (
    <Page header={<Header title="My orders" goBack />}>
      {totals(s.bag).count > 0 && (
        <T color={c.muted}>Buying again adds to your current bag.</T>
      )}
      {s.orders.map((o) => (
        <Entry o={o} key={o.number} />
      ))}
    </Page>
  );
}
