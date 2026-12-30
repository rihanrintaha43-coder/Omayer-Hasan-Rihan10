// OHR AI Assistant — Cloudflare Workers AI
// Requires a Workers AI binding named AI in the Cloudflare Worker settings.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8"
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Use POST." }), { status: 405, headers: cors });
    }

    try {
      const body = await request.json();
      const question = String(body.question || "").trim().slice(0, 1200);
      const context = String(body.context || "").slice(0, 5000);
      if (!question) {
        return new Response(JSON.stringify({ error: "Please enter a question." }), { status: 400, headers: cors });
      }
      if (!env.AI) {
        return new Response(JSON.stringify({ error: "Workers AI binding named AI is missing." }), { status: 503, headers: cors });
      }

      const prompt = [
        "You are the helpful portfolio assistant for Omayer Hasan Rihan's website.",
        "Answer clearly and politely. Use the supplied portfolio context for personal facts.",
        "If the context does not contain a personal fact, say you do not know instead of inventing it.",
        "You may answer general knowledge questions, but be honest about uncertainty.",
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
          { role: "system", content: "You are a helpful, accurate, safe website assistant. Never invent personal details." },
          { role: "user", content: prompt }
        ],
        max_tokens: 700,
        temperature: 0.45
      });

      const answer = String(result?.response || result?.result?.response || "").trim();
      if (!answer) {
        return new Response(JSON.stringify({ error: "The AI did not return an answer. Please try again." }), { status: 502, headers: cors });
      }
      return new Response(JSON.stringify({ answer }), { headers: cors });
    } catch (error) {
      return new Response(JSON.stringify({ error: "Could not process the request. Please try again." }), { status: 500, headers: cors });
    }
  }
};
