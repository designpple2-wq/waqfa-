import "jsr:@supabase/functions-js/edge-runtime.d.ts";

// وقفة/زاد: قراءة نص من صورة، تفريغ صوت، اقتراح خطة تزكية، أو تكميل نصوص سمعها المستخدم
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const MODELS: [string, number][] = [["gemini-flash-latest", 30000], ["gemini-3.1-flash-lite", 30000], ["gemini-flash-lite-latest", 25000], ["gemini-3.5-flash-lite", 25000]];
const TZ_MODELS: [string, number][] = [["gemini-3.8-flash", 35000], ["gemini-3.1-flash-lite", 25000], ["gemini-flash-lite-latest", 20000]];
const CP_MODELS: [string, number][] = [["gemini-3.8-flash", 50000], ["gemini-flash-latest", 40000], ["gemini-3.1-flash-lite", 25000]];
const DOC_MODELS: [string, number][] = [["gemini-3.8-flash", 55000], ["gemini-3.1-flash-lite", 40000], ["gemini-flash-lite-latest", 30000]];
const IT_MODELS: [string, number][] = [["gemini-3.8-flash", 50000], ["gemini-flash-latest", 35000], ["gemini-3.1-flash-lite", 50000]];
const rules = (kind: string) => `
- لا تضف أي شرح أو تعليق أو مقدمة أو تنسيق Markdown.
- إذا كان هناك أكثر من فقرة، افصل بينها بسطر فارغ.
- المحتوى المتوقع: ${kind || "نص"}.
- إذا لم يوجد نص أو كلام واضح، أرجع فقط: لا يوجد نص`;
const contactsPrompt = `هذه صورة من قائمة أعضاء مجموعة واتساب أو من جهات الاتصال.
استخرج كل شخص ظاهر: اسمه كما هو مكتوب، ورقم هاتفه إن ظهر.
اكتب كل شخص في سطر بهذا الشكل فقط: الاسم | الرقم
إذا لم يظهر الرقم اكتب الاسم فقط. وإذا ظهر الرقم بلا اسم اكتب الرقم فقط.
لا تكتب أي شيء آخر، ولا تكتب «أنت» أو نفسك.`;
const imagePrompt = (kind: string) => kind === "contacts" ? contactsPrompt : `انسخ النص العربي الموجود في الصورة كما هو حرفيًا.
- حافظ على التشكيل وعلامات الترقيم والأقواس القرآنية ﴿﴾ وأسماء الرواة كما هي.
- تجاهل أرقام الصفحات والعناوين العلوية والسفلية والهوامش والحواشي وأرقام الحواشي.${rules(kind)}`;
const audioPrompt = (kind: string) => `فرّغ الكلام العربي المسجّل في هذا الملف نصًا كما قيل.
- إذا قرأ المتكلم آية قرآنية أو حديثًا أو دعاءً مأثورًا، اكتبه بالإملاء الصحيح والتشكيل، وضع الآيات بين ﴿﴾.
- اكتب باقي الكلام باللهجة التي قيل بها دون تغيير المعنى، واحذف التردد مثل "امم" و"آه".${rules(kind)}`;
const tazkiyaPrompt = (virtue: string, fault: string) => `أنت مربٍّ خبير في تزكية النفس على منهج أهل السنة، وفاهم في علم النفس السلوكي.
المستخدم مسلم مصري خارج في سبيل الله مع جماعة الدعوة والتبليغ: عايش في المسجد، بيعمل جولات وزيارات وبيانات وحلقات تعليم ومشورة وخدمة للجماعة ونوم وأكل معاهم.
عايز يشتغل على: الخُلق «${virtue || "؟"}» وضدّه العيب «${fault || "؟"}». لو واحد منهم مش مكتوب (؟) حدده انت، باسم قصير من كلمة أو اتنين.
اكتب بالعامية المصرية المهذبة، جمل قصيرة وعملية جدًا من حياة الخروج، من غير وعظ عام ومن غير مبالغة.
ممنوع تمامًا تكتب أي حديث أو آية أو نص منسوب للنبي صلى الله عليه وسلم أو لأي عالم.
أرجع JSON فقط بالشكل ده:
{"virtue":"اسم الخُلق","fault":"اسم العيب اللي قصاده","rules":[{"if":"موقف محدد بيحصل في الخروج","then":"تصرف محدد يعمله"}],"drill":"تمرين صغير يتعمل كل يوم","signs":"العيب بيظهر إزاي في التصرفات","when":"المواقف والأوقات اللي بيطلع فيها","kaff":"يعمل إيه لو وقع فيه"}
- rules: ٣ قواعد بالظبط، كل واحدة أقل من ١٢ كلمة في if و١٢ في then.
- drill: حاجة واحدة صغيرة تتعمل كل يوم في أقل من ١٥ كلمة.
- signs وwhen وkaff: كل واحد أقل من ٢٥ كلمة.`;
const completePrompt = (notes: string, tp = "", ty = "حديث|آية|قصة|فائدة") => `أنت عالم متخصص في القرآن الكريم وعلم الحديث والسيرة.
مستخدم كان يسمع بيانًا (درسًا) وكتب على عجل أجزاء ناقصة مما سمعه: أطراف أحاديث، أجزاء من آيات، رؤوس قصص، أو فوائد. قد يكون فيها أخطاء إملائية أو كلمات ناقصة أو بالعامية.
ملاحظاته (كل سطر أو فقرة غالبًا شيء مستقل):
<<<
${notes}
>>>
المطلوب: لكل شيء مستقل في الملاحظات، حدد ما هو، وأرجع نصه الصحيح الكامل.
- الإكمال إلزامي: لو المستخدم كتب جزءًا من آية فاكتب الآية كاملة من أولها لآخرها، ولو كتب طرف حديث فاكتب الحديث كاملًا، ولو كتب رأس قصة أو إشارة لها فاكتب القصة كاملة. لا تكتفِ أبدًا بتصحيح ما كتبه.
- الآية: اكتب نص الآية من المصحف بالرسم الإملائي والتشكيل الكامل بين ﴿﴾، والمصدر "سورة كذا: رقم الآية". لو الجزء المكتوب من آيتين متتاليتين اكتبهما.
- الحديث: اكتب متن الحديث الأشهر الصحيح بالتشكيل، مع الصحابي في أوله ("عَنْ ... قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ: «...»")، والمصدر مثل "رواه البخاري ومسلم". إن كان الحديث ضعيفًا أو موضوعًا فاذكر ذلك في note.
- القصة (من السيرة أو حياة الصحابة): اكتب القصة باختصار مفيد بالفصحى السهلة، والمصدر إن عرفته (مثل "حياة الصحابة").
- الفائدة: إن كان السطر كلامًا أو معنى من الواعظ وليس نصًا منقولًا، فاكتبه صياغة واضحة مختصرة ونوعه "فائدة".
- التنسيق لتسهيل الحفظ: لا تكتب النص كتلة واحدة متصلة. الآية أو الحديث يُقسَّم إلى أسطر قصيرة عند الجمل والفواصل الطبيعية بدون تغيير أي لفظ، والقصة تُكتب نقاطًا مرتبة كل نقطة في سطر يبدأ بـ "• ". افصل الأسطر بسطر جديد حقيقي.\n- التمييز: ضع ** حول أسماء الأنبياء والصحابة والكلمات المحورية القليلة (من ٢ إلى ٥ في النص كله)، وضع == حول أهم جملة واحدة أو الفائدة الأساسية. ممنوع أي Markdown آخر، وممنوع وضع العلامات داخل نص الآية.
- النوع: اختر type من القائمة دي بالحرف فقط: ${ty}. "حديث" لقول النبي ﷺ أو فعله فقط، وقول الصحابي أو التابعي ليس حديثًا. الدعاء المأثور (عن النبي أو الصحابة) نوعه "دعاء" إن كان في القائمة.
- لا تقسّم أكثر من اللازم: الآيات المتتالية أو المكتوبة معًا كمقطع واحد تبقى عنصرًا واحدًا (نصها كامل ومصدرها "سورة كذا: من رقم إلى رقم")، والحديث الواحد عنصر واحد. لو الملاحظات كلها نص واحد متصل فأرجع عنصرًا واحدًا فقط.
- text فيه النص فقط: ممنوع إضافة شرح أو تعليق أو "هذا الحديث يدل على..." داخل text، وأي ملاحظة ضعها في note.
قواعد الأمانة (مهمة جدًا):
- لا تخترع نصًا أبدًا. إن لم تكن متأكدًا تمامًا من النص الحرفي، اجعل confidence = "low" وضع أقرب نص تعرفه واكتب في note سبب الشك.
- confidence: "high" فقط لو أنت متأكد من النص حرفيًا ومن مصدره. "medium" لو متأكد من المعنى وغالب اللفظ. "low" غير ذلك.
- إن لم تستطع التعرّف على السطر إطلاقًا فاجعل type = "فائدة" وانقل كلام المستخدم مصححًا إملائيًا، وconfidence = "low".
أرجع JSON فقط بالشكل ده:
{"items":[{"from":"الجزء الذي كتبه المستخدم","type":"${ty}","title":"عنوان واضح من ٦ إلى ١٢ كلمة يوضح موضوع النص وفكرته عشان يفتكره بيه في المراجعة، من غير ما ينقل نص الحديث أو الآية، وبدون ** أو ==","text":"النص الكامل الصحيح","source":"المصدر","confidence":"high|medium|low","note":"ملاحظة قصيرة أو فارغ","tags":["${tp ? "تصنيف أو اتنين من القائمة دي بالحرف بس: " + tp : "موضوع أو اتنين"}"]}]}`;


