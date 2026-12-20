import "jsr:@supabase/functions-js/edge-runtime.d.ts";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const MODELS: [string, number][] = [["gemini-3.8-flash", 50000], ["gemini-flash-latest", 40000], ["gemini-3.1-flash-lite", 30000]];
const GW_MODELS = ["google/gemini-3.8-flash", "google/gemini-3-flash", "google/gemini-2.5-flash", "google/gemini-3.1-flash-lite", "google/gemini-2.5-flash-lite"];
const prompt = (text: string, title: string, type: string, ins: string) => `أنت مساعد طالب علم شرعي. هذا نص من نوع «${type || "نص"}» عنوانه «${title || "بدون عنوان"}»:
<<<
${text}
>>>
طلب المستخدم: «${ins}»
نفّذ الطلب على النص بدقة. القواعد:
- لا تغيّر لفظ آية أو حديث منقول. يمكنك إكمال النص الصحيح أو إضافة المصدر إن طُلب، وإن لم تكن متأكدًا فاذكر ذلك في note.
- لا تخترع أحاديث أو آيات أو معلومات.
- إن كان الطلب عن العنوان فقط، غيّر العنوان واترك النص كما هو.
- حافظ على لغة المستخدم وأسلوبه (عامية أو فصحى) إلا إن طلب غير ذلك.
- التنسيق: ممنوع Markdown تمامًا (لا ** ولا # ولا *). افصل الفقرات بسطر جديد حقيقي. العنوان الفرعي يكون في سطر وحده وينتهي بنقطتين ":". كل نقطة في سطر يبدأ بـ "• ".
أرجع JSON فقط:
{"items":[{"title":"عنوان واضح من ٦ إلى ١٢ كلمة يوضح الموضوع","text":"النص بعد التعديل كاملًا","confidence":"high|medium|low","note":"ملاحظة قصيرة أو فارغ"}]}`;
const parse = (s: string) => JSON.parse(s.replace(/^```(json)?/i, "").replace(/```$/, "").trim());
let GW: string | null | undefined = Deno.env.get("AI_GATEWAY_API_KEY") || undefined;
async function gwKey() {
  if (GW || GW === null) return GW;
  try {
    const sk = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/rest/v1/app_secrets?name=eq.AI_GATEWAY_API_KEY&select=value`, { headers: { apikey: sk, Authorization: `Bearer ${sk}` } });
    const j = await r.json();
    GW = (Array.isArray(j) && j[0]?.value) || null;
  } catch { GW = null; }
  return GW;
}
let gwOk = 0;
async function run(p: string) {
  if (await gwKey()) {
    for (let i = gwOk; i < GW_MODELS.length; i++) {
      try {
        const r = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", { method: "POST", signal: AbortSignal.timeout(55000), headers: { "Content-Type": "application/json", Authorization: `Bearer ${GW}` }, body: JSON.stringify({ model: GW_MODELS[i], messages: [{ role: "user", content: p }], temperature: 0.3, response_format: { type: "json_object" } }) });
        const j = await r.json().catch(() => ({}));
        if (r.ok) { try { gwOk = i; return parse(j?.choices?.[0]?.message?.content || ""); } catch { break; } }
        const msg = j?.error?.message || `HTTP ${r.status}`;
        console.error(`gateway ${GW_MODELS[i]} -> ${r.status} ${msg.slice(0, 90)}`);
        if (r.status === 403 && /free tier/i.test(msg)) { gwOk = i + 1; continue; }
      } catch (e) { console.error(`gateway timeout ${String(e).slice(0, 60)}`); }
      break;
    }
  }
  const key = Deno.env.get("GEMINI_API_KEY") || "";
  let st = 0;
  for (const [model, ms] of MODELS) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: "POST", signal: AbortSignal.timeout(ms), headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: JSON.stringify({ contents: [{ parts: [{ text: p }] }], generationConfig: { temperature: 0.3, responseMimeType: "application/json" } }) });
      const j = await r.json().catch(() => ({}));
      st = r.status;
      if (r.ok) { try { return parse((j?.candidates?.[0]?.content?.parts || []).map((x: { text?: string }) => x.text || "").join("")); } catch { continue; } }
      console.error(`${model} -> ${r.status}`);
    } catch { st = 504; }
  }
  return { error: st === 429 ? "rate" : "model" };
}
const SBU = Deno.env.get("SUPABASE_URL") || "", SRK = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "", AI_LIMIT = 30;
async function gate(req: Request): Promise<Response | null> {
  const r = await fetch(SBU + "/auth/v1/user", { headers: { authorization: req.headers.get("authorization") || "", apikey: SRK } });
  if (!r.ok) return json({ error: "login" }, 401);
  const u = await r.json().catch(() => ({}));
  if (!u || !u.id) return json({ error: "login" }, 401);
  const h = await fetch(SBU + "/rest/v1/rpc/ai_hit", { method: "POST", headers: { apikey: SRK, authorization: "Bearer " + SRK, "content-type": "application/json" }, body: JSON.stringify({ uid: u.id, lim: AI_LIMIT }) });
  if (h.ok && (await h.json().catch(() => true)) === false) return json({ error: "limit" }, 429);
  return null;
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  { const g = await gate(req); if (g) return g; }
  try {
    const b = await req.json();
    const text = String(b.text || "").slice(0, 12000).trim(), ins = String(b.ins || "").slice(0, 500).trim();
    if (!text || !ins) return json({ error: "no_input" }, 400);
    const out = await run(prompt(text, String(b.title || "").slice(0, 200), String(b.type || "").slice(0, 20), ins));
    if (out?.error) return json(out, out.error === "rate" ? 429 : 502);
    return json({ items: (out?.items || []).slice(0, 1) });
  } catch (e) { return json({ error: "server", detail: String(e) }, 500); }
});

