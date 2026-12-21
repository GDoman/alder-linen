// Contact sheet of our own QA screenshots, no source frames or mock photographs.
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
const shots = ["welcome", "home", "chair", "orders"];
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const p = await browser.newPage({ viewport: { width: 1756, height: 952 } });
  const photos = await Promise.all(
    shots.map(
      async (name) =>
        "data:image/png;base64," +
        (await readFile("docs/previews/390-" + name + ".png")).toString(
          "base64",
        ),
    ),
  );
  await p.setContent(
    "<style>body{display:flex;align-items:center;justify-content:center;height:100vh;gap:28px;background:#d9dbcc;margin:0}img{border-radius:29px;box-shadow:0 10px 24px #151D1122;outline:1px solid #29342822}</style>" +
      photos.map((url) => '<img src="' + url + '">').join(""),
  );
  await p.screenshot({ path: "docs/Alder-Linen-App.png" });
} finally {
  await browser.close();
}
