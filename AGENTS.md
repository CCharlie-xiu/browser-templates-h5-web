# AGENTS · 浏览器模版【h5，web】

面向 AI 开发的入口约定。先读本文件，再动代码。

## 目标

**三个项目模版**（一套页面全面适配，不拆 h5/web）：

| 项目 | 目录 | 用途 |
| --- | --- | --- |
| **marketing** | `projects/marketing/` | **内容推广介绍页**（驾驶舱版式 + 浅/深主题；推广任何内容直接用） |
| **promotion** | `projects/promotion/` | 纯净推广下载壳（示例文案可替换） |
| **portal** | `projects/portal/` | 纯净大厅壳（示例文案可替换） |

**模版 = 仓库本身**：用户 `git clone` 即可，不必再做 ZIP 分发。  
`docs/` = 本仓 GitHub Pages 介绍（跟 marketing 同构能力）；**任意内容推广以 `projects/marketing/` 为真值**。  
框架预留：`apps/*`（默认不装 Vue/React）。见 [`STRUCTURE.md`](./utils/standards/STRUCTURE.md)

设计纲领原文：[`utils/standards/MANIFEST.md`](./utils/standards/MANIFEST.md)  
完整映射与**必须一致的设计步骤**：[`utils/standards/EXPERIENCE.md`](./utils/standards/EXPERIENCE.md)

## 开场

```bash
node utils/neverfogetlog/query.mjs --latest 40
node utils/neverfogetlog/query.mjs --type config,decision,ask,test-url
```

本机 `git push` 须用 HTTP/1.1（代理易 Empty reply）：见 [`utils/standards/GIT-LOCAL.md`](./utils/standards/GIT-LOCAL.md)。

```bash
git -c http.version=HTTP/1.1 push
```

## 旧页面改造（必要）

优化现有页、不是从零新建时：先用 [`utils/ai/refactor-inventory.prompt.md`](./utils/ai/refactor-inventory.prompt.md) 做盘点，**先不改代码**。  
盘点清：文件与布局、数据与状态约束、按钮/列表/切换/滚动的动效与反馈；用户再下改造指令。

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
```

- 模版：`scripts/templates/style-brief.prompt.md`  
- 产出：`prompts/style-brief.filled.md`  
- 回收 JSON → `config/project.colors.json`

## 防串（框架预留）

1. `projects/` = 静态壳；`apps/` = 将来框架工程——禁止混在同一目录  
2. Token 只认 `shared/tokens.css`（+ colors 配置）——禁止第二套主题  
3. portal 只选 **一个** 栈（Vue **或** React）；未确认前不要在 `apps/` 初始化工程  

详见 `apps/README.md`。

## 目录要点

| 路径 | 干什么 |
| --- | --- |
| `projects/*` | 当前静态可交付 |
| `apps/*` | 框架预留（未启用） |
| `shared/` | 设计真值 |
| `neverfogetlog.md` | 操作细节台账 |
| `config/*` | switches / colors / build |
| `utils/standards/STRUCTURE.md` | 结构与防串 |
| `utils/standards/SECURITY-BUILD.md` | 正式包安全（含 Vue 版本泄露 scrub） |
| `scripts/templates/vite-scrub-vue-version.plugin.mjs` | Vue/Vite 打包插件片段 |

## 流程缩略

```text
query → ask（语言→颜色）→ 可选 style prompt
→ 写 switches/colors + append → scaffold（projects）→ 验收 → build 打戳
→ （仅当需要）确认唯一栈 → apps/portal-web 再启框架
```
