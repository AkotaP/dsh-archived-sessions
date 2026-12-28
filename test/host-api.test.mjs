/**
 * Host-side API contracts: the fenced `/archived/api` surface stays loopback-only,
 * refuses to delete a running Session, and no longer serves the private config
 * endpoints the plugin used before it moved onto the official settings document.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { callApi, loadHost, makeHostContext } from "./support/harness.mjs";

const mountHost = async (services = {}) => {
  const plugin = await loadHost("host-api-" + Math.random());
  const { ctx, routes } = makeHostContext(services);
  plugin.apply(ctx);
  return routes;
};

test("deleting a running Session is refused with 409 session-busy", async () => {
  const routes = await mountHost({ agents: { get: () => ({ status: "running" }) } });
  const response = await callApi(routes, "delete", { sessionId: "session-1" });
  assert.equal(response.status, 409);
  assert.equal(response.body.ok, false);
  assert.equal(response.body.error.code, "session-busy");
  assert.match(response.body.error.message, /正在运行/);
});

test("the route is loopback-only and validates its input", async () => {
  const routes = await mountHost();
  const foreign = await callApi(routes, "delete", { sessionId: "session-1" }, { host: "evil.example.com" });
  assert.equal(foreign.status, 403);
  const missing = await callApi(routes, "delete", {});
  assert.equal(missing.status, 400);
  assert.equal(missing.body.error.code, "bad-request");
  const unknown = await callApi(routes, "nope", { sessionId: "session-1" });
  assert.equal(unknown.status, 404);
});

test("the retired private config endpoints are gone", async () => {
  const routes = await mountHost();
  for (const method of ["config", "config-set"]) {
    const response = await callApi(routes, method, { field: "deleteInHeader", value: true });
    assert.equal(response.status, 404, method + " must no longer exist; the switches live in the settings document now");
  }
});


const header = (id, extra = {}) => ({ id, cwd: "E:/ws", ...extra });
const persistenceStub = (headers) => ({
  stat: async (id) => {
    const meta = headers.find((entry) => entry.id === id);
    return meta === undefined ? undefined : { header: meta, revision: "r-" + id };
  },
  list: async () => headers.map((entry) => ({ header: entry, revision: "r-" + entry.id })),
});

test("details releases the sessionQuery observation lease", async () => {
  let disposed = 0;
  const observation = {
    header: header("s1"),
    events: [],
    [Symbol.dispose]() { disposed += 1; },
  };
  const routes = await mountHost({
    sessionQuery: { observeSession: async () => observation },
    sessionPersistence: persistenceStub([header("s1")]),
  });
  const response = await callApi(routes, "details", { sessionId: "s1" });
  assert.equal(response.status, 200);
  assert.equal(disposed, 1, "the caller-owned observation lease must be released");
});

test("deleting a session with a running subagent is refused", async () => {
  const routes = await mountHost({
    agents: { get: (id) => (id === "child" ? { status: "running" } : undefined) },
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: persistenceStub([
      header("parent"),
      header("child", { parentSession: "parent", origin: "subagent" }),
    ]),
  });
  const response = await callApi(routes, "delete", { sessionId: "parent" });
  assert.equal(response.status, 409);
  assert.equal(response.body.error.code, "session-busy");
  assert.match(response.body.error.message, /子会话正在运行/);
});

test("a non-loopback socket is refused even with a loopback Host header", async () => {
  const routes = await mountHost();
  const response = await callApi(routes, "delete", { sessionId: "session-1" }, { "x-socket-address": "10.0.0.9" });
  assert.equal(response.status, 403);
});

test("archiving an active session reports 409 instead of a generic 500", async () => {
  const active = new Error("active");
  active.name = "WorkspaceActiveSessionError";
  const routes = await mountHost({
    sessionPersistence: persistenceStub([header("s1")]),
    workspaceRegistry: {
      list: () => [],
      archiveSession: async () => { throw active; },
      requireState: () => ({ workspaceIds: [], archivedSessionIds: [], pinnedSessionIds: [] }),
      setState: async () => {},
    },
  });
  const response = await callApi(routes, "archive", { sessionId: "s1" });
  assert.equal(response.status, 409);
  assert.equal(response.body.error.code, "session-active");
});


test("details-batch scans many sessions in one request and reports misses", async () => {
  const headers = [header("a"), header("b")];
  const routes = await mountHost({
    sessionPersistence: persistenceStub(headers),
    sessionQuery: {
      observeSession: async (id) => {
        const meta = headers.find((entry) => entry.id === id);
        if (meta === undefined) throw Object.assign(new Error("missing"), { code: "SESSION_QUERY_SESSION_NOT_FOUND" });
        return { header: meta, events: [], [Symbol.dispose]() {} };
      },
    },
  });
  const response = await callApi(routes, "details-batch", { sessionIds: ["a", "b", "missing"] });
  assert.equal(response.status, 200);
  assert.deepEqual(Object.keys(response.body.value.sessions).sort(), ["a", "b"]);
  assert.deepEqual(response.body.value.failed, ["missing"]);
  assert.deepEqual(response.body.value.sessions.a, { sessionId: "a", cwd: "E:/ws", files: [] });
});


test("delete filePaths removes only produced files on the real filesystem", async () => {
  const fsp = await import("node:fs/promises");
  const os = await import("node:os");
  const path = await import("node:path");
  const root = await fsp.mkdtemp(path.join(os.tmpdir(), "dsh-archived-sel-"));
  const previousHome = process.env.DSH_HOME;
  process.env.DSH_HOME = root;
  try {
    const workspace = path.join(root, "workspace");
    const outFile = path.join(workspace, "out", "a.md");
    const keepFile = path.join(workspace, "keep", "b.txt");
    const rootProduced = path.join(workspace, "root.md");
    await fsp.mkdir(path.dirname(outFile), { recursive: true });
    await fsp.mkdir(path.dirname(keepFile), { recursive: true });
    await fsp.writeFile(outFile, "produced");
    await fsp.writeFile(keepFile, "keep");
    await fsp.writeFile(rootProduced, "root");
    const logDir = path.join(root, "sessions", "proj", "s1");
    await fsp.mkdir(logDir, { recursive: true });
    const logFile = path.join(logDir, "session.v4.jsonl");
    await fsp.writeFile(logFile, "");
    const meta = { id: "s1", cwd: workspace };
    const writeEvent = {
      type: "tool/call",
      seq: 0,
      time: 1,
      data: { name: "write", arguments: JSON.stringify({ file_path: outFile }) },
    };
    const rootWriteEvent = {
      type: "tool/call",
      seq: 1,
      time: 2,
      data: { name: "write", arguments: JSON.stringify({ file_path: rootProduced }) },
    };
    // The double reflects the filesystem: once the record is gone the backend must
    // report the session as gone too, otherwise the post-delete wait would hang.
    const stored = async () => {
      try { await fsp.access(logFile); } catch { return undefined; }
      return { header: meta, revision: "r1", sizeBytes: 1, location: { kind: "jsonl", path: logFile } };
    };
    const routes = await mountHost({
      sessionPersistence: {
        stat: async () => stored(),
        list: async () => {
          const snapshot = await stored();
          return snapshot === undefined ? [] : [snapshot];
        },
      },
      sessionQuery: { observeSession: async () => ({ header: meta, events: [writeEvent, rootWriteEvent], [Symbol.dispose]() {} }) },
      workspaceRegistry: { list: () => [{ path: workspace, sessionIds: [] }] },
    });
    // workspace 本身也混进 filePaths：即使它（或其父目录）是产出文件的父目录、且路径带
    // Windows 8.3 短名（realpath 会展开为长名），也绝不能递归删掉工作区根。
    const response = await callApi(routes, "delete", { sessionId: "s1", filePaths: [outFile, keepFile, workspace] });
    assert.equal(response.status, 200);
    assert.equal(await fsp.access(outFile).then(() => true).catch(() => false), false, "the produced file is removed even when the workspace path has an 8.3 alias");
    assert.equal(await fsp.access(keepFile).then(() => true).catch(() => false), true, "a path outside the produced list is left alone");
    assert.equal(await fsp.access(workspace).then(() => true).catch(() => false), true, "the workspace root itself is never deleted recursively");
    assert.equal(await fsp.access(rootProduced).then(() => true).catch(() => false), true, "other produced files survive a targeted deletion");
    assert.equal(await fsp.access(logFile).then(() => true).catch(() => false), false, "the session record is removed");
  } finally {
    if (previousHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previousHome;
    await fsp.rm(root, { recursive: true, force: true });
  }
});

test("a backend that cannot locate the record reports 501 instead of pretending", async () => {
  const meta = { id: "s1", cwd: "/w" };
  const routes = await mountHost({
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: {
      stat: async () => ({ header: meta, revision: "r1" }),
      list: async () => [{ header: meta, revision: "r1" }],
    },
    sessionQuery: { observeSession: async () => ({ header: meta, events: [], [Symbol.dispose]() {} }) },
  });
  const response = await callApi(routes, "delete", { sessionId: "s1" });
  assert.equal(response.status, 501);
  assert.equal(response.body.error.code, "unsupported");
});

test("legacy fallback removes a pending subagent together with its parent", async () => {
  // 删除父会话时，尚未落盘的子代理只以 backend 的 pending 条目存在：它既没有
  // live session，也没有磁盘目录。旧实现只在 live 时才认这种状态，结果整批删除
  // 落到 unsupported/501（"找不到记录"的观感）。
  const home = await mkdtemp(join(tmpdir(), "dsh-arch-home-"));
  const previousHome = process.env.DSH_HOME;
  process.env.DSH_HOME = home;
  try {
    const parentDir = join(home, "sessions", "--proj--", "parent");
    await mkdir(parentDir, { recursive: true });
    const parentLog = join(parentDir, "session.jsonl");
    await writeFile(parentLog, "{}\n");
    const parentHeader = header("parent", { cwd: "E:/ws" });
    const childHeader = header("child", { parentSession: "parent", origin: "subagent" });
    let childStats = 0;
    const routes = await mountHost({
      agents: { get: () => undefined },
      sessions: { get: () => undefined, list: () => [] },
      sessionPersistence: {
        hasPendingSession: (id) => id === "child",
        stat: async (id) => {
          if (id === "parent") {
            return existsSync(parentLog)
              ? { header: parentHeader, revision: "r-parent", location: { kind: "jsonl", path: parentLog } }
              : undefined;
          }
          childStats += 1;
          // 前两次是定位与删除判定；之后视为 disposed 触发的 close 已经清理干净。
          return childStats <= 2 ? { header: childHeader, revision: "memory:1" } : undefined;
        },
        // 未落盘的子代理由 backend 的 pending 列表暴露，删除才能认出它是后代。
        list: async () => [{ header: parentHeader, revision: "r-parent" }, { header: childHeader, revision: "memory:1" }],
      },
    });
    const response = await callApi(routes, "delete", { sessionId: "parent" });
    assert.equal(response.status, 200, JSON.stringify(response.body));
    assert.equal(response.body.ok, true);
    assert.ok(childStats >= 3, "the delete waits until the pending record is gone");
    assert.equal(existsSync(parentDir), false, "the parent's session directory is removed");
  } finally {
    if (previousHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previousHome;
    await rm(home, { recursive: true, force: true });
  }
});

test("the host remembers deleted ids for the lifetime of its process", async () => {
  // 客户端刷新/换标签页后靠这份名单隐藏残留行；它只活在宿主进程内存里。
  const pendingPersistence = () => {
    let stats = 0;
    return {
      hasPendingSession: (id) => id === "s1",
      stat: async (id) => {
        if (id !== "s1") return undefined;
        stats += 1;
        return stats <= 2 ? { header: header("s1"), revision: "memory:1" } : undefined;
      },
      list: async () => [{ header: header("s1"), revision: "memory:1" }],
    };
  };
  const routes = await mountHost({
    agents: { get: () => undefined },
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: pendingPersistence(),
  });
  const deleted = await callApi(routes, "delete", { sessionId: "s1" });
  assert.equal(deleted.status, 200, JSON.stringify(deleted.body));
  const listed = await callApi(routes, "deleted-ids", {});
  assert.equal(listed.status, 200);
  assert.deepEqual(listed.body.value.ids, ["s1"]);

  // A new module instance is a new Host process: the set must start empty.
  const restarted = await mountHost({
    agents: { get: () => undefined },
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: pendingPersistence(),
  });
  const afterRestart = await callApi(restarted, "deleted-ids", {});
  assert.deepEqual(afterRestart.body.value.ids, [], "the set is process-scoped, not persisted");
});

test("delete delegates to official workspaceRegistry.deleteSession when the deletion set matches", async () => {
  const calls = [];
  const routes = await mountHost({
    agents: { get: () => undefined },
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: {
      capabilities: () => ({ delete: true }),
      list: async () => [{ header: { id: "s1", cwd: "/ws" }, revision: "r1" }],
    },
    workspaceRegistry: {
      list: () => [],
      deleteSession: async (id) => { calls.push(id); return [id]; },
    },
  });
  const response = await callApi(routes, "delete", { sessionId: "s1" });
  assert.equal(response.status, 200, JSON.stringify(response.body));
  assert.deepEqual(response.body.value, { sessionId: "s1", deletedIds: ["s1"] });
  assert.deepEqual(calls, ["s1"], "a leaf request removes exactly the official deletion set");
  const listed = await callApi(routes, "deleted-ids", {});
  assert.ok(listed.body.value.ids.includes("s1"));
});


test("official delete never touches the legacy private workspace state", async () => {
  let reads = 0;
  let writes = 0;
  const routes = await mountHost({
    agents: { get: () => undefined },
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: {
      capabilities: () => ({ delete: true }),
      list: async () => [{ header: header("s1"), revision: "r1" }],
    },
    workspaceRegistry: {
      list: () => [],
      deleteSession: async (id) => [id],
      requireState: () => { reads += 1; throw new Error("official delete must not read private state"); },
      setState: async () => { writes += 1; throw new Error("official delete must not write private state"); },
    },
  });
  const response = await callApi(routes, "delete", { sessionId: "s1" });
  assert.equal(response.status, 200, JSON.stringify(response.body));
  assert.equal(reads, 0, "official deleteSession already prunes archive/pin ids");
  assert.equal(writes, 0);
});

test("legacy delete still prunes dangling archive and pin ids for old hosts", async () => {
  let stats = 0;
  let writes = 0;
  let state = { workspaceIds: [], archivedSessionIds: ["s1", "keep"], pinnedSessionIds: ["s1"] };
  const routes = await mountHost({
    agents: { get: () => undefined },
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: {
      hasPendingSession: (id) => id === "s1",
      stat: async (id) => {
        if (id !== "s1") return undefined;
        stats += 1;
        return stats <= 2 ? { header: header("s1"), revision: "memory:1" } : undefined;
      },
      list: async () => [{ header: header("s1"), revision: "memory:1" }, { header: header("keep"), revision: "r-keep" }],
    },
    workspaceRegistry: {
      list: () => [],
      requireState: () => state,
      setState: async (next) => { writes += 1; state = next; },
    },
  });
  const response = await callApi(routes, "delete", { sessionId: "s1" });
  assert.equal(response.status, 200, JSON.stringify(response.body));
  assert.equal(writes, 1, "the legacy path still performs its serialized prune");
  assert.deepEqual(state.archivedSessionIds, ["keep"]);
  assert.deepEqual(state.pinnedSessionIds, []);
});

test("official delete removes validated produced files only after deletion succeeds", async () => {
  const fsp = await import("node:fs/promises");
  const os = await import("node:os");
  const path = await import("node:path");
  const root = await fsp.mkdtemp(path.join(os.tmpdir(), "dsh-archived-official-"));
  const previousHome = process.env.DSH_HOME;
  process.env.DSH_HOME = root;
  try {
    const workspace = path.join(root, "workspace");
    const outFile = path.join(workspace, "out", "a.md");
    const keepFile = path.join(workspace, "keep", "b.txt");
    await fsp.mkdir(path.dirname(outFile), { recursive: true });
    await fsp.mkdir(path.dirname(keepFile), { recursive: true });
    await fsp.writeFile(outFile, "produced");
    await fsp.writeFile(keepFile, "keep");
    const meta = { id: "s1", cwd: workspace };
    const writeEvent = {
      type: "tool/call",
      seq: 0,
      time: 1,
      data: { name: "write", arguments: JSON.stringify({ file_path: outFile }) },
    };
    const calls = [];
    const routes = await mountHost({
      agents: { get: () => undefined },
      sessions: { get: () => undefined, list: () => [] },
      sessionPersistence: {
        capabilities: () => ({ delete: true }),
        stat: async () => ({ header: meta, revision: "r1" }),
        list: async () => [{ header: meta, revision: "r1" }],
      },
      sessionQuery: { observeSession: async () => ({ header: meta, events: [writeEvent], [Symbol.dispose]() {} }) },
      workspaceRegistry: {
        list: () => [{ path: workspace }],
        deleteSession: async (id) => { calls.push(id); return [id]; },
      },
    });
    const response = await callApi(routes, "delete", { sessionId: "s1", filePaths: [outFile, keepFile] });
    assert.equal(response.status, 200, JSON.stringify(response.body));
    assert.deepEqual(calls, ["s1"]);
    assert.equal(await fsp.access(outFile).then(() => true).catch(() => false), false);
    assert.equal(await fsp.access(keepFile).then(() => true).catch(() => false), true);
  } finally {
    if (previousHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previousHome;
    await fsp.rm(root, { recursive: true, force: true });
  }
});

test("official delete is used for a parent with subagent children (cascade is unconditional)", async () => {
  const calls = [];
  const routes = await mountHost({
    agents: { get: () => undefined },
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: {
      capabilities: () => ({ delete: true }),
      stat: async () => undefined,
      list: async () => [
        { header: { id: "parent", cwd: "/ws" }, revision: "r1" },
        { header: { id: "child", cwd: "/ws", origin: "subagent", parentSession: "parent" }, revision: "r2" },
      ],
    },
    workspaceRegistry: {
      list: () => [],
      deleteSession: async (id) => { calls.push(id); return ["parent", "child"]; },
    },
  });
  const response = await callApi(routes, "delete", { sessionId: "parent", subagentIds: [] });
  assert.equal(response.status, 200, JSON.stringify(response.body));
  assert.deepEqual(calls, ["parent"], "the official API is called once; retired subagentIds is ignored");
  assert.deepEqual(response.body.value.deletedIds, ["parent", "child"]);
  const listed = await callApi(routes, "deleted-ids", {});
  assert.ok(listed.body.value.ids.includes("child"), "cascade-deleted children are recorded for the client");
});


test("official delete releases local idle live sessions and retries after SessionAlreadyOwnedError", async () => {
  const live = { id: "s1" };
  let detached = false;
  let flushes = 0;
  let deleteCalls = 0;
  const routes = await mountHost({
    agents: { get: (id) => (id === "s1" && !detached ? { status: "idle" } : undefined) },
    sessions: {
      get: (id) => (id === "s1" && !detached ? live : undefined),
      list: () => (detached ? [] : [live]),
      flush: async (session) => { assert.equal(session, live); flushes += 1; return true; },
      liveEntryFor: (session) => { assert.equal(session, live); return { entry: true }; },
      detachEntered: (entry) => { assert.deepEqual(entry, { entry: true }); detached = true; },
    },
    sessionPersistence: {
      capabilities: () => ({ delete: true }),
      list: async () => [{ header: header("s1"), revision: "r1" }],
    },
    workspaceRegistry: {
      list: () => [],
      deleteSession: async (id) => {
        deleteCalls += 1;
        if (!detached) { const error = new Error("owned"); error.name = "SessionAlreadyOwnedError"; throw error; }
        return [id];
      },
    },
  });
  const response = await callApi(routes, "delete", { sessionId: "s1" });
  assert.equal(response.status, 200, JSON.stringify(response.body));
  assert.equal(detached, true, "the local live session must be detached from the store");
  assert.equal(flushes, 1);
  assert.equal(deleteCalls, 2, "the official delete is retried after releasing the local writer");
});

test("official delete keeps 409 session-busy when no local live session can be released", async () => {
  let deleteCalls = 0;
  const routes = await mountHost({
    agents: { get: () => undefined },
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: {
      capabilities: () => ({ delete: true }),
      list: async () => [{ header: header("s1"), revision: "r1" }],
    },
    workspaceRegistry: {
      list: () => [],
      deleteSession: async () => {
        deleteCalls += 1;
        const error = new Error("owned by another process");
        error.name = "SessionAlreadyOwnedError";
        throw error;
      },
    },
  });
  const response = await callApi(routes, "delete", { sessionId: "s1" });
  assert.equal(response.status, 409);
  assert.equal(response.body.error.code, "session-busy");
  assert.equal(deleteCalls, 1, "no retry when this process holds no live session to release");
});

test("official delete failures map to plugin HTTP errors", async () => {
  const routes = await mountHost({
    agents: { get: () => undefined },
    sessions: { get: () => undefined, list: () => [] },
    sessionPersistence: {
      capabilities: () => ({ delete: true }),
      list: async () => [{ header: { id: "s1", cwd: "/ws" }, revision: "r1" }],
    },
    workspaceRegistry: {
      list: () => [],
      deleteSession: async () => { const error = new Error("origin"); error.name = "WorkspaceSessionDeleteOriginError"; throw error; },
    },
  });
  const response = await callApi(routes, "delete", { sessionId: "s1" });
  assert.equal(response.status, 403, JSON.stringify(response.body));
  assert.equal(response.body.error.code, "invalid-subagent");
});
