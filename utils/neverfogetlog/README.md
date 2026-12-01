# utils/neverfogetlog

操作细节台账（非 git 替代品）。正文在仓库根 `neverfogetlog.md`。

- 结构：`SCHEMA.md`
- 写入：`node utils/neverfogetlog/append.mjs --type decision --tag switches -- "…"`
- 查询：`node utils/neverfogetlog/query.mjs --type config,decision --latest 40`

新会话 AI：**先 query，再动手。**
