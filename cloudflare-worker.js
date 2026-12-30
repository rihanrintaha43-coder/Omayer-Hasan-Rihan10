// OHR AI Assistant — Cloudflare Worker
// Deploy this file as a Cloudflare Worker and add GEMINI_API_KEY as a secret.
// Never place the Gemini key in the GitHub Pages website.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8"
};
export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return new Response(JSON.stringify({ error: "Use POST." }), { status: 405, headers: cors });
    try {
      const body = await request.json();
      const question = String(body.question || "").trim().slice(0, 1200);
      const context = String(body.context || "").slice(0, 5000);
      if (!question) return new Response(JSON.stringify({ error: "Please enter a question." }), { status: 400, headers: cors });
      if (!env.GEMINI_API_KEY) return new Response(JSON.stringify({ error: "AI service is not configured yet." }), { status: 503, headers: cors });
      const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(env.GEMINI_API_KEY), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: "You are the helpful portfolio assistant for Omayer Hasan Rihan's website. Answer clearly and politely. Use the supplied portfolio context for personal facts. If the context does not contain a fact, say you do not know instead of inventing it. You may answer general knowledge questions, but be honest about uncertainty. Reply in the language used by the visitor." }] },
          contents: [{ role: "user", parts: [{ text: "PORTFOLIO CONTEXT:\n" + context + "\n\nVISITOR QUESTION:\n" + question }] }],
          generationConfig: { temperature: 0.45, maxOutputTokens: 700 }
        })
      });
      const data = await upstream.json();
      if (!upstream.ok) return new Response(JSON.stringify({ error: "AI provider temporarily unavailable." }), { status: 502, headers: cors });
      const answer = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
      return new Response(JSON.stringify({ answer: answer || "I could not prepare an answer. Please try again." }), { headers: cors });
    } catch (_) {
      return new Response(JSON.stringify({ error: "Could not process the request. Please try again." }), { status: 500, headers: cors });
    }
  }
};