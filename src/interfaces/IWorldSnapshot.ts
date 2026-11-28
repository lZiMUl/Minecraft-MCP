import type { IEntity } from './IEntity.js';
import type { IPlacedBlock } from './IPlacedBlock.js';

/** Complete persisted state for one dimension. */
export interface IWorldSnapshot {
  readonly blocks: readonly IPlacedBlock[];
  readonly entities: readonly IEntity[];
}
