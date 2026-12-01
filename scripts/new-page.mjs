#!/usr/bin/env node
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildFromScaffold, loadScaffold } from "../utils/format/scaffold.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const input = process.argv[2];

if (!input) {
  console.error("用法: node scripts/new-page.mjs <scaffold.json>");
  console.error("例:   node scripts/new-page.mjs utils/format/scaffolds/promotion.json");
  process.exit(1);
}

const abs = path.isAbsolute(input) ? input : path.join(root, input);
const scaffold = loadScaffold(abs);
const outs = buildFromScaffold(scaffold, root);
console.log("已生成:");
for (const f of outs) console.log(" -", path.relative(root, f));
