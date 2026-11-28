import type { IItemStack } from './IItemStack.js';

/** The 9-slot hotbar plus the 27-slot backpack. */
export interface IEntityInventory {
  readonly hotbar: readonly (IItemStack | null)[];
  readonly inventory: readonly (IItemStack | null)[];
}
