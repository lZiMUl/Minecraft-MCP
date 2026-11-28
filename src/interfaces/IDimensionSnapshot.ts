import type { EDimensionType } from '../enums/EDimensionType.js';
import type { EntityInfo } from '../schemas/entity-schema.js';
import type { ISnapshotPlacedBlock } from './ISnapshotPlacedBlock.js';

/** Live state of one dimension as sent to WebSocket clients. */
export interface IDimensionSnapshot {
  readonly key: string;
  readonly type: EDimensionType;
  readonly displayName: string;
  readonly minY: number;
  readonly maxY: number;
  readonly hasSkylight: boolean;
  readonly modifiedBlockCount: number;
  readonly entityCount: number;
  readonly playerCount: number;
  readonly placedBlocks: readonly ISnapshotPlacedBlock[];
  readonly entities: readonly EntityInfo[];
}
