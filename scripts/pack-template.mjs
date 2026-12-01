#!/usr/bin/env node
/**
 * 打包「纯净模版」ZIP → docs/download/browser-templates-latest.zip
 * 不含 docs/ 营销站、.git、dist、node_modules、prompts filled
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "docs/download");
const outZip = path.join(outDir, "browser-templates-latest.zip");
const stagingName = "browser-templates-h5-web";
const staging = path.join(root, ".pack-staging", stagingName);

const INCLUDE = [
  "AGENTS.md",
  "README.md",
  "package.json",
  ".gitignore",
  "neverfogetlog.md",
  "config",
  "projects",
  "shared",
  "scripts",
  "utils",
  "apps",
  "prompts",
  ".cursor",
];

const EXCLUDE_ARGS = [
  "-x",
  "*.filled.md",
  "-x",
  "*/node_modules/*",
  "-x",
  "*/.DS_Store",
];

function rmrf(p) {
  fs.rmSync(p, { recursive: true, force: true });
}

function copy(src, dest) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.cpSync(src, dest, {
      recursive: true,
      filter: (p) => !p.includes("node_modules") && !p.endsWith(".filled.md"),
    });
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function main() {
  rmrf(path.join(root, ".pack-staging"));
  fs.mkdirSync(staging, { recursive: true });
  fs.mkdirSync(outDir, { recursive: true });

  for (const rel of INCLUDE) {
    const from = path.join(root, rel);
    if (!fs.existsSync(from)) continue;
    copy(from, path.join(staging, rel));
  }

  // 纯净说明：模版内 README 指向用户替换示例
  const note = path.join(staging, "TEMPLATE.md");
  fs.writeFileSync(
    note,
    `# 纯净模版包

本 ZIP 不含 docs/ 营销站。从 scaffold 替换「示例产品」文案开始：

\`\`\`bash
node scripts/new-page.mjs utils/format/scaffolds/promotion.json
node scripts/new-page.mjs utils/format/scaffolds/portal.json
node scripts/serve.mjs
\`\`\`

先读 AGENTS.md 与 utils/ai/ask-checklist.md。
`,
    "utf8"
  );

  if (fs.existsSync(outZip)) fs.unlinkSync(outZip);
  const r = spawnSync(
    "zip",
    ["-r", outZip, stagingName, ...EXCLUDE_ARGS],
    { cwd: path.join(root, ".pack-staging"), encoding: "utf8" }
  );
  if (r.status !== 0) {
    console.error(r.stderr || r.stdout);
    process.exit(1);
  }
  rmrf(path.join(root, ".pack-staging"));
  const kb = Math.round(fs.statSync(outZip).size / 1024);
  console.log(`[pack] → docs/download/browser-templates-latest.zip (${kb} KB)`);
}

main();
