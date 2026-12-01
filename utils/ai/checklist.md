# AI 开发清单

## 开场

```bash
node utils/neverfogetlog/query.mjs --latest 40
node utils/neverfogetlog/query.mjs --type config,decision,ask,test-url
```

## 旧页面改造（必要前置）

优化/重构**已有页**时：先发 / 先执行 `utils/ai/refactor-inventory.prompt.md` 的盘点提示词，**未盘点清楚禁止改代码**。  
新建页走 ask-checklist；旧页改造走 refactor-inventory。

## 初始化（挡板）

1. 执行 `utils/ai/ask-checklist.md`
2. 复述确认：主题 / 字体 / **语言个数与清单** / 默认语言
3. 写入 `config/project.switches.json` + `append --type ask|decision`
4. 未确认 → **停**

## 实现

1. 选定 `promotion` 或 `portal`
2. 改 scaffold → `new-page` → `append --type scaffold`
3. 挂 `initSwitches`；关键结论随时 `append`
4. 预览双端宽；切换器点验

## 禁止

- 拆 h5 / web；深色默认皮；未询问写死语种
- 交流结论只放聊天不写 neverfogetlog

