/* ============================================================================
 * 포코쿠지 (POKO KUJI) · Supabase 백엔드 어댑터 v1
 * ----------------------------------------------------------------------------
 * 이 파일 하나로 데모(index.html)와 실제 Supabase 를 잇습니다.
 *   · config.js 에 SUPABASE_URL / SUPABASE_ANON_KEY 가 비어 있으면  → 데모 모드(어댑터 꺼짐)
 *   · 두 값을 넣으면                                              → 실DB 모드 자동 전환
 *
 * 외부 라이브러리(supabase-js) 없이 fetch 만 사용합니다.
 * (데모 페이지의 "외부 CDN 의존 없음" 원칙 유지 · GitHub Pages 그대로 배포 가능)
 *
 * 쓰는 법
 *   CHII_BACKEND.enabled        실DB 모드인가
 *   await CHII_BACKEND.init()   세션 복원
 *   CHII_BACKEND.signIn / signUp / convertGuest / signInAnonymous / signOut / currentUser
 *   CHII_BACKEND.signInWithKakao()                      카카오 OAuth 로그인 (2026-11-29)
 *   CHII_BACKEND.isGuest() / isMember()
 *   await CHII_BACKEND.updateProfile({nickname, phone})  내 닉네임·연락처 저장
 *   await CHII_BACKEND.setStarter('poko'|'leo'|'pet')   스타팅 DB 저장
 *   await CHII_BACKEND.catalog()          시리즈·박스·등급 (index.html 의 state.series 모양)
 *   await CHII_BACKEND.draw(boxId, n)     (구) 원자적 뽑기 RPC — 2026-11-30 잠금 이후 42501, 프론트 사용 금지
 *   await CHII_BACKEND.paymentQuote(boxId, n, usePoints, coupon)  서버 결제 금액 계산 (v43)
 *   await CHII_BACKEND.preparePayment({payment_id, box_id, count, use_points, coupon_code})  결제창 직전 주문 의도 선저장 (v48)
 *   await CHII_BACKEND.verifyPortoneDraw({payment_id, box_id, count, use_points})  포트원 검증 + 추첨 (v43)
 *   await CHII_BACKEND.shelf()            내 진열장
 *   await CHII_BACKEND.shipments()        내 배송 신청 내역
 *   await CHII_BACKEND.requestShipment(ids, {name, phone, address, memo})
 *   await CHII_BACKEND.refreshBox(boxId)  박스 1개 최신화 (다른 사람 뽑기 반영)
 *   await CHII_BACKEND.refreshBoxes()     전체 박스 잔여 최신화
 *   await CHII_BACKEND.stats()            사장님 집계 (관리자)
 *   await CHII_BACKEND.resetSeries(sid)   재고 리셋 (관리자)
 *   await CHII_BACKEND.leaderboard(boxId) 박스 유저 순위 (뽑기 왕 · 금손, 닉네임은 서버에서 마스킹)
 *   await CHII_BACKEND.recentDraws(boxId) 박스 최근 뽑기 기록 (실시간 피드)
 *
 * 세션 자동 복구 (2026-11-28)
 *   · 인증이 필요한 모든 REST/RPC 호출 직전에 refreshIfNeeded() 를 먼저 부른다.
 *   · 401 / JWT expired / PGRST301 응답이면 토큰을 강제로 만료시키고 새 토큰으로 1회 자동 재시도.
 *   · 리프레시 토큰까지 죽었을 때: 게스트(익명)는 새 익명 세션을 자동 발급(끊김 없음),
 *     정식 회원은 onSessionLost 로 알리고 재로그인을 안내한다.
 *   · 탭/앱 복귀(visibilitychange) 시에도 미리 갱신한다.
 *
 * 카카오 로그인 (2026-11-29)
 *   · signInWithKakao() → Supabase /auth/v1/authorize?provider=kakao&redirect_to=<현재 페이지>
 *   · 카카오 인증을 마치고 #access_token=…&refresh_token=…&expires_in=… 로 돌아오면
 *     init() 이 해시를 읽어 세션을 저장하고(/auth/v1/user 로 유저 동기화 · 게스트 표식 해제 · 해시 제거),
 *     곧바로 로그인 상태로 부팅한다. 실패(#error=access_denied 등)는 oauthError() 로 한 번 알린다.
 *
 * 보안: 여기에 들어가는 것은 anon key 뿐입니다. service_role key 는 절대 넣지 마세요.
 * ==========================================================================*/
