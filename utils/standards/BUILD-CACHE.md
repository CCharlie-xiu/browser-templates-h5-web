# 打包与缓存（经验标准）

## 问题

静态资源（图 / JS / CSS）被浏览器或 CDN 强缓存时，发版后用户仍看到旧文件。  
**对策：构建产物与引用统一打时间戳（或内容哈希），更新即换址。**

## 本库约定

| 项 | 约定 |
| --- | --- |
| 构建入口 | `node scripts/build.mjs` → 产出 `dist/` |
| Pages 介绍页 | `npm run stamp:docs`（`build.mjs --docs`）→ **原地**打戳 `docs/` |
| 戳真值 | `dist/build-meta.json` 或 `docs/build-meta.json` 的 `stamp`（默认 `YYYYMMDDHHmmss`） |
| 默认模式 | `query`：`file.css?v=<stamp>`（图 / JS / CSS / 字体同理） |
| 可选模式 | `filename`：`file.<stamp>.css`（需改磁盘名） |
| HTML | 重写 `src` / `href` / `srcset` / `poster` / 本地 `content`（og:image） |
| CSS | 重写 `url(...)` 中的本地资源 |
| webmanifest | 重写 `icons[].src` |
| JS | 默认 **压缩**（esbuild minify；无 esbuild 则原样拷贝并 warning；`--docs` 不压缩） |
| CSS | 可选压缩（去注释与多余空白的保守压缩；或 esbuild；`--docs` 不压缩） |

## 禁止

- 生产 HTML 引用无戳的可变静态资源（开发 `serve` 预览可例外）
- 只用「改文件名但 HTML 忘改」的半截发版
- 把 secret 打进 stamp 或 meta

## AI / 发版步骤

```text
1. query neverfogetlog（看上次 stamp / test-url）
2. node scripts/build.mjs            # 业务壳 → dist/
   或 npm run stamp:docs             # GitHub Pages docs/ 原地打戳
3. 抽查 HTML / webmanifest 是否含 ?v=<stamp>
4. 部署 dist/（或 push docs/ 给 Pages）
5. append: type=config|test-url|change  tag=build  记下 stamp 与产物路径
```

## Vue 正式包额外门禁

启用 Vue/Vite 时必须剥离 JS 产物中的精确版本串（扫描「版本信息泄露」）。  
见 [`SECURITY-BUILD.md`](./SECURITY-BUILD.md) + 插件片段 `scripts/templates/vite-scrub-vue-version.plugin.mjs`。  
**不是**改 Server 响应头能解决的；残留应阻断构建。

## 经验摘要

- **图与包一体打戳**：只戳 JS 不戳图，封面图仍会脏缓存。
- **戳打在引用上**：源文件可保持稳定路径，便于比对；query 模式最省事。
- **JS 先压再戳**：减小体积；压缩用 esbuild，避免手写正则误伤。
- **meta 留档**：`build-meta.json` 方便回滚对照与 AI 查询。
- **Vue 版本勿进响应体**：正式包 scrub + 打 zip 再验；部署新 hash 后复扫。
