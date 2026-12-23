# ~/dev

Every project lives in `~/dev/<repo>`. That folder is the main checkout. Keep it clean and on the
primary branch, and change code in a worktree inside it.

    gh repo clone <owner>/<repo> ~/dev/<repo>

## If you're an agent

Don't start a second agent with `-w`. From the repository's main checkout, make your own worktree
and work only inside it:

    git fetch origin
    git worktree add .<agent>/worktrees/<name> -b <agent>/<name> origin/HEAD

`<agent>` is your own name, such as `claude` or `codex`. `<name>` says what the work is.

- Before the first push, run `worktree rename <new-name>` from inside the worktree. It renames the branch and folder together, drops the agent prefix, and names the work for what the commits do. Move your session or shell to the new path afterwards.
- Don't make folders beside the repository, such as `~/dev/<repo>-fixes`.
- Leave the worktree there when you finish. `worktree clean` removes it once the work lands.

## Start an agent in a worktree

    claude -w add-search

This opens `.claude/worktrees/add-search` on a new local branch, `claude/add-search`, from the
latest version of the remote's default branch. It works in interactive Zsh and Fish.
`codex`, `opencode` and `mini` take `-w` too, and each agent gets its own checkout.

- Without a name, you get a short placeholder like `bright-fox`. Use `worktree rename <name>` from inside the worktree once you know what the work is; it renames the branch and folder together.
- The same name opens the same worktree again. To continue the conversation too, use the agent's
  own resume option.
- A worktree that another session has locked won't open.
- `--base HEAD` starts from your current commit instead, to stack one change on another.
- `--no-fetch` skips the fetch. If a fetch fails, the helper says so and uses what it already has.

Put `-w` before any `--`. `--worktree` goes to the agent and doesn't use this helper.

Without `-w`, an agent opens in the folder you're in. Starting one in a main checkout is refused
unless you pass `--here` for a deliberate look. With `-w`, the main checkout must be on its primary
branch; run `worktree sync` first, or pass `--base REF` to start from an explicit ref.

## Work across several repositories

Make a worktree in each repository and give them all the same branch name. Don't gather clones in a
`~/dev/.<task>/` folder. If you want them in one place, make a folder of symlinks.

## Keep it tidy

    worktree sync --all           # put every main checkout on its primary branch, up to date
    worktree clean --all          # show which worktrees would go
    worktree clean --all --yes    # remove them

Without `--all`, both commands do only the repository you're in. Outside a repository, `clean` does
everything under `~/dev`.

`clean` removes only finished work. It keeps a worktree that is locked, has uncommitted changes or
hasn't landed. Two options remove more:

- `--superseded` includes work that was reworked before it landed.
- `--contained` includes work whose commits are also on another branch. That branch stays.

`--tasks` cleans only the old `~/dev/.<task>/` clones, and `--root DIR` cleans a folder other than
`~/dev`.

## Hand work to ask

    echo '{"start": [{"prompt": "Add a search test", "worktree": true}]}' | ask

`"worktree": true` gives the task its own checkout in `~/.ask/worktrees/<name>`, on the branch
`ask/<name>`. Don't use `"write": true` from a main checkout, because it edits the files there.

The task starts from your current commit, so run `worktree sync` first. It usually leaves its edits
uncommitted for you to review. `ask -h requests` has the rest.

`worktree clean` removes these checkouts too, once the work lands and no ask task is running.

## Skip the trust prompts

    worktree trust --all

This marks `~/dev` and every repository in it as trusted by Claude and Codex, so they don't ask.
Only do it for code you trust. OpenCode has no such prompt, and its permissions decide what it may do.

Launches do this for you: `claude` trusts the repository you open under `~/dev`, and the helper does
it for the other agents. A worktree uses its repository's trust.

To undo it, remove the repository's entry from `~/.claude.json` or `~/.codex/config.toml`.
