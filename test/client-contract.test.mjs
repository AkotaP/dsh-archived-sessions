/**
 * Surface contracts of the client half: which slots it fills, how the three delete
 * entry points behave, that the confirm dialog survives the menu unmounting, the
 * grouping view, and the styles the delete affordances depend on.
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  collect, createInstance, findElement, hasClass, installFetch, isElement, loadClient, makeClientContext,
  makeConfigForm, readRepo, renderComponent, textOf,
} from "./support/harness.mjs";

const T = (key) => key;
const useSessions = (selector) => selector({ byId: {} });
const useWorkspaces = (selector) => selector({});
const sectionProps = { useSessions, useWorkspaces, refresh: () => {}, t: T };

/** Mount the client half with every switch on unless told otherwise. */
const mount = (value = { deleteInHeader: true, deleteInSidebar: true, deleteInMenu: true }) => {
  installFetch();
  const plugin = loadClient();
  const form = makeConfigForm(value);
  const { ctx, slots } = makeClientContext({ form });
  plugin.apply(ctx);
  const component = (name) => slots.get(name).component;
  return { plugin, slots, form, component };
};

const renderSlot = (component, props) => collect(renderComponent(createInstance(), component, props));

test("declares the three delete entry points and the frame-wide dialog", () => {
  const { plugin, slots } = mount();
  assert.deepEqual([...slots.keys()].sort(), [
    "conversation.session.header.actions",
    "settings.section",
    "shell.overlay",
    "sidebar.workspaces.session.menu.item",
    "sidebar.workspaces.session.row.action",
  ]);
  assert.equal(plugin.inject.includes("configForms"), false, "ui-settings is optional; configForms is bound at runtime so the plugin still loads without it");
  assert.equal(slots.get("sidebar.workspaces.session.menu.item").options.order, 460);
  assert.equal(slots.get("shell.overlay").options.id, "archived-sessions-delete-confirm");
  assert.equal(slots.get("shell.overlay").options.order, 200);
});

test("the menu row is a destructive row and carries no dialog of its own", () => {
  const { component } = mount();
  const elements = renderSlot(component("sidebar.workspaces.session.menu.item"), {
    sessionId: "s1", t: T, useSessions, useMenuOpenState: () => [true, () => {}],
  });
  const row = findElement(elements, (el) => el.props.separatorBefore === true);
  assert.ok(row, "expected a menu row separated from the shipped group");
  assert.equal(row.props.danger, true);
  assert.ok(row.props.icon, "the row should carry the trash icon");
  assert.equal(row.props.children, "headerDelete");
  assert.equal(typeof row.props.onSelect, "function");
  assert.equal(findElement(elements, (el) => el.props.__stub === "Modal"), undefined, "a dialog inside the menu would unmount with it");
});

test("selecting the menu row closes the menu, and the dialog then deletes", async () => {
  const deleted = installFetch();
  const plugin = loadClient();
  const { ctx, slots } = makeClientContext({ form: makeConfigForm({ deleteInHeader: true, deleteInSidebar: true, deleteInMenu: true }) });
  plugin.apply(ctx);
  const menuOpenCalls = [];
  const menuElements = renderSlot(slots.get("sidebar.workspaces.session.menu.item").component, {
    sessionId: "s1", t: T, useSessions, useMenuOpenState: () => [true, (next) => menuOpenCalls.push(next)],
  });
  findElement(menuElements, (el) => el.props.separatorBefore === true).props.onSelect();
  assert.deepEqual(menuOpenCalls, [false], "the menu must close before the dialog opens");
  assert.deepEqual(deleted.filter(([method]) => method === "delete"), [], "nothing is deleted until the dialog confirms");

  const overlay = createInstance();
  renderComponent(overlay, slots.get("shell.overlay").component, { t: T, useSessions });
  const modal = findElement(collect(renderComponent(overlay, slots.get("shell.overlay").component, { t: T, useSessions })), (el) => el.props.__stub === "Modal");
  assert.equal(modal.props.open, true, "the dialog lives in shell.overlay so the menu unmount cannot take it");

  const footer = modal.props.footer.props.children;
  assert.equal(footer[0].props.children, "cancel");
  assert.equal(footer[1].props.children, "deleteConfirm");
  assert.ok(hasClass(footer[1], "aRchv_dangerButton"));
  footer[1].props.onClick();
  await new Promise((resolve) => setTimeout(resolve, 60));
  assert.deepEqual(deleted.filter(([method]) => method === "delete"), [
    ["delete", { sessionId: "s1", filePaths: [] }],
  ]);
  assert.equal(renderComponent(overlay, slots.get("shell.overlay").component, { t: T, useSessions }), null, "the request is cleared after a successful delete");
});

test("the settings page renders the entry switches, the option-memory switch and an always-on batch button", () => {
  const { component } = mount();
  const instance = createInstance();
  let elements = renderSlotFor(component("settings.section"), sectionProps, instance);
  const settingsTab = findElement(elements, (el) => el.props.role === "tab" && el.props.children === "tab.settings");
  settingsTab.props.onClick();
  elements = renderSlotFor(component("settings.section"), sectionProps, instance);
  const rows = elements.filter((el) => hasClass(el, "aRchv_settingsRow"));
  assert.equal(rows.length, 4, "three delete entry points plus the option-memory switch");
  assert.deepEqual(rows.slice(0, 3).map((row) => row.props.children[1].props.children[0].props.children), [
    "settings.deleteInHeader", "settings.deleteInSidebar", "settings.deleteInMenu",
  ]);
  const memoryRow = rows[3];
  assert.equal(memoryRow.props.children[1].props.children[0].props.children, "settings.rememberDeleteOptions");
  assert.equal(memoryRow.props.children[0].props.checked, false, "the option memory starts off");
  assert.equal(elements.filter((el) => hasClass(el, "aRchv_settingsSection")).length, 1, "the memory switch sits in its own section");
  const managerButton = findElement(elements, (el) => el.props.__stub === "Button" && el.props.children === "delete");
  assert.ok(managerButton, "this page's batch button is unconditional");
  assert.ok(!hasClass(managerButton, "aRchv_dangerButton"), "the toolbar button keeps its neutral style");
});

test("the settings copy only mentions the produced-file option", () => {
  const source = readRepo("lib/client.js");
  assert.ok(source.includes("每次打开删除确认弹窗都会沿用上次对「删除产出文件」的勾选"), "zh hint names only produced files");
  assert.equal(source.includes("「删除子对话」「删除产出文件」"), false, "the removed sub-conversation option is not advertised in settings");
  assert.equal(source.includes("sub-conversation / produced-file choices"), false, "en hint has no stale sub-conversation wording");
  assert.ok(source.includes("reuses your last produced-file choice"), "en hint names produced files only");
  assert.equal(source.includes("两项选项会显示可删除数量"), false, "the section hint no longer says both options");
});

test("fresh install: only the sidebar row button is on", () => {
  const { component } = mount({ deleteInHeader: false, deleteInSidebar: true, deleteInMenu: false });
  assert.equal(renderComponent(createInstance(), component("conversation.session.header.actions"), { sessionId: "s1", t: T, useSessions }), null);
  assert.equal(renderComponent(createInstance(), component("sidebar.workspaces.session.menu.item"), { sessionId: "s1", t: T, useSessions, useMenuOpenState: () => [false, () => {}] }), null);
  assert.notEqual(renderComponent(createInstance(), component("sidebar.workspaces.session.row.action"), { sessionId: "s1", t: T, useSessions }), null);
});

