import { Heart } from "lucide-react-native";
import { router } from "expo-router";
import { products } from "../../src/catalog";
import { BagIcon, Empty, Header, Page } from "../../src/ui";
import { Grid } from "../../src/shop";
import { useShop } from "../../src/store";
export default function Saved() {
  const { s } = useShop();
  const items = products.filter((p) => s.saved.includes(p.id));
  return (
    <Page tab header={<Header title="Saved" right={<BagIcon />} />}>
      {items.length ? (
        <Grid items={items} />
      ) : (
        <Empty
          icon={Heart}
          title="Nothing saved yet"
          subtitle="Tap a heart to keep a piece here for later."
          button="Browse furniture"
          action={() => router.navigate("/browse")}
        />
      )}
    </Page>
  );
}
