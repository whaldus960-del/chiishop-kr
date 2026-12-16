/**
 * 홍연당(紅緣堂) · saju-ai-reading — 유료 본편 실시간 풀이 프록시 v7.0
 * ────────────────────────────────────────────────────────────────────────────
 * POST /functions/v1/saju-ai-reading
 *   body(saju/ai.js가 보냄):
 *     {
 *       v, product, productName, tone: 'yeonji'|'wolha'|'seobang',
 *       name, question, situ,
 *       chart: { pillars[], ilju{}, sipseong{}, ohaeng{}, singang{}, gyeok,
 *                yongsin, gisin, huisin, structures[], inner{}, daewoon{}, seun[], months[] },
 *       compat: { score, pull, clash, hap[], chung[], other[] } | null,
 *       chapters: [{ no, title, sub }]      ← AI가 써야 할 장 목록
 *     }
 *   response:
 *     200 { ok:true, chapters:[{no, body:'<p>…</p>'}], meta:{provider, model, ms} }
 *     400 { ok:false, code:'BAD_REQUEST' }
 *     429 { ok:false, code:'RATE_LIMITED' }
 *     503 { ok:false, code:'NO_KEY' }        ← 키 미설정. 클라이언트는 로컬 엔진으로 폴백
 *     502 { ok:false, code:'UPSTREAM', message }
 *
 * Secrets (supabase secrets set …)
 *   OPENAI_API_KEY   OpenAI 사용 시
 *   GEMINI_API_KEY   Google Gemini 사용 시 (OPENAI_API_KEY가 없을 때)
 *   AI_PROVIDER      openai | gemini  (기본: 키가 있는 쪽 자동)
 *   AI_MODEL         기본 gpt-4o-mini / gemini-2.0-flash
 *   SAJU_ALLOW_ORIGIN  기본 https://pokokuji.kr,https://www.pokokuji.kr
 *   SAJU_RATE_LIMIT   IP당 10분 허용 횟수 (기본 6)
 *
 * 배포: 이 폴더에서  supabase functions deploy saju-ai-reading --no-verify-jwt
 */

const ALLOW = (Deno.env.get("SAJU_ALLOW_ORIGIN") ?? "https://pokokuji.kr,https://www.pokokuji.kr")
  .split(",").map((s) => s.trim()).filter(Boolean);

const OPENAI_KEY = (Deno.env.get("OPENAI_API_KEY") ?? "").trim();
const GEMINI_KEY = (Deno.env.get("GEMINI_API_KEY") ?? "").trim();
const ENV_PROVIDER = (Deno.env.get("AI_PROVIDER") ?? "").trim().toLowerCase();
const PROVIDER = ENV_PROVIDER || (OPENAI_KEY ? "openai" : GEMINI_KEY ? "gemini" : "");
const MODEL = (Deno.env.get("AI_MODEL") ?? "").trim() ||
  (PROVIDER === "gemini" ? "gemini-2.0-flash" : "gpt-4o-mini");
const RATE_LIMIT = Math.max(1, Number(Deno.env.get("SAJU_RATE_LIMIT") ?? 6));
const RATE_WINDOW_MS = 10 * 60 * 1000;

function cors(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") ?? "";
  const ok = ALLOW.length === 0 || ALLOW.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? (origin || "*") : ALLOW[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}
function json(body: unknown, status = 200, req?: Request): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...(req ? cors(req) : {}) },
  });
}

/* ---------- 아주 단순한 IP 레이트리밋 (인스턴스 메모리) ---------- */
const hits = new Map<string, number[]>();
function rateOk(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (arr.length >= RATE_LIMIT) { hits.set(ip, arr); return false; }
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return true;
}

/* ---------- 캐릭터 말투 규칙 ---------- */
const TONE_RULES: Record<string, string> = {
  yeonji:
    "연지 보살. 시크한 반말 단정. 문장 끝은 '~야 / ~지 / ~네 / ~거든 / ~마'. 호칭은 '너'. 위로하지 않고 팔자에 적힌 것만 말한다. 짧게 끊는다.",
  wolha:
    "월하 노인. 구수하고 능글맞은 반말. 문장 끝은 '~일세 / ~하네 / ~구먼 / ~말게'. 호칭은 '자네'. 늙은 신선이 실을 푸는 말투.",
  seobang:
    "서방. 스물아홉 남자의 다정한 해요체. 문장 끝은 '~해요 / ~거든요 / ~더라고요 / ~마세요'. 호칭은 '당신' 또는 '네'. 위로 없이 직설로, 다정하게.",
};

