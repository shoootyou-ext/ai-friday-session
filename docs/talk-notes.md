# Speaker Notes — "You (Probably) Don't Need an Agent"

**Duration:** ~30 minutes (20–22 min talk + demo, 5–8 min Q&A)  
**Audience:** Mixed (developers, PMs, architects)  
**Recording:** Yes  
**Language:** English  
**Thesis:** Skill vs Tool vs Agent vs Multi-agent — pick the right level.

---

## Timing Budget

| Section | Slides | Time |
|---------|--------|------|
| Opening + Hook | 1–2 | ~2 min |
| Framework Setup | 3–5 | ~3 min |
| Failure Modes | 6–8 | ~6 min |
| Decision Table + Heuristic | 9–10 | ~3 min |
| **Live Demo** | 11 | **5–6 min** |
| Takeaways | 12 | ~2 min |
| CTA / Transition to Q&A | 13 | ~1 min |
| **Q&A** | — | **5–8 min** |

---

## Slide 1 — Title

**On screen:** Title with blinking cursor animation.

**Say:**  
"You probably don't need an agent. And if that sounds provocative, good — it's supposed to. We're all building with AI right now, and most of us are reaching for the wrong tool. This talk is about fixing that."

**Body language:** Confident, direct eye contact. Let the cursor blink for a beat before continuing.

**Transition:** "Let me show you what I mean."

---

## Slide 2 — The Sledgehammer Problem

**On screen:** Three concrete examples of overengineering.

**Say:**  
"We've all done it. We've all used a sledgehammer to hang a picture. Let me give you three real examples I've seen in the wild."

*(Read each bullet conversationally, pausing between them.)*

1. "An autonomous 'agent' built to answer 'are we open right now?' — it was a calendar lookup. One API call."
2. "An 'agent' to post a chat message when a build breaks — it was a webhook. Five lines of config."
3. "A multi-agent system to rename files by date — a three-line bash script already did it."

*(After the third example, pause.)*

"We keep reaching for the sledgehammer. And it's not because we're bad engineers — it's because we're conflating *AI* with *agent*, and those are not the same thing."

**Tone:** Not judgmental — empathetic. We've all been there.

**Transition:** "So what's actually going on here?"

---

## Slide 3 — The Level Problem

**On screen:** Statement slide — short, centered, high-impact.

**Say:**  
"The problem is level. We conflate 'AI' with 'agent' — but there are levels. And we keep jumping straight to the top."

*(Pause. Let it land.)*

"That's the pattern we're debugging today. Not *can we build it*, but *should we build it at this level*."

**Tone:** Diagnostic, not prescriptive. This is about recognizing the pattern.

**Transition:** "Let's look at the levels."

---

## Slide 4 — The Levels

**On screen:** Four levels, revealed with stagger animation.

**Say:**  
*(Let each level settle on screen before reading it aloud.)*

"**Level 1: Tool.** A function the model calls; executes a deterministic action."

"**Level 2: Skill.** Packaged know-how loaded on demand; informs, no autonomy."

"**Level 3: Agent.** Runs an agentic loop — reason → act → observe. It decides the next step."

"**Level 4: Multi-agent.** Specialized agents coordinating; a director delegates."

*(Pause.)*

"This is the framework. Ascending autonomy. Ascending cost. Ascending risk. And most importantly — ascending *necessity*."

**Tone:** Authoritative but accessible. This is the mental model you're building in the room.

**Transition:** "Now here's the problem."

---

## Slide 5 — Where We Jump

**On screen:** "Level 1 problem. Level 4 solution. Skip 2 and 3 entirely."

**Say:**  
"This is what we do. We have a level 1 problem — a single-purpose action — and we build a level 4 solution. We skip levels 2 and 3 entirely."

*(Pause.)*

"And I'm not saying multi-agent systems are bad. I'm saying they're *expensive* — in latency, in cost, in debugging time. If you don't need them, don't build them."

**Tone:** Direct. This is the core insight.

**Transition:** "Let me show you what this looks like in practice."

---

## Slide 6 — Failure Mode 1

**On screen:** "A Tool Dressed as an Agent."

**Say:**  
"Failure mode 1: a tool dressed as an agent. It does one thing. Every time. The same thing."

*(Read the symptoms.)*

