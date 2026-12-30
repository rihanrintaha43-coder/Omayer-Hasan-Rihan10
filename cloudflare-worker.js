// OHR AI Assistant — Cloudflare Workers AI
// Cloudflare Worker binding required: Workers AI, variable name AI.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8"
};
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: cors });

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({ error: "Use POST." }, 405);
    try {
      const body = await request.json();
      const question = String(body.question || "").trim().slice(0, 1200);
      const context = String(body.context || "").slice(0, 5000);
      if (!question) return json({ error: "Please enter a question." }, 400);
      if (!env.AI || typeof env.AI.run !== "function") {
        return json({ error: "Workers AI binding is missing. In Settings → Bindings, add Workers AI with variable name AI, then deploy." }, 503);
      }
      const prompt = [
        "You are the helpful portfolio assistant for Omayer Hasan Rihan's website.",
        "Answer general knowledge questions clearly. Use portfolio context for personal facts only.",
        "Never invent personal facts; if context lacks them, say you do not know.",
        "Reply in the language used by the visitor.",
        "",
        "PORTFOLIO CONTEXT:",
        context || "No portfolio context was provided.",
        "",
        "VISITOR QUESTION:",
        question
      ].join("\n");
      const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: [
          { role: "system", content: "You are a helpful, accurate and safe website assistant." },
          { role: "user", content: prompt }
        ],
        max_tokens: 700,
        temperature: 0.45
      });
      const answer = String(result?.response || result?.result?.response || "").trim();
      if (!answer) return json({ error: "Workers AI returned an empty answer. Please try again." }, 502);
      return json({ answer });
    } catch (error) {
      console.error("OHR Workers AI request failed:", error);
      const detail = String(error?.message || error || "Unknown error").slice(0, 400);
      return json({ error: "Workers AI error: " + detail }, 500);
    }
  }
};
