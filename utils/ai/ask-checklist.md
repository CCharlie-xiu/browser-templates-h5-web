# AI 初始化必问（未答完不得写业务页）

按顺序问；用户未确认前只改配置草稿，不生成最终项目页。

## 1. 项目

- [ ] 做哪个？`promotion` / `portal` / **两个都要**

## 2. 主题切换（Theme）

本库默认 **仅浅色**（wuch 设计锚点）。问清：

- [ ] 是否只要默认浅色 `light`？（推荐：是）
- [ ] 密度档要开哪些？`comfortable`（舒适）/ `compact`（紧凑）— 默认真值：**两个都开**
- [ ] 是否需要第二套已批准主题包？（默认：**不需要**；禁止私自加深色默认皮）

写入：`config/project.switches.json` → `theme`、`densities`

## 3. 字体切换（Font）

- [ ] 启用哪些声部？`ui` / `edit` / `mono`（默认三个都开；正文默认 `ui`）
- [ ] 品牌标题是否强制 `edit`？（promotion 首屏常为是）

写入：`fonts`、`defaultFont`

## 4. 语言切换（Locale）— 必问数量与清单

1. 标准语言要 **几个**？
2. **具体是哪些**（代码表勾选）？
3. **默认语言**是哪一个？
4. 切换器是否在首屏露出？

| 代码 | 名称 |
| --- | --- |
| `zh-CN` | 简体中文 |
| `zh-TW` | 繁体中文（台湾） |
| `en` | English |
| `ja` | 日本語 |
| `ko` | 한국어 |
| `th` | ไทย |
| `vi` | Tiếng Việt |
| `id` | Bahasa Indonesia |
| `ms` | Bahasa Melayu |
| `pt-BR` | Português (Brasil) |
| `es` | Español |
| `ar` | العربية（RTL 需另确认） |

写入：`locales`、`defaultLocale`

## 5. 颜色（Color）— 语言问完后立刻问

**必须明示问：**

1. 沿用模版默认（冷白双表面 + 深松绿操作色），还是 **定制品牌色**？
2. 若定制：主操作色倾向？（绿系 / 蓝系 / 指定 hex）身份色（logo）是否与操作色分离？
3. 是否已有品牌手册 / 竞品参考？（有则记下，无则进入样式征集）
4. 颜色方案由谁出？  
   - **本仓库 AI 直接落 Token**，或  
   - **发给其他 AI**：生成标准提示词 → 对方交 JSON → 写入 `config/project.colors.json`

### 发给其他 AI（推荐路径）

```bash
node scripts/gen-style-prompt.mjs \
  --brand "产品名" \
  --project both \
  --category "一句话品类" \
  --audience "地区/人群" \
  --keywords "词1,词2,词3"
```

产物：`prompts/style-brief.filled.md`  
模版原文：`scripts/templates/style-brief.prompt.md`  
把 filled MD **全文**粘贴给其他 AI；回收其 JSON 后写入 `config/project.colors.json`，再决定是否覆盖 `shared/tokens.css`（空字段 = 沿用默认）。

禁止对方交付：整站无关皮、深色默认、紫渐变、第二套无映射 `:root`。

## 6. 确认回读

```text
项目: …
主题: light；密度: …
字体: …；默认字体: …
语言数: N；语言: …；默认: …
颜色: 默认 | 定制（操作色… / logo色… / 外援提示词已生成: 是/否）
切换器位置: …
```

确认后：

1. 写 `config/project.switches.json`
2. 颜色结论写 `config/project.colors.json`（或先生成 style prompt 等外援 JSON）
3. 台账：

```bash
node utils/neverfogetlog/append.mjs --type ask --tag switches -- "theme=…；locales=…；defaultLocale=…"
node utils/neverfogetlog/append.mjs --type ask --tag colors -- "默认|定制；action=…；brandAccent=…；prompt=prompts/style-brief.filled.md|none"
node utils/neverfogetlog/append.mjs --type decision --tag ask -- "用户确认：…"
```

4. 再 scaffold / new-page