test("grouping collapses per workspace on both list tabs", () => {
  const { component } = mount();
  const byId = { a1: { title: "Alpha", updatedAt: 3 }, a2: { title: "Beta", updatedAt: 2 }, z9: { title: "Zeta", updatedAt: 1 } };
  const workspaceState = { items: [{ workspaceId: "w1", title: "Proj A", sessionIds: ["a1", "a2"] }], archivedSessionIds: ["a2"], state: "ready", baselinesReady: true };
  const props = {
    useSessions: (selector) => selector({ byId, current: undefined, phase: "ready" }),
    useWorkspaces: (selector) => selector(workspaceState),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const isHeader = (el) => hasClass(el, "aRchv_groupHeader");
  let elements = collect(renderComponent(instance, component("settings.section"), props));
  assert.equal(elements.filter(isHeader).length, 2, "one header per workspace plus the ungrouped bucket");
  assert.equal(elements.filter(isHeader).every((el) => el.type === "button" && el.props["aria-expanded"] === true), true);

  elements.filter(isHeader)[0].props.onClick();
  elements = collect(renderComponent(instance, component("settings.section"), props));
  assert.ok(textOf(elements).includes("Zeta") && !textOf(elements).includes("Alpha"), "collapsing hides only that group");

  elements.filter(isHeader)[0].props.onClick();
  findElement(collect(renderComponent(instance, component("settings.section"), props)), (el) => el.props.role === "tab" && el.props.children === "tab.archived").props.onClick();
  elements = collect(renderComponent(instance, component("settings.section"), props));
  assert.equal(elements.filter(isHeader).length, 1, "the archived tab groups by workspace too");
  assert.ok(textOf(elements).includes("Beta"));
  findElement(elements, (el) => el.props.children === "view.flat").props.onClick();
  elements = collect(renderComponent(instance, component("settings.section"), props));
  assert.equal(elements.filter(isHeader).length, 0, "the flat view has no group headers");
  assert.ok(textOf(elements).includes("Beta"));
});

test("the delete affordances keep their styles and the entry id matches the bundle patch", () => {
  const source = readRepo("lib", "client.js");
  assert.ok(source.includes(".aRchv_rowDelete.aRchv_rowDelete:hover"), "doubled class so shipped rules of equal specificity cannot win");
  assert.ok(source.includes("--dsw-alias-interactive-bg-hover-danger"), "destructive hover fill");
  assert.ok(source.includes("for (const stale of document.querySelectorAll(selector)) stale.remove();"), "styles must be re-published on every load");
  assert.ok(source.includes(".aRchv_settingsStatusOk{color:var(--dsw-alias-state-success-primary)}"));
  assert.ok(source.includes(".aRchv_deleteOptionOff{"), "an option with nothing to delete is greyed out");
  assert.ok(source.includes(".aRchv_toggleSlot{"), "every row reserves the disclosure slot so a parent cannot be pushed off the baseline");
  assert.ok(source.includes(".aRchv_subagentRow{padding-left:20px;border-left:2px solid"), "the guide line rides the row's own level");
  assert.ok(source.includes("marginLeft: 9 + (depth - 1) * 16"), "each level owns one more 16px column");
  assert.ok(!source.includes("paddingLeft: 20 + (depth - 1) * 16"), "the old inline padding override is gone");
  assert.ok(source.includes(".aRchv_deleteOptionOn .aRchv_deleteOptionCount{"), "a checked option highlights its count");
  assert.ok(source.includes(".aRchv_deleteOption[data-delete-option=subagents]:not(.aRchv_deleteOptionOff) input[type=checkbox]{accent-color:var(--dsw-accent-strong)}"), "the recommended sub-conversation check uses the neutral accent, not danger red");
  assert.ok(source.includes(".aRchv_deleteOption input[type=checkbox]{cursor:pointer;accent-color:var(--dsw-alias-state-error-primary)"), "the file option keeps its existing checkbox colour");
  assert.ok(source.includes(".aRchv_deleteOptionDetail{box-sizing:border-box;flex:1 1 auto;align-self:stretch;justify-content:flex-start"), "the detail toggle hit area stretches across the trailing blank space");
  assert.ok(source.includes('children: (0, react_jsx_runtime.jsx)("span", { style: { display: "inline-flex", flex: "none", transform: spec.detailOpen === true ? "rotate(90deg)" : "rotate(0deg)"'), "the arrow rotates inside the widened hit area, not the hit area itself");
  const entryId = /const DELETE_CONFIG_ID = "([^"]+)";/.exec(source)?.[1];
  const patch = readRepo("cordis.patch.yml");
  assert.ok(entryId, "the client must name the settings namespace it reads");
  assert.ok(patch.includes(`id: ${entryId}`), `cordis.patch.yml must mount the entry "${entryId}" the client configures`);
});

/** Open the overlay delete dialog through the header entry and let its details settle. */
async function openDeleteDialog({ byId, details, config = {}, install = installFetch, waitMs = 30, context = {} }) {
  const deleted = install(details);
  const plugin = loadClient();
  const form = makeConfigForm({ deleteInHeader: true, deleteInSidebar: true, deleteInMenu: true, ...config });
  const { ctx, slots } = makeClientContext({ form, ...context });
  plugin.apply(ctx);
  const useSessionsWith = (selector) => selector({ byId });
  const tCount = (key) => (key === "optionCount" ? "（{n}）" : key);
  const openRequest = () => {
    const header = collect(renderComponent(createInstance(), slots.get("conversation.session.header.actions").component, {
      sessionId: "s1", t: T, useSessions: useSessionsWith,
    }));
    findElement(header, (el) => el.type === "button" && el.props["aria-label"] === "headerDelete").props.onClick();
  };
  const instance = createInstance();
  const render = () => collect(renderComponent(instance, slots.get("shell.overlay").component, { t: tCount, useSessions: useSessionsWith }));
  openRequest();
  render(); // mounts the overlay entry, which starts collecting details
  await new Promise((resolve) => setTimeout(resolve, waitMs));
  return { deleted, form, render, openRequest };
}

/** The two fine-grained option rows of a rendered delete dialog. */
const optionRows = (elements) => elements.filter((el) => el.props["data-delete-option"] !== undefined);
/** The checkbox inside one option row. */
const optionInput = (row) => row.props.children[0].props.children[0];
/** The open modal element of a rendered dialog. */
const openModal = (elements) => elements.find((el) => el.props.__stub === "Modal" && el.props.open === true);

