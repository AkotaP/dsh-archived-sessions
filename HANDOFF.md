# dsh-archived-sessions 维护手册（交接文档）

> 本文件面向**接手维护的人（或 AI）**。0.2.0 完成了官方 settings 通道与依赖规范化；0.3.0 做了内存/性能、删除安全、0.2.x 兼容与会话管理页交互的一轮集中修复；0.3.1 修掉批量删除含子对话必失败、未落盘子代理 501 与删除后残留幽灵会话。下面的规则都是照着 DSH 源码与实际踩坑核对过的，改动前先读完「依赖与解析」「配置通道」「常见坑」三节。

## 0. Fork 血统

- **上游**：`https://github.com/Zephyr-vibe/dsh-archived-sessions`（作者 Zephyr-vibe，MIT，版权声明保留在 `LICENSE` 里，**不要改动它**）
- **本仓库**：`https://github.com/AkotaP/dsh-archived-sessions`（fork，由 AkotaP 二次开发维护）
- 提交信息、README 的 Fork 声明、`package.json` 的 `author/contributors/repository/bugs` 都要与这两条保持一致；发布到 npm 时包名仍是 `dsh-archived-sessions`（fork 若要另发一版建议改名或加 scope）

## 1. 项目概况

- **host 端**：`lib/index.js`（Node ESM；把 `/archived/api/*` 挂在官方 webServer 上：details / details-batch / delete / delete-file / deleted-ids / open-folder / archive / unarchive）
- **client 端**：`lib/client.js`（浏览器 bundle，形如 `window.__ModuleLoader__.load({ id, factory })`；设置页 UI + 三个删除入口）
- **清单**：`package.json` 的 `dsh.bundle.patch`（`cordis.patch.yml` 里 insert 一个 id 为 `dsh-archived-sessions` 的条目）+ `dsh.client.inject`（客户端半边用到的包）
- **当前版本**：0.5.1；兼容基线 **DSH 0.3.0-rc.1+**（0.4.0-alpha.2 起删除走官方 `workspaceRegistry.deleteSession`，旧宿主保留 legacy 回退；0.5.1 起官方删除遇本进程空闲 live 会话占用时先释放写句柄再重试；已在 0.4.0-rc.1 运行版上加载核对）

## 2. 代码位置与安装方式

| 用途 | 路径 |
|---|---|
| 开发仓库（唯一真相） | `E:\Data\Project\dsh\dsh-archived-sessions` |
| desktop profile 里的挂载 | `%USERPROFILE%\.dsh\profiles\desktop\node_modules\dsh-archived-sessions`（**junction** 指向上面那个仓库） |
| profile 清单 | `%USERPROFILE%\.dsh\profiles\desktop\package.json` 的 `dsh.profile.bundles` |

- 这是 **link 安装**：仓库改了就是"运行版"改了，**不存在第二份副本、也不需要 SHA 同步**（旧文档里的"双份逐字节一致"已作废）。
- 仓库里的 `node_modules` 只在**链接安装下**供宿主解析（见第 3 节），不要提交进 git。

## 3. 依赖与解析规则（★ 最容易踩）

| 半边 | 解析方式 | 结论 |
|---|---|---|
| **host**（`lib/index.js`） | Node 原生 ESM：裸包名只沿**模块自己所在目录**往上找 | 要用 DSH 的包就必须**声明并在插件自己的 node_modules 里装好**；`@deepseek-ai/*` 不会从 app.asar 里"顺便"解析到 |
| **client**（`lib/client.js`） | DSH 自己的客户端模块表（`__ModuleLoader__`） | 只要把包名写进 `package.json` 的 `dsh.client.inject`，**不需要安装** |

