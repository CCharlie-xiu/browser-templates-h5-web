# 网站经验沉淀 → 模版 / utils 完整映射

来源：flash-html / wuch-design-canvas / 过往 H5·Web 交付；本仓库落地为可引用规范。

## 总表

| 经验点 | 进模版还是 utils | 落点 |
| --- | --- | --- |
| 语义化色彩 Token（双表面 / Ink / Pine / 状态三元组） | 模版真值 | `shared/tokens.css` |
| 半透明边框模拟物理边界（禁止死板纯色实线；任意项目） | 规范 + Token | `BORDER.md` + `--edge-*` |
| 控件等高 Equal Height | 模版真值 | `--control-h` + `.btn` / `.field .control` |
| 等宽数字 tabular-nums（时间、1/0 不跳宽） | 模版真值 | `body` / `.num` / `time` |
| 高精度骨架屏（行高块=--lh-*，图标圆=真实尺寸） | 模版组件 | `shared/patterns.css` `.sk*` |
| Shimmer 光扫（非整体闪烁） | 模版组件 | `@keyframes shimmer` |
| 黄金分割 / 垂直居中 | 模版布局 | `--phi`、`.golden`、`.vcenter` |
| 单向流程（闭环、不回头） | 模版组件 | `.flow` |
| 渐进披露 + 行内实时校验 | 模版组件 | `.disclose` / `.field` |
| 动效表达空间从属（非装饰乱动） | 规范 + Token | `--motion-1..4`；`MOTION.md` |
| 杜绝左右横跳、缩短视线距离 | 规范 | `UX.md` |
| Content Bleeding 禁止 | 规范 + CSS | `.no-bleed` |
| 专注用户心智模型 | 规范 | `UX.md` |
| 禁止 Arcbot 式中间层绕路 | 规范 | `DO-NOT.md` |
| 主题/密度/字体/语言切换 | 配置 + runtime | `config/project.switches.json` + `utils/runtime/switches.mjs` |
| AI 初始化必问（语言几个/哪些 → 再问颜色） | utils/ai | `utils/ai/ask-checklist.md` |
| 外援样式征集 MD 提示词 | scripts | `scripts/templates/style-brief.prompt.md` + `gen-style-prompt.mjs` |
| 颜色配置真值 | config | `config/project.colors.json` |
| 标准语言目录 | config | `config/locales.catalog.json` |
| **neverfogetlog 操作细节台账** | utils + 根文件 | `neverfogetlog.md` + `utils/neverfogetlog/*` |
| 技能引用 | utils | `utils/skills` |
| 格式搭建（marketing / promotion / portal） | utils | `utils/format`（marketing 以目录壳为准） |
| 内容推广介绍页（浅/深主题） | projects | `projects/marketing/` |
| 打包缓存戳（图/JS/CSS 统一时间戳） | scripts + config | `scripts/build.mjs` + `config/build.json` |
| JS/CSS 压缩 | build | esbuild minify JS；CSS 保守压缩 |
| 目录防串 / 框架预留 | 约定 | `utils/standards/STRUCTURE.md` + `apps/` |
| 旧页面改造前置盘点 | utils/ai | `utils/ai/refactor-inventory.prompt.md` |

## 三个项目怎么用

- **marketing**：内容推广介绍页真值 → 驾驶舱版式 + 浅/深主题 → 替换文案/图即可；推广任何内容直接用此目录  
- **promotion**：骨架首屏 → 单向「了解→下载」→ 行内校验 → 切换器 → 结论写入 neverfogetlog  
- **portal**：大厅等高卡片 → 侧/底栏不横跳 → 模块单向进入 → 配置/决策进 neverfogetlog  

## 设计步骤（必须一致）

任何新页 / 大改，严格按序；**不可跳步**。

```text
0. 开场查询台账
   node utils/neverfogetlog/query.mjs --latest 40
   node utils/neverfogetlog/query.mjs --type config,decision,test-url,ask

1. 初始化必问（utils/ai/ask-checklist.md）
   项目 / 主题 / 字体 / 语言个数·清单·默认 / **颜色（默认或定制）**
   若定制且走外援：node scripts/gen-style-prompt.mjs → 把 filled MD 发给其他 AI
   用户确认 → append type=ask|decision → 写 switches + project.colors.json

2. Token 取值（shared/tokens.css）
   不许另起 :root 主题

3. 结构声明（scaffold）
   project = marketing | promotion | portal
   new-page 生成后 append type=scaffold

4. 加载态先铺骨架（.sk* 对齐 --lh-*）

5. 真内容替换骨架（零跳动）

6. 交互只走单向 flow；校验用行内 field

7. 切换器挂 data-*（theme/density/font/lang）
   枚举只来自 project.switches.json

8. 交流拍板 / 创作编辑 / 非 git 细节
   立刻：node utils/neverfogetlog/append.mjs --type … --tag … -- "…"

9. 验收
   无 Content Bleeding、无左右横跳、动效只表达从属
   预览 URL 若变：append type=test-url

10. 发版打包（缓存）
    node scripts/build.mjs
    抽查 dist 内 HTML/CSS 引用含 ?v=<stamp>
    append type=config|change tag=build 记下 stamp
    规范：utils/standards/BUILD-CACHE.md

11. （可选）启用框架 —— 仅 portal 有强需求时
    先读 STRUCTURE.md；用户确认唯一栈 Vue|React
    append decision tag=apps → 写 apps/README.md 状态
    只在 apps/portal-web 初始化；Token 仍引用 shared/
    禁止在 projects/ 混入框架入口

12. 旧页面改造（非新建）—— 必要前置
    先发 refactor-inventory.prompt.md 盘点提示词；禁止直接改代码
    盘点：文件与布局 / 数据与状态 / 动效与反馈
    用户下改造指令后再改；append tag=refactor
```

