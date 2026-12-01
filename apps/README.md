# apps/ · 框架应用预留区

**当前未启用框架。** 不要在此目录擅自 `npm create`，除非用户明确选定栈并完成 ask / neverfogetlog 记录。

## 预留

| 目录 | 用途 | 默认建议 |
| --- | --- | --- |
| `portal-web/` | 主应用大厅（框架版） | 有路由/登录/接口后再建；**只选 Vue 或 React 其一** |
| `promotion-web/` | 推广页框架版（可选） | 多数情况继续用 `projects/promotion` 静态 |

## 启用清单

1. 用户确认栈：`vue` 或 `react`（不可双栈）  
2. `node utils/neverfogetlog/append.mjs --type decision --tag apps -- "启用 portal-web 栈=…"`  
3. 本文件补上：栈、脚手架（如 Vite）、Node 版本  
4. 工程内样式只引用 `../../shared/tokens.css`（或构建管线注入），禁止第二套主题  
5. 读 `utils/standards/STRUCTURE.md` 防串规则  
6. **若栈=Vue**：Vite 正式包必须接入 `scripts/templates/vite-scrub-vue-version.plugin.mjs`（剥离版本泄露；残留 fail）；细则 `utils/standards/SECURITY-BUILD.md`  

## 状态

```text
framework: none
portal-web: reserved
promotion-web: reserved
```
