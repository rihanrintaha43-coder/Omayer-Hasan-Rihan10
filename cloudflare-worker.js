// OHR AI Assistant — Cloudflare Workers AI
// Required Cloudflare binding: Workers AI, variable name AI.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8"
};
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: cors });

function extractText(value) {
  if (typeof value === "string") return value.trim();
  if (!value || typeof value !== "object") return "";
  const direct = [
    value.response,
    value.output_text,
    value.text,
    value.content,
    value.message?.content,
    value.result?.response,
    value.result?.output_text,
    value.result?.text,
    value.result?.content,
    value.result?.message?.content,
    value.choices?.[0]?.message?.content,
    value.choices?.[0]?.text,
    value.result?.choices?.[0]?.message?.content
  ];
  for (const item of direct) {
    if (typeof item === "string" && item.trim()) return item.trim();
    if (Array.isArray(item)) {
      const joined = item.map(part => typeof part === "string" ? part : part?.text || "").join("").trim();
      if (joined) return joined;
    }
  }
  return "";
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({ error: "Use POST." }, 405);
    try {
      const body = await request.json();
      if (body.action === "certificate-issue") {
        if (!env.CERTIFICATES || typeof env.CERTIFICATES.put !== "function") return json({ error: "Certificate registry is not configured. Add a KV namespace binding named CERTIFICATES and deploy the Worker." }, 503);
        const recipient = String(body.recipient || "").trim().replace(/\\s+/g, " ").slice(0, 60);
        if (recipient.length < 2 || Number(body.completedDays) !== 7) return json({ error: "A name and all seven completed challenge days are required." }, 400);
        const id = "OHR-7D-" + crypto.randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase();
        const issuedAt = new Date().toISOString();
        const certificate = {
          id, recipient, title: "7-Day Personal Growth Challenge — Certificate of Completion",
          issuer: "Omayer Hasan Rihan · OHR Portfolio", issuedAt,
          description: "Completed all seven self-attested activities in the 7-Day Personal Growth Challenge.",
          verificationUrl: "https://rihanrintaha43-coder.github.io/Omayer-Hasan-Rihan10/insights.html?certificate=" + encodeURIComponent(id),
          status: "valid", completedDays: 7, completionType: "self-attested"
        };
        await env.CERTIFICATES.put("certificate:" + id, JSON.stringify(certificate));
        return json({ certificate }, 201);
      }
      if (body.action === "certificate-verify") {
        if (!env.CERTIFICATES || typeof env.CERTIFICATES.get !== "function") return json({ error: "Certificate registry is not configured yet." }, 503);
        const id = String(body.id || "").trim().toUpperCase();
        if (!/^OHR-7D-[A-F0-9]{12}$/.test(id)) return json({ valid: false, error: "Enter a valid OHR certificate ID." }, 400);
        const raw = await env.CERTIFICATES.get("certificate:" + id);
        if (!raw) return json({ valid: false, error: "No matching certificate was found in the OHR registry." }, 404);
        const certificate = JSON.parse(raw);
        return json({ valid: certificate.status === "valid", certificate });
      }
      const question = String(body.question || "").trim().slice(0, 1200);
      const context = String(body.context || "").slice(0, 5000);
      if (!question) return json({ error: "Please enter a question." }, 400);
      if (!env.AI || typeof env.AI.run !== "function") {
        return json({ error: "Workers AI binding is missing. Add Workers AI binding with variable name AI, then deploy." }, 503);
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

      const result = await env.AI.run("@cf/qwen/qwen3.8-27b", {
        messages: [
          { role: "system", content: "You are a helpful, accurate and safe website assistant. Answer directly and concisely." },
          { role: "user", content: prompt }
        ],
        max_tokens: 700,
        temperature: 0.45
      });

      const answer = extractText(result);
      if (!answer) {
        console.error("OHR AI returned an unrecognized response shape:", JSON.stringify(result).slice(0, 1800));
        return json({ error: "AI model responded, but its reply format was not recognized. Please check Worker logs." }, 502);
      }
      return json({ answer });
    } catch (error) {
      console.error("OHR Workers AI request failed:", error);
      const detail = String(error?.message || error || "Unknown error").slice(0, 400);
      return json({ error: "Workers AI error: " + detail }, 500);
    }
  }
};
