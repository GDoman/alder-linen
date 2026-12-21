import { test, expect, Page } from "@playwright/test";
import { mkdir } from "node:fs/promises";
type Size = [number, number];
const sizes: Size[] = [
  [320, 640],
  [390, 844],
  [430, 932],
];
function button(p: Page, name: string) {
  return p.getByRole("button", { name, exact: true }).first();
}
function text(p: Page, name: string) {
  return p.getByText(name, { exact: true }).filter({ visible: true }).first();
}
async function shot(p: Page, name: string) {
  await p.waitForTimeout(360);
  await p.evaluate(() => document.fonts.ready);
  await expect
    .poll(() => p.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(p.viewportSize()!.width);
  const folder = process.env.UPDATE_PREVIEWS
    ? "docs/previews"
    : "test-results/screens";
  await mkdir(folder, { recursive: true });
  await p.screenshot({
    path: folder + "/" + p.viewportSize()!.width + "-" + name + ".png",
  });
}
async function login(p: Page, identity = "as guest") {
  await p.goto("/");
  await expect(button(p, "Continue " + identity)).toBeVisible();
  if (identity === "as guest") await shot(p, "welcome");
  await button(p, "Continue " + identity).tap();
  await expect(button(p, "Shop now")).toBeVisible();
}
const errors = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  page.setDefaultTimeout(7500);
  errors.set(page, []);
  page.on("pageerror", (e) => errors.get(page)!.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.get(page)!.push(m.text());
  });
});
test.afterEach(({ page }) => {
  expect(errors.get(page)).toEqual([]);
});
for (const [width, height] of sizes) {
  test("Guest, browse, save, bag, orders at " + width, async ({ page: p }) => {
    await p.setViewportSize({ width, height });
    if (width === 320) await p.emulateMedia({ reducedMotion: "reduce" });
    await login(p);
    await shot(p, "home");
    await button(p, "Shop now").tap();
    await expect(text(p, "5 pieces")).toBeVisible();
    await shot(p, "living");
    await button(p, "Save Moss Lounge Chair").tap();
    await button(p, "View Moss Lounge Chair").tap();
    await expect(button(p, "Unsave Moss Lounge Chair")).toBeVisible();
    await shot(p, "chair");
    await button(p, "Unsave Moss Lounge Chair").tap();
    await button(p, "Save Moss Lounge Chair").tap();
    await button(p, "Increase Moss Lounge Chair").tap();
    await p.getByRole("button", { name: /Add to bag.*858/ }).tap();
    await expect(text(p, "My bag")).toBeVisible();
    await shot(p, "bag");
    await p.reload();
    await expect(text(p, "My bag")).toBeVisible();
    await button(p, "Decrease Moss Lounge Chair").tap();
    await expect(text(p, "$458")).toBeVisible();
    await button(p, "Remove Moss Lounge Chair").tap();
    await expect(text(p, "Your bag is empty")).toBeVisible();
    await text(p, "Saved").tap();
    await expect(button(p, "Unsave Moss Lounge Chair")).toBeVisible();
    await shot(p, "saved");
    await text(p, "Profile").tap();
    await shot(p, "profile");
    await button(p, "My orders").tap();
    await expect(text(p, "Order #1027")).toBeVisible();
    await shot(p, "orders");
    await button(p, "Buy again").tap();
    await expect(text(p, "Checkout")).toBeVisible();
    await shot(p, "checkout");
    await button(p, "Studio pickup").tap();
    await p.getByRole("button", { name: /Place order.*778/ }).tap();
    await expect(text(p, "Order confirmed")).toBeVisible();
    await shot(p, "confirmed");
    await button(p, "View my orders").tap();
    await expect(text(p, "Order #1028")).toBeVisible();
    await button(p, "Show order 1028").tap();
    await button(p, "Cancel order").tap();
    if (width === 390) await shot(p, "cancel");
    await button(p, "Confirm cancellation").tap();
    await expect(text(p, "Cancelled")).toBeVisible();
    await p.reload();
    await expect(text(p, "Cancelled")).toBeVisible();
    await expect(p.getByText("Order #1028", { exact: true })).toHaveCount(1);
  });
}
test("search, clear, filter, empty and back", async ({ page: p }) => {
  await login(p);
  await p.getByPlaceholder("Search furniture").fill("clay");
  await expect(text(p, "1 piece")).toBeVisible();
  await button(p, "Clear search").tap();
  await button(p, "Filters").tap();
  await button(p, "Up to $250").tap();
  await button(p, "Lowest price").tap();
  await shot(p, "filters");
  await button(p, "Show results (2)").tap();
  await expect(text(p, "2 pieces")).toBeVisible();
  await button(p, "Living Room").tap();
  await expect(text(p, "No pieces found")).toBeVisible();
  await shot(p, "empty");
  await button(p, "Reset filters").tap();
  await button(p, "View all").tap();
  await expect(text(p, "10 pieces")).toBeVisible();
  await button(p, "View Clay Table Lamp").scrollIntoViewIfNeeded();
  await button(p, "View Clay Table Lamp").tap();
  await button(p, "Back").tap();
  await expect(button(p, "View Clay Table Lamp")).toBeInViewport();
  await button(p, "Back").tap();
  await button(p, "Menu").tap();
  await expect(text(p, "Explore Alder & Linen")).toBeVisible();
  await shot(p, "menu");
  await p.keyboard.press("Escape");
  await expect(text(p, "Explore Alder & Linen")).not.toBeVisible();
});
test("mock identities, persisted preferences, reset", async ({ page: p }) => {
  await login(p, "with Google (demo)");
  await text(p, "Profile").tap();
  await expect(text(p, "Google demo")).toBeVisible();
  await button(p, "Preferences").tap();
  await p.getByLabel("Reduce motion", { exact: true }).tap();
  await button(p, "Close").tap();
  await button(p, "Sign out").tap();
  await button(p, "Continue with Apple (demo)").tap();
  await text(p, "Profile").tap();
  await expect(text(p, "Apple demo")).toBeVisible();
  await button(p, "Preferences").tap();
  await expect(p.getByLabel("Reduce motion", { exact: true })).toBeChecked();
  await button(p, "Close").tap();
  await button(p, "Reset demo").tap();
  await button(p, "Reset and sign out").tap();
  await expect(button(p, "Continue as guest")).toBeVisible();
});
test("browse, quick add, cancel checkout, double press", async ({
  page: p,
}) => {
  await login(p);
  await text(p, "Browse").tap();
  await expect(text(p, "10 pieces")).toBeVisible();
  await shot(p, "browse");
  await p
    .getByRole("button", { name: "Add Reed Coffee Table", exact: true })
    .last()
    .tap();
  await p
    .getByRole("button", { name: "Open bag, 1", exact: true })
    .last()
    .tap();
  await p.getByRole("button", { name: /Checkout.*378/ }).tap();
  await button(p, "Back").tap();
  await expect(text(p, "$378")).toBeVisible();
  await p.getByRole("button", { name: /Checkout.*378/ }).tap();
  const place = p.getByRole("button", { name: /Place order.*378/ });
  await place.dblclick({ delay: 25 });
  await expect(text(p, "Order confirmed")).toBeVisible();
  await button(p, "View my orders").tap();
  await expect(text(p, "Order #1028")).toBeVisible();
  await expect(text(p, "Order #1029")).not.toBeVisible();
});
test("drag filter sheet, keyboard and reduced viewport", async ({
  page: p,
}) => {
  await login(p);
  await button(p, "Filters").tap();
  const panelTitle = text(p, "Filters");
  await expect(panelTitle).toBeVisible();
  await p.waitForTimeout(500);
  const box = (await panelTitle.boundingBox())!;
  await p.mouse.move(box.x + 22, box.y + 6);
  await p.mouse.down();
  await p.mouse.move(box.x + 22, box.y + 175, { steps: 10 });
  await p.mouse.up();
  await expect(panelTitle).not.toBeVisible();
  await p.getByPlaceholder("Search furniture").focus();
  await p.setViewportSize({ width: 390, height: 450 });
  await p.keyboard.type("nightstand");
  await p.keyboard.press("Enter");
  await expect(text(p, "1 piece")).toBeVisible();
  await button(p, "View Wren Nightstand").tap();
  await expect(text(p, "Wren Nightstand")).toBeVisible();
});
test("larger text and long query on narrow screen", async ({ page: p }) => {
  await p.setViewportSize({ width: 320, height: 640 });
  await login(p);
  await p.evaluate(() => {
    for (const t of document.querySelectorAll<HTMLElement>(
      "div[dir=auto],input",
    )) {
      const style = getComputedStyle(t),
        size = parseFloat(style.fontSize),
        lh = parseFloat(style.lineHeight);
      t.style.fontSize = String(size * 1.2) + "px";
      if (lh) t.style.lineHeight = String(lh * 1.2) + "px";
    }
  });
  await shot(p, "large-text");
  await p
    .getByPlaceholder("Search furniture")
    .fill("vintage cherry blossom walnut nightstand in off-white");
  await expect(text(p, "No pieces found")).toBeVisible();
  await button(p, "Clear search").tap();
  await expect(button(p, "Shop now")).toBeVisible();
});
