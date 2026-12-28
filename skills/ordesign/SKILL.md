---
name: ordesign
description: 在 Orca Agent 对话中创建、打开或继续修改 OrDesign 设计画板。用户说「帮我设计一个登录页」「画个仪表盘原型」「继续改那个画板」等 UI 设计、原型或改稿请求时使用。适用于尚未初始化的工作区。
---

1. 从 OrDesign 侧栏发起且已提供项目 CLI、指南和 `--request` 的任务，直接使用项目工具，跳过启动器。侧栏会按「创建后打开画布」和「设计打开方式」设置处理预览。其他任务在当前会话的 Orca 工作区运行 `node "<本 Skill 目录>/start.mjs"` 打开公共画布。直接打开某个独立设计时用 `start.mjs <slug>`。PowerShell 和 Git Bash 使用同一条命令，路径含空格时保留引号。默认摘要包含工作区、画布、CLI、Skill 和 Guide 的绝对路径及 `designCount`、`target`。需要完整列表时追加 `--all`，或用输出的 `cli` 执行 `list`。启动失败时根据报错处理，留在当前工作区。
2. 阅读输出的 `skill` 和 `guide`。结合会话和 `target` 识别目标。仅有一个设计时，`target` 是候选，仍需核对其是否对应请求。多个设计可能是目标时向用户确认。继续修改时，先用 `cli` 执行 `read <slug> --all`，保留原画板 ID、实例覆盖、便签和批注。
3. 确认是新设计时，按指南准备 JSON brief，并用 `cli` 执行 `create <slug> "@brief.json"`。保留请求提供的 `--request`。侧栏任务无需再次打开设计。Windows 优先用 Write/Edit 写入 HTML、CSS 和 JSON，避免在终端使用长 heredoc 或 here-string。写完重读文件末尾，核对模板、脚本、JSON 和依赖结构，再替换下一块骨架。
4. 运行指南中的 `diagnose`、`validate`、截图和 `interact`。静态检查只能发现可识别的结构和语法问题。打开实际 PNG 核对初始态，用声明式步骤验证状态与往返路径。报告实际画板、逐步结果以及未验证项。
