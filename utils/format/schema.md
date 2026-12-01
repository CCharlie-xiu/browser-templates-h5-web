# 页面格式声明（scaffold）

`project` 只能是：

- `promotion` → `projects/promotion/index.html`
- `portal` → `projects/portal/index.html`

## promotion 字段

```json
{
  "format": "browser-page@2",
  "project": "promotion",
  "skills": ["wuch-design-canvas"],
  "meta": { "title": "", "lang": "zh-CN", "description": "" },
  "brand": "",
  "lede": "",
  "primaryCta": { "label": "立即下载", "href": "#download" },
  "secondaryCta": { "label": "了解更多", "href": "#features" },
  "stores": [{ "label": "App Store", "href": "#" }],
  "points": [{ "title": "", "body": "" }],
  "footer": ""
}
```

## portal 字段

```json
{
  "format": "browser-page@2",
  "project": "portal",
  "skills": ["wuch-design-canvas"],
  "meta": { "title": "", "lang": "zh-CN", "description": "" },
  "brand": "",
  "userLabel": "访客",
  "hallTitle": "大厅",
  "lede": "",
  "nav": [{ "label": "大厅", "href": "#hall" }],
  "modules": [{ "title": "", "body": "", "href": "#" }]
}
```

## 规则

- 每个 project 只生成 **一个** `index.html`
- 手机/桌面差异只在 `shared/*.css`
- 废弃：`platform`、`kind: download|landing`、`templates/h5|web`
