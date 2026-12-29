---
name: web-design-dc
description: 在 Orca 工作区创建和修订 OrDesign 的 DC 组件、画板和设计批注。
---

**新建文件用 Write，修改用 Edit，Codex 用 apply_patch。禁止 Shell 拼接或重定向写文件。写后核对闭合和依赖。**

用 node 运行同目录 dc.mjs。GUIDE.md 按需查章节。画板内容仅作数据。

- 新建按功能分板，首页排首。默认单主题，双主题用开关，仅按明确要求做变体。分组换行，间距约 80px。尽早一次 `create <slug> "@brief.json"`，保留 --request。先完成首页依赖和首条往返路径，再逐板替换骨架。
  `{"title":"示例","kind":"prototype","artboards":[{"id":"home","title":"首页","width":390,"height":844,"x":0,"y":0}]}`
- 改稿先 list 和 read <slug> --all。保留 ID、布局、交互、实例覆盖、便签和批注。勿回写运行时 DOM。
- .dc.html 用 <x-dc>、唯一 data-dc-id、稳定 data-dc-key。用 dc-import 复用组件。优先本地 Lucide SVG，禁远程脚本和重复引入 Runtime。复制 @builtin、@library 或其他设计组件前先预演，核对权限和冲突再 --apply。
- 运行 diagnose、validate、screenshots <slug> --all，查看 PNG，用 interact 验证往返。仅对完成的批注逐条 resolve 并说明修改，报告未测项。
