import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const p = await b.newPage({ viewport: { width: 1600, height: 1010 } });
  const sources = await Promise.all(
    ["1440-hero", "390-hero"].map(
      async (n) =>
        "data:image/png;base64," +
        (await readFile("docs/previews/" + n + ".png")).toString("base64"),
    ),
  );
  const font = (await readFile("site/assets/fraunces.woff2")).toString(
    "base64",
  );
  await p.setContent(
    "<style>@font-face{font-family:F;src:url(data:font/woff2;base64," +
      font +
      ") format('woff2')}*{box-sizing:border-box}body{margin:0;padding:48px;color:#25392b;background:#e8e4d7;font:14px system-ui}h1{font:58px F,Georgia;margin:0 0 29px;letter-spacing:-.05em}h1 span{display:inline-block;font:600 13px system-ui;letter-spacing:.13em;text-transform:uppercase;margin-left:20px}.screens{display:grid;grid-template-columns:1120px auto;gap:46px;align-items:start}figure{margin:0}figure:nth-child(2){width:338px}img{display:block;width:100%;border-radius:11px;outline:1px solid #2e352836;box-shadow:0 14px 40px #2c302225}figcaption{text-transform:uppercase;font-size:12px;letter-spacing:.15em;font-weight:650;margin-top:12px}</style><h1>Alder & Linen <span>Landing page preview</span></h1><div class='screens'>" +
      sources
        .map(
          (src, i) =>
            "<figure><img src='" +
            src +
            "'><figcaption>" +
            (i === 0 ? "Desktop · 1440 px" : "Mobile · 390 px") +
            "</figcaption></figure>",
        )
        .join("") +
      "</div>",
  );
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: "docs/Alder-Linen-Web.png" });
} finally {
  await b.close();
}
