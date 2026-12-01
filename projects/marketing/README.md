# marketing · 内容推广介绍页模版

之后推广**任何内容**，直接基于本目录实现：驾驶舱版式、浅/深主题、双端同构、可打缓存戳。

## 用法

1. 复制 `projects/marketing/`（或就地改示例文案）
2. 替换：品牌名、hero、卖点、配图、CTA、footer
3. icon 必须**铺满深色画布**，不要白边透明角
4. 发版：`npm run build`（产物在 `dist/`）打 `?v=` 戳

## 主题

- 导航右侧太阳/月亮按钮切换浅色 / 深色
- 偏好写入 `localStorage` 键：`bt-marketing-theme`
- 首屏防闪：`index.html` head 内联脚本先设 `data-theme`

## 与 docs 的关系

- `docs/`：本仓库 GitHub Pages 介绍页（可跟本模版同步能力）
- `projects/marketing/`：**可复用模版真值**，给任意内容推广用
