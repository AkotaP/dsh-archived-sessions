/**
 * 路径显示与右键菜单契约：删除确认窗口里文件夹以绝对路径做中间省略，
 * 文件显示相对会话 cwd 的相对路径（单行不折行）；右键菜单提供「打开所在目录」「复制完整路径」；
 * host 的 open-path 只接受存在的绝对路径，且仍只对本机回环开放。
 */
import assert from "node:assert/strict";
import test from "node:test";
import { join } from "node:path";
import { tmpdir } from "node:os";
import {
  callApi, collect, createInstance, findElement, installFetch, loadClient, loadHost,
  makeClientContext, makeConfigForm, makeHostContext, renderComponent, textOf,
} from "./support/harness.mjs";

const T = (key) => key;

/** 从会话标题栏的删除按钮打开单会话确认弹窗（与用户实际入口一致）。 */
async function openHeaderDeleteDialog({ byId, details, waitMs = 30, windowEvents }) {
  const calls = installFetch(details);
  const plugin = loadClient();
  if (windowEvents !== undefined) windowEvents.attach();
  const form = makeConfigForm({ deleteInHeader: true, deleteInSidebar: true, deleteInMenu: true });
  const { ctx, slots } = makeClientContext({ form });
  plugin.apply(ctx);
  const useSessionsWith = (selector) => selector({ byId });
  const tCount = (key) => (key === "optionCount" ? "（{n}）" : key);
  const header = collect(renderComponent(createInstance(), slots.get("conversation.session.header.actions").component, { sessionId: "s1", t: T, useSessions: useSessionsWith }));
  findElement(header, (el) => el.type === "button" && el.props["aria-label"] === "headerDelete").props.onClick();
  const instance = createInstance();
  const render = () => collect(renderComponent(instance, slots.get("shell.overlay").component, { t: tCount, useSessions: useSessionsWith }));
  render();
  await new Promise((resolve) => setTimeout(resolve, waitMs));
  return { calls, render };
}

const pathTexts = (elements) => elements.filter((el) => el.props["data-path-text"] !== undefined);
const menuItems = (elements) => elements.filter((el) => el.props.role === "menuitem");
const tick = () => new Promise((resolve) => setTimeout(resolve, 10));

