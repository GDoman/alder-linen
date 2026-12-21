import { useEffect, useRef, ReactNode } from "react";
import {
  AccessibilityProps,
  Animated,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  StyleProp,
  PointerEvent,
  Text,
  TextProps,
  View,
  ViewStyle,
  useWindowDimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { router } from "expo-router";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  X,
  LucideIcon,
} from "lucide-react-native";
import { Path, Svg } from "react-native-svg";
import { useShop } from "./store";
import { totals, max } from "./state";
import { Product } from "./catalog";
export const c = {
  paper: "#FAF9F4",
  white: "#FFFFFF",
  ink: "#21211E",
  muted: "#66665F",
  green: "#254F3C",
  wash: "#E6EDE3",
  line: "#DDDCD4",
  sand: "#F0EFE8",
  rust: "#945736",
};
export const row: ViewStyle = { flexDirection: "row", alignItems: "center" };
export const between: ViewStyle = { ...row, justifyContent: "space-between" };
export const center: ViewStyle = {
  alignItems: "center",
  justifyContent: "center",
};
export const shell: ViewStyle = {
  width: "100%",
  maxWidth: 720,
  alignSelf: "center",
};
export function useFit() {
  const { width, height, fontScale } = useWindowDimensions();
  const w = Math.min(720, width);
  return { w, height, fontScale, p: w < 360 ? 16 : 21, tiny: w < 360 };
}
export function T({
  size = 15,
  b = false,
  color = c.ink,
  style,
  children,
  ...rest
}: TextProps & { size?: number; b?: boolean; color?: string }) {
  return (
    <Text
      {...rest}
      style={[
        {
          color,
          fontFamily: b ? (size >= 24 ? "Extra" : "Bold") : "Book",
          fontSize: size,
          letterSpacing: size >= 20 ? -0.035 * size : -0.015 * size,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
type HitProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress: () => void;
  label: string;
  disabled?: boolean;
  hit?: number;
  selected?: boolean;
  role?: AccessibilityProps["accessibilityRole"];
};
export function Hit({
  children,
  onPress,
  label,
  style,
  disabled,
  hit = 0,
  selected,
  role = "button",
}: HitProps) {
  const { quiet } = useShop();
  const scale = useRef(new Animated.Value(1)).current;
  function flip(toValue: number) {
    if (!quiet)
      Animated.timing(scale, {
        toValue,
        duration: toValue === 1 ? 150 : 70,
        useNativeDriver: Platform.OS !== "web",
      }).start();
  }
  return (
    <Animated.View
      style={[
        style,
        {
          transform: [{ scale: quiet ? 1 : scale }],
          opacity: disabled ? 0.42 : 1,
        },
      ]}
    >
      <Pressable
        disabled={disabled}
        accessibilityLabel={label}
        accessibilityRole={role}
        accessibilityState={{ selected, disabled }}
        hitSlop={hit}
        onPressIn={() => flip(0.965)}
        onPressOut={() => flip(1)}
        onPress={onPress}
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}
export function Circle({
  icon: Icon,
  label,
  action,
  white = false,
  size = 23,
  disabled = false,
}: {
  icon: LucideIcon;
  label: string;
  action: () => void;
  white?: boolean;
  size?: number;
  disabled?: boolean;
}) {
  return (
    <Hit label={label} onPress={action} disabled={disabled}>
      <View
        style={{
          ...center,
          height: 44,
          width: 44,
          borderRadius: 22,
          backgroundColor: white ? c.paper : "transparent",
        }}
      >
        <Icon size={size} color={c.ink} strokeWidth={1.85} />
      </View>
    </Hit>
  );
}
export function Logo({ size = 22 }: { size?: number }) {
  return (
    <View style={{ ...row, gap: 5 }}>
      <Svg width={size * 1.1} height={size * 1.1} viewBox="0 0 32 32">
        <Path
          fill={c.green}
          d="M15.9 1Q4 10 15.9 21Q28 10 15.9 1 M1 9Q0 24 14 25Q13 12 1 9 M31 9Q32 24 18 25Q19 12 31 9 M14.4 21H17.6V30H14.4Z"
        />
      </Svg>
      <T b size={size} color={c.green} style={{ letterSpacing: -size * 0.055 }}>
        Alder & Linen
      </T>
    </View>
  );
}
export function Button({
  text,
  action,
  disabled = false,
  variant = "green",
  icon,
  style,
}: {
  text: string;
  action: () => void;
  disabled?: boolean;
  variant?: "green" | "outline" | "black" | "white";
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const light = variant === "outline" || variant === "white";
  return (
    <Hit style={style} label={text} onPress={action} disabled={disabled}>
      <View
        style={{
          ...row,
          ...center,
          gap: 10,
          minHeight: 54,
          borderWidth: variant === "outline" ? 1 : 0,
          borderColor: c.line,
          borderRadius: 32,
          backgroundColor: light
            ? c.white
            : variant === "green"
              ? c.green
              : "#151512",
          paddingHorizontal: 16,
          paddingVertical: 10,
        }}
      >
        {icon}
        <T
          b
          size={16}
          color={light ? c.ink : c.white}
          style={{ textAlign: "center", flexShrink: 1 }}
        >
          {text}
        </T>
      </View>
    </Hit>
  );
}
export function LinkText({
  title,
  action,
  color = c.green,
}: {
  title: string;
  action: () => void;
  color?: string;
}) {
  return (
    <Hit label={title} onPress={action}>
      <View style={{ ...center, minHeight: 44 }}>
        <T b size={14} color={color}>
          {title}
        </T>
      </View>
    </Hit>
  );
}
export function back() {
  if (router.canGoBack()) router.back();
  else router.replace("/");
}
export function BagIcon() {
  const { s } = useShop();
  const { count } = totals(s.bag);
  return (
    <View>
      <Circle
        icon={ShoppingBag}
        label={"Open bag, " + count}
        action={() => router.navigate("/bag")}
      />
      {count > 0 && (
        <View
          pointerEvents="none"
          style={{
            ...center,
            position: "absolute",
            top: 1,
            right: 1,
            minWidth: 18,
            height: 18,
            paddingHorizontal: 3,
            borderRadius: 12,
            backgroundColor: c.green,
          }}
        >
          <T b color={c.white} size={11}>
            {count}
          </T>
        </View>
      )}
    </View>
  );
}
export function Header({
  title,
  left,
  right,
  goBack = false,
}: {
  title?: string;
  left?: ReactNode;
  right?: ReactNode;
  goBack?: boolean;
}) {
  const { p } = useFit();
  return (
    <View
      style={{ ...between, ...shell, minHeight: 62, paddingHorizontal: p - 9 }}
    >
      {left ??
        (goBack ? (
          <Circle icon={ArrowLeft} action={back} label="Back" />
        ) : (
          <View style={{ width: 44 }} />
        ))}
      <View style={{ ...center, flex: 1 }}>
        {title ? (
          <T
            b
            size={21}
            accessibilityRole="header"
            style={{ textAlign: "center" }}
          >
            {title}
          </T>
        ) : (
          <Logo />
        )}
      </View>
      {right ?? <View style={{ width: 44 }} />}
    </View>
  );
}
export function Page({
  children,
  header,
  bottom,
  padded = true,
  tab = false,
}: {
  children: ReactNode;
  header?: ReactNode;
  bottom?: ReactNode;
  padded?: boolean;
  tab?: boolean;
}) {
  const { p } = useFit();
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: c.paper }}
      edges={
        tab ? ["left", "right", "top"] : ["left", "right", "top", "bottom"]
      }
    >
      {header}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          ...shell,
          paddingHorizontal: padded ? p : 0,
          paddingBottom: tab && Platform.OS === "ios" ? 112 : 30,
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets
      >
        {children}
      </ScrollView>
      {bottom && (
        <View
          style={{
            ...shell,
            paddingHorizontal: p,
            paddingTop: 12,
            paddingBottom: tab && Platform.OS === "ios" ? 104 : 14,
            borderTopWidth: 1,
            borderColor: c.line,
          }}
        >
          {bottom}
        </View>
      )}
    </SafeAreaView>
  );
}
export function HeartButton({
  product,
  large = false,
}: {
  product: Product;
  large?: boolean;
}) {
  const { s, act } = useShop();
  const saved = s.saved.includes(product.id);
  const side = large ? 44 : 33;
  return (
    <Hit
      label={(saved ? "Unsave " : "Save ") + product.name}
      selected={saved}
      onPress={() => act({ type: "save", id: product.id })}
    >
      <View style={{ ...center, width: 44, height: 44 }}>
        <View
          style={{
            ...center,
            backgroundColor: c.paper,
            width: side,
            height: side,
            borderRadius: side / 2,
          }}
        >
          <Heart
            size={large ? 23 : 18}
            color={saved ? c.green : c.ink}
            fill={saved ? c.green : "transparent"}
            strokeWidth={1.8}
          />
        </View>
      </View>
    </Hit>
  );
}
export function Qty({
  n,
  set,
  name,
  limit = max,
}: {
  n: number;
  set: (n: number) => void;
  name: string;
  limit?: number;
}) {
  return (
    <View
      style={{
        ...row,
        borderRadius: 28,
        borderColor: c.line,
        borderWidth: 1,
        alignSelf: "flex-start",
      }}
    >
      <Circle
        icon={Minus}
        action={() => set(n - 1)}
        label={"Decrease " + name}
        size={17}
        disabled={n <= 1}
      />
      <T b style={{ minWidth: 18, textAlign: "center" }}>
        {n}
      </T>
      <Circle
        icon={Plus}
        action={() => set(n + 1)}
        label={"Increase " + name}
        size={17}
        disabled={n >= limit}
      />
    </View>
  );
}
export function Empty({
  icon: Icon,
  title,
  subtitle,
  button,
  action,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  button: string;
  action: () => void;
}) {
  return (
    <View
      style={{
        ...center,
        flexGrow: 1,
        gap: 12,
        paddingVertical: 36,
        paddingHorizontal: 14,
      }}
    >
      <Icon color={c.green} strokeWidth={1.4} size={46} />
      <T b size={22} style={{ textAlign: "center" }}>
        {title}
      </T>
      <T
        color={c.muted}
        style={{ textAlign: "center", lineHeight: 22, maxWidth: 306 }}
      >
        {subtitle}
      </T>
      <Button
        style={{ marginTop: 10, minWidth: 176 }}
        text={button}
        action={action}
      />
    </View>
  );
}
export function Sheet({
  title,
  open,
  close,
  children,
}: {
  title: string;
  open: boolean;
  close: () => void;
  children: ReactNode;
}) {
  const { quiet } = useShop(),
    { height, p } = useFit(),
    { bottom } = useSafeAreaInsets();
  const dy = useRef(new Animated.Value(0)).current;
  const native = Platform.OS !== "web";
  useEffect(() => {
    if (open) {
      dy.setValue(quiet ? 0 : 280);
      if (!quiet)
        Animated.spring(dy, {
          toValue: 0,
          damping: 31,
          stiffness: 290,
          useNativeDriver: native,
        }).start();
    }
  }, [open, quiet, dy, native]);
  function dismiss() {
    if (quiet) close();
    else
      Animated.timing(dy, {
        toValue: height,
        duration: 205,
        useNativeDriver: native,
      }).start(({ finished }) => {
        if (finished) close();
      });
  }
  function settle() {
    if (quiet) {
      dy.setValue(0);
      return;
    }
    Animated.spring(dy, {
      toValue: 0,
      damping: 32,
      stiffness: 340,
      useNativeDriver: native,
    }).start();
  }
  const start = useRef(0);
  const pan = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 5,
    onPanResponderGrant: () => dy.stopAnimation((v) => (start.current = v)),
    onPanResponderMove: (_, g) =>
      dy.setValue(Math.max(0, start.current + g.dy)),
    onPanResponderRelease: (_, g) =>
      g.dy > 78 || g.vy > 1.1 ? dismiss() : settle(),
    onPanResponderTerminate: settle,
  });
  const down = useRef<number | null>(null);
  const drag = native
    ? pan.panHandlers
    : {
        onPointerDown: (e: PointerEvent) => {
          const el = e.currentTarget as unknown as HTMLElement;
          if ((e.target as unknown as Element).closest("button")) return;
          el.setPointerCapture(e.nativeEvent.pointerId);
          dy.stopAnimation((v) => {
            down.current = e.nativeEvent.clientY - v;
          });
        },
        onPointerMove: (e: PointerEvent) => {
          if (down.current !== null)
            dy.setValue(Math.max(0, e.nativeEvent.clientY - down.current));
        },
        onPointerCancel: () => {
          down.current = null;
          settle();
        },
        onPointerUp: (e: PointerEvent) => {
          if (down.current === null) return;
          if (e.nativeEvent.clientY - down.current > 78) dismiss();
          else settle();
          down.current = null;
        },
      };
  return (
    <Modal
      visible={open}
      transparent
      onRequestClose={dismiss}
      statusBarTranslucent
      animationType="none"
    >
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <Pressable
          accessibilityLabel="Dismiss panel"
          accessibilityRole="button"
          onPress={dismiss}
          style={[StyleSheet.absoluteFill, { backgroundColor: "#101A136B" }]}
        />
        <Animated.View
          accessibilityViewIsModal
          style={{
            ...shell,
            transform: [{ translateY: dy }],
            paddingHorizontal: p,
            backgroundColor: c.paper,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            paddingBottom: Math.max(bottom, 18),
            maxHeight: height * 0.88,
          }}
        >
          <View
            {...drag}
            style={{
              paddingTop: 10,
              paddingBottom: 8,
              ...(native
                ? {}
                : {
                    touchAction: "none" as const,
                    userSelect: "none" as const,
                  }),
            }}
          >
            <View
              style={{
                width: 43,
                height: 5,
                alignSelf: "center",
                borderRadius: 3,
                backgroundColor: "#B4B5AB",
                marginBottom: 8,
              }}
            />
            <View style={between}>
              <T b size={23} style={{ flexShrink: 1 }}>
                {title}
              </T>
              <Circle icon={X} label="Close" action={dismiss} />
            </View>
          </View>
          <ScrollView
            bounces={false}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}
export function Rule() {
  return (
    <View
      style={{
        borderBottomColor: c.line,
        borderBottomWidth: StyleSheet.hairlineWidth,
      }}
    />
  );
}
export function Item({
  label,
  icon: Icon,
  action,
  end,
}: {
  label: string;
  icon: LucideIcon;
  action: () => void;
  end?: ReactNode;
}) {
  return (
    <Hit label={label} onPress={action}>
      <View style={{ ...row, gap: 14, minHeight: 60, paddingVertical: 8 }}>
        <Icon size={22} strokeWidth={1.7} color={c.green} />
        <T b size={16} style={{ flex: 1 }}>
          {label}
        </T>
        {end}
      </View>
      <Rule />
    </Hit>
  );
}
