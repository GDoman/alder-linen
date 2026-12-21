import test from "node:test";
import assert from "node:assert/strict";
import { browse, defaults, money, products } from "../src/catalog";
import { initial, max, reducer, restore, setQty, totals } from "../src/state";
const guest = reducer(initial(), { type: "login", identity: "Guest" });
const bag = reducer(guest, { type: "add", id: "moss", n: 1 });
const placed = reducer(bag, {
  type: "place",
  method: "Studio pickup",
  placed: "2026-03-20",
});
test("unique product ids and whole cents", () => {
  assert.equal(products.length, new Set(products.map((p) => p.id)).size);
  assert.ok(
    products.every((p) => Number.isSafeInteger(p.cents) && p.cents > 0),
  );
});
test("search combines room, finish and item words", () =>
  assert.deepEqual(
    browse({ ...defaults, query: "  oLiVe CHAIR " }).map((p) => p.id),
    ["moss"],
  ));
test("sort and price ceiling are inclusive", () =>
  assert.deepEqual(
    browse({ ...defaults, sort: "Lowest price", budget: 26900 }).map(
      (p) => p.id,
    ),
    ["clay", "alma", "wren"],
  ));
test("independent criteria give no result", () =>
  assert.equal(
    browse({ ...defaults, room: "Dining", query: "sofa" }).length,
    0,
  ));
test("whole dollars and exact cents", () =>
  assert.deepEqual(
    [money(1), money(0), money(112099)],
    ["$0.01", "$0", "$1,120.99"],
  ));
test("cap quantity at 9", () =>
  assert.deepEqual(setQty(bag.bag, "moss", 19), { moss: max }));
test("reject invalid product and fractional qty", () => {
  assert.deepEqual(setQty({}, "missing", 1), {});
  assert.deepEqual(setQty({}, "moss", 0.5), {});
});
test("removing the last piece clears shipping", () =>
  assert.equal(totals(setQty(bag.bag, "moss", 0)).total, 0));
test("delivery quote for a small bag", () =>
  assert.deepEqual(totals(bag.bag), {
    count: 1,
    total: 45800,
    shipping: 2900,
    subtotal: 42900,
  }));
test("free delivery for larger bag; free pickup", () => {
  assert.equal(totals({ moss: 2 }).total, 85800);
  assert.equal(totals(bag.bag, "Studio pickup").total, 42900);
});
test("no orders while signed out or empty", () => {
  for (const s of [guest, { ...bag, identity: null }])
    assert.equal(
      reducer(s, { type: "place", method: "Home delivery", placed: "now" }),
      s,
    );
});
test("double submit remains a single order", () => {
  assert.equal(
    reducer(placed, { type: "place", method: "Home delivery", placed: "now" }),
    placed,
  );
  assert.equal(placed.orders.length, 3);
  assert.equal(placed.orders[0].number, 1028);
  assert.deepEqual(placed.bag, {});
});
test("buy again merges and never mutates old orders", () => {
  const r = reducer(bag, { type: "buy", number: 1027 });
  assert.deepEqual(r.bag, { moss: 2, reed: 1 });
  assert.deepEqual(bag.orders[0].lines, { moss: 1, reed: 1 });
});
test("cancel only confirmed orders", () => {
  assert.equal(
    reducer(placed, { type: "cancel", number: 1028 }).orders[0].status,
    "Cancelled",
  );
  assert.equal(
    reducer(placed, { type: "cancel", number: 1027 }).orders[1].status,
    "Delivered",
  );
});
test("saved, session, orders, bag and settings roundtrip", () => {
  const s = reducer(reducer(bag, { type: "save", id: "moss" }), {
    type: "toggle",
    key: "reduce",
  });
  assert.deepEqual(restore(JSON.stringify(s)), s);
  assert.deepEqual(reducer(s, { type: "save", id: "moss" }).saved, []);
});
test("invalid saved data starts clean", () => {
  for (const value of [
    null,
    "{",
    JSON.stringify({ ...bag, bag: { moss: -2 } }),
  ])
    assert.deepEqual(restore(value), initial());
});
test("reset restores onboarding & sample orders", () =>
  assert.deepEqual(reducer(placed, { type: "reset" }), initial()));
