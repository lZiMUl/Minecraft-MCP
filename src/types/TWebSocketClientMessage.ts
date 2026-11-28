/** Control messages accepted from a WebSocket client. */
export type TWebSocketClientMessage =
  { readonly type: 'world-request' } | { readonly type: 'world' };