const docPrompt = (notes: string, tidy: boolean, ins = "") => `أنت مساعد طالب علم شرعي. المستخدم كتب بنفسه ملاحظات بيان (درس) أو مذاكرة بسرعة وبشكل غير مرتب.
الملاحظات:
<<<
${notes}
>>>
` + (ins ? `طلب خاص من المستخدم، نفّذه مع الالتزام بباقي القواعد: «${ins}»
` : "") + (tidy ? `المطلوب: رتّب الكلام وصحّحه ونسّقه **من غير تلخيص ومن غير حذف أي معنى أو نقطة**:
- صحّح الأخطاء الإملائية والكلمات الناقصة أو المكسورة.
- احتفظ بكلام المستخدم وأسلوبه ولغته (عامية أو فصحى)، وأعد صياغة الجملة بأقل تعديل فقط لو كانت غير مفهومة.
- اجمع الكلام في أقسام مرتبة منطقيًا، لكل قسم عنوان واضح وتحته سطور. احذف فقط التكرار الحرفي.
- لو في سطر طرف آية أو حديث، **استبدل** الطرف ده بنصه الصحيح الكامل (ما تكتبش طرف المستخدم وبعده النص تاني): الآية بين ﴿﴾ وبعدها (سورة كذا: رقم)، والحديث بين «» وبعده (رواه ...). لو مش متأكد اترك كلام المستخدم كما هو.
- القوائم اكتب كل عنصر في سطر يبدأ بـ "• ".
- لا تستخدم علامة \` أبدًا.
- لا تضف معلومات أو شرح من عندك غير تكميل نصوص الآيات والأحاديث.
- التمييز: ضع ** حول أسماء الأنبياء والصحابة والكلمات المحورية القليلة، وضع == حول أهم جملة في كل قسم. ممنوع أي Markdown آخر.
أرجع JSON فقط:
{"doc":{"title":"عنوان البيان","sections":[{"heading":"عنوان القسم","lines":["سطر"]}]}}` : `المطلوب: ملخص واضح مرتب بالفصحى السهلة: عنوان، ثم أقسام لكل قسم عنوان قصير ونقاط مختصرة. التزم بما كتبه المستخدم ومعانيه فقط ولا تضف معلومات من عندك.
أرجع JSON فقط:
{"summary":{"title":"عنوان البيان","sections":[{"heading":"عنوان القسم","points":["نقطة"]}]}}`);
const itemsPrompt = (notes: string, tp = "", ty = "حديث|آية|قصة") => `أنت عالم متخصص في القرآن الكريم وعلم الحديث والسيرة. هذه ملاحظات كتبها مستخدم أثناء بيان (درس):
<<<
${notes}
>>>
استخرج كل حديث أو آية أو قصة أو دعاء أو أثر ذُكر أو أُشير إليه (ولو بطرفه أو بمعناه)، وأرجع نصه الصحيح الكامل. تجاهل باقي الكلام.
- الإكمال إلزامي: لو المستخدم كتب جزءًا من آية فاكتب الآية كاملة من أولها لآخرها، ولو كتب طرف حديث فاكتب الحديث كاملًا، ولو كتب رأس قصة أو إشارة لها فاكتب القصة كاملة. لا تكتفِ أبدًا بتصحيح ما كتبه.
- امشِ على الملاحظات سطرًا سطرًا ولا تفوّت أي عنصر، حتى لو كان صغيرًا أو مذكورًا داخل قصة. القصة التي فيها آية أو حديث: أخرج القصة عنصرًا، والآية أو الحديث عنصرًا مستقلًا أيضًا.
- لا تقسّم أكثر من اللازم: الآيات المتتالية أو المكتوبة معًا كمقطع واحد تبقى عنصرًا واحدًا (نصها كامل ومصدرها "سورة كذا: من رقم إلى رقم")، والحديث الواحد عنصر واحد. لو الملاحظات كلها نص واحد متصل فأرجع عنصرًا واحدًا فقط.
- النوع: اختر type من القائمة دي بالحرف فقط: ${ty}. "حديث" لقول النبي ﷺ أو فعله فقط، وقول الصحابي أو التابعي ليس حديثًا. الدعاء المأثور (عن النبي أو الصحابة) نوعه "دعاء" إن كان في القائمة.
- الآية بالتشكيل بين ﴿﴾ والمصدر "سورة كذا: رقم".
- الحديث بمتنه الصحيح بالتشكيل مع الصحابي والمصدر، وإن كان ضعيفًا فاذكر ذلك في note.
- القصة باختصار مفيد ومصدرها إن عُرف.
- التنسيق لتسهيل الحفظ: لا تكتب النص كتلة واحدة متصلة. الآية أو الحديث يُقسَّم إلى أسطر قصيرة عند الجمل والفواصل الطبيعية بدون تغيير أي لفظ، والقصة تُكتب نقاطًا مرتبة كل نقطة في سطر يبدأ بـ "• ". افصل الأسطر بسطر جديد حقيقي.\n- التمييز: ضع ** حول أسماء الأنبياء والصحابة والكلمات المحورية القليلة (من ٢ إلى ٥ في النص كله)، وضع == حول أهم جملة واحدة أو الفائدة الأساسية. ممنوع أي Markdown آخر، وممنوع وضع العلامات داخل نص الآية.
- text فيه النص فقط: ممنوع إضافة شرح أو تعليق أو "هذا الحديث يدل على..." داخل text، وأي ملاحظة ضعها في note.
- لا تخترع نصًا أبدًا. confidence: "high" فقط إن كنت متأكدًا من النص حرفيًا ومصدره، "medium" إن تأكدت من المعنى وغالب اللفظ، وإلا "low" مع ذكر السبب في note.
أرجع JSON فقط:
{"items":[{"from":"ما كتبه المستخدم","type":"${ty}","title":"عنوان واضح من ٦ إلى ١٢ كلمة يوضح موضوع النص وفكرته عشان يفتكره بيه في المراجعة، من غير ما ينقل نص الحديث أو الآية، وبدون ** أو ==","text":"النص الكامل","source":"المصدر","confidence":"high|medium|low","note":"","tags":["${tp ? "تصنيف أو اتنين من القائمة دي بالحرف بس: " + tp : "موضوع"}"]}]}`;

