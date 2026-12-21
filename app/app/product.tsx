import { useState } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft, SearchX, Truck } from "lucide-react-native";
import {
  Button,
  Circle,
  Empty,
  HeartButton,
  Page,
  Qty,
  Rule,
  T,
  back,
  between,
  c,
  row,
  useFit,
} from "../src/ui";
import { byId, money } from "../src/catalog";
import { useShop } from "../src/store";
import { Rating } from "../src/shop";
import { photos } from "../src/images";
import { max } from "../src/state";
export default function ProductPage() {
  const { id } = useLocalSearchParams<{ id: string }>(),
    p = byId(id);
  const { s, act } = useShop(),
    [n, set] = useState(1);
  const { w, height, p: pad } = useFit();
  if (!p)
    return (
      <Page>
        <Empty
          icon={SearchX}
          title="Piece not found"
          subtitle="This item is no longer available."
          button="Back to shop"
          action={back}
        />
      </Page>
    );
  const avail = max - (s.bag[p.id] || 0),
    qty = Math.min(avail, n);
  function add() {
    if (avail) {
      act({ type: "add", id: id, n: qty });
    }
    router.navigate("/bag");
  }
  return (
    <Page
      padded={false}
      bottom={
        <Button
          text={
            avail
              ? "Add to bag   ·   " + money(p.cents * qty)
              : "View bag · 9 item limit"
          }
          action={add}
        />
      }
    >
      <View style={{ height: Math.min(w, height * 0.49) }}>
        <Image
          source={photos[p.id]}
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: c.sand,
            borderBottomLeftRadius: 31,
            borderBottomRightRadius: 31,
          }}
        />
        <View
          style={{
            ...between,
            position: "absolute",
            left: pad,
            right: pad,
            top: 14,
          }}
        >
          <Circle white icon={ArrowLeft} action={back} label="Back" />
          <HeartButton product={p} large />
        </View>
      </View>
      <View style={{ paddingHorizontal: pad, paddingTop: 20, gap: 14 }}>
        <View style={between}>
          <T color={c.muted} size={14}>
            {p.room}
          </T>
          <Rating product={p} full />
        </View>
        <T b size={29} accessibilityRole="header">
          {p.name}
        </T>
        <View style={{ ...between, flexWrap: "wrap", gap: 12 }}>
          <T b color={c.green} size={25}>
            {money(p.cents)}
          </T>
          {avail > 0 && <Qty n={qty} limit={avail} set={set} name={p.name} />}
        </View>
        <T color={c.muted} size={16} style={{ lineHeight: 24 }}>
          {p.description}
        </T>
        <Rule />
        <View style={{ ...between, gap: 14 }}>
          <T b>Finish</T>
          <T style={{ flexShrink: 1, textAlign: "right" }}>{p.finish}</T>
        </View>
        <View style={{ ...between, gap: 14 }}>
          <T b>Size</T>
          <T style={{ flexShrink: 1, textAlign: "right" }}>{p.dimensions}</T>
        </View>
        <Rule />
        <View style={{ ...row, gap: 10 }}>
          <Truck color={c.green} size={20} />
          <T color={c.muted} style={{ flex: 1 }}>
            Free delivery from $500 · 30-day returns
          </T>
        </View>
      </View>
    </Page>
  );
}
