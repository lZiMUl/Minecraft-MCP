/**
 * Protocol regression test for the MCP 2025-11-25 (legacy) and 2026-07-28
 * (modern) handshakes.
 *
 * A connection is pinned to one protocol era once it opens, so the legacy
 * flow runs on one server process and the modern flow on another. The legacy
 * flow exercises the traditional `initialize` handshake (served without a
 * per-request envelope); the modern flow exercises `server/discover` with
 * the per-request `_meta` envelope.
 */
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  clientEnvelope,
  discoverRequest,
  PROTOCOL_VERSION,
} from "./protocol.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEGACY_VERSION = "2025-11-25";

function spawnServer() {
  const proc = spawn("node", ["build/index.js"], {
    cwd: root,
    stdio: ["pipe", "pipe", "pipe"],
    env: { ...process.env, MCP_WORLD_STORAGE: "memory" },
  });

  let stderr = "";
  proc.stderr.on("data", (chunk) => {
    stderr += chunk.toString();
  });

  let buf = "";
  const results = new Map();
  proc.stdout.on("data", (chunk) => {
    buf += chunk.toString();
    let index;
    while ((index = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, index).trim();
      buf = buf.slice(index + 1);
      if (!line) continue;
      const message = JSON.parse(line);
      if (message.id !== void 0) results.set(message.id, message);
    }
  });

  const send = (message) => proc.stdin.write(`${JSON.stringify(message)}\n`);
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  async function waitFor(id, timeout = 5000) {
    const started = Date.now();
    while (Date.now() - started < timeout && !results.has(id)) {
      await sleep(50);
    }
    return results.get(id);
  }

  return { proc, results, send, waitFor, stderr: () => stderr };
}

const checks = [];
function check(name, pass, detail) {
  checks.push({ name, pass: Boolean(pass), detail });
}

async function testLegacy(server) {
  const { send, waitFor } = server;

  // Legacy opening: initialize with 2025-11-25 must be served, not refused.
  send({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: LEGACY_VERSION,
      capabilities: {},
      clientInfo: { name: "protocol-test", version: "1.0" },
    },
  });
  const init = await waitFor(1);
  check(
    "legacy initialize (2025-11-25) is served",
    init?.result?.protocolVersion === LEGACY_VERSION,
    JSON.stringify(init?.result ?? init?.error),
  );
  check(
    "legacy capabilities advertise tools",
    init?.result?.capabilities?.tools !== undefined,
    JSON.stringify(init?.result?.capabilities),
  );
  check(
    "legacy serverInfo identifies the server",
    init?.result?.serverInfo?.name === "@lzimul/minecraft-mcp",
    JSON.stringify(init?.result?.serverInfo?.name),
  );

  // Legacy sessions serve requests without the per-request envelope.
  send({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
  const tools = await waitFor(2);
  const toolNames = (tools?.result?.tools ?? []).map((tool) => tool.name);
  check(
    "legacy tools/list without envelope serves 21 tools",
    toolNames.length === 21,
    `${toolNames.length} tools`,
  );

  send({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: {
      name: "getItem",
      arguments: { item: "diamond_sword" },
    },
  });
  const call = await waitFor(3);
  check(
    "legacy tools/call without envelope is served",
    call?.result?.structuredContent?.item?.maxDurability === 1561,
    call?.result?.content?.[0]?.text,
  );

  // Legacy sessions run no modern discovery handler.
  send(discoverRequest(4, "protocol-test"));
  const discover = await waitFor(4);
  check(
    "legacy server/discover is not available",
    discover?.error?.code === -32601,
    JSON.stringify(discover?.error),
  );
}

async function testModern(server) {
  const { send, waitFor } = server;

  // Modern opening: server/discover with the modern envelope.
  send(discoverRequest(1, "protocol-test"));
  const discover = await waitFor(1);
  check(
    "modern server/discover is served",
    discover?.result?.supportedVersions?.includes(PROTOCOL_VERSION),
    JSON.stringify(discover?.result?.supportedVersions),
  );
  check(
    "modern discovery lists only modern versions",
    JSON.stringify(discover?.result?.supportedVersions) ===
      JSON.stringify([PROTOCOL_VERSION]),
    JSON.stringify(discover?.result?.supportedVersions),
  );
  check(
    "modern discovery resultType is complete",
    discover?.result?.resultType === "complete",
    discover?.result?.resultType,
  );
  check(
    "modern discovery identifies the server",
    discover?.result?._meta?.["io.modelcontextprotocol/serverInfo"]?.title ===
      "lZiMUl Minecraft MCP",
  );

  // Modern requests carry the per-request envelope.
  send({
    jsonrpc: "2.0",
    id: 2,
    method: "tools/list",
    params: { _meta: clientEnvelope("protocol-test") },
  });
  const tools = await waitFor(2);
  const toolNames = (tools?.result?.tools ?? []).map((tool) => tool.name);
  check(
    "modern tools/list with envelope serves 21 tools",
    toolNames.length === 21,
    `${toolNames.length} tools`,
  );
  check(
    "modern tool list resultType is complete",
    tools?.result?.resultType === "complete",
    tools?.result?.resultType,
  );

  send({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: {
      name: "getItem",
      arguments: { item: "diamond_sword" },
      _meta: clientEnvelope("protocol-test"),
    },
  });
  const call = await waitFor(3);
  check(
    "modern tools/call with envelope is served",
    call?.result?.structuredContent?.item?.maxDurability === 1561,
    call?.result?.content?.[0]?.text,
  );
  check(
    "modern tool call resultType is complete",
    call?.result?.resultType === "complete",
    call?.result?.resultType,
  );
}

async function main() {
  const legacyServer = spawnServer();
  const modernServer = spawnServer();
  await new Promise((resolve) => setTimeout(resolve, 500));

  try {
    await testLegacy(legacyServer);
    await testModern(modernServer);
  } finally {
    legacyServer.proc.kill();
    modernServer.proc.kill();
  }

  let failed = 0;
  for (const entry of checks) {
    console.log(
      `${entry.pass ? "PASS" : "FAIL"}  ${entry.name}${entry.detail ? ` (${entry.detail})` : ""}`,
    );
    if (!entry.pass) failed++;
  }
  console.log(`\n${checks.length - failed}/${checks.length} checks passed`);

  const stderr = legacyServer.stderr() + modernServer.stderr();
  if (stderr) {
    console.error(stderr);
  }
  process.exit(failed ? 1 : 0);
}

await main();
