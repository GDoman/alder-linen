import { ShoppingBag } from "lucide-react-native";
import { router } from "expo-router";
import { Bill, Lines } from "../../src/order-ui";
import { useShop } from "../../src/store";
import { totals } from "../../src/state";
import { money } from "../../src/catalog";
import { Button, Empty, Header, Page, T, c } from "../../src/ui";
export default function Bag() {
  const { s } = useShop(),
    bill = totals(s.bag);
  return (
    <Page
      tab
      header={<Header title="My bag" />}
      bottom={
        bill.count > 0 ? (
          <Button
            action={() => router.push("/checkout")}
            text={"Checkout   ·   " + money(bill.total)}
          />
        ) : null
      }
    >
      {bill.count ? (
        <>
          <Lines bag={s.bag} edit />
          <Bill bag={s.bag} />
          <T size={14} color={c.muted}>
            Free home delivery from $500. Studio pickup is always free.
          </T>
        </>
      ) : (
        <Empty
          icon={ShoppingBag}
          title="Your bag is empty"
          subtitle="Find the right piece for your space."
          button="Shop furniture"
          action={() => router.navigate("/browse")}
        />
      )}
    </Page>
  );
}
