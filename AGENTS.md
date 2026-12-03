# AGENTS.md

## Commits

This repository runs the [DCO app](https://probot.github.io/apps/dco/) on every pull request. Each commit must end with a `Signed-off-by` trailer whose name and email match the commit's author:

```sh
git commit -s -m "fix: Describe the change"
```

`-s` adds `Signed-off-by: Your Name <you@example.com>` from your git config. Sign off every commit you make, including fixups and amends. A pull request with a commit that has no sign-off fails the DCO check.

To fix a commit that is missing it:

- The latest commit: `git commit --amend --no-edit -s`.
- Every commit on the branch: `git rebase --signoff upstream/main`.

Then push with `git push --force-with-lease` to your own branch.
