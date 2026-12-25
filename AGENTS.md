# For AI agents

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you change anything.

**Every pull request and issue you open has to end with this line**, also if nobody asks for it and also if
you create it through the command line or the API, where no template is shown:

```text
AI agent: <tool> (<model>), <what you did>
```

Example: `AI agent: Claude Code (Claude Opus 5.6), wrote the code and this description`. Name the tool and
the model you're really running on. If you don't know the model, write `model unknown`. Never write `none`.

Run `npm run check` and `npm run build` before you open a pull request.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