- `dsh-app-boot` 里的 `bareModuleBaseUrl` 只特判 **cordis 条目名**从哪加载，**不管条目内部的 import**；全仓唯一的 `registerHooks` 只搬 `libreoffice-kit-*` 的原生二进制。
- 生态惯例（可直接抄）：`dependencies` 放**宿主真 import** 的包（如 `@deepseek-ai/schemastery`），`peerDependencies` 只留 `@deepseek-ai/cordis`，其余 DSH 包进 `peerDependencies` + `peerDependenciesMeta.optional`（仅供类型/文档，不强制安装）。
- `engines.dsh` 用生态同款形态（`">=0.3.0-rc.1"`）。

## 4. 配置通道（★ 官方 settings 文档）

「删除入口」三个开关 + 删除确认弹窗的「选项记忆」开关的**唯一事实来源**是宿主 `Config` 里四个字段，**必须标 `volatile()`**：

```js
const Config = z.object({
  deleteInHeader: z.boolean().default(false).volatile(),
  deleteInSidebar: z.boolean().default(true).volatile(),
  deleteInMenu: z.boolean().default(false).volatile(),
  rememberDeleteOptions: z.boolean().default(false).volatile(),
});
```

> 只有**开关**进配置文档（客户端 `DELETE_CONFIG_FIELDS` 与之一一对应）；「上次勾选了什么」这类记忆值不进配置，存在浏览器 `localStorage`（`dsh-archived-sessions/delete-options`），无存储环境时只在本次运行内有效。两个删除弹窗共用 `deleteOptionRow` 渲染选项行（计数徽标 + 勾选红色强调 + 无内容置灰禁用；置灰时若记忆开着且上次勾选过仍保留勾选态）。
> 详情读取走 `mapLimit`（上限 6 并发）+ **渐进刷新**：每扫完一个会话就更新计数与可用状态，扫到第一个产出文件立刻解除置灰，后续响应只更新数字；未扫完且一个都没发现时计数显示「（…）」。确认删除时若扫描未结束会先 `await` 扫描 promise，并补上「点下确认之后才发现的文件」（用点击时的快照做差集，用户手动取消过的文件不会被重新勾上）。弹窗关闭/重开用 `deleteScanRef` 令牌作废旧扫描的回写。

- 原因：`dsh-settings` 的 `volatileForm()` / `isVolatilePath()` **只投影 volatile 字段**；不标 → 该条目连 settings 文档都进不去，写入直接被拒（错误文案 `Plugin entry "…" has no volatile fields`）。
- `.volatile()` 是 **DSH 对 schemastery 的补丁**，只在 `@deepseek-ai/schemastery` **3.18.3+**（当前 3.18.4）里有；npm 上游裸包 `schemastery` 与 `@deepseek-ai/schemastery@3.18.2` 都**没有**。所以 `dependencies` 必须钉 `^3.18.4`，并保证它被装进本插件的 `node_modules`。
- 客户端：0.3.0 起 `"configForms"` **不再写进导出的 `inject`**：apply 时能直接拿到就绑定，拿不到就 `ctx.inject(["configForms"], …)` 等服务出现再绑定，ui-settings 禁用时插件仍能加载（设置页显示不可用红字）。绑定后使用
  ```js
  const form = ctx.configForms.get("dsh-archived-sessions");
  form.subscribe(() => adopt(form.getSnapshot().value));   // snapshot: {status,value,revision,writable,mode}
  form.set(field, value);                                  // 提交一次操作，resolve(true/false)
  ```
- 写失败**必须让用户看见**：设置页底部的状态行事——成功闪绿字（`settings.saved`，2.5s 自动收起），失败红字带宿主原文；**不要**再弄常驻说明行。

## 5. 生效机制

- **client.js 改动**：`dsh-client-hmr` 轮询到文件变化后重新加载 bundle → 页面**不用手动刷新**（但样式要小心，见第 7 节）。
- **index.js（host）改动**：必须**重启 DSH**（host 模块不参与热更新）。⚠️ 重启会打断正在跑的会话，**先问主人**，不要擅自重启。
- 想省掉重启：可在 profile 的 `cordis.patch.yml` 加
  ```yaml
  - id: hmr
    name: "@deepseek-ai/dsh-hmr"
    config: { root: ["E:/Data/Project/dsh/dsh-archived-sessions/lib"] }
  ```
  （`base/ignored/debounce` 都有默认值）——这属于改 `~/.dsh` 配置，需主人点头。

