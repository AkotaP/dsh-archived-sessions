# dsh-archived-sessions 使用手册（v0.4.0）

> 安装方法见 README（方式一 tarball / 方式二让智能体安装）。本文只讲**怎么用**。

> **关于本项目**：这是 [Zephyr-vibe/dsh-archived-sessions](https://github.com/Zephyr-vibe/dsh-archived-sessions) 的 **fork**，由 **AkotaP** 二次开发维护，仓库在 [AkotaP/dsh-archived-sessions](https://github.com/AkotaP/dsh-archived-sessions)；相对上游的改动见 [CHANGELOG.md](CHANGELOG.md)。本手册对应 **v0.4.0**（面向 DSH 核心 **0.3.0-rc.1+**）。

## 中文

### 会话列表

- **双标签**：所有对话 / 归档会话
- **视图**：默认按工作区（无归属会话归入「未分组」），可切换单列表；**点工作区标题即可折叠 / 展开该组**（标题前有三角指示），「所有对话」和「归档会话」两个标签页都支持
- **工作区横幅全选**：每个工作区标题内有一个「☐ 全选」复选框开关，点一下选中该组全部可选会话，再点一下取消；折叠组里的会话也算，其他工作区不受影响（跳过当前会话与子代理行）
- **搜索框**：按标题或 ID 实时过滤
- **行操作**：勾选 / 全选 / 展开详情 / 展开子代理（箭头）；**子代理行没有勾选框**，不参与全选、拖选与批量操作
- **滑动批量勾选（按住左键拖选）**：在某一行**按住左键**不放，那一行的状态决定方向——原本没勾就进入「连续加选」，原本已勾就进入「连续取消」。选中范围是「起点行 ↔ 指针当前行」之间的连续区间：从起点滑到哪就选到哪，**鼠标滑得快、跳过中间行也会自动补齐**；**不松手往回拖时区间跟着缩小，刚经过的行（包括最后一项）立即恢复原状**，再往前拉又重新选中。**松开左键**结束（在窗口外松开或切走页面也会结束）。从复选框上也能直接起拖；单独点复选框仍是逐行切换

- 当前打开的会话带「当前」徽标：批量勾选里不可选；但用**单个删除入口**删掉它时，界面会自动切到该工作区的「新会话」（复用空白会话，已输入的未发送内容会保留）。**子代理行**同样不在批量勾选范围内，它必须随父会话一起删除，只保留嵌套展示与展开详情

### 详情面板（点行右侧箭头展开）

- **基本信息**：占用空间、最后更新、活动统计（轮次 / 步骤 / 消息数 / 工具调用分布 / fetch 记录）
- **关联对话**：只显示子代理个数
- **下载/产出文件**：
  - 树形显示：文件夹可展开查看内部文件，文件多时列表内滚动
  - **显示路径开关**：默认只显示文件名；打开后文件夹行显示完整绝对路径（中间省略、不折行，数量 `（N）` 固定在最右），文件行显示相对会话 cwd / 工作区根的相对路径（根外文件退回文件名），完整路径保留在悬停提示与右键菜单中
  - **文件夹勾选** = 全选内部文件；单个文件可独立勾选
  - **点文件夹行**：切换展开 / 收起（小箭头同样可用）；复选框仍单独负责全选 / 取消该文件夹内的文件
  - **滑动多选**：在文件或文件夹行上按住左键滑动，锚点区间随指针伸缩，快滑补齐跳过的行，回拖立即撤销；从复选框上也能起拖
  - **右键菜单**：文件或文件夹行右键可「打开所在目录」「复制完整路径」；打开文件所在目录会定位并选中该文件
- **删除选中文件**：带确认弹窗；删除后自动清理空父目录

### 删除会话（勾选后点「删除选中」）

确认弹窗包含：

```
确认删除 N 个会话？
会话及其子对话的记录将被永久删除，此操作不可恢复。
☐ 删除所有下载文件/产出文件    ← 勾选 = 删除文件（默认不勾选）
```


- **删除会话会连同子对话一并删除**：子代理与 `side` 旁支随父会话删除；DSH 0.4.0-alpha.2+ 官方接口保留普通 fork / rewind，旧宿主 legacy 回退删除插件收集到的全部后代
- **产出文件默认不勾选**：需要手动勾选才会删除；红色只用于文件选项的勾选强调，不再有“未勾选子对话”的红色警示
- 文件选项右侧显示**可删数量**，并且**边扫边刷新**：扫到第一个产出文件就不再置灰（还没扫完时可能显示「（…）」）；没有可删内容时整行**置灰、复选框禁用**（悬停说明「没有可删除的内容」）
- 开启「设置 → 删除确认弹窗 → 记住上次的选项」后，每次打开弹窗都**沿用上次对产出文件的勾选**；关闭时默认不勾选产出文件
- 点选项右侧的**三角或它右边的空白区域**可展开 / 收起文件详情：文件夹/文件树，可勾选文件夹（整删，含递归）或单个文件；点文件夹行可展开 / 收起，文件区支持按住左键滑动多选（可回拖撤销）与右键菜单（打开所在目录 / 复制完整路径）
- 删除后自动清理空父目录（直到非空或工作区根）

### 删除入口与设置

删除入口有三处，都弹同一个细粒度确认框；是否显示可在 **会话管理 → 设置** 里分别开关（默认**只开**侧边栏行内那个）：

| 入口 | 位置 | 默认 |
|---|---|---|
| 侧边栏会话行删除按钮 | 左侧工作区列表里，**悬停会话行**时「…」右边的垃圾桶图标 | 开 |
| 会话头部删除按钮 | 打开对话后，标题栏右侧的垃圾桶图标 | 关 |
| 「…」菜单里的删除项 | 会话行「…」下拉菜单中的「删除会话」 | 关 |

「设置」标签页还有第二个分区 **删除确认弹窗 → 记住上次的选项**：开启后，每次打开删除确认弹窗都沿用上次对「删除产出文件」的勾选（记忆值存在浏览器 `localStorage`；细粒度文件选择依赖具体文件路径，不记忆）。开关改完立即生效，成功时设置页底部闪一行绿字，失败则红字显示宿主原文。

### 归档

- 勾选后「归档」= 隐藏记录（**不删除**），可随时移出归档
- 归档页有独立的批量删除入口

### 注意事项

1. **删除不可恢复**：会话记录/文件删除后无法找回
2. **工作区根目录绝不删除**：即使勾选了文件/文件夹，根本身受保护；根下直接文件只删文件本身
3. **文件列表是历史记录**：显示该会话产出过的文件；已物理删除的文件不再显示
4. **子对话随父会话一并删除；产出文件默认不勾选**：需要删除产出文件时请手动勾选（旧宿主 legacy 回退会删除全部后代；DSH 0.4+ 官方接口不删普通 fork / rewind）
5. **API 仅本机**：`--host 0.0.0.0` 启动时插件不可用（403）
6. **运行中的会话**删除会被拒绝（409），先停止会话
7. 当前会话（UI 打开的那个）不可删除

---

## English

> For installation, see README (Option 1 tarball / Option 2 let an agent install it). This document covers **usage only**.

> **About this project**: this is a **fork** of [Zephyr-vibe/dsh-archived-sessions](https://github.com/Zephyr-vibe/dsh-archived-sessions), further developed and maintained by **AkotaP** at [AkotaP/dsh-archived-sessions](https://github.com/AkotaP/dsh-archived-sessions); see [CHANGELOG.md](CHANGELOG.md) for what the fork changed. This manual covers **v0.4.0** (built for DSH core **0.3.0-rc.1+**).

### Session list

- **Two tabs**: All conversations / Archived
- **View**: by workspace by default (unassigned sessions fall into "Ungrouped"); switchable to a flat list — **click a workspace heading to collapse / expand that group** (with a disclosure triangle), on both the All conversations and Archived tabs
- **Workspace banner select-all**: each workspace heading has one "☐ Select all" checkbox toggle: click to select the whole group, click again to clear it; collapsed members count and other workspaces are untouched (the current session and subagent rows are skipped)
- **Search box**: filter by title or id in real time
- **Row actions**: checkbox / select-all / expand details / expand subagents (arrow); **subagent rows have no checkbox** and stay out of select-all, drag selection and batch actions
- **Press-and-drag multi-select**: **hold the left button** on a row — its current state picks the direction (unchecked = "keep adding", checked = "keep removing"). The selection is the continuous span between the origin row and the pointer: sliding extends it, **rows skipped by a fast pointer are filled in**, and **dragging back while still holding shrinks the span — the rows you pass (including the last one) revert immediately**; dragging forward again re-selects them. Releasing the button ends the gesture (as does releasing outside the window or switching away from the page). Dragging can start on a checkbox; clicking a single checkbox still toggles one row
- The currently open session shows a "Current" badge and stays out of batch selection, but a **single** delete entry (header / row button / "…" menu) can delete it: the view then switches to that Workspace's New Session, reusing its blank session so unsent input is kept. **Subagent rows** are also never batch-selectable: they must disappear with their parent and remain available only for nested display and details

### Detail panel (click the chevron on a row)

- **Basics**: size on disk, last update, activity stats (turns / steps / messages / tool-call distribution / fetches)
- **Related conversations**: shows only the subagent count
- **Downloaded/produced files**:
  - Tree view: folders expand to show inner files; the list scrolls when long
  - **"Show paths" toggle**: file names by default; when on, folder rows show the full absolute path (middle ellipsis, single line, count `(N)` fixed at the far right) and file rows show paths relative to the session cwd / workspace root (files outside the root fall back to the file name); the complete path stays available on hover and in the context menu
  - **Folder checkbox** = select all inner files; individual files can be checked separately
  - **Click a folder row**: toggles expand / collapse (the arrow works too); the checkbox still independently selects / clears all files inside the folder
  - **Drag selection**: hold the left button on a file or folder row — the anchor range grows and shrinks with the pointer, fast skips are filled in, and dragging back reverts immediately; dragging can start on a checkbox
  - **Context menu**: right-click a file or folder row for "Open containing folder" and "Copy full path"; opening a file's location reveals and selects that file
- **Delete selected files**: confirmation dialog; empty parent directories are pruned automatically

### Deleting sessions (select rows, then "Delete selected")

The confirmation dialog contains:

```
Confirm deleting N session(s)?
Session logs will be permanently removed. This cannot be undone.
☑ Delete their sub-conversations (subagents)      <- checked by default; unchecking turns the row red with an orphan warning
☐ Delete all downloaded/produced files            <- deletes files
```

- **Sub-conversations are checked by default** (when "Remember the last choice" is off), so deleting a parent does not leave orphan subagents behind; produced files stay unchecked unless you select them
- **Red no longer means "checked"**: only "sub-conversations exist but are unchecked" turns the row red with an explanatory hint. Checking uses the accent colour (the file checkbox keeps its original red)
- Each option shows a **count** that **fills in as the scan runs** (with subagents the number grows session by session, and the first produced file un-greys the option; an incomplete scan may show "（…）"); an option with nothing to delete is **greyed out with its checkbox disabled** but **still shows the last choice** (hover says "nothing to delete")
- With Settings → Delete confirmation dialog → "Remember the last choice" on, every dialog **reuses your last selections**; with it off, sub-conversations return to the checked default
- Click the triangle next to an option **or the blank space to its right** to expand / collapse its details:
  - Subagents: only subagents (all descendants incl. grandchildren) with a count; check each individually
  - Files: folder/file tree; check a folder (whole removal, recursive) or single files; clicking a folder row expands / collapses it, and the file tree supports press-and-drag multi-select (with drag-back undo) and the context menu (Open containing folder / Copy full path)
- Empty parent directories are pruned after deletion (up to the first non-empty dir or the workspace root)

### Delete entries & Settings

There are three delete entries, all sharing one fine-grained confirmation dialog; each can be switched on or off under **Session manager → Settings** (only the in-row sidebar button starts on):

| Entry | Where | Default |
|---|---|---|
| Sidebar row delete button | Trash icon right of the "…" trigger **while hovering a session row** in the left workspace list | On |
| Session header delete button | Trash icon at the right of the title bar once a conversation is open | Off |
| "Delete session" row in the "…" menu | The session row's "…" dropdown | Off |

The Settings tab has a second section, **Delete confirmation dialog → Remember the last choice**: when on, every dialog reuses your last "delete sub-conversations" / "delete produced files" choices (the memory lives in the browser's `localStorage`; fine-grained per-file selections depend on concrete paths and are not remembered). Switches apply immediately — a green line flashes on success, and a failure shows the host's message in red.

### Archive

- Select rows and "Archive" = hide the records (**no deletion**); unarchive anytime
- The Archived tab has its own batch-delete entry

### Notes

1. **Deletion is irreversible**: session logs/files cannot be recovered
2. **Workspace roots are never deleted**: even with files/folders selected, the root itself is protected; files directly under the root are removed as files only
3. **The file list is history**: it reflects files produced by the session; physically deleted files no longer appear
4. **Sub-conversations are checked by default; produced files are not** — uncheck the subagents to keep them (the row turns red with an orphan warning), and select produced files deliberately
5. **Loopback-only API**: starting the web app with `--host 0.0.0.0` makes the plugin unavailable (403)
6. **Running sessions** are refused on delete (409) — stop them first
7. The session currently open in the UI cannot be deleted
