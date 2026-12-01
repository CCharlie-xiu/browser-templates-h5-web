# utils/skills · 技能引用

本目录不存放 skill 正文，只登记「去哪读」。

## 命令

```bash
node utils/skills/resolve.mjs --list
node utils/skills/resolve.mjs wuch-design-canvas
node utils/skills/resolve.mjs --check
```

## 在 scaffold 里引用

```json
"skills": ["wuch-design-canvas", "ga4-analytics"]
```

生成 HTML 注释会写入 `<!-- skills: @skill:... -->`，方便回溯。

## 新增技能

1. 编辑 `registry.json` 增一条
2. `paths` 用 `~/...` 家目录写法
3. 跑 `--check` 看本机是否存在