## 6. 槽位契约（删除入口）

| 入口 | slot | id / order |
|---|---|---|
| 会话标题栏垃圾桶 | `conversation.session.header.actions` | `archived-sessions-delete` / 300 |
| 侧边栏会话行悬停按钮（「…」右边） | `sidebar.workspaces.session.row.action` | 同上 / 300（官方 archive 100、pin 200 之后） |
| 「…」菜单里的删除项 | `sidebar.workspaces.session.menu.item` | 同上 / 460（官方 pin 100 / rename 200 / fork 300 / archive 400 之后） |
| 确认弹窗 | `shell.overlay` | `archived-sessions-delete-confirm` / 200 |

- **弹窗必须放 `shell.overlay`**：菜单项是 `Menu` 的 children，会随菜单一起卸载；弹窗若长在菜单里，`setMenuOpen(false)` 与 `setOpen(true)` 同批处理后会一起消失（表现为"点了没反应"）。
- 菜单行用官方 `MenuItemButton`（`danger` + `separatorBefore` + 图标），点选先 `useMenuOpenState()[1](false)` 收菜单，再登记删除请求。
- 三个入口共用同一个"请求源"（模块级 `deleteRequestSessionId` + `useSyncExternalStore`），弹窗由 overlay 条目渲染。

## 7. 样式（插件自己注入的 CSS）

- 插件的 `<style data-plugin-css="…">` **每次加载都会先移除同名旧标签再重新投放**；不要改回"head 里没有才插"——热更新后旧标签还在，新 CSS 永远不生效（改颜色这类改动会看着像没做）。
- 与官方样式抢同一条属性时用**双类名提权**（`.aRchv_rowDelete.aRchv_rowDelete:hover`），因为官方 `.iconButton:hover` 与本插件规则同为单类权重。
- 危险操作配色：静止 `--dsw-alias-state-error-secondary`（浅红）→ 悬停/聚焦 `--dsw-alias-state-error-primary`（正红）+ `--dsw-alias-interactive-bg-hover-danger` 红底（与「…」菜单危险行一致）。

## 8. 测试（离线，改完必跑）

```bash
pnpm install     # 依赖：宿主半边必须自带 @deepseek-ai/schemastery
pnpm test        # 等价于仓库根跑 node --test（自动发现 test/**/*.test.mjs）
```

`test/` 里是**桩模块图 + 迷你 React**（`test/support/harness.mjs`）：直接跑构建产物 `lib/index.js` / `lib/client.js`，用 `node:test` 断言。当前共 **74** 条（`node --test` 报告口径，含 harness 文件自身 1 条），全部通过；覆盖观察租约释放、真实文件删除白名单、非 jsonl 后端 501、运行中子代理 409、官方 `workspaceRegistry.deleteSession` 委托与 legacy 全量后代回退、`deletedIds` 返回、socket 回环、活跃归档 409、details-batch、横幅全选、当前会话识别、分组搜索、幽灵归档行、详情卡缩进、`ctx.inject` 延迟绑定，0.3.1 新增的「批量删除按目标分组」「未落盘子代理删除」「删除后等待持久化清理」「宿主进程级名单跨刷新」「删除当前会话后打开新会话」，以及 0.5.1 新增的「官方删除遇 `SessionAlreadyOwnedError` 时释放本进程空闲 live 会话并重试」「无可释放会话时保持 409 不重试」。

