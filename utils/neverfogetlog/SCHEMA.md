# neverfogetlog 结构（AI 可查）

仓库根目录 **`neverfogetlog.md`** 是唯一正文真值。  
用途：记录 **git 体现不出的**操作细节、交流结论、创作改动与编辑结果。

## 行格式（强制）

```text
YYYY-MM-DD | <type> | <summary>
```

- 一条一行；**时间倒序**（新在上）
- `summary`：只写「改了什么 / 现在是什么」；可含路径、URL、枚举值
- **禁止**密钥明文；可写变量名与文件位置
- **禁止**长背景、原因分析、教程

## type 枚举（查询用）

| type | 记什么 |
| --- | --- |
| `prod-url` | 生产地址（变更前后可写在同一 summary） |
| `test-url` | 测试/本地预览地址 |
| `config` | 端口、开关、环境项、locales、theme 等 |
| `change` | 影响运行/交付的关键改动点 |
| `decision` | 交流确认的结论（主题/语言个数等） |
| `talk` | 需留痕的对话约定（非闲聊） |
| `edit` | 创作向编辑结果（文案/版式拍板） |
| `ask` | 初始化必问已确认的快照 |
| `scaffold` | scaffold / 生成页结果 |
| `skill` | 技能引用变更 |

可加方括号标签便于检索，写在 summary 里：`[promotion]` `[portal]` `[switches]` `[serve]`。

## AI 查询入口

```bash
node utils/neverfogetlog/query.mjs --latest 30
node utils/neverfogetlog/query.mjs --type config,decision
node utils/neverfogetlog/query.mjs --tag switches
node utils/neverfogetlog/query.mjs --q "5188|locale|PORT"
node utils/neverfogetlog/query.mjs --date 2026-12-01
```

写入：

```bash
node utils/neverfogetlog/append.mjs --type decision --tag switches -- "语言 2 个：zh-CN,en；默认 zh-CN"
```

## 与设计步骤的关系

每完成 ask-checklist 确认、关键配置变更、交流拍板 → **立刻 append**，再继续改代码。  
开新会话：先 `query.mjs --latest 40` 或 `--type config,decision,test-url`。
