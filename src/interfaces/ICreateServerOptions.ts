import type { TToolCallListener } from '../app/tool-events.js';

/** Optional hooks used when assembling a server. */
export interface ICreateServerOptions {
  /** Invoked after every tool call settles (used to fan out over WebSocket). */
  readonly onToolCall?: TToolCallListener;
  /**
   * Protocol revisions the server can negotiate. Versions before
   * 2026-07-28 take part in the legacy `initialize` handshake; 2026-07-28
   * and later are served through the modern `server/discover` flow.
   */
  readonly supportedProtocolVersions?: string[];
}