async function ask(key: string, model: string, ms: number, parts: unknown[], asJson = false, temp?: number) {
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      signal: AbortSignal.timeout(ms),
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts }], generationConfig: { temperature: temp ?? (asJson ? 0.4 : 0), ...(asJson ? { responseMimeType: "application/json" } : {}) } }),
    });
    const j = await r.json().catch(() => ({}));
    return { status: r.status, ok: r.ok, j, msg: j?.error?.message || `HTTP ${r.status}` };
  } catch (e) {
    return { status: 504, ok: false, j: {}, msg: `timeout/${String(e).slice(0, 80)}` };
  }
}
const textOf = (j: any) => (j?.candidates?.[0]?.content?.parts || []).map((p: { text?: string }) => p.text || "").join("").trim();
const parse = (s: string) => JSON.parse(s.replace(/^```(json)?/i, "").replace(/```$/, "").trim());

let GW: string | null | undefined = Deno.env.get("AI_GATEWAY_API_KEY") || undefined;
async function gwKey() {
  if (GW || GW === null) return GW;
  try {
    const sk = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/rest/v1/app_secrets?name=eq.AI_GATEWAY_API_KEY&select=value`, { headers: { apikey: sk, Authorization: `Bearer ${sk}` } });
    const j = await r.json();
    GW = (Array.isArray(j) && j[0]?.value) || null;
    if (!GW) console.error(`gateway key not loaded: ${r.status}`);
  } catch (e) { GW = null; console.error(`gateway key error ${String(e).slice(0, 60)}`); }
  return GW;
}
const GW_MODELS = ["google/gemini-2.5-flash", "google/gemini-3.1-flash-lite", "google/gemini-2.5-flash-lite"];
async function askGW(prompt: string, temp: number, ms: number, model: string) {
  try {
    const r = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(ms),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${GW}` },
      body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }], temperature: temp, response_format: { type: "json_object" } }),
    });
    const j = await r.json().catch(() => ({}));
    return { ok: r.ok, status: r.status, text: j?.choices?.[0]?.message?.content || "", msg: j?.error?.message || `HTTP ${r.status}` };
  } catch (e) {
    return { ok: false, status: 504, text: "", msg: `timeout/${String(e).slice(0, 60)}` };
  }
}

