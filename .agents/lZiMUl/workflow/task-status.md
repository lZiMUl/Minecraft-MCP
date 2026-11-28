<!-- split: none -->

# Task Status Management

The task status model and the allowed transitions between its states.

All tasks must use consistent status indicators.

| Status        | Description                               |
| ------------- | ----------------------------------------- |
| ⚪ Pending     | Not yet started                           |
| 🔵 Waiting     | Waiting for dependencies or another Agent |
| 🟢 In Progress | Currently being executed                  |
| 🟡 Reviewing   | Under review or verification              |
| 🔴 Blocked     | Unable to proceed                         |
| ✅ Completed   | Successfully completed and accepted       |
| ❌ Cancelled   | Explicitly cancelled                      |

## Status Transition Rules

- Pending → In Progress
- Pending → Waiting
- Waiting → In Progress
- In Progress → Reviewing
- In Progress → Blocked
- Reviewing → Completed
- Reviewing → In Progress
- Blocked → In Progress
- Any active status → Cancelled, when explicitly authorized

A task must not be marked Completed before its acceptance criteria are satisfied.
