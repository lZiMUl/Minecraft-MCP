import type { IDimensionSnapshot } from './IDimensionSnapshot.js';

/** Full world state pushed on connect and on demand. */
export interface IWorldSnapshotMessage {
  readonly type: 'world-snapshot';
  /** Epoch milliseconds when the snapshot was built. */
  readonly timestamp: number;
  readonly dimensions: readonly IDimensionSnapshot[];
}
