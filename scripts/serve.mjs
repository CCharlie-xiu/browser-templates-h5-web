#!/usr/bin/env node
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = process.env.DIST
  ? path.join(repoRoot, "dist")
  : repoRoot;
const port = Number(process.env.PORT || (process.env.DIST ? 5189 : 5188));

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".webm": "video/webm",
};

function resolveFile(urlPath) {
  const rel = urlPath === "/" ? "/README.md" : urlPath;
  let file = path.normalize(path.join(root, rel));
  if (!file.startsWith(root)) return null;

  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    file = path.join(file, "index.html");
  } else if (urlPath.endsWith("/")) {
    file = path.normalize(path.join(root, urlPath, "index.html"));
  }
  return file.startsWith(root) ? file : null;
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const file = resolveFile(urlPath);
  if (!file) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(`Not found: ${urlPath}\n\n试: /projects/promotion/ 或 /projects/portal/`);
      return;
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`预览 http://127.0.0.1:${port}/`);
  console.log(`promotion http://127.0.0.1:${port}/projects/promotion/`);
  console.log(`portal    http://127.0.0.1:${port}/projects/portal/`);
});
