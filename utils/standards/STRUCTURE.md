# 仓库结构与防串规则

当前交付以 **静态页** 为主；**不默认安装 Vue/React**。  
框架应用仅预留在 `apps/`，上架前必须先定 **一个栈**，禁止双栈并行长期共存。

## 目录地图

```text
浏览器模版【h5，web】/
  shared/                 # 设计真值（tokens / base / components / patterns）
  config/                 # switches / colors / build / locales
  utils/                  # AI、skills、format、neverfogetlog、runtime、standards
  scripts/                # serve / new-page / build / gen-style-prompt
  projects/               # 【纯净模版壳】示例文案可替换
    marketing/            # 内容推广介绍页（浅/深主题；任意内容推广用此）
    promotion/
    portal/
  docs/                   # 【本仓介绍页】GitHub Pages；与 marketing 同构，非通用模版真值
    index.html
  apps/                   # 【预留】框架应用（未启用前禁止往业务里塞框架入口）
    README.md
    portal-web/
    promotion-web/
  dist/                   # 构建产物（gitignore）；禁止当源码依赖
  prompts/                # 外援样式 filled 提示词（*.filled.md gitignore）
  neverfogetlog.md
  AGENTS.md
```

## 逻辑（保持清晰）

| 区 | 角色 | 说明 |
| --- | --- | --- |
| 仓库本身 | 模版 | **`git clone` 即获取**；不必再维护 ZIP 下载包 |
| `projects/marketing/` | 内容推广真值 | 推广任何内容直接改此壳（主题切换 + 驾驶舱版式） |
| `projects/promotion|portal` | 下载壳 / 大厅壳 | 示例文案可替换 |
| `docs/` | 本仓 Pages | 只介绍本仓库；能力跟 marketing 对齐，但不替代 marketing |

## 职责边界

| 区 | 可以 | 不可以 |
| --- | --- | --- |
| `shared/` | Token、通用样式模式 | 写业务路由、接接口、放框架组件 |
| `projects/` | 静态 HTML 壳、scaffold 产物 | 放 `src/main.ts`、Vite 工程、`package.json` 子应用 |
| `apps/*/` | 唯一框架工程（将来） | 再复制一套 tokens；与 `projects/` 同目录混写 |
| `utils/` | 规范、脚本、AI 工具 | 业务页面 UI |
| `dist/` | build 输出 | 手改当源码；与源码目录互相 import |

## 防串三条（强制）

1. **`projects/` = 静态壳；`apps/` = 框架工程`**  
   同一业务不要在一个目录里既手写 `index.html` 又放框架 `src/`。
2. **Token 只认 `shared/tokens.css`（及 colors 配置覆盖）**  
   Vue/React 组件禁止另起第二套主题 `:root`。
3. **portal 只选一个栈**  
   不要长期并行 `portal-vue` + `portal-react`。promotion 无复杂态时继续静态即可。

## 何时启用 `apps/`

- promotion：一般不启用；静态 + `npm run build` 打戳足够。  
- portal：出现登录态、路由、多模块、接口联调时，再在 `apps/portal-web` 初始化框架。  
- 启用时：先改 `apps/README.md` 写明栈（Vue **或** React）与版本，再 `append` neverfogetlog，再装依赖。

## 与设计步骤的衔接

静态路径仍走 `EXPERIENCE.md` 步骤 0～10。  
启用框架时追加：

```text
11. 确认栈（唯一）→ 写入 apps/README.md + neverfogetlog
12. 在 apps/portal-web 初始化工程，只引用 shared Token
13. 框架 build 产物进入 dist 约定目录，仍打缓存戳
```