test("delete confirmation elides folder paths in the middle, shows files relative to the cwd, and offers row context menus", async () => {
  const runRoot = "C:\\Users\\Administrator\\AppData\\Local\\Temp\\dsh-run-abcdef123456";
  const dir = runRoot + "\\outputs\\reports";
  const file = dir + "\\quarterly-summary-2026-final.pdf";
  const dialog = await openHeaderDeleteDialog({
    byId: { s1: { title: "Solo", cwd: runRoot } },
    details: { cwd: runRoot, files: [{ path: file }] },
  });
  let elements = dialog.render();
  // 打开文件选项的「详情」子列表
  let rows = elements.filter((el) => el.props["data-delete-option"] !== undefined);
  const filesRow = rows.find((row) => row.props["data-delete-option"] === "files");
  assert.ok(filesRow, "the files option is present");
  filesRow.props.children[1].props.onClick();
  elements = dialog.render();
  // 勾选「显示路径」
  const showPathsLabel = elements.find((el) => el.type === "label" && textOf([el]).includes("showPaths"));
  assert.ok(showPathsLabel, "the show-paths toggle exists");
  showPathsLabel.props.children[0].props.onChange({ target: { checked: true } });
  elements = dialog.render();
  // 文件夹路径：绝对路径 + 中间省略
  let texts = pathTexts(elements);
  assert.equal(texts.length, 1, "the folder row renders one path label before expanding");
  const folderEl = texts[0];
  assert.equal(folderEl.props.title, dir);
  const folderText = folderEl.props.children;
  assert.ok(folderText.startsWith("C:\\Users\\"), "the drive and leading folders stay visible");
  assert.ok(folderText.includes("…"), "the folder path is elided in the middle");
  assert.ok(folderText.endsWith("outputs\\reports"), "the trailing folders stay visible");
  assert.ok(folderText.length < dir.length, "the displayed text is shorter than the full path");
  assert.equal(folderEl.props.style.whiteSpace, "nowrap", "the folder path never wraps");
  // 展开文件夹，看内部文件路径
  const folderToggle = elements.find((el) => el.type === "button" && el.props["aria-label"] === "subagentExpand" && typeof el.props.onClick === "function");
  assert.ok(folderToggle, "the folder has an expand toggle");
  folderToggle.props.onClick({ stopPropagation() {} });
  elements = dialog.render();
  assert.equal(pathTexts(elements).length, 1, "only the folder row uses the absolute elided path");
  // 文件行：相对会话 cwd 的相对路径（文件夹行已是完整绝对路径）
  const fileTextEl = elements.find((el) => el.props.className === "aRchv_pathText" && el.props.title === file);
  assert.ok(fileTextEl, "the file row carries the full absolute path on hover");
  const fileText = fileTextEl.props.children;
  assert.equal(fileText, "outputs\\reports\\quarterly-summary-2026-final.pdf", "the file row shows the path relative to the session cwd");
  assert.ok(!fileText.includes("C:") && !fileText.includes("…"), "the relative file path needs no drive prefix or elision");
  // 右键文件行 → 菜单
  const labelOf = (title) => elements.find((el) => el.type === "label" && typeof el.props.onContextMenu === "function" && collect(el).some((p) => p.props.title === title));
  let prevented = 0;
  let stopped = 0;
  labelOf(file).props.onContextMenu({ clientX: 120, clientY: 140, preventDefault() { prevented++; }, stopPropagation() { stopped++; } });
  assert.equal(prevented, 1, "the native browser menu is suppressed");
  assert.equal(stopped, 1, "right-click does not reach the row checkbox");
  elements = dialog.render();
  assert.ok(elements.find((el) => el.props.role === "menu"), "right-clicking a file opens the context menu");
  assert.deepEqual(menuItems(elements).map((el) => el.props["data-path-action"]), ["openLocation", "copyFullPath"]);
  assert.deepEqual(menuItems(elements).map((el) => el.props.children), ["ctxOpenLocation", "ctxCopyFullPath"]);
  // 复制完整路径
  const originalNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  let copied = null;
  Object.defineProperty(globalThis, "navigator", { value: { clipboard: { writeText: async (text) => { copied = text; } } }, configurable: true });
  try {
    menuItems(elements)[1].props.onClick();
    await tick();
    assert.equal(copied, file, "copy uses the complete absolute path, not the elided label");
    elements = dialog.render();
    const feedback = elements.find((el) => el.props["data-path-feedback"] !== undefined);
    assert.ok(feedback, "copy success gives visible feedback");
    assert.equal(feedback.props["data-path-feedback"], "ok");
    assert.equal(feedback.props.children, "pathCopied");
    // 打开文件所在目录
    menuItems(elements)[0].props.onClick();
    await tick();
    assert.deepEqual(dialog.calls.filter(([method]) => method === "open-path"), [["open-path", { path: file }]]);
    elements = dialog.render();
    assert.equal(elements.find((el) => el.props.role === "menu"), undefined, "opening the location closes the menu");
  } finally {
    if (originalNavigator !== undefined) Object.defineProperty(globalThis, "navigator", originalNavigator);
    else delete globalThis.navigator;
  }
  // 文件夹行同样有右键菜单
  labelOf(dir).props.onContextMenu({ clientX: 60, clientY: 80, preventDefault() {}, stopPropagation() {} });
  elements = dialog.render();
  assert.ok(elements.find((el) => el.props.role === "menu"), "right-clicking a folder opens the context menu");
  assert.deepEqual(menuItems(elements).map((el) => el.props["data-path-action"]), ["openLocation", "copyFullPath"]);
  menuItems(elements)[0].props.onClick();
  await tick();
  assert.deepEqual(dialog.calls.filter(([method]) => method === "open-path").at(-1), ["open-path", { path: dir }], "the folder action targets the folder itself");
});

/** 可控的 window 事件源：让 hook 的 mouseup / blur 监听真正注册并可被测试触发。 */
function makeWindowEvents() {
  const listeners = new Map();
  return {
    attach() {
      const w = globalThis.window;
      w.addEventListener = (type, fn) => { if (!listeners.has(type)) listeners.set(type, new Set()); listeners.get(type).add(fn); };
      w.removeEventListener = (type, fn) => { const set = listeners.get(type); if (set) set.delete(fn); };
    },
    fire(type, event) { for (const fn of [...(listeners.get(type) ?? [])]) fn(event); },
  };
}

