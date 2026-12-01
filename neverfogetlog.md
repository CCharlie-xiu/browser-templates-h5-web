# neverfogetlog

2026-12-01 | decision | [build] Vue 正式包版本泄露：SECURITY-BUILD + vite-scrub-vue-version.plugin；残留 fail；非 Server 头
2026-12-01 | decision | [design] MANIFEST/全局规则并入旧页改造前置口诀：先盘点文件布局/数据状态/动效反馈，未盘点禁止改代码
2026-12-01 | decision | [design] 写入 MANIFEST 纲领全文：骨架Shimmer/黄金分割/不横跳单向/行内校验/tabular-nums/半透明边/Token等高/动效从属/禁Arcbot与Bleeding/心智模型；全局 alwaysApply + EXPERIENCE 置顶
2026-12-01 | decision | [design] border 规范：灰度/半透明模拟物理边界，禁止死板纯色实线；任意项目强制；写入 BORDER.md + Cursor alwaysApply rule + design-baseline
2026-12-01 | change | [docs] theme-toggle 去掉 border
2026-12-01 | config | [build] build.projects 含 marketing；npm run stamp:docs 原地打戳 docs/
2026-12-01 | decision | [template] 内容推广统一走 projects/marketing；docs 仅本仓 Pages，与 marketing 同构能力
2026-12-01 | change | [marketing] 新增 projects/marketing 内容推广模版：驾驶舱版式+浅/深主题；之后任意内容推广以此为真值
2026-12-01 | change | [docs] icon 去白边（深色铺满画布）；docs 接入 stamp:docs；导航 brand-icon 去描边底
2026-12-01 | change | [docs] icon 改参考 Brew/NoneToRun：深色底+3D 浏览器窗+双端剪影+青绿流光；替换全套 favicon/apple/192/512
2026-12-01 | change | [docs] 新增品牌 icon：favicon/16/32/180/192/512 + webmanifest；导航 brand-icon 使用 icon-32
2026-12-01 | change | [docs] docs/assets 新增 hero-dual-viewport、feature-ai-structure、feature-refactor-pack
2026-12-01 | edit | [docs] 重做介绍页卖点：H5+Web同构、易重构、AI全面支持、开放约束结构、埋点与打包；版式对齐git驾驶舱；生成科技感hero/结构图；动效按迪士尼原则（预备/缓入缓出/跟随）
2026-12-01 | change | [docs] 简化 docs：去掉 download ZIP 与 pack-template；CTA 改为 GitHub / clone
2026-12-01 | decision | [docs] 介绍页只需说明 + git clone；不做 ZIP 分发；模版=仓库本身，docs 与 projects 逻辑分离
2026-12-01 | decision | [template] 模版纯净 vs 下载站分离：用户下载像 Vue/React 脚手架；站点只负责介绍与获取
2026-12-01 | prod-url | [pages] Pages 源改为 /docs → https://ccharlie-xiu.github.io/browser-templates-h5-web/ ；下载 ZIP docs/download/browser-templates-latest.zip
2026-12-01 | change | [docs] 纠正：projects 恢复纯净示例壳；营销/下载站独立 docs/（对齐 git-cockpit）；删除根 index 污染；npm run pack 产出纯净 ZIP
2026-12-01 | config | [github] visibility=public；Pages source=main path=/
2026-12-01 | prod-url | [pages] GitHub Pages https://ccharlie-xiu.github.io/browser-templates-h5-web/ （main /）
2026-12-01 | change | [promotion] 根 index.html 落地框架下载页；promotion scaffold 对齐 GitHub/ZIP/portal；仓库改 PUBLIC
2026-12-01 | change | [refactor] 纳入旧页面改造前置口诀：utils/ai/refactor-inventory.prompt.md；重构前先盘点文件/布局、数据状态、动效反馈，禁止直接改代码
2026-12-01 | talk | [git] 每次本机 push 先按 HTTP/1.1，避免代理空回复踩坑
2026-12-01 | config | [git] 本机 HTTP 代理会导致 git push fatal Empty reply from server；换用 HTTP/1.1：git -c http.version=HTTP/1.1 push（或 git config --global http.version HTTP/1.1）
2026-12-01 | decision | [apps] framework=none；portal-web=reserved；promotion-web=reserved；栈待用户确认后再启用
2026-12-01 | change | [structure] 写入 STRUCTURE.md + apps/ 预留（portal-web、promotion-web）；防串：projects静态 vs apps框架；未定栈不装 Vue/React
2026-12-01 | change | [github] 首次提交 321cf65 并 push main
2026-12-01 | config | [github] 新仓 https://github.com/CCharlie-xiu/browser-templates-h5-web （private）；remote=origin main
2026-12-01 | config | [colors] npm run prompt:style → prompts/style-brief.filled.md；外援 JSON 入库 project.colors.json
2026-12-01 | change | [colors] 语言之后必问颜色；新增 scripts/templates/style-brief.prompt.md + gen-style-prompt.mjs；config/project.colors.json
2026-12-01 | config | [build] build stampMode=query；minifyJs=true；minifyCss=true；serve:dist PORT=5189 DIST=1
2026-12-01 | change | [build] 新增 scripts/build.mjs：query 时间戳缓存戳（图/JS/CSS）+ JS esbuild 压缩 + CSS 压缩；配置 config/build.json；产物 dist/ + build-meta.json
2026-12-01 | change | [examples] 删除 examples/（含 standards-lab）；预览仅 projects/promotion 与 projects/portal
2026-12-01 | config | [neverfogetlog] 查询：node utils/neverfogetlog/query.mjs --type config,decision,ask ；写入：append.mjs --type … --tag … --
2026-12-01 | change | [neverfogetlog] 纳入模版标准：utils/neverfogetlog（SCHEMA/append/query）；设计步骤第0/1/8步强制台账
2026-12-01 | change | 主题/字体/语言纳入初始化必问：utils/ai/ask-checklist.md；真值 config/project.switches.json + locales.catalog.json；runtime 按配置渲染切换器
2026-12-01 | config | 默认 locales=[zh-CN,en] defaultLocale=zh-CN；densities=comfortable,compact；fonts=ui,edit,mono；theme=light
2026-12-01 | change | serve.mjs 目录请求自动回落 index.html（修复 /examples/standards-lab/ 404）
2026-12-01 | change | 沉淀标准：utils/standards（EXPERIENCE/UX/MOTION/DO-NOT）+ shared/patterns.css（骨架/Shimmer/flow/field）+ utils/runtime/switches.mjs（密度/字体/语言）
2026-12-01 | test-url | 规范展示 http://127.0.0.1:5188/examples/standards-lab/
2026-12-01 | change | 项目模版改为两个：projects/promotion（推广含下载）、projects/portal（大厅主应用）；取消 download/landing 与 templates 目录
2026-12-01 | test-url | promotion http://127.0.0.1:5188/projects/promotion/ ；portal http://127.0.0.1:5188/projects/portal/
2026-12-01 | change | 纠正模型：取消 templates/h5|web 分拆；改为 templates/{kind} 单页 + shared 响应式全面适配（format browser-page@2）
2026-12-01 | test-url | 本地预览 http://127.0.0.1:5188/templates/download/ 、/templates/landing/
2026-12-01 | change | 新建项目「浏览器模版【h5，web】」：shared tokens + templates(h5/web) + utils(skills/format/ai)
2026-12-01 | config | 本地预览 PORT=5188（scripts/serve.mjs，可用环境变量 PORT 覆盖）
2026-12-01 | test-url | 本地预览 http://127.0.0.1:5188/ ；H5 /templates/h5/download/ ；Web /templates/web/download/
2026-12-01 | change | 页面生成：node scripts/new-page.mjs <scaffold.json> ；技能解析：node utils/skills/resolve.mjs <id>
