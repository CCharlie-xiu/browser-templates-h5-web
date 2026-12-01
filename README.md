# 浏览器模版【h5，web】

两个浏览器项目模版，**各自一套页面、全面适配**手机与桌面：

1. **promotion** — 推广页（含下载）· 静态主路径  
2. **portal** — 主应用大厅 · 静态壳  

框架区 `apps/` **仅预留**（默认不装 Vue/React）。防串约定见 `utils/standards/STRUCTURE.md`。

## 快速开始

```bash
node scripts/new-page.mjs utils/format/scaffolds/promotion.json
node scripts/new-page.mjs utils/format/scaffolds/portal.json
node scripts/serve.mjs
```

- 本机推广：`http://127.0.0.1:5188/projects/promotion/`
- 本机大厅：`http://127.0.0.1:5188/projects/portal/`
- **GitHub Pages 下载页**：https://ccharlie-xiu.github.io/browser-templates-h5-web/
- 仓库：https://github.com/CCharlie-xiu/browser-templates-h5-web

经验与设计步骤：`utils/standards/EXPERIENCE.md`  
结构防串：`utils/standards/STRUCTURE.md`  
台账：`neverfogetlog.md` ← `npm run log:query` / `log:append`  
打包防缓存：`npm run build` → `dist/`；`npm run serve:dist`  
外援样式提示词：`npm run prompt:style -- --brand "产品名"`

## 结构

```text
projects/promotion|portal   静态可交付（当前）
apps/portal-web|…           框架预留（未启用）
shared/                     Token 真值
utils/                      AI / skills / format / neverfogetlog / standards
config/                     switches / colors / build
scripts/                    serve / build / style prompt
dist/                       构建产物
```

AI 入口：[`AGENTS.md`](./AGENTS.md)
