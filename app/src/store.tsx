import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
  useRef,
  ReactNode,
  Dispatch,
} from "react";
import { AccessibilityInfo, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { Action, initial, reducer, restore, Store } from "./state";

type Ctx = {
  s: Store;
  act: Dispatch<Action>;
  quiet: boolean;
  ready: boolean;
  notice: string;
  show: (text: string) => void;
  error: boolean;
};
const Context = createContext<Ctx | null>(null);
export function useShop() {
  return useContext(Context)!;
}
const key = "oakory-demo-v1";
export function Provider({ children }: { children: ReactNode }) {
  const [s, dispatch] = useReducer(
    (current: Store, a: Action | { type: "hydrate"; state: Store }) =>
      a.type === "hydrate" ? a.state : reducer(current, a),
    undefined,
    initial,
  );
  const [ready, setReady] = useState(false),
    [error, setError] = useState(false),
    [notice, setNotice] = useState(""),
    [system, setSystem] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const queue = useRef(Promise.resolve());
  function show(text: string) {
    if (timer.current) clearTimeout(timer.current);
    setNotice(text);
    timer.current = setTimeout(() => setNotice(""), 2100);
  }
  useEffect(() => {
    let live = true;
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (live) dispatch({ type: "hydrate", state: restore(raw) });
      })
      .catch(() => {
        if (live) setError(true);
      })
      .finally(() => {
        if (live) setReady(true);
      });
    const media =
      Platform.OS === "web" && typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    const check = () => setSystem(!!media?.matches);
    if (media) {
      check();
      media.addEventListener?.("change", check);
    } else
      AccessibilityInfo.isReduceMotionEnabled().then((x) => {
        if (live) setSystem(x);
      });
    const sub = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setSystem,
    );
    return () => {
      live = false;
      media?.removeEventListener?.("change", check);
      sub.remove();
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  useEffect(() => {
    if (ready && !error)
      queue.current = queue.current
        .then(() => AsyncStorage.setItem(key, JSON.stringify(s)))
        .catch(() => setError(true));
  }, [s, ready, error]);
  function act(a: Action) {
    dispatch(a);
    if (a.type === "reset" || a.type === "login") show("");
    if (
      Platform.OS !== "web" &&
      s.vibration &&
      a.type !== "toggle" &&
      a.type !== "reset"
    ) {
      const signal =
        a.type === "place"
          ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
          : Haptics.selectionAsync();
      signal.catch(() => {});
    }
  }
  return (
    <Context.Provider
      value={{ s, act, quiet: system || s.reduce, ready, notice, show, error }}
    >
      {children}
    </Context.Provider>
  );
}
