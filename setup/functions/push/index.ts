import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import webpush from "npm:web-push@3.6.7";
import "./tk.js"; // نسخة من tk.js في جذر المشروع، تُرفع مع الدالة

// زاد/وقفة: إشعارات مجدولة (مراجعة الحفظ، تثبيت من المجموعة، وقفة آخر اليوم) + إشعار تجربة
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const URL0 = Deno.env.get("SUPABASE_URL")!, SK = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const H = { apikey: SK, Authorization: `Bearer ${SK}`, "Content-Type": "application/json" };
const rest = async (p: string, o: RequestInit = {}) => { const r = await fetch(`${URL0}/rest/v1/${p}`, { ...o, headers: { ...H, ...(o.headers || {}) } }); const t = await r.text(); return t ? JSON.parse(t) : null; };
let S: Record<string, string> | null = null;
async function secrets() { if (S) return S; const L = await rest("app_secrets?name=in.(VAPID_PRIVATE,VAPID_PUBLIC,CRON_KEY)&select=name,value"); S = Object.fromEntries((L || []).map((x: any) => [x.name, x.value])); webpush.setVapidDetails("mailto:noreply@waqfa.app", S!.VAPID_PUBLIC, S!.VAPID_PRIVATE); return S!; }
const cairo = () => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value])); return { day: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute }; };
const toMin = (s: string) => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ""); return m ? +m[1] * 60 + +m[2] : -1; };
const ar = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

async function send(sub: any, msg: { title: string; body: string; tag: string; url: string }, ttl = 6 * 3600, urgency: "normal" | "high" = "normal") {
  try { await webpush.sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, JSON.stringify(msg), { TTL: ttl, urgency }); return true; }
  catch (e: any) {
    const c = e?.statusCode; console.error(`push ${c} ${String(e?.body || e).slice(0, 120)}`);
    if (c === 404 || c === 410) await rest(`push_subs?endpoint=eq.${encodeURIComponent(sub.endpoint)}`, { method: "DELETE" });
    return false;
  }
}

const rpc = (fn: string, a: unknown) => rest(`rpc/${fn}`, { method: "POST", body: JSON.stringify(a) });
// رنين الهاتف عبر Crit Alarm. النص عام ولا يذكر المهمة
async function ring(uid: string) {
  const c = (await rest(`ring_cfg?user_id=eq.${uid}&select=topic,token`) || [])[0];
  if (!c) return false;
  try { const r = await fetch(`https://api.critalarm.app/${encodeURIComponent(c.topic)}`, { method: "POST", headers: { Authorization: `Bearer ${c.token}`, Priority: "5" }, body: "لديك مهمة تنتظرك في وقفة" }); if (!r.ok) console.error("ring " + r.status); return r.ok; }
  catch (e) { console.error("ring " + String(e).slice(0, 100)); return false; }
}
const local = () => { const { day, min } = cairo(); return new Date(Date.parse(`${day}T00:00:00Z`) + min * 6e4); };
// المهام: في موعدها، ثم بعد 10 دقائق، ثم رنين (إن طُلب)، ثم كل ساعة حتى تُنجز (وكل 3 ساعات بعد أول يوم). وما بلا موعد: واحدة مختلفة مرتين في اليوم
async function runTasks() {
  const subs = await rest("push_subs?app=eq.waqfa&select=*") || [], now = local(), iso = now.toISOString().slice(0, 16), { day, min } = cairo(), T = globalThis as any;
  const byU = new Map<string, any[]>(), rung = new Set<string>();
  let n = 0;
  for (const s of subs) {
    if (!byU.has(s.user_id)) byU.set(s.user_id, await rpc("open_tasks", { p_uid: s.user_id }) || []);
    const L = byU.get(s.user_id)!, old = (s.tk || {}).t || {}, st: Record<string, any> = {}, first: any[] = [], again: any[] = [];
    let bell = false;
    for (const x of L) {
      if (!x.at) continue;
      const o = old[x.id] && old[x.id].at === x.at ? { ...old[x.id] } : { at: x.at, n: 0, last: 0, r: 0 };
      st[x.id] = o;
      if (x.at > iso) continue;
      const late = (now.getTime() - Date.parse(x.at + ":00Z")) / 6e4, gap = (Date.now() - o.last) / 6e4;
      if (o.n && min >= 60 && min < 480 && late > 60) continue;
      if (o.n && gap < (o.n === 1 ? 9 : o.n === 2 ? 9 : x.rg && o.r < 3 ? 29 : late > 1440 ? 178 : 58)) continue;
      (o.n ? again : first).push(x);
      if (x.rg && o.n >= 2 && o.r < 3) { bell = true; o.r++; }
      o.n++; o.last = Date.now();
    }
    for (const x of first) if (await send(s, { title: x.t, body: T.tkLabel(x.at, now), tag: "t_" + x.id, url: "" }, 3 * 3600, "high")) n++;
    if (again.length) {
      const body = again.length === 1 ? `${again[0].t} · ${T.tkLabel(again[0].at, now)}` : again.slice(0, 4).map((x) => x.t).join("، ") + (again.length > 4 ? ` و${ar(again.length - 4)} أخرى` : "");
      if (await send(s, { title: again.length === 1 ? "لم تُنجز بعد" : again.length === 2 ? "مهمتان لم تُنجزا بعد" : `${ar(again.length)} ${again.length < 11 ? "مهام" : "مهمة"} لم تُنجز بعد`, body, tag: "late", url: "" }, 3600, "high")) n++;
    }
    if (bell && !rung.has(s.user_id)) { rung.add(s.user_id); await ring(s.user_id); }
    let dg = (s.tk || {}).d || "";
    const tn = toMin((s.prefs || {}).tn === undefined ? "13:00" : s.prefs.tn), free = L.filter((x) => !x.at);
    if (tn >= 0 && free.length) for (const [i, at] of [tn, tn + 360].entries()) {
      const key = `${day}-${i}`;
      if (at >= 1440 || min < at || min >= at + 120 || dg === key) continue;
      dg = key;
      const x = free[(Math.floor(Date.parse(day) / 864e5) * 2 + i) % free.length];
      if (await send(s, { title: x.t, body: free.length > 1 ? `ومعها ${ar(free.length - 1)} أخرى بلا موعد. اختر واحدة وأنجزها الآن` : "أنجزها الآن أو حدّد لها موعدًا", tag: "free", url: "" })) n++;
    }
    const tk = { t: st, d: dg };
    if (JSON.stringify(tk) !== JSON.stringify(s.tk || {})) await rest(`push_subs?endpoint=eq.${encodeURIComponent(s.endpoint)}`, { method: "PATCH", body: JSON.stringify({ tk }) });
  }
  return { tasks: n, subs: subs.length, at: iso };
}

