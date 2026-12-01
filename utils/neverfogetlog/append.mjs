#!/usr/bin/env node
/**
 * 在仓库根 neverfogetlog.md 顶部写入一条（时间倒序）
 * 用法:
 *   node utils/neverfogetlog/append.mjs --type decision --tag switches -- "语言定为 zh-CN+en"
 *   node utils/neverfogetlog/append.mjs --type config -- "PORT=5188"
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const logPath = path.join(root, "neverfogetlog.md");

const TYPES = new Set([
  "prod-url",
  "test-url",
  "config",
  "change",
  "decision",
  "talk",
  "edit",
  "ask",
  "scaffold",
  "skill",
]);

function today() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseArgs(argv) {
  const out = { type: "change", tags: [], text: "" };
  const args = argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--type") out.type = args[++i];
    else if (a === "--tag") out.tags.push(args[++i]);
    else if (a === "--date") out.date = args[++i];
    else if (a === "--") {
      out.text = args.slice(i + 1).join(" ").trim();
      break;
    } else if (!a.startsWith("--")) {
      out.text = args.slice(i).join(" ").trim();
      break;
    }
  }
  return out;
}

function main() {
  const opts = parseArgs(process.argv);
  if (!TYPES.has(opts.type)) {
    console.error(`非法 type: ${opts.type}\n允许: ${[...TYPES].join(", ")}`);
    process.exit(1);
  }
  if (!opts.text) {
    console.error("缺少 summary。例: append.mjs --type decision -- \"结论…\"");
    process.exit(1);
  }
  const tags = opts.tags.map((t) => `[${t.replace(/[\[\]]/g, "")}]`).join(" ");
  const summary = `${tags ? tags + " " : ""}${opts.text}`.replace(/\s+/g, " ").trim();
  const line = `${opts.date || today()} | ${opts.type} | ${summary}`;

  let prev = "";
  if (fs.existsSync(logPath)) prev = fs.readFileSync(logPath, "utf8");
  // 去掉文件头空行，保持纯条目倒序；若以 # 开头则保留标题块
  let header = "";
  let body = prev;
  if (prev.startsWith("#")) {
    const idx = prev.indexOf("\n");
    const second = prev.indexOf("\n\n");
    if (second !== -1 && prev.slice(0, second).includes("#")) {
      header = prev.slice(0, second + 2);
      body = prev.slice(second + 2);
    } else if (idx !== -1) {
      header = prev.slice(0, idx + 1) + "\n";
      body = prev.slice(idx + 1).replace(/^\n+/, "");
    }
  }
  const next = `${header}${line}\n${body.replace(/^\n+/, "")}`;
  fs.writeFileSync(logPath, next.endsWith("\n") ? next : next + "\n", "utf8");
  console.log(line);
}

main();
