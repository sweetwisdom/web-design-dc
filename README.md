# OrDesign

Orca 桌面版的多画板设计插件，支持 DC / HTML 画板、文字与属性编辑、批注协作，以及 PNG、PDF、离线 HTML 和项目 ZIP 导出。

## 安装

需要 **Orca 1.4.318 或更新版本**。下载本仓库 ZIP 并解压，或克隆仓库，然后在终端执行：

```powershell
orca plugin install "<包含 orca-plugin.json 的目录>"
```

按 Orca 提示完成授权。也可以在命令面板运行 **OrDesign: Open panel** 管理设计。

## 打开和验证设计

从侧栏选择设计，或在文件树中打开 `design/<slug>/canvas.design.json`。每个设计有独立的标签页，画板清单仍保存在同目录的 `design.json`。已有工程可以继续使用原来的父目录入口。首次从侧栏打开旧设计时，插件会按需补齐子目录入口。

在工作区根目录用以下命令查看设计、仅输出截图路径或执行交互步骤。将 `login` 和 `home` 换成实际的设计和画板 ID。步骤文件的写法见 `design/.canvas/GUIDE.md`。

```powershell
node design/.canvas/dc.mjs list
node design/.canvas/dc.mjs screenshots login --all --paths-only
node design/.canvas/dc.mjs interact login --board home --steps "@steps.json"
```

批量截图默认显示摘要、警告原因和报告路径。加 `--verbose` 可查看完整测量数据。交互验证使用本机 Edge，返回上一画板时会重新加载保存的内容。

## 从 Agent 对话开始设计

打开 OrDesign 侧栏，点击顶部「设置」，在「OrDesign Skill」中选择安装范围。

- **安装到当前项目**写入面板所选工作区的 `.agents/skills/ordesign`。适用于只在这个项目使用，或把 Skill 随项目一起提交。
- **安装到全局**写入 `~/.agents/skills/ordesign`，供本机的 Orca 工作区使用。

每次打开设置时，面板会分别检查项目和全局的 Skill 文件，显示「已安装」或可用的安装、更新、修复操作。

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
