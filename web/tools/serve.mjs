import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
const root = resolve(process.argv[2] || "site");
const port = Number(process.env.PORT || 4209);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".png": "image/png",
  ".ttf": "font/ttf",
  ".json": "application/json",
  ".ico": "image/x-icon",
};
createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(
      new URL(req.url, "http://127.0.0.1").pathname,
    );
    const route =
      pathname === "/"
        ? "/index.html"
        : /^\/demo(?:\/|$)/.test(pathname) && !extname(pathname)
          ? "/demo/index.html"
          : pathname;
    const file = resolve(root, "." + route);
    if (!file.startsWith(root + sep) || !types[extname(file)])
      throw new Error();
    const data = await readFile(file);
    res
      .writeHead(200, {
        "content-type": types[extname(file)],
        "x-content-type-options": "nosniff",
        "cache-control": "no-store",
      })
      .end(data);
  } catch {
    res.writeHead(404).end("Not found");
  }
}).listen(port, "127.0.0.1", () =>
  console.log("Alder & Linen preview: http://127.0.0.1:" + port),
);
