export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Nur POST ist erlaubt." }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const { mode = "openai", text = "" } = await request.json();

    if (!text.trim()) {
      return json({ matches: [], highlightedText: "", correctedText: "", source: mode === "openai" ? "KI-Korrektur" : "LanguageTool" });
    }

    if (mode === "languagetool") {
      return await handleLanguageTool(text);
    }

    return await handleOpenAI(text);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Unbekannter Fehler." }, 500);
  }
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function applyHighlights(text, matches) {
  if (!matches.length) return escapeHtml(text).replaceAll("\n", "<br/>");
  const sorted = [...matches].sort((a, b) => a.offset - b.offset);
  let html = "";
  let cursor = 0;
  for (const match of sorted) {
    const start = Math.max(0, match.offset);
    const end = Math.min(text.length, match.offset + match.length);
    if (start < cursor) continue;
    html += escapeHtml(text.slice(cursor, start));
    html += `<span style="color:#b91c1c;background:#fee2e2;font-weight:700;padding:0 2px;border-radius:4px;">${escapeHtml(text.slice(start, end))}</span>`;
    cursor = end;
  }
  html += escapeHtml(text.slice(cursor));
  return html.replaceAll("\n", "<br/>");
}

function applySuggestions(text, matches) {
  if (!matches.length) return text;
  const sorted = [...matches].sort((a, b) => a.offset - b.offset);
  let result = "";
  let cursor = 0;
  for (const match of sorted) {
    const start = Math.max(0, match.offset);
    const end = Math.min(text.length, match.offset + match.length);
    if (start < cursor) continue;
    result += text.slice(cursor, start);
    const replacement = match.replacements?.[0]?.value;
    result += replacement ?? text.slice(start, end);
    cursor = end;
  }
  result += text.slice(cursor);
  return result;
}

async function handleLanguageTool(text) {
  const response = await fetch("https://api.languagetool.org/v2/check", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ text, language: "de-DE", enabledOnly: "false" }).toString()
  });

  if (!response.ok) {
    throw new Error(`LanguageTool-Anfrage fehlgeschlagen: ${response.status}`);
  }

  const data = await response.json();
  const matches = Array.isArray(data.matches) ? data.matches : [];
  return json({
    source: "LanguageTool",
    matches,
    highlightedText: applyHighlights(text, matches),
    correctedText: applySuggestions(text, matches)
  });
}

async function handleOpenAI(text) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY fehlt in den Netlify-Umgebungsvariablen.");
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: "Du bist ein präziser Korrektor für deutsche Lernertexte auf B1-B2-Niveau. Antworte ausschließlich als JSON. Format: {\"matches\":[{\"offset\":0,\"length\":0,\"message\":\"...\",\"shortMessage\":\"...\",\"replacements\":[{\"value\":\"...\"}],\"rule\":{\"id\":\"LLM\",\"description\":\"...\"}}],\"correctedText\":\"...\"}. Markiere nur echte Fehler oder sehr unnatürliche Formulierungen. Die Offsets müssen sich exakt auf den Originaltext beziehen. Gib keine Erklärungen außerhalb des JSON aus."
            }
          ]
        },
        {
          role: "user",
          content: [
            { type: "input_text", text }
          ]
        }
      ]
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI-Anfrage fehlgeschlagen: ${response.status} ${errText}`);
  }

  const data = await response.json();
  const textOutput = extractText(data);
  const parsed = extractJson(textOutput);
  const matches = Array.isArray(parsed.matches) ? parsed.matches : [];
  const correctedText = typeof parsed.correctedText === "string" ? parsed.correctedText : applySuggestions(text, matches);

  return json({
    source: "KI-Korrektur",
    matches,
    highlightedText: applyHighlights(text, matches),
    correctedText
  });
}

function extractText(data) {
  if (typeof data.output_text === "string" && data.output_text.trim()) return data.output_text;
  if (Array.isArray(data.output)) {
    const parts = [];
    for (const item of data.output) {
      if (!Array.isArray(item.content)) continue;
      for (const content of item.content) {
        if (content.type === "output_text" && content.text) parts.push(content.text);
      }
    }
    if (parts.length) return parts.join("\n");
  }
  throw new Error("Keine verwertbare Textantwort von OpenAI erhalten.");
}

function extractJson(text) {
  const block = text.match(/```json\s*([\s\S]*?)```/i);
  if (block) return JSON.parse(block[1]);
  const first = text.indexOf("{");
  const last = text.lastIndexOf("}");
  if (first !== -1 && last !== -1 && last > first) return JSON.parse(text.slice(first, last + 1));
  throw new Error("Die KI-Antwort enthielt kein gültiges JSON.");
}
