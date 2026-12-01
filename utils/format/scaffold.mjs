#!/usr/bin/env node
/**
 * 格式搭建：scaffold JSON → projects/{promotion|portal}/index.html
 * 两个项目模版；各自一套 HTML，响应式全面适配（不分 h5/web）。
 */
import fs from "node:fs";
import path from "node:path";

const PROJECTS = new Set(["promotion", "portal"]);

function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function skillComment(scaffold) {
  return (scaffold.skills || []).map((id) => `@skill:${id}`).join(" ");
}

function head(scaffold, title) {
  return `<!DOCTYPE html>
<html lang="${esc(scaffold.meta?.lang || "zh-CN")}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="description" content="${esc(scaffold.meta?.description || "")}" />
  <title>${esc(title)}</title>
  <!-- project: ${esc(scaffold.project)} | skills: ${esc(skillComment(scaffold))} -->
  <link rel="stylesheet" href="../../shared/tokens.css" />
  <link rel="stylesheet" href="../../shared/base.css" />
  <link rel="stylesheet" href="../../shared/components.css" />
  <link rel="stylesheet" href="../../shared/patterns.css" />
</head>`;
}

function renderPromotion(scaffold) {
  const stores = (scaffold.stores || [])
    .map((s) => `<a class="btn btn--store" href="${esc(s.href)}">${esc(s.label)}</a>`)
    .join("\n          ");
  const points = (scaffold.points || [])
    .map((p) => `<li><strong>${esc(p.title)}</strong><span>${esc(p.body)}</span></li>`)
    .join("\n          ");

  return `${head(scaffold, scaffold.meta?.title || scaffold.brand || "推广页")}
<body>
  <main class="page page--promotion">
    <div class="hero">
      <div class="hero__copy">
        <span class="chip">promotion</span>
        <h1 class="brand">${esc(scaffold.brand)}</h1>
        <p class="lede">${esc(scaffold.lede)}</p>
        <div class="cta-row">
          <a class="btn btn--primary" href="${esc(scaffold.primaryCta?.href || "#download")}">${esc(scaffold.primaryCta?.label || "立即下载")}</a>
          ${
            scaffold.secondaryCta
              ? `<a class="btn btn--ghost" href="${esc(scaffold.secondaryCta.href)}">${esc(scaffold.secondaryCta.label)}</a>`
              : ""
          }
        </div>
      </div>
      <div class="hero__visual" aria-hidden="true"></div>
    </div>
    ${
      stores
        ? `<section class="section" id="download">
      <h2>下载</h2>
      <div class="store-row">
          ${stores}
      </div>
    </section>`
        : ""
    }
    ${
      points
        ? `<section class="section" id="features">
      <h2>亮点</h2>
      <ul class="meta-list">
          ${points}
      </ul>
    </section>`
        : ""
    }
    <footer class="foot">${esc(scaffold.footer || "")}</footer>
  </main>
</body>
</html>
`;
}

function renderPortal(scaffold) {
  const modules = (scaffold.modules || [])
    .map(
      (m) => `<a class="hall-card" href="${esc(m.href || "#")}">
          <strong>${esc(m.title)}</strong>
          <span>${esc(m.body || "")}</span>
        </a>`
    )
    .join("\n        ");
  const nav = (scaffold.nav || [])
    .map(
      (n, i) =>
        `<a class="portal-nav__item${i === 0 ? " is-active" : ""}" href="${esc(n.href || "#")}">${esc(n.label)}</a>`
    )
    .join("\n        ");

  return `${head(scaffold, scaffold.meta?.title || scaffold.brand || "Portal")}
<body>
  <div class="page page--portal">
    <header class="portal-topbar">
      <div class="portal-topbar__brand">${esc(scaffold.brand)}</div>
      <div class="portal-topbar__meta">${esc(scaffold.userLabel || "未登录")}</div>
    </header>
    <div class="portal-shell">
      <nav class="portal-nav" aria-label="主导航">
        ${nav || `<a class="portal-nav__item is-active" href="#hall">大厅</a>`}
      </nav>
      <main class="portal-main" id="hall">
        <div class="portal-main__head">
          <h1>${esc(scaffold.hallTitle || "大厅")}</h1>
          <p>${esc(scaffold.lede || "")}</p>
        </div>
        <div class="hall-grid">
        ${modules || `<div class="hall-card"><strong>空大厅</strong><span>在 scaffold.modules 填入入口</span></div>`}
        </div>
      </main>
    </div>
    <nav class="portal-tabbar" aria-label="底部导航">
      ${(scaffold.nav || [{ label: "大厅", href: "#hall" }])
        .slice(0, 5)
        .map(
          (n, i) =>
            `<a class="portal-tabbar__item${i === 0 ? " is-active" : ""}" href="${esc(n.href || "#")}">${esc(n.label)}</a>`
        )
        .join("\n      ")}
    </nav>
  </div>
</body>
</html>
`;
}

function renderPage(scaffold) {
  if (scaffold.project === "promotion") return renderPromotion(scaffold);
  if (scaffold.project === "portal") return renderPortal(scaffold);
  throw new Error(`未知 project: ${scaffold.project}（仅 promotion | portal）`);
}

export function buildFromScaffold(scaffold, rootDir) {
  if (scaffold.platform || scaffold.kind === "download" || scaffold.kind === "landing") {
    console.warn(
      "[warn] 旧字段 platform/kind=download|landing 已废弃；请用 project: promotion | portal"
    );
  }
  const project = scaffold.project;
  if (!PROJECTS.has(project)) {
    throw new Error(`scaffold.project 必须是 promotion 或 portal，收到: ${project}`);
  }
  const dir = path.join(rootDir, "projects", project);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "index.html");
  fs.writeFileSync(file, renderPage(scaffold), "utf8");
  return [file];
}

export function loadScaffold(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const data = JSON.parse(raw);
  if (data.format !== "browser-page@2" && data.format !== "browser-page@1") {
    throw new Error(`不支持的 format: ${data.format}`);
  }
  // 兼容误用 kind 当 project
  if (!data.project && (data.kind === "promotion" || data.kind === "portal")) {
    data.project = data.kind;
  }
  return data;
}
