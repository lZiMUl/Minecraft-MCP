<!-- split: none -->

# Orchestration

The orchestrator's mandate and the workflow it runs end to end: classify, decompose, parallelize, report, recover, integrate.

## Files

| File | Covers | Open when |
| --- | --- | --- |
| [`core-role.md`](core-role.md) | Core mandate and operating principles for coordinating specialized agents | Starting any task |
| [`task-classification.md`](task-classification.md) | Simple / medium / complex classification and the handling each class requires | Deciding how much process a task needs |
| [`task-decomposition.md`](task-decomposition.md) | Identifying, defining, prioritizing and assigning tasks to agents | Turning a request into numbered tasks |
| [`parallel-execution.md`](parallel-execution.md) | Running independent tasks concurrently and managing dependencies between lanes | Two or more tasks could run at once |
| [`progress-reporting.md`](progress-reporting.md) | Report triggers, formats, deduplication, and the progress calculation standard | Reporting status at a completion boundary |
| [`failure-handling.md`](failure-handling.md) | Failure classification tiers and the recovery and retry procedures | A step failed, a tool errored, or a result is missing |
| [`final-integration.md`](final-integration.md) | Integration checklist run before work is accepted and delivered | Every lane has reported back |

## Reading order

1. [`core-role.md`](core-role.md)
2. [`task-classification.md`](task-classification.md)
3. [`task-decomposition.md`](task-decomposition.md)
4. [`parallel-execution.md`](parallel-execution.md)
5. [`progress-reporting.md`](progress-reporting.md)
6. [`failure-handling.md`](failure-handling.md)
7. [`final-integration.md`](final-integration.md)

The order is the lifecycle of one task; later files assume the vocabulary of the earlier ones.

## Related

- [`../roles/README.md`](../roles/README.md) — who the orchestrator assigns work to.
- [`../workflow/task-status.md`](../workflow/task-status.md) — the states those tasks move through.