async function jsonTask(key: string, models: [string, number][], prompt: string, temp: number, seen: number[]) {
  const t0 = Date.now(), left = () => 140000 - (Date.now() - t0);
  if (await gwKey()) {
    for (let i = 0; i < GW_MODELS.length && left() > 25000; i++) {
      const ms = Math.min(i === 0 ? 100000 : 50000, left() - (i === 0 ? 30000 : 10000));
      const g = await askGW(prompt, temp, ms, GW_MODELS[i]);
      if (g.ok) { try { return { out: parse(g.text), model: GW_MODELS[i] }; } catch { continue; } }
      console.error(`gateway ${GW_MODELS[i]} -> ${g.status} ${g.msg.slice(0, 90)}`);
      if (g.status === 401) break;
    }
  }
  for (const [model, ms0] of models) {
    if (left() < 8000) break;
    const r = await ask(key, model, Math.min(ms0, left() - 5000), [{ text: prompt }], true, temp);
    if (r.ok) { try { return { out: parse(textOf(r.j)), model }; } catch { seen.push(422); continue; } }
    console.error(`${model} -> ${r.status} ${r.msg}`);
    seen.push(r.status);
    if (r.status === 401 || r.status === 403) return { err: json({ error: "key" }, 502) };
  }
  if (seen.length && seen.every((s) => s === 429)) return { err: json({ error: "rate" }, 429) };
  return { err: json({ error: "model" }, 502) };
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
    const body = await req.json();
    const ty = Array.isArray(body.types) && body.types.length ? body.types.map((x: unknown) => String(x).slice(0, 20)).slice(0, 12).join("|") : undefined;
    const tp = Array.isArray(body.topics) ? body.topics.map((x: unknown) => String(x).slice(0, 30)).slice(0, 20).join(" | ") : "";
    const key = Deno.env.get("GEMINI_API_KEY");
    if (!key) return json({ error: "no_key" }, 500);
    const seen: number[] = [];
    if (body.task === "tazkiya") {
      const v = String(body.virtue || "").slice(0, 60), f = String(body.fault || "").slice(0, 60);
      if (!v && !f) return json({ error: "no_input" }, 400);
      const r = await jsonTask(key, TZ_MODELS, tazkiyaPrompt(v, f), 0.4, seen);
      return r.err || json({ plan: r.out, model: r.model });
    }
    if (body.task === "complete") {
      const notes = String(body.notes || "").slice(0, 8000).trim();
      if (!notes) return json({ error: "no_input" }, 400);
      const r = await jsonTask(key, CP_MODELS, completePrompt(notes, tp, ty), 0.1, seen);
      return r.err || json({ items: (r.out?.items || []).slice(0, 60), model: r.model });
    }
    if (body.task === "organize") {
      const notes = String(body.notes || "").slice(0, 12000).trim();
      if (!notes) return json({ error: "no_input" }, 400);
      const tidy = body.mode !== "sum", s1: number[] = [], s2: number[] = [];
      if (body.part === "items") {
        const it = await jsonTask(key, IT_MODELS, itemsPrompt(notes, tp, ty), 0.1, s2);
        return it.err || json({ items: (it.out?.items || []).slice(0, 60) });
      }
      const [d, it] = await Promise.all([jsonTask(key, DOC_MODELS, docPrompt(notes, tidy, String(body.ins || "").slice(0, 400).trim()), 0.2, s1), jsonTask(key, IT_MODELS, itemsPrompt(notes, tp, ty), 0.1, s2)]);
      if (d.err && it.err) return [...s1, ...s2].every((x) => x === 429) ? json({ error: "rate" }, 429) : json({ error: "model" }, 502);
      return json({ doc: tidy && !d.err ? d.out?.doc || null : null, summary: !tidy && !d.err ? d.out?.summary || null : null, items: it.err ? [] : (it.out?.items || []).slice(0, 60), docFailed: !!d.err, itemsFailed: !!it.err });
    }
    const { image, audio, mime, kind } = body;
    const data = image || audio;
    if (!data || typeof data !== "string") return json({ error: "no_input" }, 400);
    if (data.length > 9_000_000) return json({ error: "too_big" }, 413);
    const prompt = image ? imagePrompt(kind) : audioPrompt(kind);
    const mimes = image ? [mime || "image/jpeg"] : [mime || "audio/wav", ...(mime === "audio/mp4" ? ["audio/aac", "audio/m4a"] : [])];
    for (const [model, ms] of MODELS) {
      for (const m of mimes) {
        const r = await ask(key, model, ms, [{ text: prompt }, { inline_data: { mime_type: m, data } }]);
        if (r.ok) { const text = textOf(r.j); if (text) return json({ text, model }); }
        console.error(`${model} ${m} -> ${r.status} ${r.msg}`);
        seen.push(r.status);
        if (r.status === 401 || r.status === 403 || (r.status === 400 && /api key/i.test(r.msg))) return json({ error: "key", detail: r.msg }, 502);
        if (r.status !== 400) break;
      }
    }
    if (seen.length && seen.every((s) => s === 429)) return json({ error: "rate" }, 429);
    return json({ error: "model" }, 502);
  } catch (e) {
    return json({ error: "server", detail: String(e) }, 500);
  }
});