| 文件 | 锁住的契约 |
|---|---|
| `test/client-contract.test.mjs` | 五个 slot 的名字/order/id；菜单项结构（危险色 + 分隔线 + 图标，且**菜单树里没有弹窗**）；点选 → `shell.overlay` 弹窗 → `POST /archived/api/delete`；分组折叠（两个标签页 + 单列表）；弹窗文案（`deleteConfirm` + 危险类）与工具栏保留「删除选中」；**只保留产出文件选项（子对话勾选行/详情/载荷已移除）**、**计数与「无可删内容置灰禁用」**、**置灰保留记忆勾选**、**选项记忆的继承与关闭（仅产出文件）**、**渐进刷新（首个文件即解除置灰 / 空集显示占位符）**、**并发读取**、**确认时等待扫描并补上后发现的文件**、**详情缓存只作首帧直出、每次展开都后台重取**；**折叠层级（父行零位移的固定挂件栏、子级 margin-left 逐级 +16、孤儿子代理按顶层渲染并带父会话提示、搜索命中子代理不被吞、无死箭头、归档页子级跟随父级）**；**批量删除按根目标去重（父+子同时选中时子折叠进父级联；载荷不再发送 `subagentIds`）**；fresh install 默认只开侧边栏；样式规则与 "客户端 `DELETE_CONFIG_ID` 必须等于 `cordis.patch.yml` 里的条目 id" |
| `test/config-channel.test.mjs` | 宿主 `Config` 三字段都是 `volatile`；`volatileForm`/`isVolatilePath`/`projectForm` 能投影与写入（抄自 dsh-settings 的实现）；客户端挂载即读文档、一次勾选 = 一次 `form.set`、成功闪绿字并自动收起、被拒绝/抛错/命名空间缺失都出红字；缺服务仍能加载并用默认值；清单里依赖与 `dsh.client.inject` 的声明 |
| `test/host-api.test.mjs` | 运行中会话 409 `session-busy`；只允许 loopback（外部 Host 403）；缺 sessionId 400；未知 method 404；**已下线的私有 config 接口保持 404**；**官方 `workspaceRegistry.deleteSession` 委托（叶子/带子代理父会话）、产物文件在官方成功后才清理、官方错误映射、返回 `deletedIds`、宿主进程级已删名单、遇 `SessionAlreadyOwnedError` 时先 flush + detach 本进程 live 会话再重试（无可释放会话时不重试）**；**未落盘（pending）子代理在 legacy 回退中随父会话删除且不会 501**（`hasPendingSession` 判定）、**legacy 删除会等到持久化层不再报告该 id** |
| `test/detail-files.test.mjs` | 产出文件判定覆盖 `tool/call` 与内层 `tool/ptc-dispatch-start`/`tool/ptc-dispatch`；相对路径按会话 cwd 绝对化、优先取结果里的 `<path>`；不存在的路径被 stat 过滤；内层调用计入工具分布与 fetch、同一次调用的结果不重复计数；`delete-file` 接受代码内产出文件、仍拒绝非产出文件 |
| `test/path-display.test.mjs` | 路径中间省略 / 相对路径 / 右键菜单（打开所在目录、复制完整路径）；`open-path` 校验；文件夹行点击展开、锚点区间拖选（回拖撤销、快滑补齐、复选框起拖）；会话管理主列表可逆拖选 |

加新功能时：新 slot / 新接口 / 新配置字段，**先在对应测试文件里补断言**再改实现。注意 harness 会把 `setInterval` 变成 no-op（组件的 60s 计时器不清除会让 `node --test` 挂住），而 `setTimeout` 保持真实（绿字那条靠它）。

## 9. 发版流程

1. 改 `package.json` 的 `version`（当前已是 **0.5.1**；上游最后发布的是 0.1.5，本 fork **自 0.2.0 起独立编号**）。
2. 在 **CHANGELOG.md** 里补条目（中英双语，写清**为什么**，不只写改了什么）；README 已不再内嵌 changelog。
3. `pnpm install`（改过依赖时）→ 确认 `pnpm-lock.yaml` 同步。
4. `files` 白名单已含 `lib / cordis.patch.yml / README.md / CHANGELOG.md / docs / LICENSE / package.json / icon.svg`。
5. `npm publish`（`publishConfig.access: public`）。

## 10. 常见坑清单