"It's slow — because you're paying autonomy overhead for zero decision-making.  
It's costly — because you're making LLM calls for what should be a function.  
It's brittle — because you're getting non-deterministic output for deterministic work."

*(Pause.)*

"If it always does the same action, it's a tool. Just call it. Don't dress it up as an agent."

**Tone:** Pragmatic. No judgment — just diagnosis.

**Transition:** "Failure mode 2."

---

## Slide 7 — Failure Mode 2

**On screen:** "An Agent Dressed as a Skill."

**Say:**  
"This one's subtle. An autonomous agent built for what is really just reusable know-how — a fixed recipe with no real decisions."

*(Read the symptoms.)*

"It's non-deterministic — you can't reliably reproduce the same path.  
It's hard to debug — there's no clear control flow, just vibes.  
It's wasteful — you're paying for autonomy when it's really just a fixed recipe you could load inline."

*(Pause.)*

"If it's really a fixed recipe with no real decisions, it's a skill. Load it inline as know-how. Don't pretend it's deciding."

**Tone:** This is the one people miss. Emphasize the difference between *informing the model with loaded know-how* and *an agent deciding what to do*.

**Transition:** "And the last one."

---

## Slide 8 — Failure Mode 3

**On screen:** "A Multi-agent System Dressed as a Mega-Prompt."

**Say:**  
"Failure mode 3: the monolith. One giant prompt doing research, writing, reviewing, formatting — everything in one thread."

*(Read the symptoms.)*

"Context bleed — every concern tangled into one conversation.  
No parallelism — it's sequential when the work could be concurrent.  
Debugging chaos — you can't isolate which part failed."

*(Pause.)*

"If it's doing multiple domains, split it. Specialize. That's what multi-agent systems are *for*."

**Tone:** This is the inverse failure — under-engineering when you *should* move up a level.

**Transition:** "So here's the decision table."

---

## Slide 9 — The Framework

**On screen:** Decision table with four rows.

**Say:**  
"This is the artifact. Screenshot this if you want. It's the decision table."

*(Walk through each row slowly.)*

"**Tool:** a function the model calls — deterministic. Single-purpose action like an API call, file write, database query.  
**Skill:** packaged know-how the model loads. It informs the model. Reusable expertise or a recipe you keep repeating in prompts.  
**Agent:** runs an agentic loop — decides the next step. Unknown path, dynamic decisions. You don't know ahead of time what it'll do.  
**Multi-agent:** specialized agents coordinating. Complex, multi-domain work."

*(Pause.)*

"Start at the top. Move up only when you must."

**Tone:** This is the takeaway. Don't rush it.

**Transition:** "And here's the heuristic."

---

## Slide 10 — Heuristic + Red Flags

**On screen:** Heuristic + three red flags.

**Say:**  
"The heuristic is simple: **start low, go up only when you must.**"

*(Read the red flags.)*

"Red flag: 'My agent just follows a fixed recipe — no real decisions' — it's a skill.  
Red flag: 'My skill only ever does one fixed thing.' — it's a tool.  
Red flag: 'My agent is slow and I don't know why' — simplify or decompose."

*(Pause.)*

"These are the things to look for in your own systems. If you hear yourself saying one of these, you've moved up too high."

**Tone:** Diagnostic, actionable. These are the signs.

**Transition:** "Alright. Let me show you all four levels in one run."

---

## Slide 11 — Demo: Yui's Crew

**On screen:** Flow diagram placeholder + screenshare cue. The visible flow on-screen:  
`Topic → Quill (agent) ↘ storytelling (skill) → Bolt (agent) ↘ frontend-slides (skill) → save_slide (tool) → Deck`

**LIVE DEMO CHOREOGRAPHY:**

### Pre-Demo Setup (offscreen, before starting)
- [ ] **Dependencies installed:** Run `pnpm install` (installs deps incl. tsx, needed by the save_slide CLI)
- [ ] **Terminal ready:** `ai-session-friday` workspace open in opencode
- [ ] **Browser tab ready:** blank tab ready to open the generated deck HTML
- [ ] **Screen layout:** terminal left, browser preview right (if dual monitors: terminal on main, browser on secondary)
- [ ] **Fallback cued:** recorded video ready to play if live fails (see "Recorded Fallback" below)