async function runCron() {
  const { day, min } = cairo();
  const subs = await rest("push_subs?select=*") || [];
  let n = 0;
  const pinsFor = new Map<string, any[]>();
  for (const s of subs) {
    const p = s.prefs || {}, info = s.info || {}, sent = { ...(s.sent || {}) };
    let changed = false;
    // تذكيرات الأعمال: من وقت كل عمل، مرة أو كل ساعة/ساعتين حتى يُسجَّل (حتى منتصف الليل)
    if (s.app === "waqfa") {
      const w = info.waqfa || {}, R = w.rem || {}, ids: string[] = (w.remDays || {})[day] || [];
      const dn = new Set(w.day === day ? (w.dn || []) : []), rs = typeof sent.r === "object" && sent.r ? { ...sent.r } : {}, names: string[] = [];
      for (const id of ids) {
        const r = R[id]; if (!r || dn.has(id) || min < r.at) continue;
        const l = rs[id] || {}, first = l.d !== day;
        if (!first && (!r.rep || Date.now() - (l.at || 0) < r.rep * 3600e3 - 5 * 60e3)) continue;
        rs[id] = { d: day, at: Date.now() }; names.push(r.n);
      }
      if (names.length) {
        sent.r = rs; changed = true;
        const body = names.length === 1 ? `لم تُسجِّل «${names[0]}» بعد` : `لم تُسجِّل بعد: ${names.join("، ")}`;
        if (await send(s, { title: "تذكير", body, tag: "rem", url: "" })) n++;
      }
    }
    // الأحباب: من وقتها، كل ساعتين حتى 9:59 مساءً أو حتى تتم زيارات اليوم واتصالاته
    const pl0 = toMin(p.pl === undefined ? "16:00" : p.pl), pp = (info.waqfa || {}).ppl;
    if (s.app === "waqfa" && pp && pl0 >= 0 && min >= pl0 && min < 22 * 60) {
      const l = sent.pl && sent.pl.d === day ? sent.pl : null, nm = (a: string[]) => a.slice(0, 3).join("، ") + (a.length > 3 ? ` و${ar(a.length - 3)}` : "");
      const P = [pp.v?.length && ["زيارة اليوم: ", nm(pp.v)], pp.c?.length && ["اتصالات اليوم: ", nm(pp.c)], pp.th && ["تحصيل اللقاء: ", "باقي " + ar(pp.th)]].filter(Boolean) as string[][];
      if (P.length && (!l || Date.now() - l.at >= 115 * 60e3)) {
        sent.pl = { d: day, at: Date.now() }; changed = true;
        if (await send(s, { title: P[0].join(""), body: P.slice(1).map((x) => x.join("")).join(" · ") || "اضغط لتسجيلها", tag: "ppl", url: "" }, 2 * 3600)) n++;
      }
    }
    // الصيام: قبلها بيوم، وليلتها، وقبل الفجر للسحور (الأيام ومواعيد الفجر محسوبة مسبقًا في التطبيق)
    if (s.app === "waqfa" && (info.waqfa || {}).fast) {
      const F = info.waqfa.fast, tom = new Date(Date.parse(day + "T12:00:00Z") + 864e5).toISOString().slice(0, 10);
      const fd = toMin(p.fd === undefined ? "16:00" : p.fd), fn = toMin(p.fn === undefined ? "22:30" : p.fn), fs = p.fs === undefined ? 45 : +p.fs || 0;
      const clk = (m: number) => ar((Math.floor(m / 60) + 11) % 12 + 1) + ":" + ar(m % 60).padStart(2, "٠");
      if (fd >= 0 && F[tom] && min >= fd && min < fd + 180 && sent.fd !== tom) {
        sent.fd = tom; changed = true;
        if (await send(s, { title: "غدًا " + F[tom].n, body: `الفجر ${clk(F[tom].f)}`, tag: "fast", url: "" })) n++;
      }
      // «قبل النوم» قد يكون بعد منتصف الليل، فيكون الصيام في نفس اليوم
      const nd = fn >= 0 && fn < 240 ? day : tom;
      if (fn >= 0 && F[nd] && min >= fn && min < fn + 90 && (nd === tom || min < F[nd].f) && sent.fn !== nd) {
        sent.fn = nd; changed = true;
        if (await send(s, { title: "انوِ الصيام قبل النوم", body: `${F[nd].n} · الفجر ${clk(F[nd].f)}`, tag: "fast", url: "" })) n++;
      }
      const f = F[day];
      if (fs && f && min >= f.f - fs - 9 && min < f.f && sent.fs !== day) {
        sent.fs = day; changed = true;
        if (await send(s, { title: "وقت السحور", body: `باقي ${ar(f.f - min)} دقيقة على الفجر · ${f.n}`, tag: "fast", url: "" }, Math.max(60, (f.f - min) * 60), "high")) n++;
      }
    }
    // زاد: تذكير واحد للمذاكرة (زاد اليوم) والمراجعة، يتكرر من البداية إلى النهاية (قد تكون بعد منتصف الليل)، ويذكر الباقي منهما فقط
    const z0 = toMin(p.zt === undefined ? "09:00" : p.zt), z1 = toMin(p.zte || "02:00");
    if (s.app === "zad" && z0 >= 0) {
      const over = z1 <= z0, late = over && min <= z1, z = info.zad || {};
      const zday = late ? new Date(Date.parse(day + "T12:00:00Z") - 864e5).toISOString().slice(0, 10) : day;
      const fresh = z.day === zday || (late && z.day === day), l = typeof sent.zt === "object" && sent.zt ? sent.zt : {};
      const gap = l.d === zday ? Date.now() - (l.at || 0) : Infinity;
      if ((late || (min >= z0 && (over || min <= z1))) && gap >= (+p.ztr || 2) * 3600e3 - 5 * 60e3) {
        // null = لم يصل العدد من التطبيق، فنعدّه غير منجز
        const st: number | null = fresh ? z.zt ?? null : null, rv: number | null = fresh ? z.left ?? null : (z.dueBy || {})[zday] ?? null;
        const A = st !== 0, B = rv !== 0;
        if (A || B) {
          sent.zt = { d: zday, at: Date.now() }; changed = true;
          const title = "لا تنسَ " + [A && "المذاكرة", B && "المراجعة"].filter(Boolean).join(" و");
const parts = [A && st && `${ar(st)} جديد`, B && rv && `${ar(rv)} مراجعة`].filter(Boolean);
          const body = parts.length ? "باقي " + parts.join(" و") : "ورد اليوم ينتظرك";
          if (await send(s, { title, body, tag: "zt", url: "" }, 2 * 3600)) n++;
        }
      }
    }
    if (s.app === "waqfa" && toMin(p.wq) >= 0) {
      // تذكير وقفة الليلة: من وقتها، ثم كل ساعة حتى تُكمل المحاسبة (حتى الفجر)
      const w = info.waqfa || {}, m0 = toMin(p.wq), fj = (w.pt || {}).fajr ?? 300;
      const late = min < fj, inWin = min >= m0 || late;
      const prev = new Date(Date.parse(day + "T12:00:00Z") - 864e5).toISOString().slice(0, 10);
      const aday = late ? prev : day, last = typeof sent.wq === "object" && sent.wq ? sent.wq : {};
      const done = w.day === aday && w.rv;
      const gap = last.d === aday ? Date.now() - (last.at || 0) : Infinity;
      if (inWin && !done && gap >= 55 * 60e3) {
        const first = last.d !== aday;
        sent.wq = { d: aday, at: Date.now(), n: (last.d === aday ? last.n || 1 : 0) + 1 }; changed = true;
        const body = first ? (w.day === aday && w.rec ? `سجّلت ${ar(w.rec)} من ${ar(w.total)}. حان وقت محاسبة الليلة` : "حان وقت محاسبة الليلة، دقيقتان وتنتهي") : "لم تُكمل وقفة اليوم بعد، افتحها الآن";
        if (await send(s, { title: "وقفة اليوم", body, tag: "wq", url: "" })) n++;
      }
    }
    if (s.app === "waqfa" && p.aft && (info.waqfa || {}).pt) {
      const w = info.waqfa, fresh = w.day === day, NM: Record<string, string> = { fajr: "الفجر", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء" };
      for (const sl of Object.keys(NM)) {
        const at = (w.pt[sl] ?? -1) + +p.aft, key = "a_" + sl;
        if (at < 0 || min < at || min >= at + 60 || sent[key] === day) continue;
        sent[key] = day; changed = true;
        const left: string[] = fresh ? ((w.sl || {})[sl] || []) : [];
        if (fresh && !left.length) continue;
        const body = left.length ? `لم تُسجَّل بعد: ${left.join("، ")}` : `هل صلّيت ${NM[sl]}؟ سجّلها وقيّمها في دقيقة`;
        if (await send(s, { title: `سجّل ${NM[sl]}`, body, tag: "a_" + sl, url: "" })) n++;
        break;
      }
    }
    if (s.app === "zad" && p.pin !== false && min >= 360 && min < 23 * 60) {
      if (!pinsFor.has(s.user_id)) {
        const cm = await rest(`circle_members?user_id=eq.${s.user_id}&select=circle_id`) || [];
        const ids = cm.map((x: any) => x.circle_id);
        pinsFor.set(s.user_id, ids.length ? await rest(`circle_items?circle_id=in.(${ids.join(",")})&author_id=neq.${s.user_id}&deleted=is.false&data->>pin=eq.${day}&select=id,author_email,data`) || [] : []);
      }
      const seen = sent.pins && sent.pins.day === day ? sent.pins.ids : [];
      const fresh = (pinsFor.get(s.user_id) || []).filter((x: any) => !seen.includes(x.id));
      if (fresh.length) {
        sent.pins = { day, ids: [...seen, ...fresh.map((x: any) => x.id)] }; changed = true;
        const who = String(fresh[0].author_email || "").split("@")[0] || "رفيقك";
        const ti = fresh[0].data?.ti || String(fresh[0].data?.t || "").split("\n")[0].slice(0, 50);
        const body = fresh.length === 1 ? `${who} ثبّت «${ti}» متفق عليه اليوم` : `${who} ثبّت ${ar(fresh.length)} متفقًا عليها اليوم`;
        if (await send(s, { title: "📌 متفق عليه اليوم", body, tag: "pin", url: "" })) n++;
      }
    }
    if (changed) await rest(`push_subs?endpoint=eq.${encodeURIComponent(s.endpoint)}`, { method: "PATCH", body: JSON.stringify({ sent }) });
  }
  return { subs: subs.length, sent: n, day, min };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const sc = await secrets();
    if (req.headers.get("x-cron") === sc.CRON_KEY) return json((await req.json().catch(() => ({}))).tasks ? await runTasks() : await runCron());
    const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const u = await fetch(`${URL0}/auth/v1/user`, { headers: { apikey: SK, Authorization: `Bearer ${tok}` } });
    if (!u.ok) return json({ error: "auth" }, 401);
    const uid = (await u.json()).id;
    const body = await req.json().catch(() => ({}));
    if (body.ring) return json({ ok: await ring(uid) });
    if (body.test) {
      const app = body.app === "waqfa" ? "waqfa" : "zad";
      const subs = await rest(`push_subs?user_id=eq.${uid}&app=eq.${app}&select=*`) || [];
      let n = 0;
      for (const s of subs) if (await send(s, { title: app === "zad" ? "زاد" : "وقفة", body: "الإشعارات تعمل ✓", tag: "test", url: "" })) n++;
      return json({ sent: n, subs: subs.length });
    }
    return json({ error: "bad" }, 400);
  } catch (e) { return json({ error: "server", detail: String(e).slice(0, 200) }, 500); }
});
