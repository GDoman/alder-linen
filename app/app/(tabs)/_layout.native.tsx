import { Platform } from "react-native";
import { NativeTabs } from "expo-router/native-tabs";
import { c } from "../../src/ui";
import { totals } from "../../src/state";
import { useShop } from "../../src/store";
export default function ShopTabs() {
  const { s, quiet } = useShop(),
    count = totals(s.bag).count;
  return (
    <NativeTabs
      tintColor={c.green}
      badgeBackgroundColor={c.green}
      indicatorColor={c.wash}
      labelVisibilityMode="labeled"
      minimizeBehavior={quiet ? "never" : "onScrollDown"}
    >
      <NativeTabs.Trigger
        disableAutomaticContentInsets={Platform.OS === "ios"}
        name="index"
      >
        <NativeTabs.Trigger.Icon
          sf={{ default: "house", selected: "house.fill" }}
          md="home"
        />
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger
        disableAutomaticContentInsets={Platform.OS === "ios"}
        name="browse"
      >
        <NativeTabs.Trigger.Icon
          sf={{ default: "square.grid.2x2", selected: "square.grid.2x2.fill" }}
          md="grid_view"
        />
        <NativeTabs.Trigger.Label>Browse</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger
        disableAutomaticContentInsets={Platform.OS === "ios"}
        name="saved"
      >
        <NativeTabs.Trigger.Icon
          sf={{ default: "heart", selected: "heart.fill" }}
          md="favorite"
        />
        <NativeTabs.Trigger.Label>Saved</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger
        disableAutomaticContentInsets={Platform.OS === "ios"}
        name="bag"
      >
        <NativeTabs.Trigger.Icon
          sf={{ default: "bag", selected: "bag.fill" }}
          md="shopping_bag"
        />
        <NativeTabs.Trigger.Label>Bag</NativeTabs.Trigger.Label>
        {count > 0 ? (
          <NativeTabs.Trigger.Badge>{String(count)}</NativeTabs.Trigger.Badge>
        ) : null}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger
        disableAutomaticContentInsets={Platform.OS === "ios"}
        name="profile"
      >
        <NativeTabs.Trigger.Icon
          sf={{ default: "person", selected: "person.fill" }}
          md="person"
        />
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
