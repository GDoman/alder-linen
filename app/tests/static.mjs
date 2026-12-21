import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
const root = resolve("dist");
createServer(async (req, res) => {
  try {
    const url = decodeURIComponent(
      new URL(req.url, "http://127.0.0.1").pathname,
    );
    const file = resolve(root, "." + (extname(url) ? url : "/index.html"));
    if (!file.startsWith(root + sep)) throw Error();
    const data = await readFile(file);
    const mime = {
      ".html": "text/html;charset=utf-8",
      ".js": "text/javascript",
      ".css": "text/css",
      ".ttf": "font/ttf",
      ".jpg": "image/jpeg",
      ".png": "image/png",
      ".json": "application/json",
    };
    res.writeHead(200, {
      "Content-Type": mime[extname(file)] || "application/octet-stream",
    });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(4199, "127.0.0.1");
