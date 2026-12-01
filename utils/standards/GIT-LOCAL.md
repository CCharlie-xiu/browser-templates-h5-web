# 本机 Git 推送（必读）

## 踩坑

这台机器的 **HTTP 代理** 可能导致：

```text
fatal: ... Empty reply from server
```

## 处理（已验证）

推送时改用 **HTTP/1.1**：

```bash
git -c http.version=HTTP/1.1 push
```

或本机持久化（仅本机，按需）：

```bash
git config --global http.version HTTP/1.1
```

## AI / 操作约定

本仓库在本机执行 `git push` 前，默认加 `-c http.version=HTTP/1.1`，避免反复踩坑。  
台账类型：`config` / `talk`，标签 `[git]`。