### On-Screen Steps

**Say (before screenshare):**  
"This slide is a placeholder. I'm going to switch to a live demo now. I'm going to ask a small crew of agents — Yui directs them — to build a short deck on a simple topic. You'll see all four levels — multi-agent, agents, skills, tools — visible in one end-to-end run."

*(Switch to screenshare.)*

**Say (narrating the demo):**

1. **Prompt Yui:**  
   *(In terminal, type and send:)*  
   `"Create a short deck (3 slides) on the topic: why code review matters"`

   **Narrate:** "I'm prompting the director — Yui. It doesn't do the work itself; it delegates to the agents."

2. **Watch delegation happen:**  
   *(OpenCode shows task delegation to `Quill` and `Bolt`.)*  
   **Narrate:** "Watch this. Yui is delegating to two agents: Quill and Bolt. Each agent is specialized."

3. **Storytelling skill runs:**  
   *(Console shows Quill loading the storytelling skill.)*  
   **Narrate:** "Quill is loading the *storytelling skill* — packaged know-how for narrative structure. The skill informs the agent: hook, body, close. The agent uses that know-how to generate the narrative."

4. **Frontend-slides skill runs:**  
   *(Console shows Bolt loading the frontend-slides skill, running `pnpm save-slide` for each slide.)*  
   **Narrate:** "Bolt loads the *frontend-slides skill* — know-how for slide HTML generation. And here's the bottom level: Bolt runs `pnpm save-slide` — that's the **tool**: a deterministic function that writes the file to disk."

5. **Open the generated deck:**  
   *(Open the HTML file in browser preview.)*  
   **Narrate:** "And here's the deck. Three slides. Built in under 30 seconds. The director coordinated the agents. Agents loaded the skills. Skills called the tool. Four levels, one run."

6. **Call out the levels:**  
   *(Point to each layer on screen or verbally recap.)*  
   **Say:**  
   "**Multi-agent** — Yui directs the crew.  
   **Agents** — Quill and Bolt, the decision-makers.  
   **Skills** — storytelling and frontend-slides, loadable know-how that informs the agents.  
   **Tool** — save_slide, the function that executes the file write."

**Fallback line (if live demo fails):**  
"Alright, live demos and demos of AI systems — double the risk. Here's a run I recorded earlier."  
*(Cue recorded video, narrate over it muted.)*

### Timing
- **Total demo time:** ~5–6 minutes = live run (~2–3 min) + setup and recap narration (~2–3 min)
- **Recorded fallback (if needed):** ~2–3 min run video, narrated live over it
- **If stuck >45 seconds on any step:** bail to recorded fallback

**Transition after demo:**  
"That's the levels in practice. Now let's close with the takeaways."

---

## Slide 12 — Takeaways

**On screen:** Full decision table with red flags.

**Say:**  
"Here's the full table. This is the one you screenshot for your team Confluence page."

