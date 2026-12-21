import { byId, products } from "./catalog";
export type Identity = "Apple" | "Google" | "Guest";
export type Bag = Record<string, number>;
export const feeds = ["Home delivery", "Studio pickup"] as const;
export type Method = (typeof feeds)[number];
export type Order = {
  number: number;
  lines: Bag;
  method: Method;
  placed: string;
  status: "Confirmed" | "Delivered" | "Cancelled";
};
export type Store = {
  identity: Identity | null;
  bag: Bag;
  saved: string[];
  orders: Order[];
  reduce: boolean;
  vibration: boolean;
};
export function initial(): Store {
  return {
    identity: null,
    bag: {},
    saved: [],
    reduce: false,
    vibration: true,
    orders: [
      {
        number: 1027,
        lines: { moss: 1, reed: 1 },
        method: "Home delivery",
        placed: "2026-03-19",
        status: "Delivered",
      },
      {
        number: 1026,
        lines: { clay: 2 },
        method: "Studio pickup",
        placed: "2026-02-11",
        status: "Delivered",
      },
    ],
  };
}
export const max = 9;
export function setQty(bag: Bag, id: string, n: number): Bag {
  if (!byId(id) || !Number.isInteger(n)) return bag;
  const next = { ...bag };
  if (n <= 0) delete next[id];
  else next[id] = Math.min(max, n);
  return next;
}
export function totals(bag: Bag, method: Method = "Home delivery") {
  let count = 0,
    subtotal = 0;
  for (const p of products) {
    const n = bag[p.id] || 0;
    count += n;
    subtotal += n * p.cents;
  }
  const shipping =
    subtotal && subtotal < 50000 && method === "Home delivery" ? 2900 : 0;
  return { count, subtotal, shipping, total: subtotal + shipping };
}
export type Action =
  | { type: "login"; identity: Identity | null }
  | { type: "save"; id: string }
  | { type: "qty"; id: string; n: number }
  | { type: "add"; id: string; n: number }
  | { type: "buy"; number: number }
  | { type: "cancel"; number: number }
  | { type: "place"; method: Method; placed: string }
  | { type: "toggle"; key: "reduce" | "vibration" }
  | { type: "reset" };
export function reducer(state: Store, a: Action): Store {
  switch (a.type) {
    case "login":
      return { ...state, identity: a.identity };
    case "save":
      return !byId(a.id)
        ? state
        : {
            ...state,
            saved: state.saved.includes(a.id)
              ? state.saved.filter((x) => x !== a.id)
              : [a.id, ...state.saved],
          };
    case "qty":
      return { ...state, bag: setQty(state.bag, a.id, a.n) };
    case "add":
      return {
        ...state,
        bag: setQty(state.bag, a.id, (state.bag[a.id] || 0) + a.n),
      };
    case "buy": {
      const order = state.orders.find((o) => o.number === a.number);
      if (!order) return state;
      let bag = state.bag;
      for (const [id, n] of Object.entries(order.lines))
        bag = setQty(bag, id, (bag[id] || 0) + n);
      return { ...state, bag };
    }
    case "place": {
      if (!state.identity || !totals(state.bag).count) return state;
      const o: Order = {
        number: (state.orders[0]?.number || 1027) + 1,
        lines: state.bag,
        method: a.method,
        placed: a.placed,
        status: "Confirmed",
      };
      return { ...state, orders: [o, ...state.orders], bag: {} };
    }
    case "cancel":
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.number === a.number && o.status === "Confirmed"
            ? { ...o, status: "Cancelled" }
            : o,
        ),
      };
    case "toggle":
      return { ...state, [a.key]: !state[a.key] };
    case "reset":
      return initial();
  }
}
function validBag(v: unknown) {
  return (
    !!v &&
    typeof v === "object" &&
    !Array.isArray(v) &&
    Object.entries(v).every(
      ([id, n]) => byId(id) && Number.isInteger(n) && n > 0 && n <= max,
    )
  );
}
export function restore(raw: string | null): Store {
  try {
    const s: Store = JSON.parse(raw || "null");
    if (
      s &&
      [null, "Apple", "Google", "Guest"].includes(s.identity) &&
      validBag(s.bag) &&
      Array.isArray(s.saved) &&
      s.saved.every(byId) &&
      Array.isArray(s.orders) &&
      s.orders.every(
        (o) =>
          o &&
          Number.isSafeInteger(o.number) &&
          validBag(o.lines) &&
          feeds.includes(o.method) &&
          typeof o.placed === "string" &&
          ["Delivered", "Confirmed", "Cancelled"].includes(o.status),
      ) &&
      typeof s.reduce === "boolean" &&
      typeof s.vibration === "boolean"
    )
      return s;
  } catch {}
  return initial();
}
