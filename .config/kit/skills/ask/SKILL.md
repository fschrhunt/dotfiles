---
name: ask
description: Your subagent tool. MUST use it instead of a built-in subagent whenever you hand work off - a question, a review, a fix, or several tasks at once, on any model.
---

Use ask when the user requests delegation, or when independent work, a substantial
investigation, or a second opinion would help. Do quick reads and edits yourself.

## Start work

    ask <<'EOF'
    {"start":[{"prompt":"Review the retry logic; return findings with path:line evidence."}],"wait":600}
    EOF

Send one JSON request to ask on stdin; don't pass the prompt as a CLI argument. Each
subagent starts with only its own prompt. Include the goal, relevant paths or errors,
what it may change, and what to return. Put independent tasks in the same `start`
array so they run together. Use the default model unless you have a reason to choose another.

Tasks are read-only unless you set `"write":true`. Use it for an authorized fix
that should land in the current checkout. Use `"worktree":true` only when you
want an isolated checkout. It starts from the current commit, without uncommitted
edits, and its result names the `worktree` path and branch. Its edits are usually
left uncommitted there: review them, then commit and merge the ones you want.

## Get results

Read the returned `tasks` array. If a task is still running or retrying, collect the
pending IDs together: `{"collect":["ID"],"wait":600}`. Set the shell tool's timeout
longer than the wait. Don't start a duplicate just because a wait returned early.

Check cited evidence or the diff before relying on an answer. To follow up in the same
session, send `{"continue":"ID","prompt":"…","wait":600}`. Use `ask -h requests`
for other requests and options.
