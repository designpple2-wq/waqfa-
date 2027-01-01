import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import "./tk.js"; // نسخة من tk.js في جذر المشروع، تُرفع مع الدالة
// إضافة مهمة من خارج التطبيق (اختصار Siri): POST ?k=المفتاح والنص في {t}. يرد بجملة قصيرة تُنطق
const URL0 = Deno.env.get("SUPABASE_URL")!, SK = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const H = { apikey: SK, Authorization: `Bearer ${SK}`, "Content-Type": "application/json" };
const say = (t: string, status = 200) => new Response(t, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });
const rest = async (p: string, o: RequestInit = {}) => { const r = await fetch(`${URL0}/rest/v1/${p}`, { ...o, headers: H }); const t = await r.text(); if (!r.ok) throw new Error(t.slice(0, 200)); return t ? JSON.parse(t) : null; };
Deno.serve(async (req) => {
  if (req.method !== "POST") return say("POST", 405);
  try {
    const k = new URL(req.url).searchParams.get("k") || "";
    if (!/^[A-Za-z0-9_-]{20,64}$/.test(k)) return say("الرابط غير صحيح", 401);
    const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(k)))].map((b) => b.toString(16).padStart(2, "0")).join("");
    const u = (await rest(`task_keys?hash=eq.${hash}&select=user_id`))[0];
    if (!u) return say("الرابط غير صحيح", 401);
    const raw = (await req.text()).slice(0, 2000);
    let t = raw; try { const j = JSON.parse(raw); t = typeof j === "string" ? j : String(j.t ?? j.text ?? ""); } catch { /* نص عادي */ }
    if (!t.trim()) return say("لم أسمع المهمة");
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const now = new Date(Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute)), G = globalThis as any;
    const [d, s] = await Promise.all([rest(`user_data?user_id=eq.${u.user_id}&select=ds:data->settings->>dayStart`), rest(`push_subs?user_id=eq.${u.user_id}&app=eq.waqfa&select=pt:info->waqfa->pt&order=updated_at.desc&limit=1`)]);
    const m = /^(\d\d):(\d\d)$/.exec(d[0]?.ds || ""), d0 = m ? +m[1] * 60 + +m[2] : 0, r = G.tkParse(t, now, d0, s[0]?.pt || {});
    if (!await rest("rpc/add_task", { method: "POST", body: JSON.stringify({ p_uid: u.user_id, p_text: r.t, p_at: r.at || null }) })) return say("لم تُضف المهمة", 500);
    await rest(`task_keys?user_id=eq.${u.user_id}`, { method: "PATCH", body: JSON.stringify({ used_at: new Date().toISOString() }) });
    return say(`أُضيفت: ${r.t}${r.at ? "، " + G.tkLabel(r.at, now, d0) : ""}`);
  } catch (e) { console.error(String(e)); return say("حدث خطأ، حاول مرة أخرى", 500); }
});
