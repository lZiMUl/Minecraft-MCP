import type { IDataEntry } from './IDataEntry.js';

/** Entity type properties from the generated registry. */
export interface IEntityType extends IDataEntry {
  readonly type: string;
  readonly category: string;
  readonly width: number;
  readonly height: number;
}
