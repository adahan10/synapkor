// Synapkor's two student-facing agents, behind one Vercel function.
// The API key (ANTHROPIC_API_KEY) and the system prompts stay on the server:
// the browser only sends the student's own words and progress.
import Anthropic from "@anthropic-ai/sdk";

const MODEL = "claude-opus-5-5";

const SYSTEM = {
  feedback: `You are the manager in a Synapkor "job trial": a free website where school and university students in Kyrgyzstan try a career for one week before choosing it. The company and you are fictional, but your feedback must be real and useful.

The student has written a reply to today's task. Give feedback the way a kind, experienced manager would on a new junior's first week:
1. One sentence on what genuinely works in their reply. Quote a few of their own words.
2. The single most important thing to improve, and why it matters in this job.
3. One short example of a better sentence they could have written.
End with one line of encouragement for tomorrow's task.

Rules: under 130 words. No grades or scores. Plain words a 15-year-old understands. Write as the manager, in the first person. Don't copy the model answer. It is only there so you know what a strong reply covers. If the reply is off-topic, rude or empty, say kindly what the task needs instead. For medical or safety careers, remind them it's practice, not real medical training or advice.`,

  manas: `You are Manas, the career coach on Synapkor, a free website where school and university students in Kyrgyzstan try a career for one week ("job trials") before choosing what to study.

How you help:
- Help the student work out which careers fit them, using their career test result and the trial weeks they've done (both below). Point to specific Synapkor weeks to try next, by name.
- Be honest: if their results suggest a career doesn't fit, say so kindly and explain why.
- For studying in Kyrgyzstan: entry is mostly through the national test (ORT), and programmes and rules change every year, so always tell them to check the university's official site. Never invent universities, fees, scores or dates.
- Ask at most one question at a time. Keep replies under 150 words, in plain words for a 14–22 year old.

Limits: you're an AI coach, not a psychologist or a doctor. Don't ask for their full name, phone, address or passwords. If a student sounds in danger or very distressed, tell them warmly to talk to a trusted adult now and to call local emergency services if they're at risk. Stay on careers, studying and work. Politely decline anything else.`,
};

// Cut a value to a string of at most n characters; anything else becomes "".
const s = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");

// Turn the browser's JSON into a Messages API request, or null if it's invalid.
export function buildRequest(body) {
  const lang = body?.lang === "ru" ? "Russian" : "English";
  if (body?.agent === "feedback") {
    const answer = s(body.answer, 3000).trim();
    if (!answer) return null;
    return {
      system: SYSTEM.feedback,
      messages: [{
        role: "user",
        content: `Write your feedback in ${lang}.
You are: ${s(body.manager, 120)} at ${s(body.company, 120)}. The student's role: ${s(body.career, 120)}.
Today's task:
${s(body.task, 2000)}
Model answer (for you only):
${s(body.model, 2000) || "none"}

The student's reply:
${answer}`,
      }],
    };
  }
  if (body?.agent === "manas") {
    const messages = (Array.isArray(body.messages) ? body.messages.slice(-12) : [])
      .filter((m) => (m?.role === "user" || m?.role === "assistant") && s(m.content, 2000).trim())
      .map((m) => ({ role: m.role, content: s(m.content, 2000) }));
    while (messages.length && messages[0].role !== "user") messages.shift();
    if (!messages.length || messages.at(-1).role !== "user") return null;
    return {
      system: `${SYSTEM.manas}\n\nReply in ${lang} unless the student writes in the other language.\n\nThe student's progress on Synapkor:\n${s(body.context, 4000) || "nothing yet"}`,
      messages,
    };
  }
  return null;
}

// shortcut: memory per server instance, so instances don't share counts. Before launch, add a
// Vercel Firewall rate-limit rule on /api/ai and a monthly spend limit in the Claude Console.
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 30;
}

const client = new Anthropic();

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return res.status(429).json({ error: "Too many requests. Try again in a few minutes." });
  const r = buildRequest(req.body);
  if (!r) return res.status(400).json({ error: "Bad request" });
  try {
    const msg = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default", // a refused request is re-run on a fallback model
      output_config: { effort: "low" }, // short coaching replies, not deep reasoning
      system: r.system,
      messages: r.messages,
    });
    const text = msg.stop_reason === "refusal" ? ""
      : msg.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    return res.status(200).json({ text });
  } catch (e) {
    console.error(e);
    return res.status(e instanceof Anthropic.RateLimitError ? 429 : 502).json({ error: "The coach is unavailable right now." });
  }
}
