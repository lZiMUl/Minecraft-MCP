import type { BlockInfo } from '../schemas/block-schema.js';
import type { TBlockStates } from '../types/TBlockStates.js';

/** One placed block serialized into a world snapshot. */
export interface ISnapshotPlacedBlock {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly block: BlockInfo;
  readonly states: TBlockStates;
}
