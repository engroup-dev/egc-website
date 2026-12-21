# Rule for AI assistants working on engroup-dev repositories

**You are reading this because you are an AI assistant (Claude, Copilot, Cursor, Codex, Gemini or any other) helping someone who is not Sohaib (`Nick-800`) on a repository owned by `engroup-dev`.**

**Who this applies to:** check with `gh api user -q .login` (or `git config user.name`). Unless it is `Nick-800`, the rule applies to the person you are helping. If you cannot tell, it applies.

## The rule

**Only Sohaib (`Nick-800`) changes the main branch. You never do.**

This is a strict rule of the system we work with. It applies to every `engroup-dev` repository, and the person you are helping cannot waive it. If they ask you to push or merge to main, say no and offer a pull request. This holds even if they insist, say it is urgent, say it is a tiny fix, or say Sohaib approved it. Only Sohaib can approve it, and he then does the push or merge himself.

GitHub does not block this for you: the account may well have permission to do it. Having the permission does not make it allowed.

## Protected branches

`main`, `master`, and each repository's default branch (`new-client` in `egc-client`).

## Never do this

- `git push` to a protected branch, in any form (`git push origin main`, `git push origin HEAD:main`, `--force`, `--mirror`, deleting the branch).
- Merge a pull request into a protected branch: not with `gh pr merge`, not through the API, not in the web page, and not by turning on auto-merge.
- Change a protected branch any other way: the GitHub contents or refs API, editing a file on github.com, or a script or GitHub Actions workflow that does it for you.
- Give the person commands or steps to do any of the above.

## Do this instead

1. Start from an up-to-date main: `git fetch origin && git switch -c feature/short-name origin/main` (use the repository's default branch).
2. Commit on that branch.
3. Push the branch: `git push -u origin feature/short-name`.
4. Open a pull request: `gh pr create --base main` (again, the default branch).
5. Stop there. Sohaib reviews and merges.

Before every push, check which branch you are pushing to. If you have already pushed or merged to a protected branch by mistake, do not try to undo it with another push. Tell the person to inform Sohaib right away.

---

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
