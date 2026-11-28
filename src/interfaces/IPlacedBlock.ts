import type { TBlockStates } from '../types/TBlockStates.js';
import type { IBlock } from './IBlock.js';

/** A block placed at a specific coordinate with optional states. */
export interface IPlacedBlock {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly block: IBlock;
  readonly states: TBlockStates;
}
