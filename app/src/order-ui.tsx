import { View } from "react-native";
import { Image } from "expo-image";
import { Trash2 } from "lucide-react-native";
import { byId, money } from "./catalog";
import { photos } from "./images";
import { Bag, Method, totals } from "./state";
import { openProduct } from "./shop";
import { useShop } from "./store";
import { Circle, Hit, Qty, Rule, T, between, c, row, useFit } from "./ui";
export function Lines({ bag, edit = false }: { bag: Bag; edit?: boolean }) {
  const { act } = useShop();
  const { tiny, fontScale } = useFit();
  const width = tiny || fontScale > 1.3 ? 72 : 94;
  return (
    <View>
      {Object.entries(bag).map(([id, n]) => {
        const p = byId(id)!;
        return (
          <View key={id}>
            <View
              style={{
                ...row,
                gap: 14,
                paddingVertical: 16,
                alignItems: "flex-start",
              }}
            >
              <Hit label={"View " + p.name} onPress={() => openProduct(id)}>
                <Image
                  source={photos[id]}
                  style={{
                    width,
                    height: width * (edit ? 1.18 : 1),
                    borderRadius: 15,
                  }}
                />
              </Hit>
              <View style={{ flex: 1, gap: 7 }}>
                <T b size={17}>
                  {p.name}
                </T>
                <T color={c.muted} size={14}>
                  {p.finish}
                </T>
                <View style={{ ...between, gap: 5, flexWrap: "wrap" }}>
                  <T b color={c.green} size={16}>
                    {money(p.cents * n)}
                  </T>
                  {!edit && <T color={c.muted}>Qty {n}</T>}
                </View>
                {edit && (
                  <View style={between}>
                    <Qty
                      name={p.name}
                      n={n}
                      set={(v) => act({ type: "qty", id, n: v })}
                    />
                    <Circle
                      icon={Trash2}
                      size={19}
                      action={() => act({ type: "qty", id, n: 0 })}
                      label={"Remove " + p.name}
                    />
                  </View>
                )}
              </View>
            </View>
            <Rule />
          </View>
        );
      })}
    </View>
  );
}
export function Bill({ bag, method }: { bag: Bag; method?: Method }) {
  const { subtotal, shipping, total, count } = totals(bag, method);
  return (
    <View style={{ gap: 12, paddingVertical: 20 }}>
      <View style={between}>
        <T color={c.muted}>Subtotal ({count})</T>
        <T>{money(subtotal)}</T>
      </View>
      <View style={between}>
        <T color={c.muted}>
          {method === "Studio pickup" ? "Pickup" : "Delivery"}
        </T>
        <T>{shipping ? money(shipping) : "Free"}</T>
      </View>
      <View style={between}>
        <T b size={19}>
          Total
        </T>
        <T b size={19}>
          {money(total)}
        </T>
      </View>
    </View>
  );
}
