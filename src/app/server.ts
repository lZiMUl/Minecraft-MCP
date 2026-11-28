import { McpServer } from '@modelcontextprotocol/server';

import { SERVER_INFO } from '../config/server-info.js';
import { registerResources } from '../resources/index.js';
import { registerTools } from '../tools/index.js';
import { instrumentToolCalls } from './tool-events.js';

import type { World } from '../world/world.js';
import type { ICreateServerOptions } from '../interfaces/ICreateServerOptions.js';

/** Assemble a fresh MCP server around one loaded world. */
export function createServer(
  world: World,
  options?: ICreateServerOptions
): McpServer {
  const server = new McpServer(SERVER_INFO, {
    supportedProtocolVersions: options?.supportedProtocolVersions
  });

  // Instrument before registration so every tool (present and future) is
  // observed without touching the individual tool modules.
  const onToolCall = options?.onToolCall;
  if (onToolCall) {
    instrumentToolCalls(server, onToolCall);
  }

  registerTools(server, world);
  registerResources(server, world);
  return server;
}
