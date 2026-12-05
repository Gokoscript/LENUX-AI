export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (url.pathname !== "/api/chat" || request.method !== "POST")
      return new Response("Not found", { status: 404 });

    if (!env.OPENAI_API_KEY)
      return new Response("Configure o segredo OPENAI_API_KEY no Worker.", { status: 503, headers: cors });

    try {
      const body = await request.json();
      if (!Array.isArray(body.messages) || body.messages.length === 0)
        return new Response("Envie ao menos uma mensagem.", { status: 400, headers: cors });

      const messages = body.messages.slice(-40).map(m => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || "").slice(0, 12000)
      }));

      const upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-6.2-astra",
          instructions: String(body.instructions || "Você é a Lenux, uma assistente útil e profissional.").slice(0, 5000),
          input: messages,
          stream: true
        })
      });

      if (!upstream.ok) {
        const message = await upstream.text();
        return new Response(message, { status: upstream.status, headers: { ...cors, "Content-Type": "text/plain; charset=utf-8" } });
      }
      return new Response(upstream.body, {
        headers: { ...cors, "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache", "X-Accel-Buffering": "no" }
      });
    } catch (err) {
      return new Response("Erro interno: " + err.message, { status: 500, headers: cors });
    }
  }
};