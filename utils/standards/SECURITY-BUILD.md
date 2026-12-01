# 安全构建注意点（正式包）

## Vue.js 版本信息泄露（低危 · 必防）

### 现象

安全扫描报类似：

- 版本信息泄露（Vue.js）
- 受影响：`/assets/index.*.js`
- 文案常误写「配置 Web 服务器防止 SERVER 响应头泄露」

### 真相

泄露点在 **打包后的 JS 响应体**（如 `version="3.5.45"`），**不是** HTTP `Server` 头。  
只改 nginx/CDN 响应头 **消不掉** 此条。

### 模版要求（启用 Vue / Vite 时强制）

1. `vite.config` 生产构建加插件 **`scrub-vue-version-leak`**（本仓片段：[`scripts/templates/vite-scrub-vue-version.plugin.mjs`](../../scripts/templates/vite-scrub-vue-version.plugin.mjs)）
2. 剥离 `vue/package.json` 精确版本串与残留 `"Vue.js"` 文案；**残留则构建失败**
3. 打正式 zip / 发版脚本再扫一遍 `dist/assets/*.js`；不过则拒出包
4. 部署 **新 hash** 后再复扫；旧 `index.时间戳.*` 会一直被扫到

### 验收

```bash
# 构建日志应出现类似：
# [scrub-vue-version-leak] ok · vue@x.y.z scrubbed …

# 产物不得命中精确版本 / Vue.js
rg -n "3\.[0-9]+\.[0-9]+|Vue\.js" dist/assets/*.js || true
# 期望：无业务相关命中（或仅被 scrub 后的空串/0.0.0）
```

### 参考实现

海外短剧 EPG（南非）：`oversea-video/epg/vite.config.js` + `pack-overseas.mjs` 双门禁。  
知识条目：海外知识库 `tech/epg-prd-h5-security-audit`。

## 与静态壳的关系

当前 `projects/*` 为静态页，默认无 Vue 运行时，本条对静态壳无强制动作。  
一旦在 `apps/*` 启用 Vue（或任意 Vite+Vue 子工程），**必须接入本条**，并在 neverfogetlog 记 `type=config tag=build`。
