#!/usr/bin/env node
/**
 * 查询仓库根 neverfogetlog.md（AI 开场 / 核对配置用）
 * 用法见 SCHEMA.md
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const logPath = path.join(root, "neverfogetlog.md");

function parseLine(line) {
  const m = line.match(/^(\d{4}-\d{2}-\d{2})\s*\|\s*([a-z0-9-]+)\s*\|\s*(.*)$/i);
  if (!m) return null;
  const summary = m[3].trim();
  const tags = [...summary.matchAll(/\[([^\]]+)\]/g)].map((x) => x[1].toLowerCase());
  return { date: m[1], type: m[2].toLowerCase(), summary, tags, raw: line };
}

function loadEntries() {
  if (!fs.existsSync(logPath)) return [];
  return fs
    .readFileSync(logPath, "utf8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map(parseLine)
    .filter(Boolean);
}

function parseArgs(argv) {
  const out = { latest: null, types: null, tag: null, q: null, date: null, json: false };
  const args = argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--latest") out.latest = Number(args[++i]);
    else if (a === "--type") out.types = args[++i].split(",").map((s) => s.trim().toLowerCase());
    else if (a === "--tag") out.tag = args[++i].toLowerCase();
    else if (a === "--q") out.q = args[++i];
    else if (a === "--date") out.date = args[++i];
    else if (a === "--json") out.json = true;
    else if (a === "--help") out.help = true;
  }
  return out;
}

function main() {
  const opts = parseArgs(process.argv);
  if (opts.help) {
    console.log(`node utils/neverfogetlog/query.mjs [--latest N] [--type a,b] [--tag x] [--q re] [--date YYYY-MM-DD] [--json]`);
    return;
  }
  let rows = loadEntries();
  if (opts.date) rows = rows.filter((r) => r.date === opts.date);
  if (opts.types?.length) rows = rows.filter((r) => opts.types.includes(r.type));
  if (opts.tag) rows = rows.filter((r) => r.tags.includes(opts.tag));
  if (opts.q) {
    const re = new RegExp(opts.q, "i");
    rows = rows.filter((r) => re.test(r.raw));
  }
  if (opts.latest != null && !Number.isNaN(opts.latest)) rows = rows.slice(0, opts.latest);

  if (opts.json) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }
  if (!rows.length) {
    console.log("(no matches)");
    return;
  }
  for (const r of rows) console.log(r.raw);
}

main();