(function (global) {
  "use strict";

  var CFG = global.CHII_BACKEND_CONFIG || {};
  var URL_BASE = String(CFG.SUPABASE_URL || "").replace(/\/+$/, "");
  var ANON_KEY = String(CFG.SUPABASE_ANON_KEY || "");
  var STORE_KEY = "chiishop.session.v1";
  /* 게스트 체험 로그인(베타 · 100만P)은 '사용자가 버튼을 눌렀을 때만' POST 로 남는 표식.
     이 표식이 없는 익명 세션은 예전 버전이 남긴 잔재로 보고 부팅 때 자동 정리한다. */
  var EXPLICIT_GUEST_KEY = "pokoExplicitGuest";

  var enabled =
    /^https?:\/\/.+/.test(URL_BASE) &&
    ANON_KEY.length > 20 &&
    ANON_KEY.indexOf("여기에") < 0;

  /* ---------------------------------------------------------------- 상태 */
  var session = null;          // { access_token, refresh_token, expires_at, user }
  var refreshing = null;
  var listeners = [];
  var lostListeners = [];      // 정식 회원 세션이 완전히 만료됐을 때 (재로그인 안내)
  var sessionLost = null;      // 위 상황의 ApiError (한 번만 알린다)
  var guestReseeded = false;   // (구) 자동 재발급 표시 — 이제 자동 발급하지 않는다
  var droppedLegacyGuest = false;  // 부팅 때 표식 없는 옛 익명 세션을 정리했는가

  function ApiError(message, code, status) {
    var e = new Error(message || "요청에 실패했어요");
    e.name = "ApiError";
    e.code = code || null;
    e.status = status || 0;
    return e;
  }

  function readStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !s.access_token) return null;
      return s;
    } catch (e) { return null; }
  }
  function writeStore(s) {
    try {
      if (s) localStorage.setItem(STORE_KEY, JSON.stringify(s));
      else localStorage.removeItem(STORE_KEY);
    } catch (e) {}
  }
  function emit() {
    listeners.forEach(function (fn) {
      try { fn(currentUser()); } catch (e) {}
    });
  }
  function readExplicitGuest() {
    try { return localStorage.getItem(EXPLICIT_GUEST_KEY) === "1"; } catch (e) { return false; }
  }
  function writeExplicitGuest(on) {
    try {
      if (on) localStorage.setItem(EXPLICIT_GUEST_KEY, "1");
      else localStorage.removeItem(EXPLICIT_GUEST_KEY);
    } catch (e) {}
  }
  /* supabase-js 가 남긴 토큰(sb-<ref>-auth-token)까지 지운다 — 다른 경로로 들어온 세션 잔재 차단 */
  function purgeSupabaseKeys() {
    ["localStorage", "sessionStorage"].forEach(function (name) {
      try {
        var st = global[name];
        if (!st) return;
        var dead = [];
        for (var i = 0; i < st.length; i++) {
          var k = st.key(i);
          if (k && (/^sb-/.test(k) || /-auth-token$/.test(k))) dead.push(k);
        }
        dead.forEach(function (k) { st.removeItem(k); });
      } catch (e) {}
    });
  }
  function emitLost(err) {
    if (!lostListeners.length || !err) return;
    lostListeners.forEach(function (fn) {
      try { fn(err); } catch (e) {}
    });
  }

  /* 토큰 만료 응답인가 — 401 · PGRST301 · 'JWT expired' */
  function isExpiredError(err) {
    if (!err) return false;
    var code = String(err.code || "");
    var msg = String(err.message || "");
    if (code === "PGRST301" || code === "PGRST302") return true;
    return err.status === 401 || /jwt\s*(is\s*)?expired|invalid\s*jwt|token\s*is\s*expired/i.test(msg);
  }

  function currentUser() {
    return session && session.user ? session.user : null;
  }

  /* 익명(게스트) 사용자인가 — app_metadata.provider === 'anonymous' 또는 is_anonymous */
  function isGuestUser(u) {
    if (!u) return false;
    return !!(u.is_anonymous || u.isAnonymous ||
              (u.app_metadata && u.app_metadata.provider === "anonymous"));
  }
  function isGuest() {
    return isGuestUser(currentUser());
  }
  function isMember() {
    return !!currentUser() && !isGuest();
  }

  /* ---------------------------------------------------------------- HTTP */
  function headers(extra) {
    var h = {
      apikey: ANON_KEY,
      "Content-Type": "application/json",
      Accept: "application/json"
    };
    h.Authorization = "Bearer " + (session && session.access_token ? session.access_token : ANON_KEY);
    if (extra) for (var k in extra) h[k] = extra[k];
    return h;
  }

  function parseError(res, body) {
    var msg = "요청에 실패했어요 (" + res.status + ")";
    var code = null;
    if (body) {
      if (typeof body === "string") {
        try { body = JSON.parse(body); } catch (e) {}
      }
      if (body && typeof body === "object") {
        msg = body.message || body.error_description || body.msg || body.error || msg;
        /* Edge Function 오류는 { ok:false, error:'PAYMENT_NOT_FOUND', message } 로 온다 */
        code = body.code || (typeof body.error === "string" ? body.error : null);
      }
    }
    if (res.status === 401 && !code) msg = "로그인이 만료됐어요. 다시 로그인해 주세요.";
    return ApiError(msg, code, res.status);
  }

  /* 실제 HTTP 1회 — 토큰 준비·재시도 없음 */
  function rawFetch(path, opts) {
    opts = opts || {};
    return fetch(URL_BASE + path, {
      method: opts.method || "GET",
      headers: headers(opts.headers),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (res) {
      return res.text().then(function (text) {
        var body = null;
        if (text) { try { body = JSON.parse(text); } catch (e) { body = text; } }
        if (!res.ok) throw parseError(res, body);
        return body;
      });
    });
  }

  /* 호출 전 토큰 준비 — 이미 유효하면 즉시 resolve, 실패해도 요청 자체는 진행 */
  function withFreshSession(force) {
    if (!session) return Promise.resolve(null);
    return refreshIfNeeded(force).catch(function () { return null; });
  }

  /* 인증이 필요한 요청 — 선행 갱신 + 만료 응답 시 1회 자동 재시도 */
  function request(path, opts) {
    var retried = false;
    function send(force) {
      return withFreshSession(force).then(function () { return rawFetch(path, opts); });
    }
    /* 정식 회원 세션이 완전히 끝났고 서버도 거부했다면 → 재로그인 안내를 그대로 전달 */
    function finish(err) {
      if (sessionLost && !session && (isExpiredError(err) || err.status === 401)) return sessionLost;
      return err;
    }
    return send(false).catch(function (err) {
      if (isExpiredError(err) && !retried) {
        retried = true;
        if (session) { session.expires_at = 0; writeStore(session); }
        return send(true).catch(function (err2) { throw finish(err2); });
      }
      throw finish(err);
    });
  }

  /* ---------------------------------------------------------------- 인증 */
  function saveAuth(payload) {
    if (!payload || !payload.access_token) return null;
    sessionLost = null;
    session = {
      access_token: payload.access_token,
      refresh_token: payload.refresh_token || (session && session.refresh_token) || null,
      expires_at: payload.expires_at || (payload.expires_in ? Math.floor(Date.now() / 1000) + payload.expires_in : 0),
      user: payload.user || (session && session.user) || null
    };
    writeStore(session);
    emit();
    return session;
  }

  function authPost(path, body) {
    return fetch(URL_BASE + path, {
      method: "POST",
      headers: {
        apikey: ANON_KEY,
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(body || {})
    }).then(function (res) {
      return res.text().then(function (text) {
        var data = null;
        if (text) { try { data = JSON.parse(text); } catch (e) { data = text; } }
        if (!res.ok) throw parseError(res, data);
        return data;
      });
    });
  }

  function signIn(email, password) {
    return authPost("/auth/v1/token?grant_type=password", { email: email, password: password })
      .then(function (data) {
        saveAuth(data);
        writeExplicitGuest(false);     /* 정식 회원 세션은 게스트 체험 표식과 무관 */
        return currentUser();
      });
  }

  function signUp(email, password, nickname, phone) {
    return authPost("/auth/v1/signup", {
      email: email,
      password: password,
      data: { nickname: nickname || "", phone: phone || "" }
    }).then(function (data) {
      if (data && data.access_token) {
        saveAuth(data);
        writeExplicitGuest(false);
        return currentUser();
      }
      throw ApiError("가입 확인 메일을 보냈어요. 메일의 링크를 누른 뒤 로그인해 주세요.", "email_confirm", 200);
    });
  }

  /* 게스트(익명) 계정 → 정식 이메일 회원으로 전환.
     같은 user.id 를 그대로 쓰기 때문에 포인트·진열장·뽑기 기록이 유지된다. */
  function convertGuest(email, password, nickname, phone) {
    if (!session || !session.access_token) {
      return Promise.reject(ApiError("게스트 세션이 없어요. 새로고침 후 다시 시도해 주세요.", "no_session", 401));
    }
    return request("/auth/v1/user", {
      method: "PUT",
      body: {
        email: email,
        password: password,
        data: { nickname: nickname || "", phone: phone || "" }
      }
    }).then(function (data) {
      if (data && data.id) {
        writeExplicitGuest(false);       /* 이제 정식 회원 — 게스트 체험 표식 해제 */
        if (session) {
          session.user = Object.assign({}, session.user || {}, data);
          session.expires_at = 0;          /* 토큰 claim(is_anonymous)을 새로 받는다 */
          writeStore(session);
        }
        return refreshIfNeeded().catch(function () { return session; })
          .then(function () {
            /* 전환된 계정의 프로필(닉네임·연락처)도 맞춰 둔다 */
            var body = {};
            if (nickname) body.nickname = nickname;
            if (phone) body.phone = phone;
            if (!Object.keys(body).length) return null;
            return updateProfile(body).catch(function () { return null; });
          })
          .then(function () { emit(); return currentUser(); });
      }
      throw ApiError("회원 전환에 실패했어요.", "convert_failed", 200);
    });
  }

  /* 익명 로그인 — '게스트 체험 로그인' 버튼에서만 부른다.
     부팅 때 자동으로 익명 세션을 만들지 않는다(아래 init 참고).
     Supabase Auth 설정에서 Anonymous sign-in 을 켜야 동작합니다. */
  function signInAnonymous() {
    return authPost("/auth/v1/signup", { data: {}, gotrue_meta_security: {} })
      .then(function (data) {
        if (data && data.access_token) {
          writeExplicitGuest(true);      /* 이 세션은 사용자가 직접 고른 체험 세션 */
          saveAuth(data);
          return currentUser();
        }
        throw ApiError("익명 로그인이 꺼져 있어요. (Supabase → Authentication → Sign In / Providers → Anonymous)", "anon_disabled", 200);
      });
  }

  function serverLogout(token) {
    if (!token) return Promise.resolve();
    return fetch(URL_BASE + "/auth/v1/logout", {
      method: "POST",
      headers: { apikey: ANON_KEY, Authorization: "Bearer " + token }
    }).catch(function () {});
  }

  /* 로그아웃 — 세션·체험 표식·supabase 잔재 키를 모두 비운다. 이후 새로고침해도 아무 계정도 붙지 않는다. */
  function signOut() {
    var token = session && session.access_token;
    session = null;
    sessionLost = null;
    guestReseeded = false;
    writeStore(null);
    writeExplicitGuest(false);
    purgeSupabaseKeys();
    emit();
    return serverLogout(token);
  }

  /* ---------------------------------------------------------------- 카카오 OAuth
     Supabase Auth 의 Kakao Provider(implicit flow) 를 쓴다.
       · signInWithKakao()  → /auth/v1/authorize?provider=kakao&redirect_to=<현재 페이지>
       · 돌아온 URL 해시(#access_token·refresh_token·expires_in)는 init() 이 흡수한다.
  */
  var oauthJustIn = null;   /* 이번 부팅이 OAuth 콜백으로 시작됐는가 — index.html 이 한 번 소비 */
  var oauthError = null;    /* #error=access_denied 등 */

  function authorizeUrl(provider, redirectTo) {
    var to = redirectTo;
    if (!to) {
      try { to = global.location.origin + global.location.pathname; } catch (e) { to = ""; }
    }
    return URL_BASE + "/auth/v1/authorize?provider=" + encodeURIComponent(provider) +
      "&redirect_to=" + encodeURIComponent(to);
  }

  /* 카카오 로그인 시작 — 지금 페이지에서 인증 후 같은 페이지로 돌아온다 */
  function signInWithKakao() {
    var url = authorizeUrl("kakao");
    try { global.location.href = url; } catch (e) {}
    return url;
  }

  function readHashParams() {
    var raw = "";
    try { raw = String((global.location && global.location.hash) || ""); } catch (e) { return null; }
    if (raw.length < 2) return null;
    raw = raw.replace(/^#/, "");
    if (raw.indexOf("=") < 0) return null;
    var out = {};
    raw.split("&").forEach(function (kv) {
      var i = kv.indexOf("=");
      if (i <= 0) return;
      out[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, " "));
    });
    return out;
  }

  /* 주소창에서 토큰 해시를 지운다 — 새로고침·공유로 토큰이 새지 않게 */
  function clearOAuthHash() {
    try {
      var h = String(global.location.hash || "");
      if (!/access_token=|error=/.test(h)) return;
      global.history.replaceState(null, "", global.location.pathname + global.location.search);
    } catch (e) {}
  }

  function fetchUser() {
    if (!session || !session.access_token) return Promise.resolve(null);
    return rawFetch("/auth/v1/user").then(function (u) {
      if (u && u.id) { session.user = u; writeStore(session); emit(); }
      return u;
    });
  }

  /* 카카오가 준 닉네임 — user_metadata 의 nickname / name / full_name / preferred_username */
  function providerNickname(u) {
    var m = (u && (u.user_metadata || u.raw_user_meta_data)) || {};
    return String(m.nickname || m.name || m.full_name || m.preferred_username || "").trim();
  }

  /* OAuth 계정의 닉네임을 profiles 에 반영.
     사용자가 직접 정한 닉네임(이메일 앞자리·기본값이 아닌 값)은 건드리지 않는다. */
  function syncProviderNickname(u) {
    u = u || currentUser();
    if (!u) return Promise.resolve(null);
    var want = providerNickname(u);
    if (!want) return Promise.resolve(null);
    want = want.slice(0, 12);
    return profile().then(function (row) {
      if (!row) return null;
      var cur = String(row.nickname || "").trim();
      var emailPrefix = String(u.email || "").split("@")[0];
      var isDefault = !cur || cur === "포코쿠지 회원" || (!!emailPrefix && cur === emailPrefix);
      if (!isDefault || cur === want) return null;
      return updateProfile({ nickname: want });
    }).catch(function () { return null; });
  }

  /* force=true 면 expires_at 이 남아 있어도 강제로 새 토큰을 받는다 (서버가 401 을 준 경우). */
  function refreshIfNeeded(force) {
    if (!session) return Promise.resolve(session);
    var now = Math.floor(Date.now() / 1000);
    if (!force && session.expires_at && session.expires_at - 60 > now) return Promise.resolve(session);
    if (refreshing) return refreshing;
    if (!session.refresh_token) {
      if (!force) return Promise.resolve(session);
      return Promise.reject(ApiError("로그인이 만료됐어요. 다시 로그인해 주세요.", "session_expired", 401));
    }

    refreshing = authPost("/auth/v1/token?grant_type=refresh_token", { refresh_token: session.refresh_token })
      .then(function (data) { saveAuth(data); refreshing = null; return session; })
      .catch(function (err) {
        refreshing = null;
        var wasGuest = isGuestUser(session && session.user);   /* 세션을 지우기 전에 게스트 여부를 기억 */
        session = null;
        writeStore(null);
        if (wasGuest) {
          /* 게스트 체험 세션은 자동 재발급하지 않는다 — 새 익명 계정을 몰래 만들지 않고
             깔끔한 미로그인 게스트(0P)로 돌아간다. */
          writeExplicitGuest(false);
          purgeSupabaseKeys();
          emit();
          return null;
        }
        sessionLost = ApiError("로그인이 만료됐어요. 다시 로그인해 주세요.", "session_expired", 401);
        emit();
        emitLost(sessionLost);
        throw err;
      });
    return refreshing;
  }

  /* 부팅 — 저장된 세션을 복원한다.
     단, '게스트 체험 로그인' 표식(pokoExplicitGuest)이 없는 익명 세션은 예전 버전의 잔재로 보고
     서버 로그아웃 + 로컬 정리 후 **순수 미로그인 게스트(0P)** 로 시작한다. */
  function init() {
    session = readStore();
    droppedLegacyGuest = false;
    /* ① 카카오 OAuth 콜백 — 주소 해시의 토큰을 세션으로 흡수하고 바로 로그인 상태로 */
    var hp = readHashParams();
    if (hp && (hp.access_token || hp.error)) {
      if (hp.error) {
        oauthError = { code: hp.error, description: hp.error_description || hp.error_code || "" };
        if (hp.error === "access_denied") oauthError.message = "카카오 로그인이 취소됐어요.";
        clearOAuthHash();
      } else {
        saveAuth({
          access_token: hp.access_token,
          refresh_token: hp.refresh_token,
          expires_in: Number(hp.expires_in || 0) || undefined,
          expires_at: Number(hp.expires_at || 0) || undefined
        });
        writeExplicitGuest(false);          /* 카카오 계정 = 정식 회원 (게스트 체험 표식 해제) */
        oauthJustIn = { provider: "kakao" };
        clearOAuthHash();
        if (!enabled) return Promise.resolve(null);
        /* 유저 프로필(/auth/v1/user) 동기화 → 카카오 닉네임 반영 → 토큰 신선도 확보 */
        return fetchUser()
          .then(function (u) { return syncProviderNickname(u); })
          .then(function () { return refreshIfNeeded().catch(function () { return null; }); })
          .then(function () { return session; });
      }
    }
    if (session && isGuestUser(session.user) && !readExplicitGuest()) {
      var stale = session.access_token;
      session = null;
      sessionLost = null;
      writeStore(null);
      purgeSupabaseKeys();
      droppedLegacyGuest = true;
      serverLogout(stale);
      return Promise.resolve(null);
    }
    if (!enabled) return Promise.resolve(null);
    return refreshIfNeeded().catch(function () { return null; });
  }

  /* 탭·앱 복귀 시 미리 토큰을 갱신 — 백그라운드에 오래 있다 돌아와도 첫 요청이 죽지 않는다 */
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && session) refreshIfNeeded().catch(function () {});
    });
    window.addEventListener("pageshow", function () {
      if (session) refreshIfNeeded().catch(function () {});
    });
  }

  /* ---------------------------------------------------------- 데이터 조회 */
  var SELECT_SERIES = [
    "id", "title", "short_title", "price", "badge", "active", "featured_grade",
    "palette", "seed", "sort_no", "upcoming",
    "boxes(id,box_no,total_tickets,remaining_tickets,status," +
      "box_prizes(grade,name,value_p,total_qty,remaining_qty,is_last,sort_no))"
  ].join(",");

  var KIND_KEYS = [
    ["인형", "plush"], ["피규어", "plush"], ["쿠션", "cushion"], ["키링", "keyring"],
    ["스탠드", "stand"], ["머그", "mug"], ["파우치", "pouch"], ["스티커", "sticker"],
    ["타월", "towel"], ["파일", "file"], ["카드팩", "pack"],
    ["접시", "plate"], ["트레이", "plate"], ["코스터", "plate"]
  ];
  function kindOf(name, grade) {
    if (grade === "last") return "crown";
    for (var i = 0; i < KIND_KEYS.length; i++) {
      if (String(name || "").indexOf(KIND_KEYS[i][0]) >= 0) return KIND_KEYS[i][1];
    }
    return "pack";
  }

  function mapGrades(prizes) {
    return (prizes || [])
      .slice()
      .sort(function (a, b) { return (a.sort_no || 0) - (b.sort_no || 0); })
      .map(function (p) {
        return { k: p.grade, n: p.name, t: p.total_qty, v: p.value_p, r: p.remaining_qty };
      });
  }

  function mapBox(b) {
    var grades = mapGrades(b.box_prizes);
    var live = grades.filter(function (g) { return g.k !== "last"; });
    var remain = live.reduce(function (a, g) { return a + g.r; }, 0);
    var total = live.reduce(function (a, g) { return a + g.t; }, 0);
    var best = grades
      .filter(function (g) { return g.k !== "last" && g.r > 0; })
      .sort(function (a, b2) { return b2.v - a.v; })[0];
    return {
      id: b.id,
      no: b.box_no,
      grades: grades,
      featured: (best || grades[0] || { k: "J" }).k,
      drawn: Math.max(0, total - remain),
      logs: null,
      status: b.status,
      remain: remain,
      total: total
    };
  }

  function mapSeries(rows) {
    return (rows || []).map(function (s, i) {
      var boxes = (s.boxes || []).slice()
        .sort(function (a, b) { return a.box_no - b.box_no; })
        .map(mapBox);
      var firstOpen = boxes.filter(function (b) { return b.remain > 0; })[0] || boxes[0];
      return {
        id: s.id,
        def: {
          id: s.id,
          name: s.title,
          short: s.short_title,
          price: s.price,
          tag: s.badge || "",
          hot: i < 2,
          upcoming: !!s.upcoming,
          nbox: boxes.length || 1,
          cur: firstOpen ? firstOpen.no : 1,
          featured: s.featured_grade,
          seed: s.seed,
          pal: (s.palette && s.palette.length === 2) ? s.palette : ["#ffe0ef", "#e0559a"],
          grades: (boxes[0] ? boxes[0].grades : []).map(function (g) {
            return { k: g.k, n: g.n, t: g.t, v: g.v };
          })
        },
        boxes: boxes,
        rev: 0,
        sold: 0
      };
    });
  }

  function catalog() {
    return request("/rest/v1/series?select=" + encodeURIComponent(SELECT_SERIES) +
      "&active=eq.true&order=sort_no.asc")
      .then(mapSeries);
  }

  function profile() {
    var u = currentUser();
    if (!u) return Promise.resolve(null);
    return request("/rest/v1/profiles?select=id,nickname,points,is_admin," +
      "total_spent,starter_id,welcome_discount_used,app_bonus_claimed,phone&id=eq." + u.id)
      .then(function (rows) { return rows && rows[0] ? rows[0] : null; });
  }

  /* 홈 화면 앱 설치 보너스 +1,000P — 계정당 1회.
     응답: { ok, code:'claimed'|'already_claimed'|'guest'|'no_auth', granted, points } */
  function appBonus() {
    return request("/rest/v1/rpc/claim_app_install_bonus", { method: "POST", body: {} });
  }

  function updateProfile(patch) {
    var u = currentUser();
    if (!u) return Promise.reject(ApiError("로그인이 필요합니다.", "28000", 401));
    var body = {};
    if (patch && typeof patch.nickname === "string") body.nickname = patch.nickname;
    if (patch && typeof patch.phone === "string") body.phone = patch.phone;
    if (!Object.keys(body).length) return Promise.resolve(null);
    return request("/rest/v1/profiles?id=eq." + u.id, { method: "PATCH", body: body });
  }

  function setStarter(key) {
    return request("/rest/v1/rpc/set_starter", {
      method: "POST",
      body: { p_starter: key }
    });
  }

  function refreshBox(boxId) {
    var sel = "id,box_no,total_tickets,remaining_tickets,status," +
      "box_prizes(grade,name,value_p,total_qty,remaining_qty,is_last,sort_no)";
    return request("/rest/v1/boxes?select=" + encodeURIComponent(sel) + "&id=eq." + boxId)
      .then(function (rows) { return rows && rows[0] ? mapBox(rows[0]) : null; });
  }

  function refreshBoxes() {
    return request("/rest/v1/boxes?select=id,series_id,box_no,total_tickets,remaining_tickets,status&order=series_id.asc,box_no.asc");
  }

  /* (구) 브라우저 직접 추첨 — 2026-11-30 보안 잠금 이후 42501. v43 부터 프론트는 부르지 않는다. */
  function draw(boxId, count) {
    return request("/rest/v1/rpc/draw_kuji", {
      method: "POST",
      body: { p_box_id: boxId, p_count: count }
    });
  }

  /* ── v43 결제 ────────────────────────────────────────────────────────────
     docs/payment-frontend-contract.md 의 2단계만 쓴다.
       ① paymentQuote()          서버가 계산한 결제 금액 (사용자 JWT)
       ② verifyPortoneDraw()     포트원 검증 + 추첨 (Edge Function · 사용자 JWT) */
  function paymentQuote(boxId, count, usePoints, couponCode) {
    return request("/rest/v1/rpc/payment_quote", {
      method: "POST",
      body: {
        p_box_id: boxId,
        p_count: Math.trunc(Number(count) || 0),
        p_use_points: Math.max(0, Math.trunc(Number(usePoints) || 0)),
        p_coupon_code: couponCode ? String(couponCode).trim().toUpperCase() : null
      }
    });
  }

  /* v48 — 결제창(PortOne.requestPayment)을 열기 **직전**에 주문 의도를 서버에 먼저 저장한다.
     창이 결제 완료 전에 닫혀 verifyPortoneDraw 가 불리지 않아도, 포트원 웹훅이
     결제 당시 가격·할인·포인트 스냅샷(payment_intents)으로 100% 복구할 수 있다.
     돌려주는 expected_amount 로 결제창 금액을 맞춘다(서버 계산 = 실제 결제 금액). */
  function preparePayment(payload) {
    return request("/functions/v1/prepare-payment", {
      method: "POST",
      body: payload || {}
    });
  }

  function verifyPortoneDraw(payload) {
    return request("/functions/v1/verify-portone-and-draw", {
      method: "POST",
      body: payload || {}
    });
  }

  var SELECT_SHELF = "id,grade,prize_name,value_p,status,created_at,shipment_id," +
    "draw:draws(box:boxes(id,box_no,series_id))";

  function mapShelfItem(it) {
    var box = it.draw && it.draw.box ? it.draw.box : null;
    return {
      id: it.id,
      sid: box ? box.series_id : "beach",
      boxNo: box ? box.box_no : 0,
      g: it.grade,
      k: it.grade,
      n: it.prize_name,
      kind: kindOf(it.prize_name, it.grade),
      ch: "chii",
      name: it.prize_name,
      value: it.value_p,
      shipped: it.status !== "stored",
      status: it.status,
      shipmentId: it.shipment_id,
      at: new Date(it.created_at)
    };
  }

  function shelf() {
    return request("/rest/v1/shelf_items?select=" + encodeURIComponent(SELECT_SHELF) +
      "&user_id=eq." + (currentUser() ? currentUser().id : "00000000-0000-0000-0000-000000000000") +
      "&order=created_at.desc&limit=500")
      .then(function (rows) { return (rows || []).map(mapShelfItem); });
  }

  function shipments() {
    return request("/rest/v1/shipments?select=id,receipt_no,item_count,receiver_name,status,created_at" +
      "&user_id=eq." + (currentUser() ? currentUser().id : "00000000-0000-0000-0000-000000000000") +
      "&order=created_at.desc&limit=100")
      .then(function (rows) {
        return (rows || []).map(function (s) {
          var d = new Date(s.created_at);
          return {
            id: s.id,
            no: s.receipt_no,
            count: s.item_count,
            date: (d.getMonth() + 1) + "/" + d.getDate(),
            name: s.receiver_name,
            status: s.status
          };
        });
      });
  }

  function requestShipment(ids, receiver) {
    return request("/rest/v1/rpc/request_shipment", {
      method: "POST",
      body: {
        p_item_ids: ids,
        p_receiver_name: receiver.name,
        p_phone: receiver.phone,
        p_address: receiver.address,
        p_memo: receiver.memo || null
      }
    });
  }

  function stats() {
    return request("/rest/v1/rpc/admin_stats", { method: "POST", body: {} });
  }

  function resetSeries(seriesId) {
    return request("/rest/v1/rpc/admin_reset_series", {
      method: "POST",
      body: { p_series_id: seriesId }
    });
  }

  /* ── 유저 순위 · 실시간 피드 (닉네임 마스킹은 서버에서) ── */
  function leaderboard(boxId, limit) {
    if (!boxId) return Promise.resolve([]);
    return request("/rest/v1/rpc/box_leaderboard", {
      method: "POST",
      body: { p_box_id: boxId, p_limit: limit || 50 }
    }).then(function (rows) { return rows || []; });
  }

  function recentDraws(boxId, limit) {
    if (!boxId) return Promise.resolve([]);
    return request("/rest/v1/rpc/box_recent_draws", {
      method: "POST",
      body: { p_box_id: boxId, p_limit: limit || 20 }
    }).then(function (rows) { return rows || []; });
  }

  /* v37 — 홈 실시간 당첨 바 : 박스 통합 최근 뽑기 기록 (실DB 전용, 가짜 기록 없음) */
  function liveRecentDraws(limit) {
    return request("/rest/v1/rpc/live_recent_draws", {
      method: "POST",
      body: { p_limit: limit || 12 }
    }).then(function (rows) { return rows || []; });
  }

  /* ── 🎁 이벤트 탭 (2026-11-29) — 현황 · 럭키/룰렛 · 출석 · 미션 ── */
  function eventStatus() {
    return request("/rest/v1/rpc/event_status", { method: "POST", body: {} });
  }

  function eventPlay(event) {
    return request("/rest/v1/rpc/event_play", {
      method: "POST",
      body: { p_event: event === "lucky" ? "lucky" : "roulette" }
    });
  }

  function eventAttendance() {
    return request("/rest/v1/rpc/event_attendance", { method: "POST", body: {} });
  }

  function eventMission(code) {
    return request("/rest/v1/rpc/event_mission_claim", { method: "POST", body: { p_code: code } });
  }

  /* 베타 게스트 체험 포인트 — 익명(게스트) 계정을 1,000,000P 로 채운다(계정당 1회 · 서버 판정). */
  function betaGuestStart() {
    return request("/rest/v1/rpc/beta_guest_start", { method: "POST", body: {} });
  }

  /* 비밀 쿠폰 코드 등록 — 서버 RPC 가 포인트 적립·1인 1회·유효기간을 판정한다.
     응답: { ok, code:'ok'|'invalid'|'already_used'|'expired'|'sold_out'|'no_auth', granted, points } */
  function redeemCoupon(code) {
    return request("/rest/v1/rpc/redeem_coupon", {
      method: "POST",
      body: { p_code: String(code || "").trim().toUpperCase() }
    });
  }

  function adjustPoints(userId, delta, memo) {
    return request("/rest/v1/rpc/admin_adjust_points", {
      method: "POST",
      body: { p_user_id: userId, p_delta: delta, p_memo: memo || null }
    });
  }

  /* ---------------------------------------------------------------- 공개 */
  global.CHII_BACKEND = {
    enabled: enabled,
    mode: enabled ? "live" : "demo",
    url: URL_BASE,
    init: init,
    signIn: signIn,
    signUp: signUp,
    convertGuest: convertGuest,
    signInAnonymous: signInAnonymous,
    signInWithKakao: signInWithKakao,
    kakaoAuthorizeUrl: function (redirectTo) { return authorizeUrl("kakao", redirectTo); },
    authorizeUrl: authorizeUrl,
    oauthJustIn: function () { var v = oauthJustIn; oauthJustIn = null; return v; },
    oauthError: function () { var v = oauthError; oauthError = null; return v; },
    syncProfileNickname: syncProviderNickname,
    signOut: signOut,
    currentUser: currentUser,
    isGuest: isGuest,
    isMember: isMember,
    updateProfile: updateProfile,
    setStarter: setStarter,
    refresh: function (force) { return refreshIfNeeded(force); },
    onAuth: function (fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (x) { return x !== fn; }); }; },
    onSessionLost: function (fn) { lostListeners.push(fn); return function () { lostListeners = lostListeners.filter(function (x) { return x !== fn; }); }; },
    sessionLost: function () { return sessionLost; },
    guestReseeded: function () { return guestReseeded; },
    droppedLegacyGuest: function () { return droppedLegacyGuest; },
    isGuestUser: isGuestUser,
    explicitGuest: readExplicitGuest,
    betaGuestStart: betaGuestStart,
    redeemCoupon: redeemCoupon,
    leaderboard: leaderboard,
    recentDraws: recentDraws,
    liveRecentDraws: liveRecentDraws,
    catalog: catalog,
    profile: profile,
    appBonus: appBonus,
    draw: draw,
    paymentQuote: paymentQuote,
    preparePayment: preparePayment,
    verifyPortoneDraw: verifyPortoneDraw,
    shelf: shelf,
    shipments: shipments,
    requestShipment: requestShipment,
    refreshBox: refreshBox,
    refreshBoxes: refreshBoxes,
    stats: stats,
    resetSeries: resetSeries,
    eventStatus: eventStatus,
    eventPlay: eventPlay,
    eventAttendance: eventAttendance,
    eventMission: eventMission,
    adjustPoints: adjustPoints
  };
})(window);