test("clicking a folder row expands or collapses it without selecting, and left-drag multi-selects like the session list", async () => {
  const runRoot = "C:\\Users\\Administrator\\AppData\\Local\\Temp\\dsh-run-drag";
  const dir = runRoot + "\\outputs\\reports";
  const fileA = dir + "\\a.pdf";
  const fileB = dir + "\\b.pdf";
  const fileC = dir + "\\c.pdf";
  const rootFile = runRoot + "\\root.txt";
  const windowEvents = makeWindowEvents();
  const dialog = await openHeaderDeleteDialog({
    byId: { s1: { title: "Solo", cwd: runRoot } },
    details: { cwd: runRoot, files: [{ path: fileA }, { path: fileB }, { path: fileC }, { path: rootFile }] },
    windowEvents,
  });
  let elements = dialog.render();
  const rows = elements.filter((el) => el.props["data-delete-option"] !== undefined);
  rows.find((row) => row.props["data-delete-option"] === "files").props.children[1].props.onClick();
  elements = dialog.render();
  const showPathsLabel = elements.find((el) => el.type === "label" && textOf([el]).includes("showPaths"));
  showPathsLabel.props.children[0].props.onChange({ target: { checked: true } });
  elements = dialog.render();
  const labelOf = (title) => elements.find((el) => el.type === "label" && typeof el.props.onMouseDown === "function" && collect(el).some((p) => p.props.title === title));
  const checkboxOf = (label) => collect(label).find((el) => el.type === "input" && el.props.type === "checkbox");
  const press = (label) => { const ev = { button: 0, target: undefined, preventDefault() {} }; label.props.onMouseDown(ev); return ev; };
  // 点击文件夹行（不是箭头、不是复选框）：展开，且不选中任何东西
  let ev = { button: 0, target: undefined, preventDefault() {} };
  labelOf(dir).props.onMouseDown(ev);
  windowEvents.fire("mouseup", {});
  labelOf(dir).props.onClick(ev);
  elements = dialog.render();
  assert.ok(labelOf(fileA) && labelOf(fileB), "clicking the folder row expands it");
  assert.equal(checkboxOf(labelOf(dir)).props.checked, false, "expanding does not select the folder");
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, false, "expanding does not select the files");
  // 再点一次：收起
  labelOf(dir).props.onMouseDown({ button: 0, target: undefined, preventDefault() {} });
  windowEvents.fire("mouseup", {});
  labelOf(dir).props.onClick({ button: 0, target: undefined, preventDefault() {} });
  elements = dialog.render();
  assert.equal(labelOf(fileA), undefined, "clicking the expanded folder row again collapses it");
  // 重新展开，进入拖选测试
  labelOf(dir).props.onMouseDown({ button: 0, target: undefined, preventDefault() {} });
  windowEvents.fire("mouseup", {});
  labelOf(dir).props.onClick({ button: 0, target: undefined, preventDefault() {} });
  elements = dialog.render();
  // 鼠标稍快跨过中间行：从 a.pdf 直接滑到 c.pdf，被跳过的 b.pdf 也要补上
  press(labelOf(fileA));
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, true);
  labelOf(fileC).props.onMouseEnter();
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, true, "a row skipped by a fast pointer is filled in");
  assert.equal(checkboxOf(labelOf(fileC)).props.checked, true);
  // 往回拖一格到 b.pdf：区间缩成 a..b，刚才最后的 c.pdf 立刻恢复未选
  labelOf(fileB).props.onMouseEnter();
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, true, "the anchor row stays selected");
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, true, "rows still inside the range stay selected");
  assert.equal(checkboxOf(labelOf(fileC)).props.checked, false, "moving back one row immediately undoes the last reached row");
  // 继续往回拖到起点 a.pdf：区间只剩起点，b.pdf 也恢复未选
  labelOf(fileA).props.onMouseEnter();
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, true, "the anchor row remains selected at the drag origin");
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, false, "rows that left the range revert to their original state");
  assert.equal(checkboxOf(labelOf(fileC)).props.checked, false);
  windowEvents.fire("mouseup", {});
  // 复位 a.pdf，回到全未选状态继续后面的用例
  press(labelOf(fileA));
  windowEvents.fire("mouseup", {});
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, false);
  // 从 a.pdf 按下左键：a.pdf 被勾选；滑到 b.pdf：b.pdf 同方向也被勾选
  press(labelOf(fileA));
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, true, "mousedown selects the pressed file");
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, false);
  labelOf(fileB).props.onMouseEnter();
  windowEvents.fire("mouseup", {});
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, true);
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, true, "sliding across a file selects it too");
  assert.equal(checkboxOf(labelOf(rootFile)).props.checked, false, "files not slid over stay untouched");
  // 取消方向：从已勾选的 a.pdf 按下左键 → 取消 a；滑到 b.pdf 一并取消；往回拖到 a 时 b 恢复原状
  press(labelOf(fileA));
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, false, "mousedown on a selected file clears it");
  labelOf(fileB).props.onMouseEnter();
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, false, "sliding while clearing deselects the hovered file");
  labelOf(fileA).props.onMouseEnter();
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, false, "the anchor row stays cleared while it is the drag origin");
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, true, "dragging back restores the row that left the clear range");
  // 再往前滑回 b.pdf：它重新被本轮的取消方向取消
  labelOf(fileB).props.onMouseEnter();
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, false, "sliding forward again re-applies the clear direction");
  windowEvents.fire("mouseup", {});
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, false);
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, false);
  // 从复选框（toggle）上按下也能拖：按下时先不改（保留原生点击），滑到别的行时区间内的起点与经过行都选中
  labelOf(fileA).props.onMouseDown({ button: 0, target: { tagName: "INPUT" }, preventDefault() {} });
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, false, "pressing the checkbox itself waits for either the native click or a real drag");
  labelOf(fileB).props.onMouseEnter();
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(fileA)).props.checked, true, "starting a drag on a checkbox applies it once the pointer moves to another row");
  assert.equal(checkboxOf(labelOf(fileB)).props.checked, true);
  windowEvents.fire("mouseup", {});
  // 从直接文件 root.txt 开始拖：先选 root.txt；往上滑过文件夹行与区间内其它行，整段按同方向选中
  press(labelOf(rootFile));
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(rootFile)).props.checked, true);
  labelOf(dir).props.onMouseEnter();
  windowEvents.fire("mouseup", {});
  elements = dialog.render();
  assert.equal(checkboxOf(labelOf(dir)).props.checked, true, "sliding across a folder row selects the folder in the same direction");
  assert.ok(labelOf(fileA), "dragging across a folder row leaves its expanded state alone");
});

