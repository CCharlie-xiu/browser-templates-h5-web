# 边框标准（物理边界）

## 原则

**border 尽量用色彩的灰度或半透明度去模拟物理世界的阴影和边界，而不是直接画一条死板的纯色实线。**

适用：**任意项目**、任意页面与组件（不限本仓）。

## 必须

| 做 | 说明 |
| --- | --- |
| 半透明 ink 边 | `rgba(ink, α)` / `color-mix`；本仓用 `--edge-hairline` … `--edge-strong` |
| 深色主题对偶 | 浅 ink 低透明度（如 `rgba(244,244,245,0.12)`），仍忌纯白实线 |
| 层次靠光影 | 弱边 + `--e1`/`--e2` 阴影；需要更强边界先加 α，再考虑加粗 |

## 禁止

- `#000` / `#fff` / 高饱和纯色 / 不透明灰（如 `#e5e5e5`）直接 `solid` 一刀切
- 为「看得见」把边框加到刺眼实线；应先调 α 与阴影
- 控件、卡片、导航、分割线各写一套硬编码实线色（应收敛到 edge Token）

## Token（本仓）

见 `shared/tokens.css`：

```text
--edge-hairline  rgba(23, 25, 29, 0.06)
--edge-soft      rgba(23, 25, 29, 0.10)
--edge-default   rgba(23, 25, 29, 0.14)
--edge-strong    rgba(23, 25, 29, 0.22)
```

`docs/` / `projects/marketing/` 使用 `--color-border` / `--color-border-soft`（同为半透明），语义一致。

## 验收

抽查任何新 UI：若去掉 border 后信息结构仍靠实线「画格子」才成立，改为半透明边 + 留白 / 阴影重建层次。
