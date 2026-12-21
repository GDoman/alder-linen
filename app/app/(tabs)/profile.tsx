import { useState } from "react";
import { router } from "expo-router";
import { View, Platform, Switch } from "react-native";
import {
  ChevronRight,
  Heart,
  LogOut,
  Package,
  RotateCcw,
  Settings,
  Truck,
  UserRound,
} from "lucide-react-native";
import { useShop } from "../../src/store";
import {
  BagIcon,
  Button,
  Header,
  Item,
  LinkText,
  Page,
  Sheet,
  T,
  c,
  center,
  row,
  between,
} from "../../src/ui";
export default function Profile() {
  const { s, act } = useShop();
  const [panel, open] = useState("");
  const close = () => open("");
  const end = <ChevronRight size={19} color={c.muted} />;
  return (
    <Page tab header={<Header title="Profile" right={<BagIcon />} />}>
      <View style={{ ...row, gap: 18, paddingVertical: 26 }}>
        <View
          style={{
            ...center,
            width: 68,
            height: 68,
            borderRadius: 34,
            backgroundColor: c.wash,
          }}
        >
          <UserRound size={32} color={c.green} strokeWidth={1.6} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <T b size={24}>
            {s.identity === "Guest" ? "Guest shopper" : s.identity + " demo"}
          </T>
          <T color={c.muted}>Local demo · shared on this device</T>
        </View>
      </View>
      <Item
        icon={Package}
        label="My orders"
        action={() => router.push("/orders")}
        end={end}
      />
      <Item
        icon={Heart}
        label="Saved pieces"
        action={() => router.navigate("/saved")}
        end={end}
      />
      <Item
        icon={Truck}
        label="Delivery & returns"
        action={() => open("Delivery & returns")}
        end={end}
      />
      <Item
        icon={Settings}
        label="Preferences"
        action={() => open("Preferences")}
        end={end}
      />
      <Item
        icon={LogOut}
        label="Sign out"
        action={() => act({ type: "login", identity: null })}
        end={end}
      />
      <View style={{ marginTop: 30 }}>
        <LinkText
          title="Reset demo"
          color={c.rust}
          action={() => open("Reset demo")}
        />
      </View>
      <Sheet title={panel} open={!!panel} close={close}>
        {panel === "Preferences" ? (
          <>
            <View style={{ ...between, paddingVertical: 14 }}>
              <T b>Reduce motion</T>
              <Switch
                accessibilityLabel="Reduce motion"
                value={s.reduce}
                trackColor={{ true: c.green }}
                onValueChange={() => act({ type: "toggle", key: "reduce" })}
              />
            </View>
            {Platform.OS !== "web" && (
              <View style={{ ...between, paddingVertical: 14 }}>
                <T b>Haptic feedback</T>
                <Switch
                  accessibilityLabel="Haptic feedback"
                  value={s.vibration}
                  trackColor={{ true: c.green }}
                  onValueChange={() =>
                    act({ type: "toggle", key: "vibration" })
                  }
                />
              </View>
            )}
            <T color={c.muted} style={{ paddingVertical: 16 }}>
              Your device’s reduced motion setting also applies.
            </T>
          </>
        ) : panel === "Reset demo" ? (
          <>
            <T color={c.muted} style={{ lineHeight: 23, marginBottom: 20 }}>
              Remove your bag, saved pieces and orders from this device and
              return to the original sample orders?
            </T>
            <Button
              text="Reset and sign out"
              icon={<RotateCcw size={19} color="white" />}
              action={() => {
                close();
                act({ type: "reset" });
              }}
            />
            <LinkText title="Keep my data" action={close} />
          </>
        ) : (
          <T color={c.muted} style={{ lineHeight: 24, paddingBottom: 16 }}>
            Home delivery takes 3–5 business days and costs $29, or nothing on
            orders from $500. Studio pickup is free. Return unused pieces within
            30 days of delivery. This is a demo. No products ship.
          </T>
        )}
      </Sheet>
    </Page>
  );
}