1. 宿主半边**不要** import 没装进自己 node_modules 的 `@deepseek-ai/*`（会 ERR_MODULE_NOT_FOUND，整个插件不加载）。
2. `Config` 字段少了 `.volatile()` → 设置项静默失效、写入被宿主编译拒绝。
3. 客户端服务没写进 `inject` → `ctx.get()` 返回 `undefined`，功能"看着有、实际不生效"。
4. 弹窗放在会卸载的容器里 → 交互彻底无声（见第 6 节）。
5. 样式"只插一次" → 热更新后 CSS 不生效。
6. `lib/client.js` 是**手写产物**（CRLF、超长 CSS 字符串、`pcss` 类名映射）：用工具改、别手抄；改完必须过语法检查 + harness。
7. 运行中会话删除会被 409 拒绝（`会话正在运行，无法删除；请先停止该会话`）；批量删除会"部分成功"并汇总失败数。
8. 宿主拿不到"浏览器当前会话"，所以**单个删除**可以删掉你正在看的空闲会话（批量路径靠 `selectableIds` 排除了 current 行）。
9. 产出文件判定必须同时认 `tool/call` 和代码内派发的 `tool/ptc-dispatch-start`/`tool/ptc-dispatch`，且相对路径按**会话 cwd** 绝对化——当前 harness 里 agent 只直接调 `run_code`，只认外层 `write`/`edit` 会让所有新会话的产出文件、删除弹窗的「删除产出文件」计数与单个文件删除（归属校验）一起失效。
10. 详情卡缩进 = 行内边距 8 + （有展开箭头槽位时 28）+ 子代理层级缩进 + 1（复选框居中）；漏掉箭头槽位会让“所有对话”里卡片贴最左，而归档页（无槽位）看起来正常。
11. 删除弹窗现在只保留产出文件选项：子对话不再提供保留开关，随父会话一并删除（官方接口保留普通 fork/rewind，legacy 回退删全部后代）；产出文件默认不勾选；置灰项仍显示上次勾选状态，不要改成强制清空。
12. `details-batch` 是插件自带接口：客户端 >10 个会话走批量、≤10 逐个，旧宿主 404 时自动回退；详情缓存 5 秒 TTL，删除前宿主仍会做产物文件白名单校验。
13. **批量删除仍按根目标去重**：父会话与它自己的子对话同时被选中时，只提交父会话请求，避免对已随父删除的子会话再发请求导致 404。`subagentIds` 已从界面与协议移除并被宿主忽略；官方 `deleteSession` 自行处理 subagent/side 后代，legacy 回退删除收集到的全部后代。
14. **删除返回前必须等持久化层也清干净**：`session/disposed` 触发的写句柄 close 是异步的，`session.list` 会把 backend 的 pending 条目当成存在的会话；工作区已 detach → 客户端刷新后出现「未分组」幽灵行，重启才消失。`waitForSessionsGone` 同时等 live store 与 `stat() === undefined`（2 秒上限、退避），超时再 detach + 重删目录并打日志。
15. **客户端也会自己留幽灵行**：DSH 客户端对 subagent 的 removal 只把 summary 改成「已停止」（`kind: 'status'`），不移除行；真正的移除靠下一次 `session/list` 基线，而 `refreshList` 是**单飞**的——删除后的那次刷新可能复用到删除前在飞的请求。所以宿主在删除成功后把 id 记进**进程级内存名单**（`recordDeletedSessions`，新增 `deleted-ids` 接口），客户端每次挂载拉回这份名单再过滤——Web 刷新/关标签页/换标签页都有效，**只有 DSH 宿主进程重启才清空**；本地另留 `sessionStorage['dsh-archived-sessions/deleted-ids']` 兜底（热重载、旧宿主无接口时）。删除后连刷两次基线、挂载时再补一次。诊断口诀：宿主 `details` 已 404 但 UI 还有行 = 客户端 store 残留，不是宿主的锅。
16. **「无 location 的 stat 快照」要区分 pending 与不支持的 backend**：jsonl backend 用 `hasPendingSession(id)` 证明；没有这个方法的 backend 保持「非 live 即不支持 → 501」的旧语义，别一律当成可删。
17. **删除当前会话后要主动导航**：DSH 不会因为会话被删就离开它（重载后才掉出来）。客户端 `uiWorkspace` 服务（`ctx.get('uiWorkspace')`，由 ui-workspace 用 `Service` 注册）提供 `startSession(workspaceId?)`；**不传 options** 时不会初始化草稿，正好复用该工作区的空白会话并保留其未发送输入。判断「当前会话」读 `ctx.sessions.list.getSnapshot().byId` 里 `retainedBy.mainView > 0` 的那条；删的是子代理时同样适用。**id 比较必须按 `session-` 前缀归一**（客户端行与删除入口的 id 形态可能不同，插件其余地方用 normId 就是这个原因）；导航失败时会打 `[dsh-archived-sessions] delete-navigation failed` 并把记录写进 `localStorage['dsh-archived-sessions/last-navigation']`。
18. **Windows 8.3 短路径 / 符号链接别名的路径比较必须走规范路径**：产出文件路径可能来自 `resolve()`（保留 `ADMINI~1` 短名），而工作区根经 `realpath()` 会展开为长名（`Administrator`），直接 `startsWith` 会误判「工作区外」导致文件删除被静默跳过却仍返回 200。删除、`validateFilePaths` 与父目录清理统一用 `canonicalPath()`（`realpath` 失败回退 `resolve`）；工作区根与会话 cwd 绝不递归删除。
19. **官方 `deleteSession` 不会释放“空闲但仍在内存”的会话**：`workspace/session-stop` 的监听者只 cancel 运行中的 turn；Web 会话控制器 resume 时又丢弃了 `AgentHandle.dispose`，所以打开过的归档会话会一直持有 persistence 写句柄，`reserveDeletion` 持续抛 `SessionAlreadyOwnedError`（过去只能重启 DSH 才删得掉）。插件在首次收到该错误时先 flush 并把删除集中本进程仍 live 的会话从 sessions store 摘除（`liveEntryFor` + `detachEntered`，触发 `session/disposed` 让持久化层异步关闭 writer），再带退避重试官方删除；不要退回只调用 `registry.deleteSession` 的写法，也不要在无可释放会话（别的进程持锁）时无意义重试。

