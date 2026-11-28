import type { IWorldSnapshotMessage } from '../interfaces/IWorldSnapshotMessage.js';
import type { IToolCallEvent } from '../interfaces/IToolCallEvent.js';

/** Every message the server pushes to WebSocket clients. */
export type TWebSocketServerMessage = IWorldSnapshotMessage | IToolCallEvent;
