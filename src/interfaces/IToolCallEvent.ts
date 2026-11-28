/** A single tool invocation observed by the instrumentation hook. */
export interface IToolCallEvent {
  readonly type: 'tool-call';
  readonly tool: string;
  readonly arguments: unknown;
  readonly result: unknown;
  readonly isError: boolean;
  readonly error: string | null;
  /** Epoch milliseconds when the handler started. */
  readonly startedAt: number;
  /** Wall-clock duration of the handler in milliseconds. */
  readonly durationMs: number;
}