## 11. 路线图（规范化剩余项）

- **B**：把上面第 8 节的 harness 落成仓库里的 `test/`（`node --test`），加一条 `pnpm test`。
- **C**：把 `lib/*.js` 换成 **TS 源码 + tsdown 构建**（官方生态做法，产物仍是 `lib/index.js` / `lib/client.js` + `lib/types/**`）；先迁 host（纯逻辑），再迁 client（JSX + slots），可保留现有产物对照。
- 可选：给桌面 profile 开 `dsh-hmr`，省掉 host 改动重启。

---

## 12. 文档维护（README / USAGE / HANDOFF）

| 文件 | 作用 | 约定 |
|---|---|---|
| `README.md` | 门面：Fork 声明 + 功能 + 截图 + 安装 + 兼容性（中英双语） | changelog 已拆到 `CHANGELOG.md`，README 只留链接；Fork 声明里必须同时给出**上游**与本 **fork** 两个地址，安装命令一律指向 fork `AkotaP/dsh-archived-sessions` |
| `CHANGELOG.md` | 版本变更记录（0.3.0 起中英双语，旧版本已迁入） | 每次发版补条目，写清**为什么**；不要再塞回 README |
| `USAGE.md` | 纯使用手册（中英双语），标题带版本号 `（v0.5.1）` | 加功能就同步改标题版本号与对应小节；「按住左键滑动批量勾选」、三个删除入口与设置页开关都写在这里 |
| `HANDOFF.md` | 维护/交接手册（本文件） | 槽位、配置通道、依赖、坑清单有变化时必须同步 |

