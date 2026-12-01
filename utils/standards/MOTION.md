# 动效标准

纲领见 [`MANIFEST.md`](./MANIFEST.md)。  
动效不是为了「动」，是为了表达**空间从属关系**。

| Token | 时长 | 用途 |
| --- | --- | --- |
| `--motion-1` | 140ms | hover / 颜色 / badge |
| `--motion-2` | 180ms | 菜单 / 控件 |
| `--motion-3` | 280ms | 面板 |
| `--motion-4` | 320ms | 折叠展开（disclose） |

- Shimmer：光带扫过，暗示内容正在抵达；禁止整体闪烁。
- disclose caret 旋转：子级从属于父级。
- 尊重 `prefers-reduced-motion`。
- **禁止** Arcbot 式无意义弹跳/绕路动画。
