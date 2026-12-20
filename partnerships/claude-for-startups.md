# Claude for Startups — application draft

Checked 2026-12-20 on https://www.claude.com/programs/startups:

- **Applications are closed right now.** The page says the current cohort is full. Subscribe to its newsletter to hear when the next one opens.
- **It doesn't include Claude Max.** It offers Claude API credits (Claude Console only) and partner discounts "worth up to $45,000". Startups backed by a VC in Anthropic's partner network may get up to $100K in more API credits.
- Those API credits are exactly what Synapkor's student agents (`api/ai.js`) run on, so the program still fits us well.

Fill in the `[brackets]` yourself. Everything else is true today. Don't add numbers we don't have.

---

**Company name:** Synapkor

**Website:** [Vercel URL once deployed] · Code: https://github.com/adahan10/synapkor (MIT)

**Founder:** [your name], [your role], [country: Kyrgyzstan]

**Stage / funding:** Pre-launch, self-funded. [Change this if anything is different.]

**One-line description:**
Synapkor lets students in Kyrgyzstan try a career for one week, for free, before they spend years studying it.

**What problem are you solving?**
In Kyrgyzstan, students choose a university programme at 16–17, usually after the national test (ORT), with little real idea of what the job involves. Many pick by guesswork or family pressure. Career platforms like Forage help graduates get hired. None help a teenager in Bishkek or Osh find out whether they'd actually like being a nurse, an accountant or a web developer.

**What have you built?**
A free bilingual (English/Russian) website with 28 career "first weeks" in six groups. In each, a fictional local manager sends one realistic task a day for five days (choices, ordering steps, calculations, written replies, a live CSS editor), and the student gets a certificate. There's also a 4-part career interest test (RIASEC/Holland model), a progress dashboard comparing the careers a student has tried, and advice on where to study in Kyrgyzstan. Medical weeks stay marked "draft" until real professionals review them. It's open source under MIT.

**How do you use Claude?**
- **Manas, an AI career coach** (Claude API). It reads the student's test result and trial history and helps them decide what to try next, in Russian or English, with strict limits on privacy and safety for minors.
- **AI manager feedback** (Claude API). After each written task, the week's "manager" gives personal feedback on the student's reply, so students learn from writing instead of just seeing a model answer.
- **A Claude Code agent team** runs the company side: agents for writing new career weeks, marketing, design, research, quality review and partnerships, sharing one team handbook (`CLAUDE.md`).

**What will you do with the credits?**
Keep Manas and AI feedback free for every student, expand from 28 to 50+ careers with weeks reviewed by working professionals, and pilot with [number, only if real] schools in [city].

**Traction:** [Only real numbers: students who tried it, schools you've talked to, feedback. If there are none yet, write "Pre-launch; first school pilots planned for [month]".]

**Why now / why you:** [2–3 sentences in your own words: why you care about this, your link to Kyrgyz students.]