**截图清单**（`docs/` 下的文件必须全部被 README 引用，少一张就是死链；README 里按**使用顺序**排列，序号与此表一致）：

| 文件 | 内容 |
|---|---|
| `docs/分组折叠.png` | ① 列表：按工作区分组 + 点标题折叠 / 展开 |
| `docs/详细.png` | ② 详情：占用空间、活动统计、产出文件、关联对话 |
| `docs/子智能体.png` | ③ 子代理：子对话嵌套在父会话下 |
| `docs/删除.png` | ④ 删除入口：侧边栏会话行「…」右边的删除按钮（悬停提示） |
| `docs/删除详细.png` | ⑤ 删除确认弹窗（产出文件计数与展开列表；旧截图可能仍含已移除的子对话选项） |
| `docs/归档.png` | ⑥ 归档：归档会话标签页（含「移出归档」） |
| `docs/设置.png` | ⑦ 设置：三个删除入口开关 + 记住上次的选项 |

> 换截图直接用**同名文件覆盖**，不要改扩展名后把旧文件留在仓库里（旧版用过 `.jpg`，README 里若还写 `.jpg` 就是死链）；README 的**中英两处**图片块都要改。

---

## English (condensed)

**Maintenance manual for dsh-archived-sessions.** Key rules, all verified against the DSH source and real breakage in 0.2.0:

- **Layout**: host half `lib/index.js` (Node ESM, `/archived/api/*` on the official webServer), client half `lib/client.js` (browser bundle), manifest via `dsh.bundle.patch` + `dsh.client.inject`.
- **Install**: the repo is *linked* into the desktop profile; the repo **is** the running copy — no second copy, no SHA sync.
- **Resolution**: the host half resolves bare imports with plain Node rules **from its own directory**, so any DSH package it imports must be installed into this plugin's `node_modules`; the client half resolves through DSH's client module table, so its packages only need to be listed in `dsh.client.inject`. `bareModuleBaseUrl` only helps **entry names**, and the single `registerHooks` call only redirects `libreoffice-kit-*` binaries.
- **Dependencies**: `dependencies: @deepseek-ai/schemastery ^3.18.4`; `peerDependencies`: cordis (required) plus DSH packages marked optional via `peerDependenciesMeta`; `engines.dsh`.
- **Config channel**: the three switches are `volatile()` fields of the host `Config` (dsh-settings only projects volatile fields; without it the entry never shows up and writes are refused). The client declares `configForms` in `inject` and uses `ctx.configForms.get("dsh-archived-sessions")` with `form.set()`; failures must surface in the Settings tab (green flash on success, red with the host's text on failure).
- **Effect timing**: client edits hot-reload; host edits need a DSH restart (ask the owner first) unless `dsh-hmr` is enabled in the profile.
- **Slots**: header / row hover / "…" menu row (order 450) plus the confirm dialog in `shell.overlay` — the dialog must not live inside the menu, which unmounts.
- **Styles**: re-inject the plugin's `<style>` on every load, and double the class name when competing with shipped rules of equal specificity.
- **Testing**: keep the offline stub-module harness green (slot contract, delete flow, grouping, dialog wording, config channel, running-session 409).
- **Docs**: `README.md` (bilingual: fork notice + features + screenshots + install + compatibility), `CHANGELOG.md` (version history, bilingual from 0.3.0) and `USAGE.md` (bilingual usage manual, version in the title) must be updated together with the code; every file under `docs/` has to stay referenced by README — overwrite screenshots with the same file name instead of leaving an old `.jpg` behind.
- **Version**: 0.5.1, minimum core DSH 0.3.0-rc.1 (official `deleteSession` on DSH 0.4.0-alpha.2+, legacy fallback kept; 0.5.1 releases local idle live Sessions before retrying official delete). Tests: offline `node --test` suites (all passing).
- **Roadmap**: (B) done — harness lives in `test/` with `pnpm test`; (C) port to TypeScript + tsdown like the rest of the ecosystem.
