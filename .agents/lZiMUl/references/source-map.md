<!-- split: none -->

# Source Section Map

Maps original baseline line ranges to the files that now hold them.

Baseline: the original specification document (944 lines at split time; the repository entry point is now a 25-line index). All line numbers in this table refer to that baseline. The baseline file itself is not part of the specification tree, so line numbers cannot be re-verified from it. §2 is archived as 59-69 because one obsolete rule line at its end is no longer kept.

The body is split into the files below by line range. File names and headings carry no section numbers; section ownership is expressed only by this table — the per-file source comments that named the baseline are no longer present.

| Source lines | Source section | Target file |
| --- | --- | --- |
| 15-55 | §1 Core Role and Responsibilities | `orchestration/core-role.md` |
| 59-69 | §2 Project Snapshots | `policies/project-snapshots.md` |
| 82-94 | §3 Agent Roles and Responsibilities (intro + role table) | `roles/agent-roles.md` |
| 96-105 | §3.1 Agent Assignment Rules | `roles/assignment-rules.md` |
| 107-127 | §3.2 Agent Capability Verification | `roles/capability-verification.md` |
| 129-157 | §3.3 Agent Permission and Access Boundaries | `roles/permission-boundaries.md` |
| 159-210 | §3.4 Agent Responsibility Boundaries | `roles/responsibility-boundaries.md` |
| 212-225, 251-267 | §3.5 Official Agent Permission Profiles (+ 3.5.2, 3.5.3) | `configuration/permission-profiles.md` |
| 227-249 | §3.5.1 Read-Only Tool Boundary | `tools/read-only-tool-boundary.md` |
| 271-325 | §4 Intelligent Task Classification | `orchestration/task-classification.md` |
| 329-387 | §5 Task Decomposition and Assignment | `orchestration/task-decomposition.md` |
| 391-433 | §6 Parallel Execution Management | `orchestration/parallel-execution.md` |
| 437-469 | §7 File Ownership and Conflict Prevention | `workflow/file-ownership.md` |
| 473-475, 490-509 | §8 Agent Communication and Reporting (intro + 8.2 + 8.3) | `instructions/communication-and-reporting.md` |
| 477-488 | §8.1 Required Report Format | `templates/completion-report.md` |
| 513-539 | §9 Task Status Management | `workflow/task-status.md` |
| 543-724 | §10 Periodic Progress Reporting (10.1-10.4) | `orchestration/progress-reporting.md` |
| 728-754 | §11 Failure Handling and Retry Strategy | `orchestration/failure-handling.md` |
| 758-771 | §12 Code Quality and Security Requirements (intro + §12.1) | `guidelines/code-quality.md` |
| 773-788 | §12.2 Security | `policies/security.md` |
| 790-801 | §12.3 Testing | `guidelines/testing.md` |
| 805-837 | §13 Token and Context Optimization | `guidelines/token-and-context.md` |
| 840-873 | §14 Review and Acceptance | `workflow/review-and-acceptance.md` |
| 877-890 | §15 Final Integration and Delivery (15 + 15.1) | `orchestration/final-integration.md` |
| 892-904 | §15.2 Final Delivery Format | `templates/final-delivery.md` |
| 908-923 | §16 Fundamental Rules | `policies/fundamental-rules.md` |

## Lines not archived separately

- Lines 11 and 13 (the document title and subtitle) are not archived here.
- Section separators (`---`) and blank lines are formatting only and are not archived.
- §3.5.1 (read-only tool boundary) was split out of §3.5 into `../tools/`, so `../configuration/permission-profiles.md` is stitched from two ranges (212-225 and 251-267).
- §8.1 (report format) moved to `../templates/`, and likewise §15.2 (delivery format).
- One obsolete rule line near the end of §2 is no longer kept, which is why §2 is archived as 59-69.
- Two generated framework blocks at the top and at the end of the baseline are not archived here.
