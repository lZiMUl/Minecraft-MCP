import type { EEntityKind } from '../enums/EEntityKind.js';
import type { EDimensionType } from '../enums/EDimensionType.js';
import type { IEntityInventory } from './IEntityInventory.js';
import type { IEntityType } from './IEntityType.js';

/** One entity or player stored in a dimension. */
export interface IEntity {
  readonly id: string;
  readonly kind: EEntityKind;
  readonly type: IEntityType;
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly dimension: EDimensionType;
  readonly inventory: IEntityInventory;
  readonly createdAt: string;
}
