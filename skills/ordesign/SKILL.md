---
name: ordesign
description: 在 Orca Agent 对话中创建、打开或继续修改 OrDesign 设计画板。用户说「帮我设计一个登录页」「画个仪表盘原型」「继续改那个画板」等 UI 设计、原型或改稿请求时使用。适用于尚未初始化的工作区。
---

1. 在当前会话的 Orca 工作区运行 `node "<本 Skill 目录>/start.mjs"`。若已知道现有设计的 slug，将它作为唯一参数传入，以便打开该设计所在的画板。PowerShell 和 Git Bash 使用同一条命令，路径含空格时保留引号。命令输出工作区、OrDesign 编辑器、设计列表及本地 CLI、Skill、Guide 的绝对路径。启动失败时根据报错处理，不切换工作区。
2. 阅读输出的 `skill` 和 `guide`。先根据 `designs` 及会话内容识别目标。要继续修改已有设计时，用输出的 `cli` 运行 `read <slug> --all`，保留原画板 ID、实例覆盖、便签和批注。目标在另一个画布时，用 `start.mjs <slug>` 打开它。多个设计都可能是目标时向用户确认。
3. 确认是新设计且没有对应设计时，在工作区准备指南所示的 JSON brief，向输出的 `cli` 传入 `create <slug> "@brief.json"`。例如登录页规划一个 `login` 画板。若 slug 已存在，先读取现有设计。若启动时打开的是旧目录，创建后用 `start.mjs <新 slug>` 打开新设计所在的 `design/` 画板。尽早替换首屏骨架，完成用户要求的页面与交互。
4. 用指南中的 `diagnose`、`validate` 和截图命令核对设计。报告实际画板、已验证的交互及待验证项。
