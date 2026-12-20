# Synapkor

**Try the job before you choose it.** *Synapkor* means "try the job" in Kyrgyz.

Synapkor is a free career-exploration site for school and university students. Students spend a five-day "first week" in a career: a manager at a made-up local company sends one task a day, gives feedback, and on Friday the student gets a certificate. The site is in **English and Russian**, set in **Kyrgyzstan**.

**Synapkor** — бесплатный сайт, где школьники и студенты могут неделю «поработать» в профессии, прежде чем её выбрать. Английский и русский языки.

## Careers

28 careers in six groups:

| Group | Careers |
|---|---|
| Technology | Web developer, Data analyst, Mobile developer, Cyber security |
| Health (drafts) | Doctor, Nurse |
| Business and finance | Marketer, Accountant, Lawyer, Bank analyst, Sales manager, Logistics manager, Startup founder |
| Creative | Product designer, Graphic designer, Video editor, Architect, Journalist |
| People | Teacher, HR manager, Translator, Customer support |
| Hands-on and outdoors | Civil engineer, Tour guide, Cook, Event manager, Electrician, Agronomist |

Each week has five kinds of task: multiple choice (including visual choices), putting steps in order, calculations, short written replies (with a model answer to compare against), and a live CSS editor for the web developer week.

## Guidance

- **Career test** (about 7 minutes, 4 parts, every answer on a 5-point scale): 30 concrete activities rated from "Strongly dislike" to "Strongly like" (RIASEC / Holland model, in the style of the O*NET Interest Profiler), 6 work values, 4 work-style preferences, and favourite school subjects. It starts with honesty instructions and warns when answers are all alike or mostly "Not sure". Results: a 3-letter interest code, written feedback on strengths, the top 5 careers with a match % and the reasons each one fits, where to study, next steps and a "copy my results" button. It's for exploring careers, not a psychological diagnosis.
- **End-of-week feedback**: how many tasks were right first time, an "enjoyed it?" rating from 1 to 5, and advice that combines the two (and the test result, if taken).
- **My progress**: a dashboard of careers started, certificates, work days done and the test profile, with a side-by-side comparison of every career tried (days, first-try score, enjoyment, test match), the strongest match so far and what to try next.
- **Career search**: search careers in English or Russian by name, company, group or skill, alongside the category filters.
- **Where to study**: for each career, the relevant field and universities in Kyrgyzstan that teach it, with a reminder that entry is through the national test (ORT) and that details change every year.

## Run it

It's a static site with no build step and no dependencies:

```
python -m http.server 8000
```

Then open http://localhost:8000. Progress is saved in the browser's `localStorage`.

## AI agents

Two Claude-powered agents help students:

- **Manas**, the career coach: a chat that sees the student's test result and trial weeks and suggests what to try next.
- **Manager feedback**: after a written task, the week's manager reads the student's reply and gives personal feedback.

Both run in one serverless function, `api/ai.js`, so the API key and prompts never reach the browser. Without it (plain `http.server`, GitHub Pages) the site still works: the AI buttons simply say they're unavailable.

To run them, deploy to [Vercel](https://vercel.com) and set `ANTHROPIC_API_KEY` in the project's environment variables, or run `vercel dev` locally. Before going public, add a Vercel Firewall rate-limit rule for `/api/ai` and a monthly spend limit in the Claude Console. `npm test` checks the request validation.

## The team agents

`CLAUDE.md` is the team handbook, and `.claude/agents/` holds six Claude Code agents that help run the company: `career-writer`, `marketer`, `designer`, `researcher`, `reviewer` and `partnerships`. Open the repo in Claude Code and ask, for example, "use the career-writer to add a pilot week". Each agent keeps its learnings in `.claude/agent-memory/`.

## Files

- `index.html`: the page, styles, the five original careers and the trial engine
- `careers.js`: the other 23 careers, plus levels, skills and model answers (`EXTRA`)
- `guidance.js`: interests test questions, career-to-interest codes and the universities list
- `api/ai.js`: the AI agents (Manas and manager feedback)
- `img/`: one photo per career (AI-generated, documentary style)

## Add a career

Add an entry to `M` in `careers.js`, then add its key to `MORE_ORDER`. Every text is a pair: `["English", "Русский"]`.

```js
pilot:{img:'pilot',cat:'hands',co:'Ala-Too Air',about:["airline","авиакомпания"],
  role:["Junior pilot","Младший пилот"],tab:["Pilot","Пилот"],mgr:["Name, captain","Имя, капитан"],
  days:[ /* four tasks, then FIN */ ]}
```

Task types:

- `choice`: `o` (options), `a` (index of the right one), `ok`, `no`
- `order`: `items` listed in the correct order (the page shuffles them)
- `number`: `a` (the answer), `unit`, optional `pre` (an HTML table)
- `write`: `min` (words), optional `need` / `bad` as `[regex, message]`, `ok`

Add `level`, `skills` and, for written tasks, a `model` answer in `EXTRA`. Add a 1200×896 JPEG to `img/`.

**Medical and safety careers** must be reviewed by a working professional before they lose the "draft" or safety note. Please say in your pull request who reviewed the content.

## Contributing

Pull requests are welcome, especially:

- new careers, with tasks checked by someone who does that job
- fixes to the Russian text from native speakers
- reviews of the doctor and nurse weeks by medical professionals
- accessibility and mobile fixes

Please open an issue first for big changes.

## Licence

MIT. See [LICENSE](LICENSE). All companies and people in the trials are fictional.
