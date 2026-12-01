# 禁止清单

纲领见 [`MANIFEST.md`](./MANIFEST.md)。下列为硬禁：

- 紫白 / 紫靛渐变皮；暖奶油 + 陶土；深色默认皮
- 第二套 `:root` 主题色
- 死板纯色实线边框（改用灰度/半透明模拟物理边界；本仓 `--edge-*`，见 `BORDER.md`）——**任意项目同禁**
- 骨架高度随手写（必须 `--lh-*`）；骨架不匹配真实行高块 / 图标圆
- Content Bleeding：内容溢出圆角卡 / 视口
- 左右横跳布局（主路径来回甩栏）；拉长视线距离
- 逼用户走回头路（破坏单向闭环）
- Arcbot 中间层或「先表演再给结果」的假加载；不为动而动的装饰动效
- 跳过设计步骤（须与 `EXPERIENCE.md` 完全一致）
- 旧页改造未盘点就改代码（须先走 `refactor-inventory.prompt.md` / `MANIFEST.md` 口诀）
- 为手机/桌面复制两套 HTML
- 把 download / landing 再拆成第三、第四项目（下载归 promotion；内容推广归 marketing）
- 在 `projects/` 与 `apps/` 之间混放静态壳与框架工程
- 未确认栈就在 `apps/` 安装 Vue/React，或 Vue+React 双栈并行
- 框架应用另起第二套主题色（必须用 `shared/tokens.css`）
- Vue 正式包产物残留精确版本串 / `"Vue.js"` 文案（须 scrub；见 `SECURITY-BUILD.md`；改 Server 头无效）
