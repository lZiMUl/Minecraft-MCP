import type { IToolCallEvent } from '../interfaces/IToolCallEvent.js';

/** Listener invoked after every tool call settles (success or failure). */
export type TToolCallListener = (event: IToolCallEvent) => void;
