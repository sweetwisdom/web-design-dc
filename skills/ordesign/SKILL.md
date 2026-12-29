---
name: ordesign
description: 在 Orca Agent 对话中创建、打开或继续修改 OrDesign 设计画板。用于 UI 设计、原型和改稿请求，支持未初始化工作区。
---

**新建文件用 Write，修改用 Edit，Codex 用 apply_patch。禁止用 Shell 拼接或重定向写文件。**

1. 侧栏任务已有 CLI 和请求路径时直接读请求，保留 --request，跳过启动器和重复打开。否则在当前 Orca 工作区运行 `node "<本 Skill 目录>/start.mjs"`。打开指定设计追加 slug，列出所有设计追加 --all。失败时在当前工作区排查。
2. 阅读输出的 skill，guide 仅按需查章节。核实 target 与需求是否一致，有歧义先确认。按项目 CLI 操作并报告验证范围。
