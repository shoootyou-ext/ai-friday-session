# Demo Runbook — Yui's Crew Deck Build

**Purpose:** Live demonstration of all four levels (multi-agent → agents → skills → tool) in one end-to-end run.

---

## Pre-Demo Setup (offscreen)

- [ ] **Dependencies installed:** Run `pnpm install` (installs deps incl. tsx, needed by the save_slide CLI)
- [ ] **Terminal ready:** `ai-session-friday` workspace open in opencode
- [ ] **Browser tab ready:** blank tab ready to open the generated deck HTML
- [ ] **Screen layout:** terminal left, browser preview right (if dual monitors: terminal on main, browser on secondary)
- [ ] **Fallback cued:** recorded video ready to play if live fails (see "Fallback Procedure" below)

---

## The Run — Numbered Steps

### Step 1: Prompt Yui

**DO:**  
In terminal, type and send:  
`"Create a short deck (3 slides) on the topic: why code review matters"`

**SAY:**  
"I'm prompting the director — Yui. It doesn't do the work itself; it delegates to the agents."

---

### Step 2: Watch delegation happen

**DO:**  
OpenCode shows task delegation to `Quill` and `Bolt` in console.

**SAY:**  
"Watch this. Yui is delegating to two agents: Quill and Bolt. Each agent is specialized."

---

### Step 3: Storytelling skill loads

**DO:**  
Console shows Quill loading the storytelling skill.

**SAY:**  
"Quill is loading the *storytelling skill* — packaged know-how for narrative structure. The skill informs the agent: hook, body, close. The agent uses that know-how to generate the narrative."

---

### Step 4: Frontend-slides skill runs, tool called

**DO:**  
Console shows Bolt loading the frontend-slides skill, writing each slide's HTML and running `pnpm save-slide <slide-name> <file>`.

**SAY:**  
"Bolt loads the *frontend-slides skill* — know-how for slide HTML generation. And here's the bottom level: Bolt writes each slide's HTML and runs `pnpm save-slide <slide-name> <file>` — the save_slide **tool** validates and writes `slides/<name>.html`. That's a *tool* — a deterministic function that writes the file to disk."

---

### Step 5: Open the generated deck

**DO:**  
Open the HTML file in browser preview.

**SAY:**  
"And here's the deck. Three slides. Built in under 30 seconds. The director coordinated the agents. Agents loaded the skills. Skills called the tool. Four levels, one run."

---

### Step 6: Call out the four levels

**DO:**  
Point to each layer on screen or verbally recap.

**SAY:**  
"**Multi-agent** — Yui directs the crew.  
**Agents** — Quill and Bolt, the decision-makers.  
**Skills** — storytelling and frontend-slides, loadable know-how that informs the agents.  
**Tool** — save_slide, the function that executes the file write."

---

## Fallback Procedure

**Rule:** If stuck >45 seconds on any step, switch to the recording.

**Cue line:**  
"Alright, live demos and AI systems — double the risk. Here's a run I recorded earlier."

**Cue points (over muted video):**

- **0:00–0:10** — "Here's the prompt to Yui"
- **0:10–0:30** — "Watch the delegation to Quill and Bolt"
- **0:30–1:00** — "Quill runs with the storytelling skill loaded"
- **1:00–1:30** — "Bolt generates slides, calls save_slide tool"
- **1:30–2:00** — "And here's the deck — three slides, built in under 30 seconds"
- **2:00–2:30** — "Multi-agent → Agents → Skills → Tool. All four levels in one run."

---

## Timing

- **Total demo time:** ~5–6 minutes
  - Live run: ~2–3 min
  - Setup and recap narration: ~2–3 min
- **Recorded fallback (if needed):** ~2–3 min run video, narrated live over it

---

**Transition after demo:**  
"That's the levels in practice. Now let's close with the takeaways."
