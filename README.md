# You (Probably) Don't Need an Agent

A tech talk on choosing the right level — **Tool → Skill → Agent → Multi-agent** — plus a minimal multi-agent demo.

## View the deck

Open `index.html` in a browser. It's the deck; use arrow keys or space to navigate. Once Pages is live, it's at the site root.

## The four levels

| Level | What it does |
|-------|-------------|
| **Tool** | Executes — narrow, deterministic function calls |
| **Skill** | Informs — reusable procedures loaded on demand |
| **Agent** | Decides — runs an agentic loop (reason → act → observe) |
| **Multi-agent** | Coordinates — specialized agents with a director delegating |

## The demo

A tiny multi-agent crew:

- **Yui** (director) delegates to:
  - **Quill** (writer, uses the storytelling skill)
  - **Bolt** (builder, uses the frontend-slides skill + the `save_slide` tool)

**To run it:**

```bash
pnpm install
```

Open this repo in opencode, then prompt Yui:

```
Create a short deck (3 slides) on the topic: why code review matters
```

See `docs/demo-runbook.md` for the step-by-step.

## Repo layout

```
index.html                        # The deck (mirrors slides/talk/deck.html)
slides/talk/deck.html             # Canonical deck source
.github/agents/                   # Quill, Bolt
.opencode/skills/                 # storytelling, frontend-slides
tools/save_slide.ts               # The Tool (function call)
docs/                             # Speaker notes + runbook
AGENTS.md                         # Yui / the director
```

## Attribution

The `frontend-slides` skill is adopted from [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) (MIT, © Zara Zhang) — see `.opencode/skills/frontend-slides/ATTRIBUTION.md`.
