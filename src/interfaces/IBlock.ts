import { EBoundingBox } from '../enums/EBoundingBox.js';

import type { IDataEntry } from './IDataEntry.js';

/** Block properties exposed by the registry and public schemas. */
export interface IBlock extends IDataEntry {
  readonly hardness: number;
  readonly resistance: number;
  readonly stackSize: number;
  readonly diggable: boolean;
  readonly material: string;
  readonly transparent: boolean;
  readonly emitLight: number;
  readonly filterLight: number;
  readonly boundingBox: EBoundingBox;
}