test("session manager list drag-selection is reversible and fills rows skipped by a fast pointer", () => {
  const byId = { a1: { title: "One", updatedAt: 3 }, a2: { title: "Two", updatedAt: 2 }, a3: { title: "Three", updatedAt: 1 } };
  const workspaceState = { items: [], archivedSessionIds: [], state: "ready", baselinesReady: true };
  const props = {
    useSessions: (selector) => selector({ byId, current: undefined, phase: "ready" }),
    useWorkspaces: (selector) => selector(workspaceState),
    refresh: () => {}, t: T,
  };
  const windowEvents = makeWindowEvents();
  const plugin = loadClient();
  windowEvents.attach();
  const form = makeConfigForm({ deleteInHeader: true, deleteInSidebar: true, deleteInMenu: true });
  const { ctx, slots } = makeClientContext({ form });
  plugin.apply(ctx);
  const instance = createInstance();
  const component = slots.get("settings.section").component;
  let elements = collect(renderComponent(instance, component, props));
  findElement(elements, (el) => el.props.children === "view.flat" && typeof el.props.onClick === "function").props.onClick();
  elements = collect(renderComponent(instance, component, props));
  const rows = () => elements.filter((el) => el.type === "div" && typeof el.props.onMouseDown === "function" && typeof el.props.className === "string" && el.props.className.split(/\s+/).some((name) => name.endsWith("aRchv_row")));
  const selected = () => rows().map((el) => el.props["aria-selected"]);
  assert.equal(rows().length, 3, "the session list is in flat view");
  assert.deepEqual(selected(), [false, false, false]);
  // 按下第一行：选中第一行
  rows()[0].props.onMouseDown({ button: 0, target: undefined, preventDefault() {} });
  elements = collect(renderComponent(instance, component, props));
  assert.deepEqual(selected(), [true, false, false]);
  // 鼠标快速滑到第三行（跳过第二行）：被跳过的第二行也要选中
  rows()[2].props.onMouseEnter();
  elements = collect(renderComponent(instance, component, props));
  assert.deepEqual(selected(), [true, true, true], "rows skipped by a fast pointer are filled in");
  // 往回拖一格到第二行：刚才最后到达的第三行立刻恢复未选
  rows()[1].props.onMouseEnter();
  elements = collect(renderComponent(instance, component, props));
  assert.deepEqual(selected(), [true, true, false], "moving back one row immediately undoes the last item");
  // 继续拖回起点：区间只剩第一行，第二行也恢复未选
  rows()[0].props.onMouseEnter();
  elements = collect(renderComponent(instance, component, props));
  assert.deepEqual(selected(), [true, false, false], "shrinking the range back to the anchor reverts every other row");
  // 再往下拖回第三行：区间重新拉长，中间行与终点行重新选中
  rows()[2].props.onMouseEnter();
  elements = collect(renderComponent(instance, component, props));
  assert.deepEqual(selected(), [true, true, true], "dragging forward again extends the selection range");
  windowEvents.fire("mouseup", {});
});

test("open-path only accepts existing absolute paths and stays on loopback", async () => {
  const plugin = await loadHost("open-path-" + Math.random());
  const { ctx, routes } = makeHostContext({});
  plugin.apply(ctx);
  const missing = await callApi(routes, "open-path", {});
  assert.equal(missing.status, 400);
  assert.equal(missing.body.error.code, "bad-request");
  const relative = await callApi(routes, "open-path", { path: "relative\\file.txt" });
  assert.equal(relative.status, 400);
  const ghost = await callApi(routes, "open-path", { path: join(tmpdir(), "dsh-archived-sessions-missing-" + Date.now() + ".txt") });
  assert.equal(ghost.status, 404);
  assert.equal(ghost.body.error.code, "path-not-found");
  const foreign = await callApi(routes, "open-path", { path: join(tmpdir(), "x.txt") }, { "x-socket-address": "10.1.2.3" });
  assert.equal(foreign.status, 403);
});