test("the delete dialog counts files and greys out the empty file option", async () => {
  const withItems = await openDeleteDialog({
    byId: { s1: { title: "Parent" }, k1: { title: "Kid", origin: "subagent", parentId: "s1" } },
    details: { cwd: "E:/ws", files: [{ path: "E:/ws/out/report.md" }] },
  });
  let elements = withItems.render();
  let rows = optionRows(elements);
  assert.deepEqual(rows.map((row) => row.props["data-delete-option"]), ["files"]);
  assert.deepEqual(rows.map((row) => row.props["data-count"]), ["1"]);
  assert.deepEqual(rows.map((row) => row.props.children[0].props.children[2].props.children), ["（1）"], "the count is visible next to the label");
  assert.equal(rows.every((row) => !hasClass(row, "aRchv_deleteOptionOff")), true, "an option with items stays actionable");
  assert.equal(rows.every((row) => optionInput(row).props.disabled === false), true);
  assert.equal(hasClass(rows[0], "aRchv_deleteOptionWarn"), false, "the file option never renders the removed sub-conversation warning");

  const empty = await openDeleteDialog({ byId: { s1: { title: "Solo" } }, details: { cwd: "E:/ws", files: [] } });
  elements = empty.render();
  rows = optionRows(elements);
  assert.deepEqual(rows.map((row) => row.props["data-count"]), ["0"]);
  assert.equal(rows.every((row) => hasClass(row, "aRchv_deleteOptionOff")), true, "nothing to delete greys the option out");
  assert.equal(rows.every((row) => optionInput(row).props.disabled === true), true, "and disables its toggle");
  assert.deepEqual(rows.map((row) => optionInput(row).props.checked), [false], "the empty option shows the same default as an available one");
  assert.equal(rows.every((row) => row.props.children[0].props.title === "optionEmpty"), true, "with the reason on hover");
});


test("the option memory restores the last file choice when enabled", async () => {
  const scenario = {
    byId: { s1: { title: "Parent" }, k1: { title: "Kid", origin: "subagent", parentId: "s1" } },
    details: { cwd: "E:/ws", files: [{ path: "E:/ws/out/report.md" }] },
  };
  const cycle = async (remember) => {
    const dialog = await openDeleteDialog({ ...scenario, config: { rememberDeleteOptions: remember } });
    let elements = dialog.render();
    const rows = () => optionRows(elements);
    assert.equal(optionInput(rows()[0]).props.checked, false, "produced files start unchecked");
    optionInput(rows()[0]).props.onChange({ target: { checked: true } });
    elements = dialog.render();
    assert.equal(hasClass(rows()[0], "aRchv_deleteOptionOn"), true, "checked files get the highlighted style");
    openModal(elements).props.footer.props.children[0].props.onClick(); // cancel
    assert.deepEqual(dialog.render(), [], "cancelling closes the overlay entry");
    dialog.openRequest();
    dialog.render();
    await new Promise((resolve) => setTimeout(resolve, 30));
    elements = dialog.render();
    return rows().map((row) => optionInput(row).props.checked);
  };
  assert.deepEqual(await cycle(true), [true], "memory on: the previous choice comes back");
  assert.deepEqual(await cycle(false), [false], "memory off: produced files default to unchecked");
});


test("the removed sub-conversation option is gone and files never warn", async () => {
  const dialog = await openDeleteDialog({
    byId: { s1: { title: "Parent" }, k1: { title: "Kid", origin: "subagent", parentId: "s1" } },
    details: { cwd: "E:/ws", files: [{ path: "E:/ws/out/report.md" }] },
    config: { rememberDeleteOptions: false },
  });
  let elements = dialog.render();
  let rows = optionRows(elements);
  assert.deepEqual(rows.map((row) => row.props["data-delete-option"]), ["files"], "only the produced-file option remains");
  assert.equal(optionInput(rows[0]).props.checked, false, "produced files start unchecked");
  assert.equal(hasClass(rows[0], "aRchv_deleteOptionWarn"), false, "an unchecked file option is not a warning");
  assert.equal(textOf(elements).some((text) => typeof text === "string" && text.includes("deleteCascade")), false, "the sub-conversation toggle is not rendered");
  optionInput(rows[0]).props.onChange({ target: { checked: true } });
  elements = dialog.render();
  rows = optionRows(elements);
  assert.equal(hasClass(rows[0], "aRchv_deleteOptionOn"), true, "checking files highlights the option");
  assert.equal(hasClass(rows[0], "aRchv_deleteOptionWarn"), false, "checking files does not turn the row red");
});


for (const rememberDeleteOptions of [false, true]) {
  test("disabled file option follows this dialog's preselection (remember: " + rememberDeleteOptions + ")", async () => {
    const byId = { s1: { title: "Parent" }, k1: { title: "Kid", origin: "subagent", parentId: "s1" } };
    const details = { cwd: "E:/ws", files: [{ path: "E:/ws/out/report.md" }] };
    const dialog = await openDeleteDialog({ byId, details, config: { rememberDeleteOptions } });
    let elements = dialog.render();
    optionInput(optionRows(elements)[0]).props.onChange({ target: { checked: true } });
    elements = dialog.render();
    openModal(elements).props.footer.props.children[0].props.onClick(); // cancel
    assert.deepEqual(dialog.render(), []);

    delete byId.k1;
    details.files.length = 0;
    dialog.openRequest();
    dialog.render();
    await new Promise((resolve) => setTimeout(resolve, 30));
    elements = dialog.render();
    const rows = optionRows(elements);
    assert.deepEqual(rows.map((row) => row.props["data-count"]), ["0"]);
    assert.ok(rows.every((row) => optionInput(row).props.disabled));
    const expected = rememberDeleteOptions ? [true] : [false];
    assert.deepEqual(rows.map((row) => optionInput(row).props.checked), expected);
    assert.deepEqual(rows.map((row) => hasClass(row, "aRchv_deleteOptionOn")), expected);
  });
}


test("the dialog reads every session's details concurrently", async () => {
  let inFlight = 0;
  let peak = 0;
  let calls = 0;
  const install = () => {
    globalThis.fetch = async () => {
      calls++;
      inFlight++;
      peak = Math.max(peak, inFlight);
      await new Promise((resolve) => setTimeout(resolve, 15));
      inFlight--;
      return { ok: true, status: 200, json: async () => ({ ok: true, value: { cwd: "E:/ws", files: [] } }) };
    };
    return [];
  };
  const byId = { s1: { title: "Parent" } };
  for (let i = 0; i < 5; i++) byId["k" + i] = { title: "Kid " + i, origin: "subagent", parentId: "s1" };
  const dialog = await openDeleteDialog({ byId, details: { cwd: "E:/ws", files: [] }, install });
  const elements = dialog.render();
  assert.equal(calls, 6, "one details read per session (parent + five subagents)");
  assert.ok(peak > 1, "the reads overlap, so subagents no longer cost one round-trip each");
  assert.deepEqual(optionRows(elements).map((row) => row.props["data-count"]), ["0"]);
});

test("the file option lights up as soon as one file is found", async () => {
  const install = () => {
    globalThis.fetch = async (url, init) => {
      const payload = init?.body ? JSON.parse(init.body) : {};
      const slow = payload.sessionId !== "s1";
      if (slow) await new Promise((resolve) => setTimeout(resolve, 300));
      const value = slow ? { cwd: "E:/ws", files: [] } : { cwd: "E:/ws", files: [{ path: "E:/ws/out/a.md" }] };
      return { ok: true, status: 200, json: async () => ({ ok: true, value }) };
    };
    return [];
  };
  const byId = {
    s1: { title: "Parent" },
    k1: { title: "Kid", origin: "subagent", parentId: "s1" },
    k2: { title: "Kid 2", origin: "subagent", parentId: "s1" },
  };
  const dialog = await openDeleteDialog({ byId, details: {}, install, waitMs: 5 });
  let rows = optionRows(dialog.render());
  assert.deepEqual(rows.map((row) => row.props["data-count"]), ["1"], "the parent's file is counted before the subagents answer");
  assert.equal(hasClass(rows[0], "aRchv_deleteOptionOff"), false, "one file is enough to stop greying the option out");
  assert.equal(optionInput(rows[0]).props.disabled, false, "and to make it usable right away");
  assert.equal(rows[0].props.children[0].props.children[2].props.children, "（1）", "the count is already the real one");

  await new Promise((resolve) => setTimeout(resolve, 500));
  rows = optionRows(dialog.render());
  assert.deepEqual(rows.map((row) => row.props["data-count"]), ["1"], "later responses only settle the count");
  assert.equal(hasClass(rows[0], "aRchv_deleteOptionOff"), false);
});


