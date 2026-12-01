# 标准语言（Locale）

语言切换是一等公民：AI 初始化必须问清 **几个、哪些、默认哪一个**（见 `utils/ai/ask-checklist.md`）。

## 配置真值

项目级：`config/project.switches.json` 的 `locales` + `defaultLocale`。  
运行时：`utils/runtime/switches.mjs` 只允许切换到已登记 locale，禁止页面私增未登记语种。

## 文案

- 业务文案进 scaffold 的 `i18n` 字典或 `locales/*.json`（按项目）
- 切换器自身标签也走 i18n
- 数字/时间始终 `tabular-nums`，与语种无关
