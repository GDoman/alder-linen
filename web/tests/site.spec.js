import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
const screenshotDir = process.env.UPDATE_PREVIEWS
  ? "docs/previews"
  : "test-results/previews";
async function shot(page, name, fullPage = false) {
  await mkdir(screenshotDir, { recursive: true });
  await page.screenshot({
    path: screenshotDir + "/" + name + ".png",
    fullPage,
    animations: "disabled",
  });
}
async function ready(page) {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Make it feel like home." }),
  ).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".scene img").evaluate((img) => img.decode());
  await page.waitForTimeout(720);
}
const errors = new WeakMap();
test.beforeEach(({ page }) => {
  errors.set(page, []);
  page.on("pageerror", (error) => errors.get(page).push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.get(page).push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.get(page).push(response.url() + ": " + response.status());
  });
});
test.afterEach(({ page }) => expect(errors.get(page)).toEqual([]));
const sizes = [
  [320, 680],
  [390, 844],
  [768, 1024],
  [900, 1000],
  [1024, 800],
  [1440, 1000],
];
for (const [width, height] of sizes) {
  test(
    "layout and interaction " + width + "×" + height,
    async ({ browser, page }) => {
      const ctx = await browser.newContext({
        baseURL: "http://127.0.0.1:4209",
        viewport: { width, height },
        hasTouch: width < 861,
        isMobile: width < 861,
        deviceScaleFactor: 1,
      });
      const p = await ctx.newPage();
      const fail = [];
      p.on("pageerror", (e) => fail.push(e.message));
      p.on("response", (r) => {
        if (r.status() >= 400) fail.push(r.url() + ": " + r.status());
      });
      await ready(p);
      expect(
        await p.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await shot(p, width + "-hero");
      for (const [name, price] of [
        ["Lune Sofa", "$1,299"],
        ["Reed Coffee Table", "$349"],
        ["Clay Table Lamp", "$119"],
      ]) {
        const anchor = p.getByRole("link", {
          name: "Explore the " + name,
          exact: true,
        });
        await expect(anchor).toBeInViewport();
        if (width < 861) await anchor.tap();
        else await anchor.click();
        const pop = p.getByRole("complementary", {
          name: "Room piece details",
        });
        await expect(
          pop.getByText(price + " · Demo", { exact: true }),
        ).toBeVisible();
        await pop
          .getByRole("link", { name: "View details", exact: true })
          .click();
        const panel = p.getByRole("dialog", { name, exact: true });
        await expect(panel).toBeVisible();
        await expect(panel.getByText(price, { exact: true })).toBeVisible();
        if (name === "Lune Sofa" && (width === 390 || width === 1440))
          await shot(p, width + "-product");
        await panel
          .getByRole("button", { name: "Close piece details" })
          .click();
        await expect(
          pop.getByRole("link", { name: "View details", exact: true }),
        ).toBeFocused();
        await pop.getByRole("button", { name: "Close room piece" }).click();
        await expect(anchor).toBeFocused();
      }
      await p.getByRole("link", { name: "Explore the room" }).click();
      await expect(
        p.getByRole("heading", { name: "Meet the pieces." }),
      ).toBeInViewport();
      await p.locator("#app-title").evaluate((el) => el.scrollIntoView());
      await expect(
        p.getByRole("heading", { name: "Take the room with you." }),
      ).toBeInViewport();
      await p.getByRole("button", { name: /Get a closer look/ }).click();
      await expect(
        p.getByText("02 / A piece in detail", { exact: true }),
      ).toBeVisible();
      await p.getByRole("button", { name: /See what fits/ }).click();
      await expect(p.getByText("03 / The bag", { exact: true })).toBeVisible();
      await p.getByRole("button", { name: /Find your favourites/ }).click();
      await expect(
        p.getByText("01 / The home screen", { exact: true }),
      ).toBeVisible();
      if (width === 390 || width === 1440) {
        await p
          .getByRole("heading", { name: "Take the room with you." })
          .scrollIntoViewIfNeeded();
        await shot(p, width + "-app");
        await p
          .locator("body")
          .evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await shot(p, width + "-full", true);
      }
      await p.getByRole("link", { name: "Back to the room" }).click();
      await expect(
        p.getByRole("heading", { name: "Make it feel like home." }),
      ).toBeInViewport();
      expect(fail).toEqual([]);
      await ctx.close();
    },
  );
}
test("keyboard and focus restore", async ({ page }) => {
  await ready(page);
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#content/);
  const a = page.getByRole("link", {
    name: "Explore the Lune Sofa",
    exact: true,
  });
  await a.focus();
  await page.keyboard.press("Enter");
  const detail = page.getByRole("link", { name: "View details", exact: true });
  await expect(detail).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Close piece details" }),
  ).toBeFocused();
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(
        () =>
          document.activeElement?.closest("dialog") !== null ||
          document.activeElement === document.body,
      ),
    ).toBeTruthy();
  }
  await page.keyboard.press("Escape");
  await expect(detail).toBeFocused();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.keyboard.press("Escape");
  await expect(a).toBeFocused();
});
test("no script fallback", async ({ browser }) => {
  const ctx = await browser.newContext({
    baseURL: "http://127.0.0.1:4209",
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const p = await ctx.newPage();
  await p.goto("/");
  await p
    .getByRole("link", { name: "Explore the Lune Sofa", exact: true })
    .tap();
  await expect(p).toHaveURL(/#lune/);
  await expect(p.getByRole("heading", { name: "Lune Sofa" })).toBeVisible();
  await expect(
    p.getByRole("button", { name: /Find your favourites/ }),
  ).not.toBeVisible();
  await ctx.close();
});
test("accessibility automated checks and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page);
  expect(
    await page.evaluate(() => document.body.classList.contains("motion-ok")),
  ).toBe(false);
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page
    .getByRole("link", { name: "Explore the Lune Sofa", exact: true })
    .click();
  await page.getByRole("link", { name: "View details", exact: true }).click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /Get a closer look/ }).click();
  await expect(
    page.getByText("02 / A piece in detail", { exact: true }),
  ).toBeVisible();
  expect(
    await page
      .locator("#app-image")
      .evaluate((node) => node.getAnimations().length),
  ).toBe(0);
});
test("hotspot switch, resize, second tap, pointer outside", async ({
  page,
}) => {
  await ready(page);
  const a = page.getByRole("link", {
    name: "Explore the Lune Sofa",
    exact: true,
  });
  const b = page.getByRole("link", {
    name: "Explore the Clay Table Lamp",
    exact: true,
  });
  await a.click();
  const pop = page.getByRole("complementary", { name: "Room piece details" });
  await expect(pop.getByText("$1,299 · Demo")).toBeVisible();
  await b.click();
  await expect(pop.getByText("$119 · Demo")).toBeVisible();
  await shot(page, "desktop-spot");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect
    .poll(async () => {
      const rect = await pop.boundingBox();
      return rect && rect.x >= 10
        ? rect.x + rect.width
        : Number.POSITIVE_INFINITY;
    })
    .toBeLessThanOrEqual(380);
  await shot(page, "mobile-spot");
  await b.click();
  await expect(pop).not.toBeVisible();
  await a.click();
  await page.getByRole("heading", { name: "Make it feel like home." }).click();
  await expect(pop).not.toBeVisible();
});
for (const width of [390, 1440])
  test(
    "branded install preview and genuine app checkout " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
      await ready(page);
      const open = page.getByRole("link", {
        name: "Get the demo",
        exact: true,
      });
      await open.click();
      const dlg = page.getByRole("dialog", {
        name: "Alder & Linen",
        exact: true,
      });
      await expect(dlg.getByText(/Not published in app stores/)).toBeVisible();
      await shot(page, width + "-launch");
      await dlg.getByRole("button", { name: "Launch demo" }).click();
      const frame = page.frameLocator(
        'iframe[title="Interactive Alder & Linen app demo"]',
      );
      await frame
        .getByRole("button", { name: "Continue as guest", exact: true })
        .click();
      await expect(
        frame.getByRole("button", { name: "Shop now", exact: true }),
      ).toBeVisible();
      await shot(page, width + "-embedded-app");
      await frame
        .getByRole("button", { name: "Add Reed Coffee Table", exact: true })
        .click();
      await frame
        .getByRole("button", { name: "Open bag, 1", exact: true })
        .click();
      await frame.getByRole("button", { name: /Checkout.*378/ }).click();
      await frame
        .getByRole("button", { name: "Studio pickup", exact: true })
        .click();
      await frame.getByRole("button", { name: /Place order.*349/ }).click();
      await expect(
        frame.getByText("Order confirmed", { exact: true }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dlg).not.toBeVisible();
      await expect(open).toBeFocused();
    },
  );

test("pointer tilt resets without moving controls", async ({ page }) => {
  await ready(page);
  const stage = page.locator(".app-stage");
  await stage.scrollIntoViewIfNeeded();
  const r = await stage.boundingBox();
  await page.mouse.move(r.x + r.width * 0.73, r.y + r.height * 0.33);
  await expect
    .poll(() => stage.evaluate((e) => e.style.getPropertyValue("--tilt-x")))
    .not.toBe("");
  await page.mouse.move(3, 3);
  await expect
    .poll(() => stage.evaluate((e) => e.style.getPropertyValue("--tilt-x")))
    .toBe("");
});
test("landscape with larger text", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 375 });
  await ready(page);
  await page.addStyleTag({ content: "html {font-size: 122%;}" });
  await expect(
    page.getByRole("link", { name: "Explore the room" }),
  ).toBeInViewport();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(640);
  await page
    .getByRole("link", { name: "Explore the Reed Coffee Table" })
    .click();
  await expect(page.getByText("$349 · Demo")).toBeInViewport();
  await shot(page, "640-landscape");
});
