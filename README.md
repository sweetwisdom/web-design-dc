# OrDesign

Orca 桌面版的多画板设计插件，支持 DC / HTML 画板、文字与属性编辑、批注协作，以及 PNG、SVG、PDF、离线 HTML 和项目 ZIP 导出。

## 安装

需要 **Orca 1.4.318 或更新版本**。下载本仓库 ZIP 并解压，或克隆仓库，然后在终端执行：

```powershell
orca plugin install "<包含 orca-plugin.json 的目录>"
```

按 Orca 提示完成授权。也可以在命令面板运行 **OrDesign: Open panel** 管理设计。

## 打开和验证设计

默认从侧栏单击设计会复用工作区的公共画布标签页。Orca 顶部保留公共入口路径（通常为 `design/canvas.design.json`），画布内显示当前设计名称。侧栏发起的 Agent 新建预览也遵循此设置。

要并排查看两个设计，按住 Ctrl（macOS 使用 Cmd）单击另一个设计，或右键选择「在新标签页打开」。要始终独立打开，请在「设置 → 外观与工作区 → 设计打开方式」选择「独立标签页」。

从文件树直接打开 `design/<slug>/canvas.design.json` 或显式运行 `start.mjs <slug>` 会进入该设计的独立标签页。旧版父目录入口仍可用，画板清单仍保存在设计目录的 `design.json` 中。

点击画板标题后可打开「更多」，也可以直接右键点击画板。「复制为新画布」会将当前画板建成独立设计并打开。普通复制和粘贴用于同一设计内的画板。隔离编辑器可复制 SVG 源码和 HTML 内容，写入剪贴板失败时会打开「另存为」。「下载」子菜单可直接将当前画板保存为 PNG、SVG 或静态 HTML。导出面板可将多张 PNG 或 SVG 打包为 ZIP。

在工作区根目录用以下命令查看设计、仅输出截图路径或执行交互步骤。将 `login` 和 `home` 换成实际的设计和画板 ID。步骤文件的写法见 `design/.canvas/GUIDE.md`。

```powershell
node design/.canvas/dc.mjs list
node design/.canvas/dc.mjs screenshots login --all --paths-only
node design/.canvas/dc.mjs interact login --board home --steps "@steps.json"
```

批量截图默认显示摘要、警告原因和报告路径。加 `--verbose` 可查看完整测量数据。交互验证使用本机 Edge，返回上一画板时会重新加载保存的内容。

## 体验 Studio 设计工作台

在侧栏点「新建 → 从 DC 模板新建」。插件会在本地创建 `design/studio/`，重名时依次使用 `studio-2`、`studio-3`。无需连接 Agent，已有设计保持原样。

在播放模式下，从「概览」进入「项目管理」，试试切换网格和列表、搜索、筛选、收藏项目。打开项目后，在任务看板里调整任务状态、负责人或优先级，观察进度变化。回到画布后，在「参数」面板调整品牌色、卡片圆角、间距、侧栏宽度、默认主题和行高密度。

示例中的项目和任务只在本次预览中联动，重新加载或切换设计会重置演示数据。保存的设计参数和编辑器改稿仍会写入工程。

示例自带交互检查。以下命令在工作区根目录运行，副本名称不同请同步替换两处 `studio`。

```powershell
node design/.canvas/dc.mjs interact studio --board overview --steps "@design/studio/interactions.json"
```

## 从 Agent 对话开始设计

打开 OrDesign 侧栏，点击顶部「设置」，在「OrDesign Skill」中选择安装范围。

- **安装到当前项目**写入面板所选工作区的 `.agents/skills/ordesign`。适用于只在这个项目使用，或把 Skill 随项目一起提交。
- **安装到全局**写入 `~/.agents/skills/ordesign`，供本机的 Orca 工作区使用。

每次打开设置时，面板会分别检查项目和全局的 Skill 文件，显示「已安装」或可用的安装、更新、修复操作。

更新已有项目时，在「批注 → 设计工具」刷新工作区工具，并在设置中更新已安装的 OrDesign Skill。新建、批注和调参请求会直接提醒 Agent 用 Write/Edit 写文件，Codex 使用 apply_patch。常规任务只读简版 Skill，按需查阅 GUIDE.md 的相关章节。

安装成功后新开一个 Orca Agent 对话，直接说「帮我设计一个登录页」或「继续修改现有登录页，给密码框加显示按钮」。Agent 会在当前工作区打开 OrDesign 编辑器，按需初始化设计目录。运行设计 CLI 需要 Node.js 22 或更新版本。

需要独立安装时，也可以在解压后的插件目录通过 PowerShell 或 Git Bash 执行：

```text
node skills/ordesign/install.mjs
```

Agent 使用专属 Skill 目录时，可指定安装位置。例如 Claude Code 使用 `node skills/ordesign/install.mjs --skills-dir "$HOME/.claude/skills"`。

从终端手动启动也可以。请在 Orca 工作区内运行，最后一个参数可填已有设计的 slug。

```powershell
node "$HOME/.agents/skills/ordesign/start.mjs"
node "$HOME/.agents/skills/ordesign/start.mjs" login
```

升级插件后，可以在设置中再次点击对应范围的按钮更新 Skill。启动器按 Orca 返回的已启用插件版本定位 CLI，刷新工作区的托管工具文件。旧 `fishbone-design/` 和 `orcanvas/` 画布可原位打开。若安装了多个启用的 OrDesign 副本，可设置 `ORDESIGN_PLUGIN_KEY`（例如 `local.web-design-dc`）。自定义安装路径可用 `ORDESIGN_CLI` 指定新版插件内 `assets/dc.mjs` 的绝对路径。

## 截图

以下截图展示编辑与批注功能，部分界面仍使用更名前的名称。

![画板编辑](branding/screenshots/artboard-editing.png)

![画布批注](branding/screenshots/canvas-comments.png)

## 许可

复用了 [Fishbone Design](https://github.com/Lilykos/fishbone-design) 的部分代码和资源。许可见 [FISHBONE-LICENSE](FISHBONE-LICENSE)、[THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md) 和 [NOTICES.txt](NOTICES.txt)。
