# Smoke-test project

Static page: public/index.html. Node 24 runs the tests; no packages or env files are required. Validate with `npm test` (also `factory/checks.sh`).
Serve a worktree with `/opt/homebrew/bin/python3.13 -m http.server <port> --directory public`.
For visual checks use agent-browser (installed on this Mac with its Chrome dependency). Run `agent-browser skills get core` first and use a distinct session per job/reviewer. Other machines need their own installation.

## Software factory

`/factory run` builds open GitHub issues labeled `factory` through intake → spec → build → gate → review → approve, one PR per issue. Runtime state is in `factory/jobs/`; `factory/bin/job` is its only writer. Checks: `factory/checks.sh`.
Dashboard: `cd factory && /opt/homebrew/bin/python3.13 -m http.server 8000 --bind 127.0.0.1`, then open http://localhost:8000/dashboard.html.
Jobs use full checkouts under `.worktrees/<job-id>`. Exclude `.worktrees/` from tools that do not respect .gitignore.

Installed from zazencodes/zazencodes-season-3 at f5907928e6421be6957d6b82676102f0756d3ce2, src/software-factory-claude-code-v2.
Local adaptations: real npm test gate, concurrency 1, Sonnet main agents/security and Haiku simple reviews, project-specific reviewer context, explicit Homebrew Python 3.13 interpreter. Upstream LICENSE is retained in the source staging directory.
The factory opens and may merge PRs. Existing GitHub Actions deploys main to the approved public smoke-test page. Other projects need their own installation.