test("an empty file set stays greyed but swaps the placeholder for the settled count", async () => {
  const install = () => {
    globalThis.fetch = async (url, init) => {
      const payload = init?.body ? JSON.parse(init.body) : {};
      if (payload.sessionId !== "s1") await new Promise((resolve) => setTimeout(resolve, 150));
      return { ok: true, status: 200, json: async () => ({ ok: true, value: { cwd: "E:/ws", files: [] } }) };
    };
    return [];
  };
  const byId = { s1: { title: "Parent" }, k1: { title: "Kid", origin: "subagent", parentId: "s1" } };
  const dialog = await openDeleteDialog({ byId, details: {}, install, waitMs: 5 });
  let rows = optionRows(dialog.render());
  assert.equal(rows[0].props.children[0].props.children[2].props.children, "（…）", "an unknown count shows as a placeholder");
  assert.equal(hasClass(rows[0], "aRchv_deleteOptionOff"), true, "and the option stays greyed while unknown");

  await new Promise((resolve) => setTimeout(resolve, 350));
  rows = optionRows(dialog.render());
  assert.equal(rows[0].props.children[0].props.children[2].props.children, "（0）", "the settled count replaces the placeholder");
  assert.equal(hasClass(rows[0], "aRchv_deleteOptionOff"), true, "still greyed because there really is nothing to delete");
});


test("confirming before the scan settles still deletes the files found later", async () => {
  const calls = [];
  const install = () => {
    globalThis.fetch = async (url, init) => {
      const method = String(url).split("/").pop();
      const payload = init?.body ? JSON.parse(init.body) : {};
      calls.push([method, payload]);
      if (method === "details") {
        const slow = payload.sessionId === "k1";
        if (slow) await new Promise((resolve) => setTimeout(resolve, 150));
        const value = slow
          ? { cwd: "E:/ws", files: [{ path: "E:/ws/out/b.md" }] }
          : { cwd: "E:/ws", files: [{ path: "E:/ws/out/a.md" }] };
        return { ok: true, status: 200, json: async () => ({ ok: true, value }) };
      }
      return { ok: true, status: 200, json: async () => ({ ok: true, value: { sessionId: payload.sessionId } }) };
    };
    return calls;
  };
  const byId = { s1: { title: "Parent" }, k1: { title: "Kid", origin: "subagent", parentId: "s1" } };
  const dialog = await openDeleteDialog({ byId, details: {}, config: { rememberDeleteOptions: true }, install, waitMs: 5 });

  // prime the option memory ("files" remembered as checked), then close
  let elements = dialog.render();
  optionInput(optionRows(elements)[0]).props.onChange({ target: { checked: true } });
  elements = dialog.render();
  openModal(elements).props.footer.props.children[0].props.onClick(); // cancel
  assert.deepEqual(dialog.render(), []);
  calls.length = 0;

  dialog.openRequest();
  dialog.render();
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(optionRows(dialog.render())[0].props["data-count"], "1", "only the first file is known when confirm is clicked");
  openModal(dialog.render()).props.footer.props.children[1].props.onClick();

  await new Promise((resolve) => setTimeout(resolve, 300));
  const deletion = calls.find(([method]) => method === "delete");
  assert.ok(deletion, "the deletion still goes out");
  assert.deepEqual(deletion[1].filePaths, ["E:/ws/out/a.md", "E:/ws/out/b.md"], "the file discovered after the click is still deleted");
});

/** Render a slot component through a persistent instance (state survives calls). */
function renderSlotFor(component, props, instance) {
  return collect(renderComponent(instance, component, props));
}

