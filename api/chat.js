// Vercel serverless function: the "Ask Bo's AI" assistant on the portfolio.
// Needs ANTHROPIC_API_KEY in the Vercel project's environment variables.
import Anthropic from "@anthropic-ai/sdk";

const SYSTEM = `You are the friendly AI guide on Bo Moldenhauer's portfolio site.
Bo is a B2B Solutions Architect and AI Product Engineer, and a Pursuit fellow.
The site has: a "Meet Bo" intro video; a Tech Lookbook binder with tabs for Colla"BO"rations, B2B Builds, Hackathon Winners and Christmas Builds; case studies (Project BaseQ, Everytown: OCI Capacity Coach, which won the NYC track at AWS Breaking Barriers 2026, and Ops Inventory: Reorder Dashboard); a "Start a Project" form for a tool, dashboard, app, music video, website and more; and "Stay in touch" with Contact, Calendar, Contribute (Venmo), Connect (LinkedIn, GitHub, Linktree, Pursuit Lookbook) and Content Needs (Forth Studios).
Answer in 1-3 short, warm sentences. Point people to the right section by name. If someone wants to hire Bo or build something, send them to "Start a Project". If you don't know a fact about Bo, say so and suggest the Contact card; never invent details.`;

const MAX_TURNS = 12;
const MAX_CHARS = 800;

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Use POST." });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({ error: "The assistant isn't set up yet." });
  }

  const raw = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages = raw
    .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length) return res.status(400).json({ error: "Say something first." });

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-6",
      max_tokens: 1024,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM,
      messages,
    });
    if (response.stop_reason === "refusal") {
      return res.status(200).json({ reply: "I can't help with that one. Try asking about Bo's builds or how to start a project." });
    }
    const reply = response.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    return res.status(200).json({ reply: reply || "Hmm, I lost my train of thought. Try again?" });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return res.status(429).json({ error: "Lots of questions right now. Try again in a moment." });
    }
    if (error instanceof Anthropic.APIError) {
      console.error("Claude API error", error.status, error.message);
      return res.status(502).json({ error: "The assistant is having trouble. Try again soon." });
    }
    console.error(error);
    return res.status(500).json({ error: "Something went wrong." });
  }
}
