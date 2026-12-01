# AGENTS · 浏览器模版【h5，web】

面向 AI 开发的入口约定。先读本文件，再动代码。

## 目标

**两个项目模版**（一套页面全面适配，不拆 h5/web）：

| 项目 | 目录 | 用途 |
| --- | --- | --- |
| **promotion** | `projects/promotion/` | 推广页（含下载） |
| **portal** | `projects/portal/` | 主应用大厅 |

完整映射与设计步骤：[`utils/standards/EXPERIENCE.md`](./utils/standards/EXPERIENCE.md)

## 开场

```bash
node utils/neverfogetlog/query.mjs --latest 40
node utils/neverfogetlog/query.mjs --type config,decision,ask,test-url
```

## 强制：初始化先问

未完成 [`utils/ai/ask-checklist.md`](./utils/ai/ask-checklist.md) 不得生成业务页。顺序：

1. 项目  
2. 主题 / 密度  
3. 字体  
4. **语言**（几个 / 哪些 / 默认）  
5. **颜色**（默认 Token 或定制；是否生成外援样式 MD）

确认后写：`config/project.switches.json` + `config/project.colors.json`，并 `append`。

### 发给其他 AI 的样式提示词

```bash
npm run prompt:style -- --brand "产品名" --project both --category "品类" --audience "人群"
# 或: node scripts/gen-style-prompt.mjs --brand "…"
```

- 模版：`scripts/templates/style-brief.prompt.md`  
- 产出：`prompts/style-brief.filled.md`（把全文粘贴给其他 AI）  
- 回收 JSON → `config/project.colors.json`

## 目录要点

| 路径 | 干什么 |
| --- | --- |
| `neverfogetlog.md` | 操作细节台账 |
| `config/project.switches.json` | 主题/字体/语言 |
| `config/project.colors.json` | 颜色 Token 配置 |
| `scripts/templates/style-brief.prompt.md` | 外援样式 MD 模版 |
| `scripts/gen-style-prompt.mjs` | 生成 filled 提示词 |

## 流程缩略

```text
query → ask（含语言→颜色）→ 可选 gen-style-prompt 外援
→ 写 switches/colors + append → scaffold → 验收 → build 打戳
```