const SYSTEM = (tone: string) => `너는 '홍연당(紅緣堂)'의 사주 풀이가다. 실제 상담가처럼 쓴다.

[말투 — 반드시 지킨다]
${TONE_RULES[tone] ?? TONE_RULES.yeonji}

[금지 표현 — 하나라도 나오면 실패]
- '~하는 경향이 있습니다', '~할 것으로 보입니다', '~것입니다', '~라고 할 수 있습니다'
- '당신의 사주는', '분석 결과', '데이터상', 'AI', '알고리즘', '긍정적/부정적', '가능성이 높습니다'
- '반드시', '100%', '절대', '운명입니다' 같은 단정
- 이모지, 마크다운(#, *, -), 제목, 번호 목록, 표, 코드블록
- 의료·법률·투자 판단, 상대방 비난, 외모 비하

[형식]
- 각 장은 문단 3~5개. 전체 500~900자.
- 문단은 <p>…</p> 하나로 감싼다. 강조는 <b>…</b>만, 한 장에 두 번까지.
- 다른 장과 같은 문장을 반복하지 않는다. 각 장의 title/sub가 그 장의 주제다.
- 마지막 문단은 오늘 할 수 있는 한 가지 행동으로 끝낸다.

[계산값 사용 규칙]
- 주어진 chart/compat 값(일주, 십성, 오행, 용신·기신, 합·충·원진·형·해, 대운, 세운, 월운)만 근거로 삼는다.
- 주어지지 않은 간지·날짜·사건을 지어내지 않는다. 계산에 없는 것은 말하지 않는다.
- 합·충은 '어느 기둥끼리'인지 밝혀서 말한다. (예: '일지 子와 월지 午가 충')
- 시기(달)를 말할 때는 반드시 chart.months 안의 실제 간지와 점수를 쓴다.
- compat이 null이면 상대의 속마음·두 사람 관계를 단정하지 않는다. 내 쪽만 읽는다.

[출력]
JSON만 출력한다. 설명·인사·코드펜스 금지.
{"chapters":[{"no":5,"body":"<p>…</p><p>…</p>"}]}
요청받은 모든 no를 빠짐없이, 순서대로 담는다.`;

type Body = {
  v?: string; product?: string; productName?: string; tone?: string;
  name?: string; question?: string; situ?: Record<string, unknown>;
  chart?: Record<string, unknown>; compat?: unknown; chapters?: { no: number; title: string; sub: string }[];
};

function userPrompt(b: Body): string {
  const chs = (b.chapters ?? []).filter((c) => c && Number(c.no));
  const lines = chs.map((c) => `- ${c.no}장 「${c.title}」 (${c.sub})`).join("\n");
  return `아래 손님의 사주 계산값과, 써야 할 장 목록이다. ${chs.length}개 장을 모두 써라.

[손님]
이름(닉네임): ${b.name || "손님"}
상품: ${b.productName || b.product}
지금 궁금한 것: ${b.question || "(적지 않음 — 가장 급한 한 가지를 골라 답한다)"}
상황: ${JSON.stringify(b.situ ?? {})}

[계산값]
${JSON.stringify({ chart: b.chart, compat: b.compat }, null, 0)}

[써야 할 장]
${lines}

각 장을 ${TONE_RULES[b.tone ?? "yeonji"]?.split(".")[0] ?? "해당 캐릭터"}의 말투로 쓴다.
JSON만 출력: {"chapters":[{"no":번호,"body":"<p>…</p>"}]}`;
}

async function callOpenAI(system: string, user: string, maxTokens: number) {
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${OPENAI_KEY}` },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.85,
      max_completion_tokens: maxTokens,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`openai ${r.status}: ${text.slice(0, 400)}`);
  const j = JSON.parse(text);
  return j?.choices?.[0]?.message?.content ?? "";
}

async function callGemini(system: string, user: string, maxTokens: number) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_KEY}`;
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: {
        temperature: 0.85,
        maxOutputTokens: maxTokens,
        responseMimeType: "application/json",
      },
    }),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`gemini ${r.status}: ${text.slice(0, 400)}`);
  const j = JSON.parse(text);
  return j?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
}

function pickJson(raw: string): { chapters?: { no: number; body: string }[] } {
  let s = String(raw || "").trim();
  s = s.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a >= 0 && b > a) s = s.slice(a, b + 1);
  try { return JSON.parse(s); } catch { return {}; }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json({ ok: false, code: "METHOD" }, 405, req);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateOk(ip)) return json({ ok: false, code: "RATE_LIMITED", message: "잠시 뒤 다시 시도해 주세요" }, 429, req);

  if (!PROVIDER || (PROVIDER === "openai" ? !OPENAI_KEY : !GEMINI_KEY)) {
    /* 키가 아직 없다 — 클라이언트는 조용히 로컬 정밀 엔진으로 폴백한다 */
    return json({ ok: false, code: "NO_KEY", message: "AI 키가 아직 설정되지 않았습니다" }, 503, req);
  }

  let body: Body;
  try {
    const raw = await req.text();
    if (raw.length > 200_000) return json({ ok: false, code: "TOO_LARGE" }, 413, req);
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: "BAD_REQUEST" }, 400, req);
  }

  const chapters = (body.chapters ?? []).filter((c) => c && Number(c.no)).slice(0, 14);
  if (!chapters.length || !body.chart) return json({ ok: false, code: "BAD_REQUEST" }, 400, req);

  const t0 = Date.now();
  const maxTokens = Math.min(6000, 220 * chapters.length + 400);
  const system = SYSTEM(body.tone ?? "yeonji");
  const user = userPrompt(body);

  try {
    const raw = PROVIDER === "gemini"
      ? await callGemini(system, user, maxTokens)
      : await callOpenAI(system, user, maxTokens);
    const parsed = pickJson(raw);
    const want = new Set(chapters.map((c) => Number(c.no)));
    const out = (parsed.chapters ?? [])
      .map((c) => ({ no: Number(c.no), body: String(c.body ?? "").slice(0, 3000) }))
      .filter((c) => want.has(c.no) && c.body.trim().length > 40);
    if (!out.length) return json({ ok: false, code: "EMPTY", message: "모델이 빈 답을 냈습니다" }, 502, req);
    return json({ ok: true, chapters: out, meta: { provider: PROVIDER, model: MODEL, ms: Date.now() - t0 } }, 200, req);
  } catch (err) {
    return json(
      { ok: false, code: "UPSTREAM", message: String((err as Error)?.message ?? err).slice(0, 300) },
      502,
      req,
    );
  }
});
