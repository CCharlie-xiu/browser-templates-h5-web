# 浏览器模版【h5，web】

**纯净可下载模版**（用法类似 Vue / React 脚手架）：解压后替换示例文案即可。

营销与下载站在 `docs/`（GitHub Pages），**不污染** `projects/` 模版壳。

## 下载

- 站点：https://ccharlie-xiu.github.io/browser-templates-h5-web/
- ZIP：站点内「下载模版」或仓库 `docs/download/browser-templates-latest.zip`
- 仓库：https://github.com/CCharlie-xiu/browser-templates-h5-web

```bash
npm run pack   # 重新打纯净 ZIP（不含 docs）
```

## 模版内快速开始

```bash
node scripts/new-page.mjs utils/format/scaffolds/promotion.json
node scripts/new-page.mjs utils/format/scaffolds/portal.json
node scripts/serve.mjs
```

- 推广壳：`/projects/promotion/`（示例产品，可替换）
- 大厅壳：`/projects/portal/`

## 结构

```text
projects/     纯净模版壳（promotion / portal）
shared/       Token 真值
utils/        AI 标准 / neverfogetlog / build
docs/         下载站（Pages）；与模版分离
apps/         框架预留（默认不装）
```

约定：`AGENTS.md` · `utils/standards/STRUCTURE.md`
