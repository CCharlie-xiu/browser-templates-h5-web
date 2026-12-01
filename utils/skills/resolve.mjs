#!/usr/bin/env node
/**
 * 技能引用解析：把 @skill:<id> / <id> 解析为可读路径与元数据。
 * 用法：
 *   node utils/skills/resolve.mjs wuch-design-canvas
 *   node utils/skills/resolve.mjs --list
 *   node utils/skills/resolve.mjs --check
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const registryPath = path.join(__dirname, "registry.json");

function expandHome(p) {
  if (!p) return p;
  if (p.startsWith("~/")) return path.join(os.homedir(), p.slice(2));
  return p;
}

function loadRegistry() {
  return JSON.parse(fs.readFileSync(registryPath, "utf8"));
}

function normalizeId(raw) {
  return String(raw || "")
    .trim()
    .replace(/^@skill:/i, "");
}

function resolveSkill(id) {
  const reg = loadRegistry();
  const skill = reg.skills.find((s) => s.id === id);
  if (!skill) {
    const known = reg.skills.map((s) => s.id).join(", ");
    throw new Error(`未知技能 id: ${id}\n已知: ${known}`);
  }
  const paths = {};
  for (const [k, v] of Object.entries(skill.paths || {})) {
    const abs = expandHome(v);
    paths[k] = {
      declared: v,
      absolute: abs,
      exists: fs.existsSync(abs),
    };
  }
  return { ...skill, paths };
}

function listSkills() {
  const reg = loadRegistry();
  for (const s of reg.skills) {
    console.log(`${s.id}\t${s.kind}\t${s.role}`);
  }
}

function checkAll() {
  const reg = loadRegistry();
  let missing = 0;
  for (const s of reg.skills) {
    const r = resolveSkill(s.id);
    for (const [k, info] of Object.entries(r.paths)) {
      const mark = info.exists ? "OK" : "MISSING";
      if (!info.exists) missing += 1;
      console.log(`[${mark}] ${s.id}.${k} → ${info.absolute}`);
    }
  }
  process.exitCode = missing ? 1 : 0;
}

function main(argv) {
  const args = argv.slice(2);
  if (args.includes("--list") || args.length === 0) {
    listSkills();
    return;
  }
  if (args.includes("--check")) {
    checkAll();
    return;
  }
  const id = normalizeId(args[0]);
  const result = resolveSkill(id);
  console.log(JSON.stringify(result, null, 2));
}

main(process.argv);