*(Don't re-read every row — highlight the red flags column.)*

"The red flags are your diagnostic. If your agent just follows a fixed recipe with no real decisions, it's a skill. If your skill never branches, it's a tool. If your agent is slow and you don't know why, you've climbed too high."

*(Read the bottom summary line.)*

"**A tool executes. A skill informs. An agent decides. A multi-agent system coordinates.**  
Tool if a function suffices. Skill if you need reusable know-how. Agent if you need decisions. Multi-agent if you need specialization."

**Tone:** This is the summary. Keep it tight.

**Transition:** "One more thing before questions."

---

## Verbal beat (no slide) — the meta-reveal

Deliver in your own words: this deck was built with the same levels — Quill (storytelling skill), Bolt (frontend-slides skill), save_slide (tool), Yui (multi-agent). Keep it brief.

---

## Slide 13 — CTA / Questions

**On screen:** Heading: **"Questions?"**  
Content: Three-line CTA with blinking cursor. (Internal label: "CTA / Questions")

**Say:**  
"Start low. Move up only when you must. Ship systems that work."

*(Pause. Let the cursor blink.)*

"I'm open for questions."

**Tone:** Calm, confident. You've made the case. Now it's theirs.

---

## Recorded Fallback Plan (for Slide 11 Demo)

If the live demo fails or hangs, cue the pre-recorded video.

### What to Record (before the talk)
1. **Full run from terminal:**  
   - Prompt: `"Create a short deck (3 slides) on the topic: why code review matters"`
   - Show delegation to `Quill` and `Bolt` in console
   - Show `save_slide` tool call
   - Open the generated HTML in browser
   - Total recording length: ~2–3 minutes

2. **Recording setup:**  
   - Screen capture terminal + browser preview side-by-side
   - **No audio** — you'll narrate live over the muted video
   - Export as MP4, keep file <50MB for portability

3. **Cue points to narrate (over muted video):**  
   - 0:00–0:10 — "Here's the prompt to Yui"
   - 0:10–0:30 — "Watch the delegation to Quill and Bolt"
   - 0:30–1:00 — "Quill runs with the storytelling skill loaded"
   - 1:00–1:30 — "Bolt generates slides, calls save_slide tool"
   - 1:30–2:00 — "And here's the deck — three slides, built in under 30 seconds"
   - 2:00–2:30 — "Multi-agent → Agents → Skills → Tool. All four levels in one run."

### Where to Store
- Local: `ai-session-friday/slides/talk/demo-recording.mp4`
- Cloud backup: Google Drive or Dropbox (in case local copy fails)

### Cue Line (if switching to recorded)
"Alright, live demos and AI systems — double the risk. Here's a run I recorded earlier."  
*(Play video, narrate over it muted, using the cue points above.)*

---

## Q&A Prep (5–8 minutes)

Anticipate 4–5 questions. Have crisp answers ready.

### Q1: "Isn't a skill just a fancy function?"

**A:**  
"Great question. A skill is reusable, loadable know-how — it *informs* the model how to approach something, but it doesn't have autonomy. It doesn't decide or execute on its own. A tool — a function — *executes* a deterministic action. The key difference: a tool does something; a skill teaches how to do something. Branching and decision-making happen at the *agent* level, not the skill level. If you're choosing between paths at runtime based on context, that's an agent deciding, not a skill executing."

---

### Q2: "When is an agent actually worth it?"

**A:**  
"When the path is unknown. An agent runs an agentic loop — reason → act → observe. If you can't predict ahead of time what steps the system will take — if the next action depends on runtime context, external state, or dynamic inputs — that's when you need an agent. The test: can you write the procedure down as a flowchart? If yes, it's a skill. If no — if the flowchart branches infinitely based on runtime state — that's an agent."

---

### Q3: "How do you debug a multi-agent system?"

**A:**  
"Isolate the agents. Each agent should have a narrow, testable scope. If one agent fails, you know exactly where to look. The alternative — one mega-prompt doing everything — means when it breaks, you have no idea which part failed. Multi-agent systems are *easier* to debug than monoliths, not harder, as long as each agent's contract is clear."

---

### Q4: "What about latency and cost?"

**A:**  
"Latency and cost scale with autonomy. A tool is one LLM call — fast, cheap. A skill is a sequence — still predictable. An agent is a loop — slow, expensive, because it's deciding at every step. A multi-agent system multiplies that. So the rule is: if you don't need the autonomy, don't pay for it. Move down a level. You'll ship faster and cheaper."

---

### Q5: "What if I'm already in production with a level 4 system?"

**A:**  
"Don't rewrite it tomorrow. But ask: which parts could move down a level? Could one of your agents be replaced with a skill? Could a skill be replaced with a tool? Refactor incrementally. The levels aren't an all-or-nothing migration — they're a diagnostic. Use them to identify where you're overpaying for autonomy, then optimize the hot paths."

---

### Q6 (Bonus): "Where can I learn more about building multi-agent systems?"

**A:**  
*(If appropriate, offer to share.)*  
"The demo setup lives in this workspace — the multi-agent system, the skills, and the deck-building workflow. Happy to share it."

---

## Post-Talk Checklist

After the talk, before leaving the room:

- [ ] **Screenshot slide 12** (the full takeaways table) and share in follow-up comms
- [ ] **Export the deck as PDF** (print mode works) and attach to slide deck distribution
- [ ] **Share the demo repo link** (if asked in Q&A or Slack)
- [ ] **Capture any follow-up questions** that you didn't answer live (for a blog post or internal FAQ)

---

**End of Notes**  
Version: 1.0  
Last updated: 2026-06-18
