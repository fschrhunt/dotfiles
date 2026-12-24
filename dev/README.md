# ~/dev

Every project is a main checkout at `~/dev/<repo>`. Keep it clean and on its primary branch, and
change code in a worktree inside it.

    gh repo clone <owner>/<repo> ~/dev/<repo>

## Worktrees

    <agent> -w <name>

opens `~/dev/<repo>/.<agent>/worktrees/<name>` on branch `<agent>/<name>`, from the latest remote
primary branch. Put `-w` before any `--`; `--worktree` belongs to the agent. Without a name you
get a short placeholder such as `bright-fox`.

- Run `worktree rename <name>` from inside a worktree once the work is known. It renames the branch
  and folder together and drops the agent prefix. Move your session or shell to the path it prints.
- The same name reopens the worktree. To continue the conversation too, use the agent's own resume
  flag.
- A locked worktree will not open in another session.
- `--base HEAD` stacks on the current commit; `--base REF` starts from another ref.
- `--no-fetch` skips the fetch; if it fails, the helper says so and uses cached refs.

Without `-w`, the agent runs in the current directory. Starting one in a main checkout is refused
unless `--here` is passed. Commands that start no agent, such as `opencode auth` or `claude mcp`,
run anywhere. With `-w`, the main checkout must be on its primary branch; run
`worktree sync` or pass `--base REF` first.

## If you are an agent

Do not start another agent with `-w`. From a main checkout, make your own worktree and work only
inside it:

    git fetch origin
    git worktree add .<agent>/worktrees/<name> -b <agent>/<name> origin/HEAD

Use your own name and a name that says what the work is. Before the first push, run
`worktree rename <name>` from inside the worktree. Do not create folders beside the repository.
Leave the worktree in place when you finish; `worktree clean` removes it once the work lands.

## Maintenance

    worktree sync --all           # return every main checkout to its primary branch and fast-forward
    worktree clean --all          # show clean, landed worktrees that would be removed
    worktree clean --all --yes    # remove them
    worktree trust --all          # mark every checkout under ~/dev trusted

`clean` keeps locked, dirty and unlanded worktrees. `--superseded` and `--contained` widen it;
`--tasks` cleans old `~/dev/.<task>/` clones. The same cleanup handles `~/.ask/worktrees`.
