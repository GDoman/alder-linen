import { useState } from "react";
import {
  Keyboard,
  ScrollView,
  TextInput,
  View,
  StyleSheet,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  ArrowRight,
  ChevronRight,
  Heart,
  LayoutGrid,
  Menu,
  Package,
  Plus,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  Star,
  Truck,
  X,
} from "lucide-react-native";
import {
  BagIcon,
  Button,
  Circle,
  Empty,
  Header,
  HeartButton,
  Hit,
  Item,
  LinkText,
  Page,
  Sheet,
  T,
  between,
  c,
  center,
  row,
  useFit,
} from "./ui";
import {
  Filters,
  Product,
  Room,
  browse,
  defaults,
  money,
  products,
  rooms,
  sorts,
} from "./catalog";
import { max } from "./state";
import { useShop } from "./store";
import { hero, photos } from "./images";

export function openRoom(room: Room) {
  router.push({ pathname: "/catalog", params: { room } });
}
export function openProduct(id: string) {
  router.push({ pathname: "/product", params: { id } });
}
export function Rating({
  product: p,
  full = false,
}: {
  product: Product;
  full?: boolean;
}) {
  return (
    <View style={{ ...row, gap: 4 }}>
      <Star
        color="#B57623"
        fill="#B57623"
        size={full ? 17 : 13}
        strokeWidth={1}
      />
      <T b size={full ? 15 : 13}>
        {p.rating}
      </T>
      {full && (
        <T size={14} color={c.muted}>
          ({p.reviews} reviews)
        </T>
      )}
    </View>
  );
}
function Card({ product: p }: { product: Product }) {
  const { s, act, show } = useShop();
  const { tiny, fontScale } = useFit();
  const full = (s.bag[p.id] || 0) >= max;
  function add() {
    if (full) return;
    act({ type: "add", id: p.id, n: 1 });
    show(p.name + " added to bag");
  }
  return (
    <View style={{ width: fontScale > 1.45 ? "100%" : "48%" }}>
      <Hit label={"View " + p.name} onPress={() => openProduct(p.id)}>
        <Image
          transition={0}
          source={photos[p.id]}
          style={{
            width: "100%",
            aspectRatio: 1,
            borderRadius: 18,
            backgroundColor: c.sand,
          }}
        />
        <T b size={tiny ? 14 : 16} style={{ marginTop: 10 }}>
          {p.name}
        </T>
      </Hit>
      <View style={{ position: "absolute", right: 3, top: 3 }}>
        <HeartButton product={p} />
      </View>
      <View style={{ ...between, marginTop: -3, gap: 2 }}>
        <View style={{ ...row, gap: 8, flexWrap: "wrap", flex: 1 }}>
          <T b size={tiny ? 15 : 17} color={c.green}>
            {money(p.cents)}
          </T>
          <Rating product={p} />
        </View>
        <Hit
          label={full ? "Bag limit reached for " + p.name : "Add " + p.name}
          onPress={add}
          disabled={full}
          style={{ marginRight: -6 }}
        >
          <View style={{ ...center, width: 44, height: 44 }}>
            <View
              style={{
                ...center,
                width: 32,
                height: 32,
                borderRadius: 18,
                backgroundColor: c.green,
              }}
            >
              <Plus color="white" size={19} />
            </View>
          </View>
        </Hit>
      </View>
    </View>
  );
}
export function Grid({ items }: { items: Product[] }) {
  return (
    <View
      style={{
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: 17,
      }}
    >
      {items.map((p) => (
        <Card key={p.id} product={p} />
      ))}
    </View>
  );
}
export function Chip({
  title,
  selected,
  action,
}: {
  title: string;
  selected: boolean;
  action: () => void;
}) {
  return (
    <Hit label={title} selected={selected} onPress={action}>
      <View style={{ ...center, minHeight: 44 }}>
        <View
          style={{
            borderRadius: 24,
            borderColor: selected ? c.green : c.line,
            backgroundColor: selected ? c.green : c.paper,
            borderWidth: 1,
            paddingHorizontal: 13,
            paddingVertical: 9,
          }}
        >
          <T b size={14} color={selected ? c.white : c.ink}>
            {title}
          </T>
        </View>
      </View>
    </Hit>
  );
}
function SearchField({
  f,
  set,
  filter,
}: {
  f: Filters;
  set: (f: Filters) => void;
  filter: () => void;
}) {
  return (
    <View style={{ ...row, gap: 10, marginVertical: 6 }}>
      <View
        style={{
          ...row,
          gap: 10,
          paddingLeft: 14,
          flex: 1,
          backgroundColor: c.sand,
          borderRadius: 16,
          minHeight: 50,
        }}
      >
        <Search color={c.muted} size={21} strokeWidth={1.7} />
        <TextInput
          value={f.query}
          onChangeText={(query) => set({ ...f, query })}
          placeholder="Search furniture"
          accessibilityLabel="Search furniture"
          returnKeyType="search"
          autoCapitalize="none"
          placeholderTextColor={c.muted}
          autoCorrect={false}
          style={{
            fontFamily: "Book",
            fontSize: 15,
            minWidth: 0,
            flex: 1,
            color: c.ink,
            minHeight: 48,
            paddingRight: 6,
          }}
        />
        {!!f.query && (
          <Circle
            icon={X}
            size={18}
            label="Clear search"
            action={() => set({ ...f, query: "" })}
          />
        )}
      </View>
      <Hit
        label="Filters"
        onPress={() => {
          Keyboard.dismiss();
          filter();
        }}
      >
        <View
          style={{
            ...center,
            width: 50,
            height: 50,
            backgroundColor: c.green,
            borderRadius: 16,
          }}
        >
          <SlidersHorizontal size={22} strokeWidth={1.8} color="white" />
          {(!!f.budget || f.sort !== "Featured") && (
            <View
              style={{
                position: "absolute",
                top: 6,
                right: 7,
                width: 8,
                height: 8,
                backgroundColor: "#F7CD8B",
                borderRadius: 4,
              }}
            />
          )}
        </View>
      </Hit>
    </View>
  );
}
function Hero() {
  const { w, tiny, fontScale } = useFit();
  return (
    <View
      style={{
        justifyContent: "center",
        marginTop: 14,
        backgroundColor: "#46543B",
        borderRadius: 22,
        overflow: "hidden",
        minHeight: (w - (tiny ? 32 : 42)) * 0.5,
        paddingHorizontal: tiny ? 16 : 21,
        paddingVertical: 17,
      }}
    >
      <Image source={hero} contentFit="cover" style={StyleSheet.absoluteFill} />
      <LinearGradient
        colors={["#111D10B5", "#20301B70", "#15161000"]}
        locations={[0, 0.45, 0.72]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
      />
      <T
        b
        accessibilityRole="header"
        color="white"
        size={tiny ? 22 : w < 425 ? 26 : 31}
        style={{
          lineHeight: tiny ? 25 : w < 425 ? 29 : 35,
          maxWidth: fontScale > 1.3 ? "100%" : "65%",
        }}
      >
        A softer{"\n"}place to land.
      </T>
      <Hit
        style={{ alignSelf: "flex-start", marginTop: tiny ? 10 : 15 }}
        hit={4}
        label="Shop now"
        onPress={() => openRoom("Living Room")}
      >
        <View
          style={{
            ...row,
            gap: 11,
            paddingHorizontal: 16,
            paddingVertical: 10,
            backgroundColor: c.white,
            borderRadius: 25,
          }}
        >
          <T b size={14}>
            Shop now
          </T>
          <ArrowRight size={17} color={c.ink} />
        </View>
      </Hit>
    </View>
  );
}
export function Shop({
  home = false,
  room = "All",
  tab = false,
}: {
  home?: boolean;
  room?: Room;
  tab?: boolean;
}) {
  const [f, set] = useState<Filters>({ ...defaults, room }),
    [draft, change] = useState<Filters>(f),
    [panel, open] = useState<"menu" | "filters" | null>(null);
  const full =
    home && f.room === "All" && f.sort === "Featured" && !f.budget && !f.query;
  const clear = () => set(defaults);
  const hits = browse(f);
  const { p } = useFit();
  const close = () => open(null);
  const next = (fn: () => void) => {
    close();
    fn();
  };
  const title = tab ? "Browse" : f.room === "All" ? "All furniture" : f.room;
  return (
    <Page
      tab={tab}
      header={
        <Header
          title={home ? undefined : title}
          left={
            home ? (
              <Circle icon={Menu} label="Menu" action={() => open("menu")} />
            ) : undefined
          }
          right={<BagIcon />}
          goBack={!tab}
        />
      }
    >
      <SearchField
        f={f}
        set={set}
        filter={() => {
          change(f);
          open("filters");
        }}
      />
      <View style={{ marginHorizontal: -p, marginTop: 6 }}>
        <ScrollView
          style={{ flexGrow: 0 }}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingHorizontal: p, gap: 8 }}
        >
          {rooms.map((r) => (
            <Chip
              key={r}
              title={r}
              selected={f.room === r}
              action={() =>
                home && full ? openRoom(r) : set({ ...f, room: r })
              }
            />
          ))}
        </ScrollView>
      </View>
      {full ? (
        <>
          <Hero />
          <View
            style={{
              ...between,
              marginTop: 15,
              marginBottom: 8,
              flexWrap: "wrap",
            }}
          >
            <T b accessibilityRole="header" size={23}>
              Popular Picks
            </T>
            <LinkText title="View all" action={() => openRoom("All")} />
          </View>
          <Grid items={products.slice(0, 6)} />
          <View
            style={{
              marginTop: 30,
              paddingVertical: 22,
              borderTopWidth: 1,
              borderColor: c.line,
              ...row,
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <View style={{ flex: 1, gap: 6 }}>
              <Truck color={c.green} />
              <T b>Free delivery</T>
              <T size={13} color={c.muted}>
                On orders of $500 or more
              </T>
            </View>
            <View style={{ flex: 1, gap: 6 }}>
              <RotateCcw color={c.green} />
              <T b>Easy returns</T>
              <T size={13} color={c.muted}>
                Within 30 days of delivery
              </T>
            </View>
          </View>
        </>
      ) : (
        <>
          <View
            style={{
              ...between,
              minHeight: 57,
              flexWrap: "wrap",
              alignContent: "center",
            }}
          >
            <T color={c.muted} size={15}>
              {hits.length} {hits.length === 1 ? "piece" : "pieces"}
            </T>
            {f.query ||
            f.budget ||
            f.sort !== "Featured" ||
            f.room !== "All" ? (
              <LinkText title="Clear all" action={clear} />
            ) : null}
          </View>
          {hits.length ? (
            <Grid items={hits} />
          ) : (
            <Empty
              icon={SearchX}
              title="No pieces found"
              subtitle="Try a different room, material or price."
              button="Reset filters"
              action={clear}
            />
          )}
        </>
      )}
      <Sheet title="Filters" open={panel === "filters"} close={close}>
        <T b size={17}>
          Budget
        </T>
        <View style={{ ...row, flexWrap: "wrap", gap: 6, marginVertical: 10 }}>
          {[0, 25000, 50000, 100000].map((n) => (
            <Chip
              key={n}
              title={n ? "Up to " + money(n) : "Any price"}
              selected={draft.budget === n}
              action={() => change({ ...draft, budget: n })}
            />
          ))}
        </View>
        <T b size={17} style={{ marginTop: 10 }}>
          Sort by
        </T>
        <View style={{ ...row, flexWrap: "wrap", gap: 6, marginVertical: 10 }}>
          {sorts.map((sort) => (
            <Chip
              key={sort}
              title={sort}
              selected={draft.sort === sort}
              action={() => change({ ...draft, sort })}
            />
          ))}
        </View>
        <LinkText
          title="Reset"
          action={() => change({ ...draft, sort: "Featured", budget: 0 })}
        />
        <Button
          text={"Show results (" + browse(draft).length + ")"}
          action={() => next(() => set(draft))}
        />
      </Sheet>
      <Sheet
        title="Explore Alder & Linen"
        open={panel === "menu"}
        close={close}
      >
        <Item
          label="All furniture"
          icon={LayoutGrid}
          action={() => next(() => openRoom("All"))}
          end={<ChevronRight size={19} />}
        />
        <Item
          label="Saved pieces"
          icon={Heart}
          action={() => next(() => router.navigate("/saved"))}
          end={<ChevronRight size={19} />}
        />
        <Item
          label="My orders"
          icon={Package}
          action={() => next(() => router.push("/orders"))}
          end={<ChevronRight size={19} />}
        />
      </Sheet>
    </Page>
  );
}
