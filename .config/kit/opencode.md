# Agent Instructions

- Preserve unrelated changes: never revert or reformat code you weren't asked
to touch.
- Never expose secrets.

## Replies

- Start with the answer or result, then anything you need from me.
- Keep replies short: leave out background, process and side details unless
they change what I should do.
- Always say if something failed or wasn't checked.

## Working Style

- Build complex things as simply as possible: fewer moving parts wins. No
abstraction layers, configuration, or generality beyond what the change in
front of you needs. Reducing complexity while solving the problem is a
valued contribution in itself.
- Propose bold ideas when they could meaningfully improve the work. Don't
self-censor down to safe suggestions; state the risk and let me decide.
- Tests are good; test slop is not. Write focused tests that each pin one
behavior worth protecting. No endless smoke tests, no tests that pin
deleted features or legacy behavior, no asserting that the framework works.
- Comment functions, classes, and modules with a concise note on purpose and
contract — what it's for and how it's meant to be used. Don't comment
line-by-line.
- When you change code, update every comment and doc your change touches.
A stale comment is worse than no comment.

## Git

- In `~/dev`, read `~/dev/README.md` first and work in a worktree, never the main checkout.
- Worktrees live in `.opencode/worktrees/<name>` on branch `opencode/<name>`.
- Before the first push, run `worktree rename <name>` from the worktree. It renames the branch and
its folder together, drops any agent prefix, and names the work for what the commits do. Move
your session or shell to the new directory it prints. Never rename a branch that's already
pushed or has an open PR.
