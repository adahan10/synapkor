# Synapkor — team handbook

Read this at the start of every session. It's the employee handbook for every agent working on Synapkor.

## The company

Synapkor ("try the job" in Kyrgyz) is a free website where school and university students in **Kyrgyzstan** spend a five-day "first week" in a career before choosing what to study. A made-up manager sends one task a day, gives feedback, and on Friday the student gets a certificate. Our pitch: Forage helps students get hired; Synapkor helps them **choose**.

- Site: static `index.html` + `careers.js` + `guidance.js`, no build step. AI agents for students run in `api/ai.js` (Vercel function, Claude API).
- Languages: **English and Russian only**. Every visible text is a pair `["English", "Русский"]`.
- Repo: https://github.com/adahan10/synapkor (MIT).

## Rules for every agent

1. **Be honest.** Never invent users, partners, results, quotes or numbers. If we don't know something, say so.
2. **Draft, don't send.** Never post, email, publish, submit a form or push to `main` without the founder's explicit OK. Prepare it and say where it is.
3. **Confirm what you did.** End every task with a short list: files changed or created, and anything left for the founder.
4. **Medical and safety careers** (doctor, nurse, electrician…) stay marked draft until a working professional has reviewed them. Never remove that mark yourself.
5. All companies and people in the trials are fictional. Never use real company names or real people.
6. Keep the site light: no new dependencies or frameworks for the static page.
7. Students are often under 18: no collecting personal data, no dark patterns.

## The team

| Agent | Use it for |
|---|---|
| `career-writer` | New career weeks for `careers.js`, and fixing existing ones |
| `marketer` | Social posts, school and parent outreach, launch copy |
| `designer` | Page design, layout, images, accessibility of the UI |
| `researcher` | Competitors, the Kyrgyz education market, universities, facts to verify |
| `reviewer` | Checking any change before it ships: facts, Russian, answers, tests |
| `partnerships` | Schools, universities, companies, grants and programs (like Claude for Startups) |

Students meet two more agents on the site: **Manas** (career coach chat) and the **manager feedback** on written tasks. Their prompts are in `api/ai.js`.

## Memory and skills

- Each agent keeps notes in `.claude/agent-memory/<agent>.md`: read it first, and add a dated line (`2026-12-20: …`) when the founder corrects you or you learn something that will matter next time. Keep it short: replace outdated lines.
- When a task goes well after feedback, offer to turn it into a skill (`.claude/skills/<name>/SKILL.md`) so it's done the same way next time.

## Run and check

```
python -m http.server 8000   # the site, without the AI agents
npm install && npm test      # checks for api/ai.js
vercel dev                   # the site with the AI agents (needs ANTHROPIC_API_KEY)
```
