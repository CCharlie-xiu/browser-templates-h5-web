# 浏览器模版【h5，web】

两个浏览器项目模版，**各自一套页面、全面适配**手机与桌面：

1. **promotion** — 推广页（含下载）
2. **portal** — 主应用大厅

## 快速开始

```bash
node scripts/new-page.mjs utils/format/scaffolds/promotion.json
node scripts/new-page.mjs utils/format/scaffolds/portal.json
node scripts/serve.mjs
```

- 推广：`http://127.0.0.1:5188/projects/promotion/`
- 大厅：`http://127.0.0.1:5188/projects/portal/`

经验沉淀与设计步骤：`utils/standards/EXPERIENCE.md`  
操作台账（AI 可查）：`neverfogetlog.md` ← `npm run log:query` / `log:append`  
发版打包（时间戳防缓存 + JS 压缩）：`npm run build` → `dist/`；预览 `npm run serve:dist`  
外援样式提示词：`npm run prompt:style -- --brand "产品名"` → `prompts/style-brief.filled.md`  
规范：`utils/standards/BUILD-CACHE.md` · 必问：`utils/ai/ask-checklist.md`

## 结构

```text
projects/promotion/   推广（含下载）
projects/portal/      大厅主应用
shared/               Token + 响应式组件
utils/skills/         技能引用
utils/format/         scaffold 生成
utils/ai/             AI 约定
```

AI 入口：[`AGENTS.md`](./AGENTS.md)
