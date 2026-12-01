#!/usr/bin/env node
/**
 * 打包 → dist/；图片与 JS/CSS 引用统一打时间戳，避免缓存脏读；可选压缩 JS/CSS。
 * Pages 介绍页：node scripts/build.mjs --docs（原地打戳 docs/，不压缩、不进 dist）
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(
  fs.readFileSync(path.join(root, "config/build.json"), "utf8")
);
const docsOnly = process.argv.includes("--docs");

const outDir = path.join(root, cfg.outDir || "dist");
const exts = new Set((cfg.extensions || []).map((e) => e.toLowerCase()));

function stampNow() {
  if (cfg.stamp === "epoch") return String(Date.now());
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return (
    `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}` +
    `${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`
  );
}

function rmrf(p) {
  fs.rmSync(p, { recursive: true, force: true });
}

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const name of fs.readdirSync(src)) {
    if (name === "node_modules" || name === ".git") continue;
    const from = path.join(src, name);
    const to = path.join(dest, name);
    const st = fs.statSync(from);
    if (st.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

function isLocalAsset(url) {
  if (!url || url.startsWith("data:") || url.startsWith("blob:")) return false;
  if (/^https?:\/\//i.test(url) || url.startsWith("//")) return false;
  if (url.startsWith("#") || url.startsWith("mailto:") || url.startsWith("tel:"))
    return false;
  const clean = url.split("?")[0].split("#")[0];
  const ext = path.extname(clean).toLowerCase();
  return exts.has(ext);
}

function withStamp(url, stamp) {
  if (!isLocalAsset(url)) return url;
  if (cfg.stampMode === "filename") {
    const [base, hash = ""] = url.split("#");
    const [file, qs] = base.split("?");
    const ext = path.extname(file);
    const stem = file.slice(0, file.length - ext.length);
    const next = `${stem}.${stamp}${ext}`;
    return `${next}${qs ? `?${qs}` : ""}${hash ? `#${hash}` : ""}`;
  }
  // query mode
  const [base, hash = ""] = url.split("#");
  const [file, qs] = base.split("?");
  const params = new URLSearchParams(qs || "");
  params.set("v", stamp);
  return `${file}?${params.toString()}${hash ? `#${hash}` : ""}`;
}

function stampHtml(html, stamp) {
  let out = html;
  out = out.replace(
    /\b(src|href|poster|content)=["']([^"']+)["']/gi,
    (full, attr, url) => {
      if (attr.toLowerCase() === "content" && !isLocalAsset(url)) return full;
      return `${attr}="${withStamp(url, stamp)}"`;
    }
  );
  out = out.replace(/\bsrcset=["']([^"']+)["']/gi, (full, value) => {
    const next = value
      .split(",")
      .map((part) => {
        const bits = part.trim().split(/\s+/);
        if (!bits[0]) return part;
        bits[0] = withStamp(bits[0], stamp);
        return bits.join(" ");
      })
      .join(", ");
    return `srcset="${next}"`;
  });
  return out;
}

function stampManifest(raw, stamp) {
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return raw;
  }
  if (Array.isArray(data.icons)) {
    data.icons = data.icons.map((icon) => {
      if (!icon || typeof icon.src !== "string") return icon;
      return { ...icon, src: withStamp(icon.src, stamp) };
    });
  }
  return JSON.stringify(data, null, 2) + "\n";
}

function stampTree(targetDir, stamp, { writeMeta = true } = {}) {
  for (const file of walk(targetDir)) {
    const ext = path.extname(file).toLowerCase();
    if (ext === ".html") {
      const html = fs.readFileSync(file, "utf8");
      fs.writeFileSync(file, stampHtml(html, stamp), "utf8");
    } else if (ext === ".css") {
      const css = fs.readFileSync(file, "utf8");
      fs.writeFileSync(file, stampCss(css, stamp), "utf8");
    } else if (ext === ".webmanifest" || file.endsWith("manifest.json")) {
      const raw = fs.readFileSync(file, "utf8");
      fs.writeFileSync(file, stampManifest(raw, stamp), "utf8");
    }
  }
  if (writeMeta) {
    const meta = {
      stamp,
      stampMode: cfg.stampMode || "query",
      builtAt: new Date().toISOString(),
      target: path.relative(root, targetDir),
      docsOnly: true,
    };
    fs.writeFileSync(
      path.join(targetDir, "build-meta.json"),
      JSON.stringify(meta, null, 2) + "\n",
      "utf8"
    );
  }
}

function stampCss(css, stamp) {
  return css.replace(/url\(([^)]+)\)/gi, (full, inner) => {
    let raw = inner.trim().replace(/^['"]|['"]$/g, "");
    if (!isLocalAsset(raw)) return full;
    const stamped = withStamp(raw, stamp);
    const quote = inner.trim().startsWith("'")
      ? "'"
      : inner.trim().startsWith('"')
        ? '"'
        : "";
    return `url(${quote}${stamped}${quote})`;
  });
}

function minifyCssBasic(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

function minifyJsWithEsbuild(filePath) {
  const cli = spawnSync(
    "npx",
    ["--yes", "esbuild", filePath, "--minify", `--outfile=${filePath}`, "--allow-overwrite"],
    { cwd: root, encoding: "utf8" }
  );
  if (cli.status === 0) return true;
  if (cli.stderr) console.warn(String(cli.stderr).slice(0, 400));
  return false;
}

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

function renameForFilenameMode(filePath, stamp) {
  const ext = path.extname(filePath);
  if (!exts.has(ext.toLowerCase())) return filePath;
  if (filePath.endsWith("index.html") || filePath.endsWith("build-meta.json"))
    return filePath;
  const stem = filePath.slice(0, filePath.length - ext.length);
  if (stem.endsWith(`.${stamp}`)) return filePath;
  const next = `${stem}.${stamp}${ext}`;
  fs.renameSync(filePath, next);
  return next;
}

function main() {
  const stamp = stampNow();

  if (docsOnly) {
    const docsDir = path.join(root, "docs");
    if (!fs.existsSync(docsDir)) {
      console.error("[build] docs/ 不存在");
      process.exit(1);
    }
    stampTree(docsDir, stamp, { writeMeta: true });
    console.log(`[build] docs stamped  stamp=${stamp}  mode=${cfg.stampMode || "query"}`);
    console.log(`[build] meta docs/build-meta.json`);
    return;
  }

  rmrf(outDir);
  ensureDir(outDir);

  for (const proj of cfg.projects || []) {
    copyDir(path.join(root, "projects", proj), path.join(outDir, "projects", proj));
  }
  for (const rel of cfg.copy || []) {
    copyDir(path.join(root, rel), path.join(outDir, rel));
  }

  const files = walk(outDir);

  // minify first (paths stable), then stamp references
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (cfg.minifyJs && (ext === ".js" || ext === ".mjs")) {
      const ok = minifyJsWithEsbuild(file);
      if (!ok) {
        console.warn(`[build] JS 未压缩（无 esbuild）: ${path.relative(outDir, file)}`);
      }
    }
    if (cfg.minifyCss && ext === ".css") {
      const css = fs.readFileSync(file, "utf8");
      fs.writeFileSync(file, minifyCssBasic(css), "utf8");
    }
  }

  if (cfg.stampMode === "filename") {
    for (const file of walk(outDir)) {
      renameForFilenameMode(file, stamp);
    }
  }

  stampTree(outDir, stamp, { writeMeta: false });

  const meta = {
    stamp,
    stampMode: cfg.stampMode || "query",
    builtAt: new Date().toISOString(),
    projects: cfg.projects || [],
    minifyJs: !!cfg.minifyJs,
    minifyCss: !!cfg.minifyCss,
    outDir: path.relative(root, outDir),
  };
  fs.writeFileSync(
    path.join(outDir, "build-meta.json"),
    JSON.stringify(meta, null, 2) + "\n",
    "utf8"
  );

  console.log(`[build] ok → ${meta.outDir}/  stamp=${stamp}  mode=${meta.stampMode}`);
  console.log(`[build] meta ${meta.outDir}/build-meta.json`);
}

main();
