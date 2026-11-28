import type { EDimensionType } from '../enums/EDimensionType.js';
import type { IWorldSnapshot } from './IWorldSnapshot.js';

/** Backend contract shared by the file and memory stores. */
export interface IWorldStore {
  load(type: EDimensionType): Promise<IWorldSnapshot>;
  save(type: EDimensionType, snapshot: IWorldSnapshot): Promise<void>;
  readRaw(type: EDimensionType): Promise<string>;
}
