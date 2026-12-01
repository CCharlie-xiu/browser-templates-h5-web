#!/usr/bin/env node
/**
 * 生成「发给其他 AI」的样式征集 MD 提示词
 * 用法:
 *   node scripts/gen-style-prompt.mjs
 *   node scripts/gen-style-prompt.mjs --brand 示例产品 --project both --out prompts/style-brief.filled.md
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = path.join(root, "scripts/templates/style-brief.prompt.md");

function parseArgs(argv) {
  const out = {
    brand: "（填写产品名）",
    project: "both",
    category: "（一句话品类）",
    audience: "（地区/人群）",
    keywords: "（3～6 个关键词）",
    avoid: "紫渐变、深色默认皮、奶油陶土风",
    refs: "（可选）",
    out: path.join(root, "prompts/style-brief.filled.md"),
  };
  const args = argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--brand") out.brand = args[++i];
    else if (a === "--project") out.project = args[++i];
    else if (a === "--category") out.category = args[++i];
    else if (a === "--audience") out.audience = args[++i];
    else if (a === "--keywords") out.keywords = args[++i];
    else if (a === "--avoid") out.avoid = args[++i];
    else if (a === "--refs") out.refs = args[++i];
    else if (a === "--out") out.out = path.resolve(root, args[++i]);
  }
  return out;
}

function loadSwitches() {
  const p = path.join(root, "config/project.switches.json");
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function fill(tpl, map) {
  return tpl.replace(/\{\{(\w+)\}\}/g, (_, k) =>
    map[k] != null ? String(map[k]) : `{{${k}}}`
  );
}

function main() {
  const opts = parseArgs(process.argv);
  const sw = loadSwitches();
  const projectLabel =
    opts.project === "both"
      ? "promotion + portal"
      : opts.project === "promotion" || opts.project === "portal"
        ? opts.project
        : opts.project;

  const map = {
    project: projectLabel,
    brand: opts.brand,
    category: opts.category,
    audience: opts.audience,
    locales: (sw.locales || []).join(", "),
    defaultLocale: sw.defaultLocale || "zh-CN",
    densities: (sw.densities || []).join(", "),
    fonts: (sw.fonts || []).join(", "),
    keywords: opts.keywords,
    avoid: opts.avoid,
    refs: opts.refs,
  };

  const tpl = fs.readFileSync(templatePath, "utf8");
  // 生成件去掉「使用方式」导语，直接可粘贴给别的 AI
  const body = tpl.replace(
    /^# 项目样式征集提示词[\s\S]*?---\n\n/,
    "# 项目样式征集\n\n"
  );
  const md = fill(body, map);
  fs.mkdirSync(path.dirname(opts.out), { recursive: true });
  fs.writeFileSync(opts.out, md, "utf8");
  console.log(`[gen-style-prompt] → ${path.relative(root, opts.out)}`);
  console.log("把该 MD 全文发给其他 AI；回收其 JSON 后写入 config/project.colors.json");
}

main();