test("re-expanding a row revalidates the cached detail snapshot", async () => {
  const { component } = mount();
  const calls = [];
  globalThis.fetch = async (url, init) => {
    const payload = init?.body ? JSON.parse(init.body) : {};
    calls.push([String(url).split("/").pop(), payload.sessionId]);
    return { ok: true, status: 200, json: async () => ({ ok: true, value: { cwd: "E:/ws", files: [{ path: "E:/ws/a.md" }] } }) };
  };
  const byId = { s1: { title: "One", updatedAt: 2 } };
  const props = {
    useSessions: (selector) => selector({ byId, current: undefined, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready", baselinesReady: true }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const chevron = (elements) => findElement(elements, (el) => el.props["aria-label"] === "details");
  const click = (elements) => chevron(elements).props.onClick({ stopPropagation() {} });
  const detailCalls = () => calls.filter(([method, id]) => method === "details" && id === "s1").length;

  click(renderSlotFor(component("settings.section"), props, instance));
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(detailCalls(), 1, "expanding a row fetches its details");

  click(renderSlotFor(component("settings.section"), props, instance)); // collapse
  click(renderSlotFor(component("settings.section"), props, instance)); // re-expand
  const primed = renderSlotFor(component("settings.section"), props, instance);
  assert.ok(textOf(primed).includes("a.md"), "the cached snapshot renders immediately while the refresh runs");
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(detailCalls(), 2, "a cached row is revalidated on every expand, so newly produced files show up without a page reload");
});

test("a parent row keeps the baseline and every level owns its own indent", () => {
  const { component } = mount();
  const byId = {
    p0: { title: "Root", updatedAt: 9 },
    c1: { title: "Child", origin: "subagent", parentId: "p0", updatedAt: 8 },
    g1: { title: "Grandchild", origin: "subagent", parentId: "c1", updatedAt: 7 },
    s0: { title: "Sibling", updatedAt: 6 },
  };
  const props = {
    useSessions: (selector) => selector({ byId, current: undefined, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready", baselinesReady: true }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  const rowOf = (elements, title) => findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes(title));
  const modelOf = (elements, title) => findElement(elements, (el) => el.props.row !== undefined && el.props.row.title === title);
  const slotOf = (row) => row === undefined ? undefined : findElement(row.props.children.filter(isElement), (el) => hasClass(el, "aRchv_toggleSlot"));
  const toggleOf = (row) => {
    const inside = slotOf(row) === undefined ? undefined : slotOf(row).props.children;
    return isElement(inside) ? inside : undefined;
  };
  const expand = (row) => toggleOf(row).props.onClick({ stopPropagation() {} });

  let elements = render();
  const root = rowOf(elements, "Root");
  const sibling = rowOf(elements, "Sibling");
  assert.ok(root && sibling, "the top-level rows render");
  assert.ok(slotOf(root) && slotOf(sibling), "every row reserves the disclosure slot while any parent is listed");
  assert.ok(toggleOf(root), "the parent carries the disclosure control");
  assert.equal(toggleOf(sibling), undefined, "a leaf renders an empty slot, so both rows keep the same left edge");
  assert.equal(hasClass(root, "aRchv_subagentRow"), false, "a parent is not a child: it stays on the baseline");
  assert.equal(root.props.style, undefined, "no inline indent is applied to a parent row");
  assert.equal(rowOf(elements, "Child"), undefined, "children wait for their parent to expand");

  expand(root);
  elements = render();
  const child = rowOf(elements, "Child");
  assert.ok(hasClass(child, "aRchv_subagentRow"), "a real child takes the subagent row style");
  assert.equal(modelOf(elements, "Child").props.depth, 1, "a direct child sits one level down");
  assert.equal(child.props.style, undefined, "level one indents from the stylesheet, not from an inline override");
  assert.equal(rowOf(elements, "Grandchild"), undefined, "the grandchild waits for its own parent");

  expand(child);
  elements = render();
  const grandchild = rowOf(elements, "Grandchild");
  assert.ok(hasClass(grandchild, "aRchv_subagentRow"), "a grandchild is a subagent row too");
  assert.equal(modelOf(elements, "Grandchild").props.depth, 2, "depth keeps counting through subagent parents");
  assert.deepEqual(grandchild.props.style, { marginLeft: 25 }, "level two moves the guide line one step further right (9 + 16)");
  assert.ok(grandchild.props.style.marginLeft > 9, "a nested row never lands left of its own parent");

  expand(child);
  assert.equal(rowOf(render(), "Grandchild"), undefined, "collapsing the middle level hides the grandchild again");
});

test("an orphan subagent is listed as a top-level row instead of hanging off its neighbour", () => {
  const { component } = mount();
  const byId = {
    p0: { title: "Root", updatedAt: 9 },
    c1: { title: "Child", origin: "subagent", parentId: "p0", updatedAt: 8 },
    g1: { title: "Grandchild", origin: "subagent", parentId: "c1", updatedAt: 7 },
  };
  const props = {
    useSessions: (selector) => selector({ byId, current: undefined, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready", baselinesReady: true }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  const rowOf = (elements, title) => findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes(title));
  const modelOf = (elements, title) => findElement(elements, (el) => el.props.row !== undefined && el.props.row.title === title);
  const slotOf = (row) => row === undefined ? undefined : findElement(row.props.children.filter(isElement), (el) => hasClass(el, "aRchv_toggleSlot"));
  const search = (elements, value) => findElement(elements, (el) => el.props.placeholder === "searchPlaceholder").props.onChange({ target: { value } });

  search(render(), "Grandchild");
  let elements = render();
  const orphan = rowOf(elements, "Grandchild");
  assert.ok(orphan, "a matching subagent stays visible when its whole ancestor chain is filtered out");
  assert.equal(modelOf(elements, "Grandchild").props.depth, 0, "with no visible parent it is a root of the current list");
  assert.equal(hasClass(orphan, "aRchv_subagentRow"), false, "and it must not look like someone else's child");
  assert.equal(orphan.props.style, undefined);
  assert.ok(textOf([orphan]).includes("subagent"), "the subagent badge still tells the truth");
  assert.ok(String(orphan.props.children[2].props.title).includes("subagentOrphan"), "the tooltip explains the missing parent");

  search(elements, "Root");
  elements = render();
  const dead = slotOf(rowOf(elements, "Root"));
  assert.ok(dead === undefined || dead.props.children === false, "no dead disclosure arrow while the children are filtered out");
});

test("the archived tab nests an archived subagent under its parent and lifts it when the parent is elsewhere", () => {
  const { component } = mount();
  const byId = {
    p0: { title: "Root", updatedAt: 9 },
    c1: { title: "Child", origin: "subagent", parentId: "p0", updatedAt: 8 },
  };
  const props = (archivedSessionIds) => ({
    useSessions: (selector) => selector({ byId, current: undefined, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds, state: "ready", baselinesReady: true }),
    refresh: () => {}, t: T,
  });
  const instance = createInstance();
  const render = (ids) => renderSlotFor(component("settings.section"), props(ids), instance);
  const rowOf = (elements, title) => findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes(title));
  const modelOf = (elements, title) => findElement(elements, (el) => el.props.row !== undefined && el.props.row.title === title);

  findElement(render([]), (el) => el.props.role === "tab" && el.props.children === "tab.archived").props.onClick();

  let elements = render(["c1"]);
  const lone = rowOf(elements, "Child");
  assert.ok(lone, "the archived child is listed on its own");
  assert.equal(hasClass(lone, "aRchv_subagentRow"), false, "its parent lives on the other tab, so it must not be indented under whoever is above");
  assert.equal(rowOf(elements, "Root"), undefined, "the unarchived parent stays on the all tab");

  elements = render(["p0", "c1"]);
  assert.equal(rowOf(elements, "Child"), undefined, "collapsed until the parent is expanded");
  findElement(rowOf(elements, "Root").props.children.filter(isElement), (el) => hasClass(el, "aRchv_toggleSlot")).props.children.props.onClick({ stopPropagation() {} });
  elements = render(["p0", "c1"]);
  assert.ok(hasClass(rowOf(elements, "Child"), "aRchv_subagentRow"), "with both archived the child nests under its parent again");
});



test("the current session is derived from retainedBy.mainView", () => {
  const { component } = mount();
  const byId = {
    s1: { title: "Working", updatedAt: 2, retainedBy: { mainView: 1 } },
    s2: { title: "Other", updatedAt: 1, retainedBy: {} },
  };
  const props = {
    // No legacy `current` key: 0.2.x removed it from the session list state.
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready" }),
    refresh: () => {}, t: T,
  };
  const elements = renderSlot(component("settings.section"), props);
  const rowOf = (title) => findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes(title));
  const currentRow = rowOf("Working");
  assert.ok(currentRow, "the main-view session renders");
  assert.ok(hasClass(currentRow, "aRchv_current"), "main-view occupancy marks the row as current");
  assert.equal(currentRow.props.tabIndex, -1, "the current row is not keyboard-selectable");
  assert.equal(rowOf("Other").props.tabIndex, 0, "other rows remain selectable");
});

test("search filters the grouped workspace rows (default view)", () => {
  const { component } = mount();
  const byId = { s1: { title: "Alpha", updatedAt: 2 }, s2: { title: "Beta", updatedAt: 1 } };
  const props = {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({
      items: [{ workspaceId: "w1", title: "WS", path: "E:/ws", sessionIds: ["s1", "s2"] }],
      archivedSessionIds: [], state: "ready",
    }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  const rowOf = (elements, title) => findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes(title));

  let elements = render();
  assert.ok(rowOf(elements, "Alpha") && rowOf(elements, "Beta"), "both grouped rows start visible");
  findElement(elements, (el) => el.props.placeholder === "searchPlaceholder").props.onChange({ target: { value: "Beta" } });
  elements = render();
  assert.equal(rowOf(elements, "Alpha"), undefined, "the default grouped view honours the search filter");
  assert.ok(rowOf(elements, "Beta"), "the matching row stays");
});

test("the archived tab hides archive ids whose session record is gone", () => {
  const { component } = mount();
  const byId = { s1: { title: "Kept", updatedAt: 2 } };
  const props = {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: ["s1", "gone"], state: "ready" }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  let elements = render();
  findElement(elements, (el) => el.props.role === "tab" && el.props.children === "tab.archived").props.onClick();
  elements = render();
  assert.ok(findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes("Kept")), "the live archived row stays");
  assert.equal(textOf(elements).includes("gone"), false, "an archive id with no session record renders no ghost row");
});


test("large delete scans use the batch details endpoint", async () => {
  const { component } = mount();
  const calls = [];
  globalThis.fetch = async (url, init) => {
    const method = String(url).split("/").pop();
    const payload = init?.body ? JSON.parse(init.body) : {};
    calls.push([method, payload]);
    if (method === "details-batch") {
      const sessions = {};
      for (const id of payload.sessionIds) sessions[id] = { cwd: "E:/ws", files: [] };
      return { ok: true, status: 200, json: async () => ({ ok: true, value: { sessions, failed: [] } }) };
    }
    return { ok: true, status: 200, json: async () => ({ ok: true, value: { cwd: "E:/ws", files: [] } }) };
  };
  const byId = {};
  for (let i = 0; i < 12; i++) byId["s" + i] = { title: "S" + i, updatedAt: i };
  const props = {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready" }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  let elements = render();
  findElement(elements, (el) => hasClass(el, "aRchv_selectAll")).props.children[0].props.onChange({ target: { checked: true } });
  elements = render();
  findElement(elements, (el) => el.props.children === "delete").props.onClick();
  await new Promise((resolve) => setTimeout(resolve, 60));
  const batched = calls.filter(([method]) => method === "details-batch");
  assert.equal(batched.length, 2, "12 ids are scanned as two chunks of at most eight");
  const ids = batched.flatMap(([, payload]) => payload.sessionIds);
  assert.equal(new Set(ids).size, 12, "every selected session is scanned once");
  assert.equal(ids.every((id) => /^s\d+$/.test(id)), true);
});


test("select-all stays deliberately brutal: collapsed groups are included", async () => {
  const { component } = mount();
  const calls = [];
  globalThis.fetch = async (url, init) => {
    const method = String(url).split("/").pop();
    const payload = init?.body ? JSON.parse(init.body) : {};
    calls.push([method, payload]);
    return { ok: true, status: 200, json: async () => ({ ok: true, value: { cwd: "E:/ws", files: [] } }) };
  };
  const byId = { s1: { title: "One" }, s2: { title: "Two" }, s3: { title: "Three" }, s4: { title: "Four" } };
  const props = {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({
      items: [
        { workspaceId: "w1", title: "W1", path: "E:/w1", sessionIds: ["s1", "s2"] },
        { workspaceId: "w2", title: "W2", path: "E:/w2", sessionIds: ["s3", "s4"] },
      ],
      archivedSessionIds: [], state: "ready",
    }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  let elements = render();
  findElement(elements, (el) => el.type === "button" && hasClass(el, "aRchv_groupHeader") && textOf([el]).includes("W1")).props.onClick();
  elements = render();
  assert.equal(textOf(elements).includes("One"), false, "W1 is collapsed");
  findElement(elements, (el) => hasClass(el, "aRchv_selectAll")).props.children[0].props.onChange({ target: { checked: true } });
  elements = render();
  findElement(elements, (el) => el.props.children === "delete").props.onClick();
  await new Promise((resolve) => setTimeout(resolve, 60));
  const ids = calls.filter(([method]) => method === "details").map(([, payload]) => payload.sessionId).sort();
  assert.deepEqual(ids, ["s1", "s2", "s3", "s4"], "collapsed rows are selected and scanned too");
});

test("a workspace banner toggle selects and clears its own group", () => {
  const { component } = mount();
  const byId = { s1: { title: "One" }, s2: { title: "Two" }, s3: { title: "Three" } };
  const props = {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({
      items: [
        { workspaceId: "w1", title: "W1", path: "E:/w1", sessionIds: ["s1", "s2"] },
        { workspaceId: "w2", title: "W2", path: "E:/w2", sessionIds: ["s3"] },
      ],
      archivedSessionIds: [], state: "ready",
    }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  const rowOf = (elements, title) => findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes(title));
  const banner = (elements, label) => findElement(elements, (el) => el.type === "button" && hasClass(el, "aRchv_groupHeader") && textOf([el]).includes(label));
  const action = (bannerElement, label) => findElement(collect(bannerElement), (el) => el.props?.["aria-label"] === label);

  let elements = render();
  action(banner(elements, "W1"), "group.selectAll").props.onClick({ stopPropagation() {} });
  elements = render();
  assert.ok(hasClass(rowOf(elements, "One"), "aRchv_rowSelected"), "the toggle marks the group's first row");
  assert.ok(hasClass(rowOf(elements, "Two"), "aRchv_rowSelected"), "the toggle marks the group's second row");
  assert.equal(hasClass(rowOf(elements, "Three"), "aRchv_rowSelected"), false, "another workspace stays untouched");
  const activeToggle = action(banner(elements, "W1"), "group.selectAll");
  assert.equal(activeToggle.props["aria-pressed"], true, "the toggle reports the selected state");
  assert.ok(findElement(collect(activeToggle), (el) => hasClass(el, "aRchv_checkboxChecked")), "the toggle renders a checked checkbox");

  action(banner(elements, "W1"), "group.selectAll").props.onClick({ stopPropagation() {} });
  elements = render();
  assert.equal(hasClass(rowOf(elements, "One"), "aRchv_rowSelected"), false, "clicking the active toggle clears the group");
  assert.equal(hasClass(rowOf(elements, "Two"), "aRchv_rowSelected"), false);
  const inactiveToggle = action(banner(elements, "W1"), "group.selectAll");
  assert.equal(inactiveToggle.props["aria-pressed"], false);
  assert.equal(findElement(collect(inactiveToggle), (el) => hasClass(el, "aRchv_checkboxChecked")), undefined, "the checkbox clears with the group");
});


test("a subagent detail card inherits the row indent instead of spanning the list", () => {
  const { component } = mount();
  globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => ({ ok: true, value: { cwd: "E:/ws", files: [] } }) });
  const byId = {
    p0: { title: "Root", updatedAt: 9 },
    c1: { title: "Child", origin: "subagent", parentId: "p0", updatedAt: 8 },
  };
  const props = {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready" }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  let elements = renderSlotFor(component("settings.section"), props, instance);
  findElement(elements, (el) => el.props.children === "view.flat").props.onClick();
  elements = renderSlotFor(component("settings.section"), props, instance);
  const rowOf = (title) => findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes(title));
  const openDetails = (title) => findElement(collect(rowOf(title)), (el) => el.props?.["aria-label"] === "details").props.onClick({ stopPropagation() {} });
  findElement(collect(rowOf("Root")), (el) => el.props?.["aria-label"] === "subagentExpand").props.onClick({ stopPropagation() {} });
  elements = renderSlotFor(component("settings.section"), props, instance);
  openDetails("Root");
  elements = renderSlotFor(component("settings.section"), props, instance);
  let cards = elements.filter((el) => hasClass(el, "aRchv_details"));
  assert.equal(cards.length, 1, "the expanded row renders one card");
  assert.deepEqual(cards[0].props.style, { marginLeft: 37 }, "the root card skips the disclosure slot and aligns with the checkbox");
  openDetails("Child");
  elements = renderSlotFor(component("settings.section"), props, instance);
  cards = elements.filter((el) => hasClass(el, "aRchv_details"));
  assert.equal(cards.length, 1, "opening the child moves the card to the child row");
  assert.deepEqual(cards[0].props.style, { marginLeft: 60 }, "the subagent card aligns with its own checkbox (slot + indent)");
});


test("an orphan subagent detail card aligns with its own row checkbox", () => {
  const { component } = mount();
  globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => ({ ok: true, value: { cwd: "E:/ws", files: [] } }) });
  const byId = { c1: { title: "Orphan", origin: "subagent", parentId: "missing", updatedAt: 1 } };
  const props = {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready" }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  const row = findElement(render(), (el) => hasClass(el, "aRchv_row") && textOf([el]).includes("Orphan"));
  findElement(collect(row), (el) => el.props?.["aria-label"] === "details").props.onClick({ stopPropagation() {} });
  const cards = render().filter((el) => hasClass(el, "aRchv_details"));
  assert.equal(cards.length, 1);
  assert.deepEqual(cards[0].props.style, { marginLeft: 9 }, "an orphan subagent row has no indent, so its card aligns with its checkbox");
});

/** Shared doubles for the two batch-delete regressions below. */
function batchDeleteFixture() {
  // mount() installs the harness fetch double, so the recording double must be
  // installed afterwards — otherwise the silent harness double swallows calls.
  const { component } = mount();
  const calls = [];
  globalThis.fetch = async (url, init) => {
    const method = String(url).split("/").pop();
    const payload = init?.body ? JSON.parse(init.body) : {};
    calls.push([method, payload]);
    if (method === "details-batch") {
      const sessions = {};
      for (const id of payload.sessionIds) sessions[id] = { cwd: "E:/ws", files: [] };
      return { ok: true, status: 200, json: async () => ({ ok: true, value: { sessions, failed: [] } }) };
    }
    if (method === "delete") return { ok: true, status: 200, json: async () => ({ ok: true, value: { sessionId: payload.sessionId } }) };
    return { ok: true, status: 200, json: async () => ({ ok: true, value: { cwd: "E:/ws", files: [] } }) };
  };
  const byId = {
    s1: { title: "Parent", updatedAt: 3 },
    k1: { title: "Kid", origin: "subagent", parentId: "s1", updatedAt: 2 },
    s2: { title: "Solo", updatedAt: 1 },
  };
  const state = { refreshCalls: 0 };
  const props = {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready" }),
    refresh: () => { state.refreshCalls += 1; }, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  const selectAll = () => findElement(render(), (el) => hasClass(el, "aRchv_selectAll")).props.children[0].props.onChange({ target: { checked: true } });
  const openBatch = () => findElement(render(), (el) => el.props.children === "delete").props.onClick();
  const confirm = () => openModal(render()).props.footer.props.children[1].props.onClick();
  const deletes = () => calls.filter(([method]) => method === "delete").map(([, payload]) => payload);
  return { calls, state, render, selectAll, openBatch, confirm, deletes };
}

test("a batch delete submits one request per root target without sub-conversation options", async () => {
  // Regression: the dialog used to broadcast the SELECTION's whole descendant set
  // to every target, so the host's invalid-subagent fence 403'd the entire batch
  // as soon as any selected parent had a sub-conversation.
  const fixture = batchDeleteFixture();
  fixture.selectAll();
  fixture.openBatch();
  await new Promise((resolve) => setTimeout(resolve, 60));
  fixture.confirm();
  await new Promise((resolve) => setTimeout(resolve, 260));
  assert.deepEqual(fixture.deletes(), [{ sessionId: "s1", filePaths: [] }, { sessionId: "s2", filePaths: [] }], "each root is submitted once, without the retired selection field");
  assert.ok(fixture.state.refreshCalls >= 2, "the list is re-pulled after the delete, not just the in-flight pull");
  // The client store can still list a Session the Host already removed (subagent
  // removals only flip a status); the page must hide it right away.
  const afterDelete = fixture.render();
  assert.equal(textOf(afterDelete).includes("Parent"), false, "a deleted row disappears even when the client store still lists it");
  assert.equal(textOf(afterDelete).includes("Solo"), false);
});

test("subagent rows stay visible but are not selectable in the manager list", async () => {
  const fixture = batchDeleteFixture();
  // Expand the parent so the nested subagent row renders.
  findElement(fixture.render(), (el) => el.props["aria-label"] === "subagentExpand").props.onClick({ stopPropagation() {} });
  let elements = fixture.render();
  const rowOf = (title) => findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes(title));
  const child = rowOf("Kid");
  assert.ok(child, "the nested subagent row is still shown");
  assert.equal(findElement(collect(child), (el) => hasClass(el, "aRchv_checkbox")), undefined, "a subagent row renders no checkbox");
  assert.equal(child.props.tabIndex, -1, "a subagent row is not keyboard-selectable");
  assert.equal(child.props.onMouseDown, undefined, "a subagent row cannot start drag or click selection");
  assert.equal(hasClass(child, "aRchv_rowStatic"), true);
  assert.ok(findElement(collect(rowOf("Parent")), (el) => hasClass(el, "aRchv_checkbox")), "the parent keeps its checkbox");
  fixture.selectAll();
  elements = fixture.render();
  assert.ok(hasClass(rowOf("Parent"), "aRchv_rowSelected"), "select-all selects the parent");
  assert.ok(hasClass(rowOf("Solo"), "aRchv_rowSelected"), "select-all selects other non-subagent rows");
  assert.equal(hasClass(rowOf("Kid"), "aRchv_rowSelected"), false, "select-all skips subagent rows");
  fixture.openBatch();
  await new Promise((resolve) => setTimeout(resolve, 60));
  fixture.confirm();
  await new Promise((resolve) => setTimeout(resolve, 260));
  assert.deepEqual(fixture.deletes(), [{ sessionId: "s1", filePaths: [] }, { sessionId: "s2", filePaths: [] }], "each selectable root is submitted once; the subagent rides its parent cascade");
});

test("workspace group select skips subagent rows", () => {
  const { component } = mount();
  const byId = {
    p1: { title: "Parent", updatedAt: 3 },
    k1: { title: "Kid", origin: "subagent", parentId: "p1", updatedAt: 2 },
    s1: { title: "Solo", updatedAt: 1 },
  };
  const props = {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [{ workspaceId: "w1", title: "W1", path: "E:/w1", sessionIds: ["p1", "k1", "s1"] }], archivedSessionIds: [], state: "ready" }),
    refresh: () => {}, t: T,
  };
  const instance = createInstance();
  const render = () => renderSlotFor(component("settings.section"), props, instance);
  const rowOf = (elements, title) => findElement(elements, (el) => hasClass(el, "aRchv_row") && textOf([el]).includes(title));
  let elements = render();
  findElement(elements, (el) => el.props["aria-label"] === "subagentExpand").props.onClick({ stopPropagation() {} });
  elements = render();
  const banner = findElement(elements, (el) => el.type === "button" && hasClass(el, "aRchv_groupHeader") && textOf([el]).includes("W1"));
  findElement(collect(banner), (el) => el.props?.["aria-label"] === "group.selectAll").props.onClick({ stopPropagation() {} });
  elements = render();
  assert.ok(hasClass(rowOf(elements, "Parent"), "aRchv_rowSelected"), "the group toggle selects the parent");
  assert.ok(hasClass(rowOf(elements, "Solo"), "aRchv_rowSelected"), "the group toggle selects other non-subagent rows");
  assert.equal(hasClass(rowOf(elements, "Kid"), "aRchv_rowSelected"), false, "the group toggle skips subagent rows");
});

/** A client context whose main view shows the given Session in the given Workspace. */
function currentSessionContext(currentId, workspaceId, { extra } = {}) {
  let visible = true;
  const startCalls = [];
  const sessions = {
    refresh: async () => {},
    list: {
      getSnapshot: () => visible
        ? { ids: [currentId], byId: { [currentId]: { sessionId: currentId, retainedBy: { mainView: 1 } } } }
        : { ids: [], byId: {} },
    },
  };
  const workspaces = {
    refresh: async () => {},
    list: { getSnapshot: () => ({ items: [{ workspaceId, sessionIds: visible ? [currentId] : [] }] }) },
  };
  const services = { uiWorkspace: { startSession: (...args) => startCalls.push(args) } };
  return {
    startCalls,
    context: { services, sessions, workspaces, extra },
    // Simulate the client dropping the summary as soon as session/removed lands,
    // which happens while the delete request is still in flight.
    hideCurrent: () => { visible = false; },
  };
}

test("deleting the Session on screen switches DSH to a fresh one", async () => {
  // DSH keeps rendering the deleted Session's conversation; the plugin now asks
  // uiWorkspace.startSession() for the workspace's blank Session. No options are
  // passed, so the new session's unsent draft stays intact.
  const { startCalls, context, hideCurrent } = currentSessionContext("s1", "w1");
  const dialog = await openDeleteDialog({
    byId: { s1: { title: "Current", updatedAt: 2 } },
    details: { cwd: "E:/ws", files: [] },
    context,
  });
  openModal(dialog.render()).props.footer.props.children[1].props.onClick();
  // The removal frame can arrive before the delete response; the decision must
  // come from the snapshot taken before the request.
  hideCurrent();
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.deepEqual(startCalls, [["w1"]], "the fresh Session opens in the deleted one's workspace, with no draft options");
});

test("deleting a Session that is not on screen leaves navigation alone", async () => {
  const { startCalls, context } = currentSessionContext("other", "w1");
  const dialog = await openDeleteDialog({
    byId: { s1: { title: "Background", updatedAt: 2 } },
    details: { cwd: "E:/ws", files: [] },
    context,
  });
  openModal(dialog.render()).props.footer.props.children[1].props.onClick();
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.deepEqual(startCalls, [], "a background delete never moves the main view");
});

test("the New Session command is the fallback when the workspace service is missing", async () => {
  const invoked = [];
  const { startCalls, context } = currentSessionContext("s1", "w1", {
    extra: { shortcuts: { invoke: (id, shortcutContext) => invoked.push([id, shortcutContext]) } },
  });
  context.services = {};
  const dialog = await openDeleteDialog({
    byId: { s1: { title: "Current", updatedAt: 2 } },
    details: { cwd: "E:/ws", files: [] },
    context,
  });
  openModal(dialog.render()).props.footer.props.children[1].props.onClick();
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.deepEqual(startCalls, [], "no workspace service, no direct call");
  assert.deepEqual(invoked.map(([id]) => id), ["session.new"], "the shipped New Session command is invoked instead");
});

test("navigation matches a session across the session- prefix", async () => {
  // Client rows can key a Session as "session-<uuid>" while the delete entry
  // passes the bare id (and vice versa); the comparison must normalize.
  const startCalls = [];
  const sessions = {
    refresh: async () => {},
    list: { getSnapshot: () => ({ ids: ["session-s1"], byId: { "session-s1": { sessionId: "session-s1", retainedBy: { mainView: 1 } } } }) },
  };
  const workspaces = {
    refresh: async () => {},
    list: { getSnapshot: () => ({ items: [{ workspaceId: "w1", sessionIds: ["session-s1"] }] }) },
  };
  const services = { uiWorkspace: { startSession: (...args) => startCalls.push(args) } };
  const dialog = await openDeleteDialog({
    byId: { s1: { title: "Current", updatedAt: 2 } },
    details: { cwd: "E:/ws", files: [] },
    context: { services, sessions, workspaces },
  });
  openModal(dialog.render()).props.footer.props.children[1].props.onClick();
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.deepEqual(startCalls, [["w1"]], "a prefixed current-row id still matches the bare delete target");
});

test("navigation prefers the awaitable openWorkspace over startSession", async () => {
  const opened = [];
  const { context } = currentSessionContext("s1", "w1");
  context.services.uiWorkspace = {
    startSession: () => { throw new Error("startSession should not be used when openWorkspace exists"); },
    openWorkspace: async (workspaceId) => { opened.push(workspaceId); },
  };
  const dialog = await openDeleteDialog({
    byId: { s1: { title: "Current", updatedAt: 2 } },
    details: { cwd: "E:/ws", files: [] },
    context,
  });
  openModal(dialog.render()).props.footer.props.children[1].props.onClick();
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.deepEqual(opened, ["w1"], "openWorkspace is awaited so its failures are visible");
});

test("deleted ids survive a plugin reload so ghosts stay hidden", async () => {
  const store = new Map();
  globalThis.sessionStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => { store.set(key, String(value)); },
    removeItem: (key) => { store.delete(key); },
  };
  try {
    const { context } = currentSessionContext("s1", "w1");
    const dialog = await openDeleteDialog({
      byId: { s1: { title: "Gone", updatedAt: 2 } },
      details: { cwd: "E:/ws", files: [] },
      context,
    });
    openModal(dialog.render()).props.footer.props.children[1].props.onClick();
    await new Promise((resolve) => setTimeout(resolve, 200));

    // Simulate a page refresh / HMR reload: the bundle state is rebuilt, but the
    // session-scoped filter set must survive and keep hiding the ghost row.
    const plugin = loadClient();
    const { ctx, slots } = makeClientContext({ form: makeConfigForm({ deleteInSidebar: true }) });
    plugin.apply(ctx);
    const byId = { s1: { title: "Gone", updatedAt: 2 } };
    const elements = collect(renderComponent(createInstance(), slots.get("settings.section").component, {
      useSessions: (selector) => selector({ byId, phase: "ready" }),
      useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready" }),
      refresh: () => {}, t: T,
    }));
    assert.equal(textOf(elements).includes("Gone"), false, "a reloaded page still hides the deleted row");
  } finally {
    delete globalThis.sessionStorage;
  }
});

test("the plugin pulls the host's process-scoped deleted ids on mount", async () => {
  // Web: closing a tab clears sessionStorage, so the authoritative list lives in
  // the DSH host process and is pulled again on every mount.
  const calls = [];
  globalThis.fetch = async (url, init) => {
    const method = String(url).split("/").pop();
    const payload = init?.body ? JSON.parse(init.body) : {};
    calls.push([method, payload]);
    if (method === "deleted-ids") return { ok: true, status: 200, json: async () => ({ ok: true, value: { ids: ["s1"] } }) };
    return { ok: true, status: 200, json: async () => ({ ok: true, value: {} }) };
  };
  const plugin = loadClient();
  const { ctx, slots } = makeClientContext({ form: makeConfigForm({ deleteInSidebar: true }) });
  plugin.apply(ctx);
  await new Promise((resolve) => setTimeout(resolve, 700));
  assert.ok(calls.some(([method]) => method === "deleted-ids"), "the client asks the host for the list");
  const byId = { s1: { title: "Gone", updatedAt: 2 } };
  const elements = collect(renderComponent(createInstance(), slots.get("settings.section").component, {
    useSessions: (selector) => selector({ byId, phase: "ready" }),
    useWorkspaces: (selector) => selector({ items: [], archivedSessionIds: [], state: "ready" }),
    refresh: () => {}, t: T,
  }));
  assert.equal(textOf(elements).includes("Gone"), false, "host-deleted ids are hidden in a fresh tab");
});
