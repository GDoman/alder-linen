import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const out = await mkdtemp(join(tmpdir(), "oakory-frames-"));
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
let i = 0;
try {
  const p = await b.newPage({ viewport: { width: 1080, height: 680 } });
  await p.goto("http://127.0.0.1:4210/");
  await p.locator(".scene img").evaluate((img) => img.decode());
  await p.evaluate(() => document.fonts.ready);
  const c = await p.context().newCDPSession(p);
  await p.evaluate(() => {
    const cursor = document.createElement("div");
    cursor.style =
      "position:fixed;left:0;top:0;width:17px;height:17px;background:#ffe8b6c7;border:2px solid #2b2c22;pointer-events:none;border-radius:100%;z-index:45;transform:translate(-50%,-50%);box-shadow:0 0 0 1px #fff0d9";
    cursor.hidden = true;
    document.body.append(cursor);
    window.addEventListener(
      "pointermove",
      (e) => {
        cursor.hidden = false;
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
      },
      { passive: true },
    );
  });
  const sleep = async (ms) => await new Promise((r) => setTimeout(r, ms));
  let live = true;
  const capture = (async () => {
    while (live) {
      const start = Date.now();
      const f = await c.send("Page.captureScreenshot", {
        format: "jpeg",
        quality: 88,
      });
      await write(i++, f.data);
      await sleep(Math.max(0, 66 - (Date.now() - start)));
    }
  })();
  await sleep(900);
  await p
    .getByRole("link", { name: "Explore the Lune Sofa", exact: true })
    .click();
  await sleep(1600);
  await p
    .getByRole("link", { name: "Explore the Reed Coffee Table", exact: true })
    .click();
  await sleep(1500);
  await p.getByRole("heading", { name: "Make it feel like home." }).click();
  await p.getByRole("link", { name: "Explore the room" }).click();
  await sleep(1400);
  await p.evaluate(() =>
    window.scrollTo({
      top: document.getElementById("app").offsetTop + 28,
      behavior: "smooth",
    }),
  );
  await sleep(1100);
  await p.getByRole("button", { name: /Get a closer look/ }).click();
  await sleep(1200);
  await p.getByRole("link", { name: "Get the local demo" }).click();
  await sleep(1300);
  live = false;
  await capture;
} finally {
  await b.close();
}
let checks = (await import("node:fs/promises")).stat;
for (const n of [0, i - 1])
  await checks(join(out, String(n).padStart(4, "0") + ".jpg"));
const ff = spawn(
  "ffmpeg",
  [
    "-hide_banner",
    "-loglevel",
    "warning",
    "-y",
    "-framerate",
    "15",
    "-i",
    join(out, "%04d.jpg"),
    "-c:v",
    "libx264",
    "-preset",
    "fast",
    "-crf",
    "25",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    "-threads",
    "2",
    "../Alder-Linen-Web-preview.mp4",
  ],
  { stdio: "inherit" },
);
await new Promise((ok, fail) => {
  ff.on("error", fail);
  ff.on("exit", (code) =>
    code === 0 ? ok() : fail(Error("ffmpeg exit " + code)),
  );
});
async function write(n, data) {
  const { writeFile } = await import("node:fs/promises");
  await writeFile(
    join(out, String(n).padStart(4, "0") + ".jpg"),
    Buffer.from(data, "base64"),
  );
}
