<!-- split: none -->

# Project Snapshots (Mandatory for Orchestrator and All Subagents)

Mandatory git snapshot procedure with commit message format, retry rules, and forbidden resets.

**Every completed task must be snapshotted with a git commit, and the commit must exist before the task is reported as done.**

Do not use a wrapper script. Run the git commands directly from the repository root:

```powershell
git add -A
git commit -m "<TaskID>: <one-line summary>"
```

Rules:

- The commit message must start with the Task ID, for example `M5b: move front-end screens into src/components`.
- `git add -A` stages everything, so a single snapshot may legitimately contain files that other parallel lanes are still working on. The snapshot exists for traceability, not for per-lane isolation.
- If the commit fails because `.git/index.lock` is held by another lane committing at the same moment, wait about one second and retry, up to 8 attempts. Only delete a lock file after confirming that no git process is running.
- Never snapshot an unfinished task or one whose acceptance checks failed. Snapshot immediately after the checks pass.
- When there is nothing to commit, `git commit` exits non-zero with "nothing to commit". That is not an error; simply skip the snapshot for that task.
- Forbidden: `git reset --hard`, `git checkout -- .`, `git clean -fd`, and anything else that discards another lane's work.
