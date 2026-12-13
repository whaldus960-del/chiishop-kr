/* 조동이네 — 화면 5탭(홈·조동이·동화·미연·조동이비서) 공통 동작
   저장 키는 기존과 동일한 rlt.* (그대로 이어짐) */
(function () {
  'use strict';

  /* ---------- 기본 항목 ---------- */
  var DEFAULTS = [
    { id: 'src1', g: 'coupang', own: 'pickle', t: '위생도마 바코드 오류 소명 643502387 답변 확인',
      m: '12/9 09:55 접수(물류 입고정보 수정) · 이전 642994500은 12/8 17:08 거절' },
    { id: 'src2', g: 'sourcing', own: 'pickle', t: '8282한중무역 100L·24칸 입고 추적',
      m: '12/8 일조라인 출고 → 12/9 출항 → 12/10(목) 인천 도착 예정' },
    { id: 'src3', g: 'sourcing', t: "위생도마 410세트 '2세트 3개' 옵션 재고 배분",
      m: '지금은 1세트 옵션에 몰려 있어 입고가 풀려도 2세트는 품절 위험' },
    { id: 'src4', g: 'sourcing', own: 'miyeon', t: '룸리(Roomly) 실물 라벨 부착 사진 촬영',
      m: 'A4 라벨 시트 출력·부착 → 브랜드 등록용 사진' },
    { id: 'src5', g: 'sourcing', t: '나노유리 제모기 승인반려 사유 확인',
      m: '상품수정 화면이 빈 화면으로 떠 미확인 · 윙 상품관리 반려 1건' },
    { id: 'src6', g: 'sourcing', t: '네잎클로버 4잎 · 재활용봉투 재고 보충',
      m: '입고권장 43개 · 네잎 5잎·거울 2종 품절 정리는 덤' },
    { id: 'src7', g: 'sourcing', own: 'miyeon', t: "100L 이불정리함 잘못 올라간 상품명('룸리 100L 패') 수정",
      m: '상품명·정보 바로잡기 · 쿠팡 윙에서 직접 수정' },
    { id: 'src8', g: 'sourcing', own: 'miyeon', t: '새로 올라간 품목 로켓그로스로 수정',
      m: '신규 등록분 로켓그로스 전환' },

    { id: 'kuji1', g: 'kuji', own: 'pickle', t: '갤럭시아머니트리 카드사 심사 결과 확인',
      m: '12/2 서류 제출 · 10~15일 소요 → 12/12~17 회신 예상' },
    { id: 'kuji2', g: 'kuji', own: 'pickle', t: 'NHN KCP 본인인증 서류 심사 확인',
      m: '12/8 서류 제출 완료 · 1~2영업일 심사 대기' },
    { id: 'kuji3', g: 'kuji', t: '개인 인감증명서 1부 + 인감도장 준비',
      m: '승인 후 계약서 2부 날인·등기 발송에 필요' },
    { id: 'kuji4', g: 'kuji', t: '빌게이트 가입비 220,000원 결제',
      m: '12/16까지 유효 · 승인 확정된 뒤에 결제' },
    { id: 'kuji5', g: 'kuji', t: '계약서 2부 날인 → 등기 우편 발송',
      m: '도착하면 실계약 키 수령 · 영업일 2~4일' },
    { id: 'kuji6', g: 'kuji', t: '승인 즉시 결제창 · 웹훅 연결',
      m: "실계약 채널 교체 · 통화 표기 '원'/'P' 확인" },
    { id: 'kuji7', g: 'kuji', t: '소액 실결제 1건 → 환불까지 리허설',
      m: '사장님 계정에서 실제 뽑기·취소 검증' },

    { id: 'chi1', g: 'chiikawa', t: '가마쿠라 모구모구 1차 추첨 응모 완료', d: 1,
      m: '12/21~27 방문분 · 희망 날짜별로 응모' },
    { id: 'chi2', g: 'etc', own: 'pickle', t: '1차 당첨 발표 확인 (12/12 18:00)',
      m: 'LINE 알림 · 당첨되면 방문일·수량 확정' },
    { id: 'chi3', g: 'chiikawa', t: '2차 추첨 응모 (12/14 18:00 오픈 ~ 12/17)',
      m: '12/28~1/3 방문분 · 동업자 LINE 계정으로도 1매' },
    { id: 'chi4', g: 'chiikawa', t: '3차 추첨 응모 (12/21 18:00 오픈 ~ 12/24)',
      m: '1/4~1/11 방문분' },
    { id: 'chi5', g: 'chiikawa', t: '포코쿠지 경품 대리구매 최종 발주 확정',
      m: '대불 2,640엔 · 수국 2,420엔 · 엔×10 + 수고비 기준' },

    { id: 'life1', g: 'wedding', t: '결혼 준비 다음 단계 정리 (예식장·스드메 잔금)',
      m: '2027.04.04 결혼식 · 남은 일정 한 번에 정리' },
    { id: 'life2', g: 'house', t: '주말 장보기 · 생활용품 재고 확인',
      m: '' }
  ];

  var WORK_GROUPS = ['sourcing', 'kuji', 'chiikawa', 'm2'];
  var LIFE_GROUPS = ['wedding', 'house', 'health'];
  var GROUPS = WORK_GROUPS.concat(LIFE_GROUPS);
  var LISTS = GROUPS.concat(['etc']);
  // 조동이비서 칸의 분류(cat): coupang · sourcing · kuji · etc
  var GROUP_LABEL = {
    sourcing: '사입', kuji: '포코쿠지', chiikawa: '치이카와', m2: '33m2',
    wedding: '결혼', house: '살림', health: '건강'
  };
  var OWNERS = ['both', 'dong', 'miyeon', 'pickle'];
  var OWNER_VIEWS = ['dong', 'miyeon', 'pickle'];   // 자기 칸을 가진 담당
  var OWNER_LABEL = { both: '조동이', dong: '동화', miyeon: '미연', pickle: '조동이비서' };

  // 기본 담당이 조동이비서인 항목 (비서가 추적·처리하는 일)
  var DEFAULT_OWNER = {};
  DEFAULTS.forEach(function (d) { if (d.own) DEFAULT_OWNER[d.id] = d.own; });

  var P = {
    done: 'rlt.done.', text: 'rlt.text.', meta: 'rlt.meta.', del: 'rlt.del.',
    item: 'rlt.item.', memo: 'rlt.memo', calc: 'rlt.calc.', own: 'rlt.owner.',
    month: 'rlt.month.', cpcalc: 'rlt.cpcalc.', pin: 'rlt.pin.', diary: 'rlt.diary',
    prop: 'rlt.prop.', by: 'rlt.by.', det: 'rlt.det.'
  };

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} syncLocalChange(k); }
  function rm(k) { try { localStorage.removeItem(k); } catch (e) {} syncLocalChange(k); }
  function el(id) { return document.getElementById(id); }

  /* ---------- 기본 항목 문구 마이그레이션 ----------
     이전 버전 기본 문구가 그대로 저장된 기기만 새 문구로 넘긴다.
     (사용자가 직접 고친 문구는 건드리지 않음) */
  var SCHEMA_KEY = 'rlt.schema';
  var SCHEMA_VER = '3';
  (function migrate() {
    if (ls(SCHEMA_KEY) === SCHEMA_VER) return;
    var LEGACY = {
      src1: { t: '위생도마 바코드 오류 소명 문의 642994500 답변 확인',
              m: '12/8 09:12 접수(신규) · 이천2 100세트 + 대구3 160세트 정상 입고 요청' },
      kuji2: { t: '다날 PASS 통신사 심사 결과 확인',
               m: '12/3 전자계약 · 1~2주 소요 → 12/10~17 회신 예상' }
    };
    Object.keys(LEGACY).forEach(function (id) {
      var L = LEGACY[id];
      if (ls(P.text + id) === L.t) rm(P.text + id);
      if (ls(P.meta + id) === L.m) rm(P.meta + id);
    });
    set(SCHEMA_KEY, SCHEMA_VER);
  })();

  /* ---------- 날짜 (Asia/Seoul) ---------- */
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  var START = '2025-12-02';   // 함께한 지 첫날 (포함해서 셈)
  var WED   = '2027-04-04';   // 결혼식

  function kst() {
    var parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    var y = Number(o.year), m = Number(o.month), d = Number(o.day);
    return {
      y: y, m: m, d: d,
      wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay(),
      hh: String(o.hour === '24' ? '00' : o.hour).padStart(2, '0'),
      mm: o.minute
    };
  }
  function dayNum(str) { var p = str.split('-'); return Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])); }
  function daysFrom(str) { var t = kst(); return Math.round((Date.UTC(t.y, t.m - 1, t.d) - dayNum(str)) / 86400000); }
  function pad2(n) { return String(n).padStart(2, '0'); }

  function paintDate() {
    var t = kst();
    if (el('clock')) el('clock').textContent = t.hh + ':' + t.mm;
    if (el('today')) el('today').textContent = t.m + '월 ' + t.d + '일 ' + WD[t.wd] + '요일';

    var since = daysFrom(START) + 1;               // 첫날 포함
    var left = -daysFrom(WED);                     // 결혼식까지 남은 날
    if (el('since-n')) el('since-n').textContent = 'D+' + since;
    if (el('since-s')) el('since-s').textContent = '2025.12.02~';
    if (el('wed-n')) el('wed-n').textContent = left === 0 ? 'D-DAY' : (left > 0 ? 'D-' + left : 'D+' + Math.abs(left));
    if (el('wed-s')) el('wed-s').textContent = '2027.04.04';
    if (el('wed-tag')) el('wed-tag').textContent = left === 0 ? 'D-DAY' : (left > 0 ? 'D-' + left : 'D+' + Math.abs(left));
  }
  paintDate();
  setInterval(paintDate, 30000);

  /* ---------- 다가오는 일정 ---------- */
  var EVENTS = [
    { y: 2026, m: 12, d: 10, t: '8282 인천 도착', x: '목' },
    { y: 2026, m: 12, d: 10, t: '치이카와 1차 마감', x: '18:00' },
    { y: 2026, m: 12, d: 12, t: '치이카와 1차 당첨 발표', x: '18:00' },
    { y: 2026, m: 12, d: 14, t: '2차 추첨 응모 오픈', x: '18:00' },
    { y: 2026, m: 12, d: 16, t: '빌게이트 가입비 기한', x: '수' },
    { y: 2026, m: 12, d: 21, t: '3차 추첨 응모 오픈', x: '18:00' },
    { y: 2027, m: 4, d: 4, t: '결혼식', x: '일' }
  ];

  /* ---------- 담당자 ---------- */
  function ownerOf(id) {
    var v = ls(P.own + id);
    if (OWNERS.indexOf(v) >= 0) return v;
    return DEFAULT_OWNER[id] || 'both';
  }

  function baseItems() {
    var out = [];
    DEFAULTS.forEach(function (d) {
      if (ls(P.del + d.id) === '1') return;
      var t = ls(P.text + d.id), m = ls(P.meta + d.id), s = ls(P.done + d.id);
      out.push({
        id: d.id, g: d.g,
        t: (t === null || t === '') ? d.t : t,
        m: (m === null) ? (d.m || '') : m,
        done: s === null ? !!d.d : s === '1',
        own: ownerOf(d.id),
        pin: ls(P.pin + d.id) === '1',
        prop: ls(P.prop + d.id) === '1',
        det: ls(P.det + d.id) || '',
        custom: false
      });
    });
    var keys = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(P.item) === 0) keys.push(k);
      }
    } catch (e) {}
    keys.sort(function (a, b) {
      return Number(a.slice(P.item.length)) - Number(b.slice(P.item.length));
    });
    keys.forEach(function (k) {
      var o;
      try { o = JSON.parse(ls(k)); } catch (e) { return; }
      if (!o || !o.t) return;
      var id = k.slice(P.item.length);
      out.push({
        id: id, g: o.g || 'personal', t: o.t, m: o.m || '',
        done: ls(P.done + id) === '1', own: ownerOf(id),
        pin: ls(P.pin + id) === '1', custom: true,
        prop: ls(P.prop + id) === '1',
        det: ls(P.det + id) || '',
        photo: o.p || ''
      });
    });
    return out;
  }

  // 고정 → 미완료 → 완료 순
  function sortBoard(a) {
    return a.sort(function (x, y) {
      if (!!x.pin !== !!y.pin) return x.pin ? -1 : 1;
      if (!!x.done !== !!y.done) return x.done ? 1 : -1;
      return 0;
    });
  }

  function itemsFor(g, withDone) {
    return sortBoard(baseItems().filter(function (it) {
      if (it.own !== 'both') return false;
      if (!withDone && it.done) return false;
      if (g === 'etc') return GROUPS.indexOf(it.g) < 0;
      return it.g === g;
    }));
  }
  function itemsForOwner(o, withDone) {
    return sortBoard(baseItems().filter(function (it) {
      return it.own === o && it.g !== 'idea' && !it.prop && (withDone || !it.done);
    }));
  }
  /* 비서가 대화 중에 올린 제안 — 아직 진짜 할 일로 정해지지 않은 항목 */
  function proposalsForOwner(o) {
    return sortBoard(baseItems().filter(function (it) {
      return it.own === o && it.g !== 'idea' && it.prop && !it.done;
    }));
  }
  // 생각함(cat: idea) — 동화·미연 칸의 아이디어 메모
  function ideasForOwner(o, withDone) {
    return sortBoard(baseItems().filter(function (it) {
      return it.own === o && it.g === 'idea' && (withDone || !it.done);
    }));
  }

  var editing = {};
  var confirming = {};
  var whoOpen = {};

  /* 생각함 — 펼쳐 둔 항목(세션 동안 기억) · 수정 중 새로 붙인 사진 */
  var ideaOpen = {};
  try {
    var _io = JSON.parse(sessionStorage.getItem('rlt.iopen') || '{}');
    if (_io && typeof _io === 'object') ideaOpen = _io;
  } catch (e) {}
  var eph = {};      /* id -> 수정 중인 사진 배열 */
  function saveIdeaOpen() {
    try { sessionStorage.setItem('rlt.iopen', JSON.stringify(ideaOpen)); } catch (e) {}
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- 글 속 주소를 바로 누를 수 있게 (v26) ----------
     화면에 그려진 뒤 텍스트 노드만 골라 링크로 바꿉니다.
     HTML 을 다시 조립하지 않으니 escape 문제가 없고, 입력칸·버튼·이미 안의 링크는 건드리지 않습니다. */
  // http(s):// · www. · 그리고 흔한 꼬리(com, kr …)를 가진 주소까지 링크로
  var LINK_RE = /(https?:\/\/[^\s<>"'()\[\]{}]+|www\.[^\s<>"'()\[\]{}]+|(?:[a-z0-9][a-z0-9-]*\.)+(?:com|kr|net|org|io|me|app|shop|store|site|link|ly|gl|be|xyz|info|tv|gg|so|ai|dev|page|online|blog|news|cc|fm|us|jp|cn|to|biz|cloud|live|world|life|space|club|top|vip|plus|today|run|fit|art|fun|ink|wiki|zone|team|tools|work|email|group|games|gift|house|love|market|media|money|network|one|photo|pro|pub|red|review|sale|school|science|shopping|show|social|software|studio|support|systems|tech|tips|video|watch|win|academy|agency)(?:\/[^\s<>"'()\[\]{}]*)?)(?![a-z0-9-])/gi;
  var TRIM_RE = /[.,;:!?…。、]+$/;

  function linkHostOk(u) {
    // 'http://' 'www.' 없이 쓴 주소도 잡되, 흔한 도메인 꼬리만 (예: smartstore.naver.com/...)
    var m = /^([a-z0-9-]+\.)+([a-z]{2,6})(\/|$)/i.exec(u);
    if (!m) return false;
    var tld = m[2].toLowerCase();
    return ['com', 'kr', 'net', 'org', 'io', 'me', 'app', 'shop', 'store', 'site', 'link', 'ly', 'gl',
            'be', 'xyz', 'info', 'tv', 'gg', 'so', 'ai', 'dev', 'page', 'online', 'blog', 'news',
            'cc', 'fm', 'us', 'jp', 'cn', 'to', 'biz', 'cloud', 'live', 'world', 'life', 'space',
            'website', 'club', 'top', 'vip', 'plus', 'today', 'run', 'fit', 'art', 'fun', 'ink',
            'wiki', 'zone', 'team', 'tools', 'work', 'email', 'group', 'games', 'gift', 'house',
            'kaufen', 'kim', 'land', 'love', 'market', 'media', 'money', 'network', 'one', 'photo',
            'pics', 'pink', 'pro', 'pub', 'red', 'review', 'rocks', 'sale', 'school', 'science',
            'services', 'shopping', 'show', 'social', 'software', 'studio', 'support', 'systems',
            'tech', 'tips', 'video', 'vin', 'wang', 'watch', 'win', 'wtf', 'academy', 'agency'].indexOf(tld) >= 0;
  }

  function linkHref(u) {
    if (/^https?:\/\//i.test(u)) return u;
    return 'https://' + u;
  }

  function linkifyNode(node) {
    var text = node.nodeValue || '';
    if (!text || text.length < 4) return;
    if (text.indexOf('.') < 0 && text.toLowerCase().indexOf('http') < 0) return;
    var frag = null, last = 0, m;
    LINK_RE.lastIndex = 0;
    while ((m = LINK_RE.exec(text))) {
      var raw = m[0];
      var trail = '';
      var t = TRIM_RE.exec(raw);
      if (t) { trail = t[0]; raw = raw.slice(0, raw.length - trail.length); }
      if (!raw) continue;
      if (!/^https?:\/\//i.test(raw) && !/^www\./i.test(raw)) {
        if (!linkHostOk(raw)) continue;
        // 이메일 주소·단어 속의 점(예: a@naver.com, ver.2)은 링크로 만들지 않음
        var prevc = m.index > 0 ? text.charAt(m.index - 1) : '';
        if (prevc && /[A-Za-z0-9@\/._%-]/.test(prevc)) continue;
      }
      if (!frag) frag = document.createDocumentFragment();
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = document.createElement('a');
      a.className = 'lnk';
      a.href = linkHref(raw);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = raw;
      frag.appendChild(a);
      if (trail) frag.appendChild(document.createTextNode(trail));
      last = m.index + m[0].length;
    }
    if (!frag) return;
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    node.parentNode.replaceChild(frag, node);
  }

  function linkifyDom(root) {
    root = root || document.body;
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var list = [];
    var n = walker.nextNode();
    while (n) {
      if (!n.__lnk) {
        n.__lnk = 1;
        var p = n.parentNode;
        var tag = p ? p.nodeName : '';
        if (tag && tag !== 'A' && tag !== 'SCRIPT' && tag !== 'STYLE' && tag !== 'TEXTAREA' &&
            tag !== 'INPUT' && tag !== 'OPTION' && tag !== 'SELECT' && tag !== 'CODE' &&
            tag !== 'PRE' && !(p.isContentEditable)) {
          list.push(n);
        }
      }
      n = walker.nextNode();
    }
    for (var i = 0; i < list.length; i++) {
      try { linkifyNode(list[i]); } catch (e) {}
    }
  }

  var linkT = null;
  function linkifySoon() {
    clearTimeout(linkT);
    linkT = setTimeout(function () { linkifyDom(document.body); }, 120);
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a.lnk');
    if (a) e.stopPropagation();   // 카드 접기·체크가 같이 눌리지 않게
  }, true);


  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PENCIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16v4Z"/><path d="m14 6 4 4"/></svg>';
  var X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  var PIN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4.5h6l-.8 5.2 3.3 3.3H6.5l3.3-3.3L9 4.5Z"/><path d="M12 13v6.5"/></svg>';

  function rowHTML(it, showGroup) {
    if (editing[it.id]) {
      return '<div class="item-wrap" data-id="' + it.id + '"><div class="edit" data-id="' + it.id + '">' +
        '<input class="e-t" value="' + esc(it.t) + '" maxlength="90" aria-label="할 일 제목">' +
        '<input class="e-m meta" value="' + esc(it.m) + '" maxlength="140" aria-label="메모">' +
        '<div class="edit-row"><button type="button" data-act="cancel">취소</button>' +
        '<button type="button" class="save" data-act="save">저장</button></div>' +
        '</div></div>';
    }
    var conf = confirming[it.id];
    var mTxt = it.m || '';
    if (it.g === 'idea' && mTxt) {
      var flatM = String(mTxt).replace(/\s+/g, ' ').trim();
      mTxt = flatM.length > 68 ? flatM.slice(0, 68) + '…' : flatM;
    }
    var who = '<button type="button" class="who w-' + it.own + '" data-act="who" aria-expanded="' + (whoOpen[it.id] ? 'true' : 'false') + '" aria-label="담당 바꾸기">' + OWNER_LABEL[it.own] + '</button>';
    var meta = (showGroup && GROUP_LABEL[it.g] ? '<span class="gchip">' + GROUP_LABEL[it.g] + '</span>' : '') + esc(mTxt);
    var pinIco = it.pin ? '<span class="pin-tag" title="맨 위에 고정됨">고정</span>' : '';
    var ph0 = photoList(it.photo)[0] || '';
    /* 조동이비서 간 — 제목/설명을 누르면 진행 리포트가 열려요 */
    var detOn = (it.own === 'pickle' && it.g !== 'idea') ? ' data-detopen="' + esc(it.id) + '"' : '';
    var detChip = it.det ? '<span class="detchip">상세 보기<i>›</i></span>' : '';
    return '<div class="item-wrap' + (it.pin ? ' pinned' : '') + '" data-id="' + it.id + '">' +
      '<div class="swipe-act"><button type="button" class="pin" data-act="pin" aria-label="' + (it.pin ? '고정 해제' : '맨 위로 고정') + '">' + (it.pin ? '해제' : '고정') + '</button></div>' +
      '<div class="item' + (it.done ? ' done' : '') + '"' + detOn + '>' +
      '<button class="box" role="checkbox" aria-checked="' + (it.done ? 'true' : 'false') + '" data-act="toggle" aria-label="완료 표시">' + CHECK + '</button>' +
      '<div class="body"><div class="t">' + pinIco + esc(it.t) + '</div>' + (meta ? '<div class="m">' + meta + '</div>' : '') +
      (ph0 ? '<button type="button" class="thumb" data-act="photo" aria-label="사진 크게 보기"><img src="' + esc(ph0) + '" alt="첨부 사진"></button>' : '') +
      detChip + '</div>' +
      (conf
        ? '<div class="confirm">지울까요?<button type="button" class="yes" data-act="delete">예</button><button type="button" data-act="unask">아니오</button></div>'
        : '<div class="tools2">' + who +
          '<button class="ic" data-act="edit" aria-label="수정">' + PENCIL + '</button>' +
          '<button class="ic del" data-act="ask" aria-label="삭제">' + X + '</button></div>') +
      '</div></div>';
  }

  /* ---------- 생각함 한 줄: 제목만 보이고, 누르면 내용·사진이 펼쳐짐 ---------- */
  var CAM_I = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5h3l1.4-2.2h7.2L17 8.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.2" r="3.2"/></svg>';
  var CARET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.5 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- 생각함 사진: 여러 장 ↔ 기존 1장 저장형식 호환 ---------- */
  function photoList(p) {
    if (!p) return [];
    var s = String(p);
    if (s.charAt(0) === '[') {
      try {
        var a = JSON.parse(s);
        return Array.isArray(a) ? a.filter(function (x) { return !!x; }) : [];
      } catch (e) { return []; }
    }
    return s.indexOf('data:') === 0 ? [s] : [];
  }
  function packPhotos(arr) {
    var a = (arr || []).filter(function (x) { return !!x; });
    if (!a.length) return '';
    return a.length === 1 ? a[0] : JSON.stringify(a);
  }

  function ideaRowHTML(it) {
    var phs = photoList(it.photo);

    if (editing[it.id]) {
      var cur = eph[it.id] || phs;
      var editStrip = cur.map(function (src, i) {
        return '<span class="eph-it"><img src="' + esc(src) + '" alt="첨부 사진">' +
          '<button type="button" data-act="ephrm" data-i="' + i + '" aria-label="사진 빼기">×</button></span>';
      }).join('');
      return '<div class="item-wrap" data-id="' + it.id + '"><div class="edit idea-edit" data-id="' + it.id + '">' +
        '<input class="e-t" value="' + esc(it.t) + '" maxlength="120" placeholder="제목" aria-label="생각함 제목">' +
        '<textarea class="e-c" rows="3" placeholder="내용을 길게 적어 두세요" aria-label="생각함 내용">' + esc(it.m || '') + '</textarea>' +
        '<div class="eph">' +
          '<div class="eph-strip">' + editStrip + '</div>' +
          '<label class="eph-add"><input type="file" data-eph="' + it.id + '" accept="image/*" multiple hidden>' + CAM_I +
            '<span class="eph-lab">사진 ' + (cur.length ? '더 추가' : '추가') + '</span></label>' +
        '</div>' +
        '<div class="edit-row"><button type="button" data-act="cancel">취소</button>' +
        '<button type="button" class="save" data-act="save">저장</button></div>' +
        '</div></div>';
    }

    var conf = confirming[it.id];
    var hasMore = !!(it.m || phs.length);
    var open = hasMore && !!ideaOpen[it.id];
    var hints = (phs.length
      ? '<span class="ih">' + CAM_I + (phs.length > 1 ? '<b>' + phs.length + '</b>' : '') + '</span>'
      : '') + (it.m ? '<span class="ih">글</span>' : '');
    var strip = phs.length
      ? '<div class="ibody iphotos"><div class="ibody-in"><div class="istrip">' +
          phs.map(function (src) {
            return '<button type="button" class="ithumb" data-act="photo" aria-label="사진 크게 보기">' +
              '<img src="' + esc(src) + '" alt="첨부 사진" loading="lazy"></button>';
          }).join('') +
        '</div></div></div>'
      : '';
    return '<div class="item-wrap iwrap' + (open ? ' open2' : '') + '" data-id="' + it.id + '">' +
      '<div class="item idea-it' + (it.done ? ' done' : '') + '">' +
      '<button class="box" role="checkbox" aria-checked="' + (it.done ? 'true' : 'false') + '" data-act="toggle" aria-label="완료 표시">' + CHECK + '</button>' +
      '<div class="body">' +
        strip +
        '<button type="button" class="ihead' + (hasMore ? '' : ' plain') + '"' + (hasMore ? ' data-act="iexp"' : '') +
          ' aria-expanded="' + (open ? 'true' : 'false') + '">' +
          '<span class="t">' + esc(it.t) + '</span>' +
          (hints ? '<span class="ihs">' + hints + '</span>' : '') +
          (hasMore ? '<span class="ichev">' + CARET + '</span>' : '') +
        '</button>' +
        '<div class="ibody itbody"><div class="ibody-in">' +
          (it.m ? '<div class="itxt">' + esc(it.m) + '</div>' : '') +
        '</div></div>' +
      '</div>' +
      (conf
        ? '<div class="confirm">지울까요?<button type="button" class="yes" data-act="delete">예</button><button type="button" data-act="unask">아니오</button></div>'
        : '<div class="tools2">' +
          '<button class="ic" data-act="edit" aria-label="수정">' + PENCIL + '</button>' +
          '<button class="ic del" data-act="ask" aria-label="삭제">' + X + '</button></div>') +
      '</div></div>';
  }

  function ownRow(it) {
    if (!whoOpen[it.id]) return '';
    return '<div class="own" data-id="' + it.id + '">' +
      '<span class="own-l">담당</span>' +
      OWNERS.map(function (o) {
        return '<button type="button" class="own-b' + (it.own === o ? ' on' : '') + '" data-act="own" data-own="' + o + '">' + OWNER_LABEL[o] + '</button>';
      }).join('') +
      '</div>';
  }

  /* ---------- 비서가 올린 할일 (제안) ---------- */
  var PROP_PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var PROP_MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>';

  function propByLabel(by) {
    var b = String(by || '');
    if (b === 'pickle' || b === '꼬미' || b === '조동이비서') return '조동이비서';
    if (b === 'miyeon') return '미연';
    if (b === 'dong') return '동화';
    return b || '비서';
  }

  function renderProp(o) {
    var card = document.querySelector('.prop-card[data-prop="' + o + '"]');
    var list = document.querySelector('[data-plist="' + o + '"]');
    if (!card || !list) return;
    var items = proposalsForOwner(o);
    card.style.display = items.length ? '' : 'none';
    var cnt = document.querySelector('[data-propcount="' + o + '"]');
    if (cnt) cnt.textContent = String(items.length);
    if (!items.length) { list.innerHTML = ''; return; }
    list.innerHTML = items.map(function (it) {
      var sub = propByLabel(ls(P.by + it.id)) + ' 제안' + (it.m ? ' · ' + it.m : '');
      return '<div class="prow" data-pid="' + esc(it.id) + '">' +
        '<div class="pb"><div class="pt">' + esc(it.t) + '</div>' +
        '<div class="pby">' + esc(sub) + '</div></div>' +
        '<div class="pact">' +
          '<button type="button" class="padd" data-padd="' + esc(it.id) + '" aria-label="' + esc(it.t) + ' 할 일로 추가">' + PROP_PLUS + '</button>' +
          '<button type="button" class="pdel" data-pdel="' + esc(it.id) + '" aria-label="' + esc(it.t) + ' 제안 지우기">' + PROP_MINUS + '</button>' +
        '</div></div>';
    }).join('');
  }

  function propDrop(id) {
    rm(P.item + id); rm(P.done + id); rm(P.own + id); rm(P.pin + id);
    rm(P.prop + id); rm(P.by + id); rm(P.det + id);
  }

  function clearProposal(id) {
    rm(P.prop + id); rm(P.by + id);
  }

  document.querySelectorAll('.prop-list[data-plist]').forEach(function (box) {
    box.addEventListener('click', function (e) {
      var add = e.target.closest('[data-padd]');
      var del = e.target.closest('[data-pdel]');
      if (!add && !del) return;
      var id = (add || del).getAttribute(add ? 'data-padd' : 'data-pdel');
      if (add) {
        clearProposal(id);
        renderAll();
        toast('할 일로 내려보냈어요');
      } else {
        propDrop(id);
        renderAll();
        toast('제안을 지웠어요');
      }
    });
  });

  /* ============================================================
     진행 리포트 — 조동이비서 칸 항목을 누르면 열리는 상세 시트
     저장: rlt.det.<id> → jodong_todos.detail
     양식: 【진행 현황】 【남은 단계 · 다음 계획】 【대화 요약】 【가격 · 협상 전략】
     ============================================================ */
  var detSheet = el('det-sheet');
  var detId = null;

  function detText(id) { return ls(P.det + id) || ''; }

  function detInline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }

  function detLine(l) {
    var t = String(l).replace(/\s+$/, '');
    var m = /^\s*[-·•]\s*(.*)$/.exec(t);
    if (m) return '<p class="dli">' + detInline(m[1]) + '</p>';
    var n = /^\s*(\d+)[.)]\s+(.*)$/.exec(t);
    if (n) return '<p class="dnu"><span class="dn">' + n[1] + '</span>' + detInline(n[2]) + '</p>';
    return '<p>' + detInline(t) + '</p>';
  }

  function detHTML(txt) {
    if (!String(txt).trim()) {
      return '<div class="det-empty">아직 적어 둔 진행 리포트가 없어요.<br>오른쪽 위 <b>수정</b>을 눌러 지금 상황을 적어 두면 두 분 폰에 함께 보여요.</div>';
    }
    var out = [], sec = null, buf = [];
    function flush() {
      if (!sec && !buf.join('').trim()) { buf = []; return; }
      var body = buf.filter(function (l) { return String(l).trim(); })
        .map(detLine).join('');
      out.push('<section class="dsec">' +
        (sec ? '<h4>' + esc(sec) + '</h4>' : '') +
        '<div class="dbody">' + body + '</div></section>');
      sec = null; buf = [];
    }
    String(txt).replace(/\r\n?/g, '\n').split('\n').forEach(function (line) {
      var m = /^\s*【(.+?)】\s*$/.exec(line);
      if (m) { flush(); sec = m[1]; return; }
      buf.push(line);
    });
    flush();
    return '<div class="det-doc">' + out.join('') + '</div>';
  }

  function detSetMode(edit) {
    var view = el('det-view'), area = el('det-area'), acts = el('det-actions'), btn = el('det-edit');
    if (view) view.hidden = !!edit;
    if (area) area.hidden = !edit;
    if (acts) acts.hidden = !edit;
    /* 자리는 남겨 두고 숨김 — 제목이 좌우로 튀지 않게 */
    if (btn) btn.style.visibility = edit ? 'hidden' : '';
  }

  function detPaint() {
    var it = baseItems().filter(function (x) { return x.id === detId; })[0] || {};
    var sub = el('det-sub');
    if (sub) {
      sub.innerHTML = '<b>' + esc(it.t || '') + '</b>' +
        (it.m ? '<span>' + esc(it.m) + '</span>' : '');
    }
    var view = el('det-view');
    if (view) view.innerHTML = detHTML(detText(detId));
    var area = el('det-area');
    if (area) area.value = detText(detId);
    detSetMode(false);
  }

  function openDetail(id) {
    detId = String(id);
    detPaint();
    if (detSheet) {
      detSheet.classList.add('on');
      detSheet.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeDetail() {
    if (detSheet) {
      detSheet.classList.remove('on');
      detSheet.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
    detId = null;
  }

  if (detSheet) {
    detSheet.addEventListener('click', function (e) {
      if (e.target.closest('[data-detclose]')) { closeDetail(); return; }
    });
    var dEdit = el('det-edit');
    if (dEdit) dEdit.addEventListener('click', function () {
      var area = el('det-area');
      if (area) { area.value = detText(detId); area.hidden = false; }
      detSetMode(true);
      if (area) {
        try { area.focus(); area.scrollTop = 0; } catch (err) {}
      }
    });
    var dSave = el('det-save');
    if (dSave) dSave.addEventListener('click', function () {
      if (!detId) return;
      var area = el('det-area');
      var v = area ? String(area.value).replace(/\r\n?/g, '\n').replace(/^\s+|\s+$/g, '') : '';
      if (v) set(P.det + detId, v); else rm(P.det + detId);
      detPaint();
      renderAll();
      toast(v ? '진행 리포트를 저장했어요' : '진행 리포트를 비웠어요');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && detSheet.classList.contains('on')) closeDetail();
    });
  }

  function renderList(key) {
    if (key.indexOf('pickle-') === 0) { renderPickle(); return; }
    var mIdea = /^(dong|miyeon)-idea$/.exec(key);
    if (mIdea) { renderIdeas(mIdea[1]); return; }
    var mDone = /^(both|dong|miyeon|pickle)-done$/.exec(key);
    if (mDone) { renderDone(mDone[1]); return; }
    var list = document.querySelector('.list[data-list="' + key + '"]');
    if (!list) return;
    var isPerson = OWNER_VIEWS.indexOf(key) >= 0;
    var allItems = isPerson ? itemsForOwner(key, true) : itemsFor(key, true);
    var items = allItems.filter(function (i) { return !i.done; });   // 진행 중만 위에
    var done = allItems.length - items.length;
    if (!items.length) {
      list.innerHTML = '<div class="empty">' + (done
        ? '진행 중인 일이 없어요 · 완료한 ' + done + '개는 맨 아래 완료 칸에 모아 뒀어요.'
        : (isPerson
          ? OWNER_LABEL[key] + '에 배정된 일이 아직 없어요. 위에서 새로 추가하거나, 조동이 탭에서 담당을 옮겨 보세요.'
          : '아직 비어 있어요. 아래에서 첫 항목을 더해 보세요.')) + '</div>';
    } else {
      list.innerHTML = items.map(function (it) {
        return rowHTML(it, isPerson) + ownRow(it);
      }).join('');
    }
    var total = allItems.length;
    var pct = total ? Math.round(done / total * 100) : 0;
    var fill = document.querySelector('[data-fill="' + key + '"]');
    if (fill) fill.style.width = pct + '%';
    var cnt = document.querySelector('[data-count="' + key + '"]');
    if (cnt) cnt.textContent = done + '/' + total;
    var nav = document.querySelector('[data-n="' + key + '"]');
    if (nav) nav.textContent = items.length;
    var left = document.querySelector('[data-left="' + key + '"]');
    if (left) {
      left.textContent = total
        ? (items.length + '건 남음 · ' + done + '/' + total)
        : '아직 등록된 일이 없어요';
    }
    if (key === 'etc') {
      var card = el('etc-card');
      if (card) card.style.display = total ? '' : 'none';
    }
  }

  function renderAll() {
    LISTS.forEach(renderList);
    OWNER_VIEWS.forEach(renderList);
    renderPickle();
    renderIdeas('dong');
    renderIdeas('miyeon');
    ['both', 'dong', 'miyeon', 'pickle'].forEach(renderDone);
    renderProp('dong');
    renderProp('miyeon');

    // 하단 탭 남은 개수
    var all = baseItems();
    OWNERS.forEach(function (o) {
      var left = all.filter(function (it) { return it.own === o && !it.done && it.g !== 'idea' && !it.prop; }).length;
      var b = document.querySelector('[data-badge="' + o + '"]');
      if (b) b.textContent = left ? String(left) : '';
    });

    var hidden = 0;
    DEFAULTS.forEach(function (d) { if (ls(P.del + d.id) === '1') hidden++; });
    if (el('restore-hidden')) el('restore-hidden').hidden = hidden === 0;
  }

  /* ---------- 항목 조작 (조동이 카드 + 동화/미연/조동이비서 목록) ---------- */
  function listClick(e) {
    if (Date.now() < suppressClickUntil) { e.preventDefault(); e.stopPropagation(); return; }
    /* 조동이비서 칸 — 제목/설명 누르면 진행 리포트 */
    var detCard = e.target.closest('[data-detopen]');
    if (detCard && !e.target.closest('[data-act]')) {
      openDetail(detCard.getAttribute('data-detopen'));
      return;
    }
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var list = e.currentTarget;
    var row = btn.closest('[data-id]');
    if (!row) return;
    var id = row.dataset.id;
    var key = list.dataset.list;
    var act = btn.dataset.act;
    var isPerson = OWNER_VIEWS.indexOf(key) >= 0;

    if (act === 'pin') {
      if (ls(P.pin + id) === '1') rm(P.pin + id); else set(P.pin + id, '1');
      renderAll();
      toast(ls(P.pin + id) === '1' ? '맨 위에 고정했어요' : '고정을 풀었어요');
      return;
    }
    if (act === 'toggle') {
      var on = btn.getAttribute('aria-checked') === 'true';
      set(P.done + id, on ? '0' : '1');
      renderAll();
      if (!on) toast('완료로 옮겼어요 · 맨 아래 완료 칸에서 볼 수 있어요');
      return;
    }
    if (act === 'iexp') {
      if (ideaOpen[id]) delete ideaOpen[id]; else ideaOpen[id] = 1;
      saveIdeaOpen();
      row.classList.toggle('open2', !!ideaOpen[id]);
      btn.setAttribute('aria-expanded', ideaOpen[id] ? 'true' : 'false');
      return;
    }
    if (act === 'ephrm') {
      var arrP = eph[id] || [];
      var pi = Number(btn.dataset.i);
      if (isFinite(pi)) arrP.splice(pi, 1);
      eph[id] = arrP;
      var itm = btn.closest('.eph-it');
      if (itm) itm.remove();
      var eBox2 = btn.closest('.edit');
      if (eBox2) {
        Array.prototype.forEach.call(eBox2.querySelectorAll('.eph-it button'), function (b, n) {
          b.dataset.i = String(n);
        });
        var labx = eBox2.querySelector('.eph-lab');
        if (labx) labx.textContent = arrP.length ? '사진 더 추가' : '사진 추가';
      }
      return;
    }
    if (act === 'who') {
      whoOpen[id] = !whoOpen[id];
      renderList(key);
      return;
    }
    if (act === 'own') {
      var to = btn.dataset.own;
      set(P.own + id, to);
      delete whoOpen[id];
      renderAll();
      toast(to === 'both' ? '조동이 탭으로 옮겼어요' : OWNER_LABEL[to] + ' 탭으로 옮겼어요');
      return;
    }
    if (act === 'edit') {
      editing[id] = true;
      var eo = {};
      try { eo = JSON.parse(ls(P.item + id) || '{}'); } catch (e) { eo = {}; }
      eph[id] = photoList(eo.p || '');
      renderList(key);
      var box = document.querySelector('.list[data-list="' + key + '"] .edit[data-id="' + id + '"]');
      if (box) {
        var input = box.querySelector('.e-t');
        input.focus(); input.setSelectionRange(input.value.length, input.value.length);
        var eta = box.querySelector('.e-c');
        if (eta) { autoGrowEdit(eta); eta.scrollTop = 0; }
      }
      return;
    }
    if (act === 'photo') {
      var pimg = btn.querySelector('img');
      if (pimg) openPhoto(pimg.getAttribute('src'));
      return;
    }
    if (act === 'ask') { confirming[id] = true; renderList(key); return; }
    if (act === 'unask') { delete confirming[id]; renderList(key); return; }
    if (act === 'delete') {
      delete confirming[id];
      var isBuiltin = DEFAULTS.some(function (d) { return d.id === id; });
      if (isBuiltin) { set(P.del + id, '1'); rm(P.done + id); }
      else { rm(P.item + id); rm(P.done + id); }
      rm(P.own + id); rm(P.pin + id);
      renderAll();
      toast('지웠어요');
      return;
    }
    if (act === 'cancel') { delete editing[id]; delete eph[id]; renderList(key); return; }
    if (act === 'save') {
      var tEl = row.querySelector('.e-t');
      var mEl = row.querySelector('.e-m');
      var cEl = row.querySelector('.e-c');
      var t = tEl.value.trim();
      var m = cEl ? cEl.value.replace(/\s+$/, '') : (mEl ? mEl.value.trim() : '');
      if (!t) { tEl.focus(); return; }
      var isB = DEFAULTS.some(function (d) { return d.id === id; });
      if (isB) { set(P.text + id, t); set(P.meta + id, m); }
      else {
        var o = JSON.parse(ls(P.item + id) || '{}');
        o.t = t; o.m = m;
        if (cEl) o.p = packPhotos(eph[id]);
        set(P.item + id, JSON.stringify(o));
      }
      delete editing[id]; delete eph[id];
      renderList(key);
      toast('저장했어요');
      return;
    }
  }

  function listKey(e) {
    if (!e.target.closest('.edit')) return;
    var list = e.currentTarget;
    if (e.key === 'Enter') {
      e.preventDefault();
      e.target.closest('.edit').querySelector('[data-act="save"]').click();
    } else if (e.key === 'Escape') {
      e.target.closest('.edit').querySelector('[data-act="cancel"]').click();
    }
  }

  document.querySelectorAll('.list[data-list]').forEach(function (list) {
    list.addEventListener('click', listClick);
    list.addEventListener('keydown', listKey);
  });

  /* ---------- 스와이프(밀어서 고정) ---------- */
  var sw = null;
  var suppressClickUntil = 0;
  function closeSwipes(except) {
    document.querySelectorAll('.item-wrap.open').forEach(function (w) {
      if (w !== except) {
        w.classList.remove('open');
        var it = w.querySelector('.item');
        if (it) it.style.transform = '';
      }
    });
  }
  document.querySelectorAll('.list[data-list]').forEach(function (list) {
    list.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      var wrap = e.target.closest('.item-wrap');
      if (!wrap) return;
      sw = {
        wrap: wrap, x: e.clientX, y: e.clientY, moved: false, active: true,
        base: wrap.classList.contains('open') ? -74 : 0
      };
    });
    list.addEventListener('pointermove', function (e) {
      if (!sw || !sw.active) return;
      var dx = e.clientX - sw.x, dy = e.clientY - sw.y;
      if (!sw.moved) {
        if (Math.abs(dx) < 8) return;
        if (Math.abs(dx) <= Math.abs(dy)) { sw.active = false; return; }   // 세로 스크롤 우선
        sw.moved = true;
        sw.wrap.classList.add('dragging');
        closeSwipes(sw.wrap);
      }
      var t = Math.max(-90, Math.min(0, sw.base + dx));
      var item = sw.wrap.querySelector('.item');
      if (item) item.style.transform = 'translateX(' + t + 'px)';
      if (e.cancelable) e.preventDefault();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      list.addEventListener(ev, function (e) {
        if (!sw) return;
        var wrap = sw.wrap;
        var item = wrap.querySelector('.item');
        if (item) item.style.transform = '';
        wrap.classList.remove('dragging');
        if (sw.moved && ev === 'pointerup') {
          var dx = e.clientX - sw.x;
          var willOpen = wrap.classList.contains('open') ? !(dx > 40) : (dx < -28);
          wrap.classList.toggle('open', willOpen);
          suppressClickUntil = Date.now() + 300;
        }
        sw = null;
      });
    });
  });
  document.addEventListener('pointerdown', function (e) {
    if (!e.target.closest('.item-wrap')) closeSwipes(null);
  }, true);

  /* ---------- 항목 추가 ---------- */
  document.querySelectorAll('form[data-add]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="text"]') || form.querySelector('input');
      var area = form.querySelector('textarea');
      var text = input.value.trim();
      var body = area ? area.value.replace(/\s+$/, '') : '';
      var phKey = form.dataset.photo || '';
      var phArr = phKey ? (ideaPhoto[phKey] || []) : [];
      if (!text && !body && !phArr.length) { input.focus(); return; }
      // 제목 없이 내용만 쓴 경우: 첫 줄을 제목으로
      if (!text && body) {
        var bl = body.split('\n');
        text = (bl.shift() || '').trim().slice(0, 120) || '생각';
        body = bl.join('\n').replace(/^\s*\n+/, '').replace(/\s+$/, '');
      }
      var g = form.dataset.add;
      var sel = form.querySelector('select');
      if (sel && sel.value) g = sel.value;
      var isPerson = OWNER_VIEWS.indexOf(g) >= 0;
      // 조동이비서는 4섹션 칩에서 고른 분류로 넣는다 (기본 쿠팡)
      var cat = g === 'pickle' ? pcat : (isPerson ? 'personal' : g);
      if (form.dataset.cat) cat = form.dataset.cat;   // 생각함(idea) 처럼 고정 분류
      var key = String(Date.now());
      var obj = { g: cat, t: text, m: body };
      if (phArr.length) obj.p = packPhotos(phArr);
      set(P.item + key, JSON.stringify(obj));
      if (isPerson) set(P.own + key, g);
      // 저장 직후에는 방금 남긴 항목을 펼쳐서 보여 줌 (사진 → 제목 → 내용)
      if (phArr.length || body) { ideaOpen[key] = 1; saveIdeaOpen(); }
      input.value = '';
      if (area) { area.value = ''; area.style.height = ''; }
      if (phKey) {
        ideaPhoto[phKey] = [];
        paintIdeaPhoto(phKey);
        var pfile = el(phKey + '-idea-file');
        if (pfile) pfile.value = '';
      }
      renderAll();
      input.blur();
      var newEl = document.querySelector('.item-wrap[data-id="' + key + '"]');
      if (newEl) setTimeout(function () { newEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80);
      toast(cat === 'idea'
        ? (phArr.length
          ? '생각함에 사진 ' + phArr.length + '장' + (body ? '·내용과' : '과') + ' 함께 남겼어요'
          : (body ? '생각함에 내용과 함께 남겼어요' : '생각함에 적어 뒀어요'))
        : (isPerson
          ? (g === 'pickle' ? PSEC_LABEL[cat] + '에 추가했어요' : OWNER_LABEL[g] + ' 탭에 추가했어요')
          : '추가했어요'));
    });
  });

  /* ---------- 생각함 사진 첨부(여러 장) · 사진 크게 보기 ---------- */
  var ideaPhoto = { dong: [], miyeon: [] };

  function paintIdeaPhoto(o) {
    var prev = el(o + '-idea-prev');
    if (!prev) return;
    var arr = ideaPhoto[o] || [];
    prev.innerHTML = arr.map(function (src, i) {
      return '<span class="pthumb"><img src="' + esc(src) + '" alt="첨부한 사진 미리보기">' +
        '<button type="button" class="x" data-photo-clear="' + o + '" data-i="' + i + '" aria-label="사진 빼기">×</button></span>';
    }).join('');
    prev.hidden = arr.length === 0;
    var lab = document.querySelector('.add-top[data-photo="' + o + '"] .add-ph');
    if (lab) lab.classList.toggle('on', arr.length > 0);
  }

  ['dong', 'miyeon'].forEach(function (o) {
    var f = el(o + '-idea-file');
    if (f) {
      f.addEventListener('change', function () {
        var files = Array.prototype.slice.call(f.files || []);
        f.value = '';
        if (!files.length) return;
        if (!ideaPhoto[o]) ideaPhoto[o] = [];
        var idx = 0;
        (function step() {
          if (idx >= files.length) { paintIdeaPhoto(o); return; }
          var file = files[idx++];
          toast('사진 줄이는 중… ' + idx + '/' + files.length);
          compressImage(file, function (url) {
            if (!url) toast('사진을 불러오지 못했어요');
            else ideaPhoto[o].push(url);
            step();
          });
        })();
      });
    }
    var prev = el(o + '-idea-prev');
    if (prev) {
      prev.addEventListener('click', function (e) {
        var x = e.target.closest('[data-photo-clear]');
        if (!x) return;
        var i = Number(x.dataset.i);
        if (isFinite(i)) (ideaPhoto[o] || []).splice(i, 1);
        paintIdeaPhoto(o);
      });
    }
  });

  /* ---------- 생각함 내용칸: 입력한 만큼 높아짐 ---------- */
  function autoGrowIdea(ta) {
    if (!ta || !ta.offsetParent) return;      // 숨어 있을 땐 건드리지 않음
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 220) + 'px';
  }
  Array.prototype.forEach.call(document.querySelectorAll('.idea-form textarea'), function (ta) {
    ta.addEventListener('input', function () { autoGrowIdea(ta); });
    ta.addEventListener('focus', function () { autoGrowIdea(ta); });
  });

  /* ---------- 생각함 수정 중 사진 붙이기/바꾸기 · 내용칸 높이 ---------- */
  function autoGrowEdit(ta) {
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight + 2, 420) + 'px';
  }
  document.querySelectorAll('.list[data-list]').forEach(function (list) {
    list.addEventListener('input', function (e) {
      var ta = e.target.closest('textarea.e-c');
      if (ta) autoGrowEdit(ta);
    });
    list.addEventListener('change', function (e) {
      var inp = e.target.closest('input[data-eph]');
      if (!inp) return;
      var id = inp.dataset.eph;
      var files = Array.prototype.slice.call(inp.files || []);
      inp.value = '';
      if (!files.length) return;
      if (!eph[id]) eph[id] = [];
      var idx = 0;
      function step() {
        if (idx >= files.length) { paintEditStrip(id); return; }
        var f = files[idx++];
        toast('사진 줄이는 중… ' + idx + '/' + files.length);
        compressImage(f, function (url) {
          if (!url) toast('사진을 불러오지 못했어요');
          else eph[id].push(url);
          step();
        });
      }
      step();
    });
  });

  function paintEditStrip(id) {
    var box = document.querySelector('.edit[data-id="' + id + '"]');
    if (!box) return;
    var strip = box.querySelector('.eph-strip');
    if (!strip) return;
    var arr = eph[id] || [];
    strip.innerHTML = arr.map(function (src, i) {
      return '<span class="eph-it"><img src="' + esc(src) + '" alt="첨부 사진">' +
        '<button type="button" data-act="ephrm" data-i="' + i + '" aria-label="사진 빼기">×</button></span>';
    }).join('');
    var lab = box.querySelector('.eph-lab');
    if (lab) lab.textContent = arr.length ? '사진 더 추가' : '사진 추가';
  }

  var photoSrc = '';
  function openPhoto(src) {
    var v = el('photo-view');
    if (!v || !src) return;
    photoSrc = src;
    var img = el('photo-view-img');
    if (img) img.src = src;
    v.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closePhoto() {
    var v = el('photo-view');
    if (!v) return;
    v.hidden = true;
    document.body.style.overflow = '';
  }

  function photoFile(src) {
    var parts = String(src).split(',');
    var mime = (parts[0].match(/data:([^;]+)/) || [null, 'image/jpeg'])[1];
    var bin = atob(parts[1] || '');
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    var t = kst();
    var name = 'jodong-' + t.y + pad2(t.m) + pad2(t.d) + '-' + t.hh + t.mm + (mime.indexOf('png') >= 0 ? '.png' : '.jpg');
    return new File([arr], name, { type: mime });
  }

  function savePhoto() {
    if (!photoSrc) return;
    try {
      var f = photoFile(photoSrc);
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        navigator.share({ files: [f], title: '사진 저장' }).then(function () {
          toast('공유 시트에서 ‘이미지 저장’을 눌러 주세요');
        }, function () {});
        return;
      }
    } catch (e) {}
    try {
      var a = document.createElement('a');
      a.href = photoSrc;
      a.download = photoFile(photoSrc).name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast('사진을 내려받았어요 · 길게 눌러 저장도 돼요');
    } catch (e2) {
      toast('길게 눌러 ‘사진에 저장’을 눌러 주세요');
    }
  }

  if (el('photo-view')) {
    el('photo-view').addEventListener('click', function (e) {
      if (e.target.closest('[data-pv-close]')) closePhoto();
    });
  }
  if (el('photo-save')) el('photo-save').addEventListener('click', savePhoto);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && el('photo-view') && !el('photo-view').hidden) closePhoto();
  });

  /* ---------- 챙길 것 · 오늘 / 이번 주 / 이번 달 (v25) ----------
     · 이번 달은 지금까지처럼 rlt.month.YYYY-MM 에 쌓입니다(기존 항목 그대로).
     · 오늘·이번 주는 달이 바뀌어도 사라지지 않도록 rlt.month.scope 한 곳에 모읍니다.
     · 서버(jodong_month_todos)에는 scope 컬럼으로 함께 올라갑니다. 예전 행은 scope='month'. */
  var SCOPES = ['today', 'week', 'month'];
  var SCOPE_LABEL = { today: '오늘', week: '이번 주', month: '이번 달' };
  var SCOPE_KEY = P.month + 'scope';
  var SCOPE_EMPTY = {
    today: '오늘 챙길 일을 적어 두세요',
    week: '이번 주 안에 끝낼 일을 적어 두세요',
    month: '이번 달에 챙길 일을 적어 두세요'
  };

  function monthKey() {
    var t = kst();
    return P.month + t.y + '-' + pad2(t.m);
  }
  function loadMonth() {
    try {
      var a = JSON.parse(ls(monthKey()) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function saveMonth(a) { set(monthKey(), JSON.stringify(a)); }

  function normScope(s) { return (s === 'today' || s === 'week') ? s : 'month'; }

  function loadScope() {
    var o = null;
    try { o = JSON.parse(ls(SCOPE_KEY) || 'null'); } catch (e) { o = null; }
    if (!o || typeof o !== 'object') o = {};
    return {
      today: Array.isArray(o.today) ? o.today : [],
      week: Array.isArray(o.week) ? o.week : []
    };
  }
  function saveScope(o) {
    var out = { today: [], week: [] };
    ['today', 'week'].forEach(function (s) {
      out[s] = (o[s] || []).filter(function (it) { return it && it.id; })
        .map(function (it) {
          var r = { id: String(it.id), t: String(it.t || ''), d: !!it.d };
          var day = String(it.day || '');
          if (/^\d{4}-\d{2}-\d{2}$/.test(day)) r.day = day;   // 만든 날 (v27 이월 판단용)
          return r;
        });
    });
    set(SCOPE_KEY, JSON.stringify(out));
  }

  /* ---------- 날이 바뀔 때 오늘 칸 정리 (v27) ----------
     · 오늘 칸에서 체크한 일은 그 날로 끝 → 다음 날 처음 열 때 정리(삭제).
     · 체크 못 한 일은 '이번 주'로 옮겨 이어 가고, 오늘 칸은 새로 시작.
     · 항목 id 는 만들 때의 밀리초(13자리) + 난수(3자리)라서, 같은 id 면
       어느 기기가 계산해도 '만든 날'이 같습니다. 그래서 미연·동화 두 기기가
       각자 정리해도 결과가 같고, 같은 항목이 두 번 이월되거나 되살아나지 않습니다. */
  var ROLL_KEY = P.month + 'day';          // 이 기기가 마지막으로 정리한 날 (동기화 대상 아님)
  var ROLL_TOAST = P.month + 'daytoast';   // 정리 안내를 이미 보여 준 날

  function kstDateOf(ms) {
    var parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date(ms));
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return o.year + '-' + o.month + '-' + o.day;
  }
  function itemDay(it) {
    var d = String((it && it.day) || '');
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
    var m = String((it && it.id) || '').match(/^(\d{13})\d{0,6}$/);
    if (!m) return '';
    var ms = Number(m[1]);
    return (ms > 1e12 && ms < 4e12) ? kstDateOf(ms) : '';
  }

  /* 두 기기가 각자 돌려도 결과가 같은 정리 — 한 번 돌린 뒤 또 돌려도 바뀌는 게 없습니다. */
  function chaseRollover() {
    if (sync.applying) return false;
    var t = kst();
    var today = t.y + '-' + pad2(t.m) + '-' + pad2(t.d);
    var o = loadScope();
    var before = JSON.stringify(o);
    var weekIds = {};
    (o.week || []).forEach(function (it) { if (it && it.id) weekIds[String(it.id)] = 1; });
    var keep = [], moved = 0, cleared = 0;
    (o.today || []).forEach(function (it) {
      if (!it || !it.id) return;
      var id = String(it.id);
      if (weekIds[id]) return;                    // 이미 이번 주로 간 항목은 오늘에서 빼기만
      var day = itemDay(it);
      if (!day || day >= today) { keep.push(it); return; }   // 오늘 것이거나 만든 날을 모르면 그대로
      if (it.d) { cleared++; return; }            // 어제 끝낸 일 → 정리
      it.day = day;                               // 어제 못 한 일 → 이번 주로 이어서
      weekIds[id] = 1;
      o.week = (o.week || []).concat([it]);
      moved++;
    });
    o.today = keep;
    try { localStorage.setItem(ROLL_KEY, today); } catch (e) {}
    if (JSON.stringify(o) === before) return false;
    saveScope(o);
    return { moved: moved, cleared: cleared };
  }

  function chaseRolloverToast(r) {
    if (!r) return;
    var t = kst();
    var today = t.y + '-' + pad2(t.m) + '-' + pad2(t.d);
    if (ls(ROLL_TOAST) === today) return;
    try { localStorage.setItem(ROLL_TOAST, today); } catch (e) {}
    var msg = [];
    if (r.moved) msg.push('못 한 ' + r.moved + '건은 이번 주로');
    if (r.cleared) msg.push('끝낸 ' + r.cleared + '건은 정리');
    if (msg.length) toast('날이 바뀌어 오늘 칸을 새로 시작해요 · ' + msg.join(' · '));
  }

  function chaseItems(scope) {
    if (scope === 'month') {
      return loadMonth().filter(function (i) { return i && i.id; }).map(function (i) {
        return { id: String(i.id), t: i.t || '', d: !!i.d, s: 'month' };
      });
    }
    return loadScope()[scope].map(function (i) {
      return { id: String(i.id), t: i.t || '', d: !!i.d, s: scope };
    });
  }

  function chaseSaveItem(scope, id, action) {
    var list, save;
    if (scope === 'month') {
      list = loadMonth().slice();
      save = saveMonth;
    } else {
      var o = loadScope();
      list = (o[scope] || []).slice();
      save = function (arr) { o[scope] = arr; saveScope(o); };
    }
    var i = -1;
    for (var k = 0; k < list.length; k++) if (String(list[k].id) === String(id)) i = k;
    if (i < 0) return;
    if (action === 'toggle') list[i].d = !list[i].d;
    else list.splice(i, 1);
    save(list);
  }

  function chaseAddItem(scope, text) {
    var now = Date.now();
    var it = { id: String(now) + String(Math.floor(Math.random() * 900) + 100), t: text, d: false };
    if (scope === 'today') it.day = kstDateOf(now);   // 오늘 칸에 들어온 날
    if (scope === 'month') {
      var a = loadMonth();
      a.push({ id: it.id, t: it.t, d: false });
      saveMonth(a);
    } else {
      var o = loadScope();
      o[scope] = (o[scope] || []).concat([it]);
      saveScope(o);
    }
  }

  function renderChase() {
    var total = 0, doneAll = 0;
    SCOPES.forEach(function (s) {
      var box = el('chase-' + s);
      if (!box) return;
      var a = chaseItems(s);
      var done = a.filter(function (i) { return i.d; }).length;
      total += a.length;
      doneAll += done;
      if (!a.length) {
        box.innerHTML = '<button type="button" class="chase-empty" data-scope-add="' + s + '">' +
          '<span class="plus">+</span>' + SCOPE_EMPTY[s] + '</button>';
      } else {
        // 체크한 항목은 그 칸 안에서 맨 밑으로 (해제하면 다시 위로)
        var sorted = a.filter(function (i) { return !i.d; }).concat(a.filter(function (i) { return i.d; }));
        box.innerHTML = sorted.map(function (it) {
          return '<div class="item' + (it.d ? ' done' : '') + '" data-mid="' + esc(it.id) + '" data-mscope="' + s + '">' +
            '<button class="box" role="checkbox" aria-checked="' + (it.d ? 'true' : 'false') + '" data-mact="toggle" aria-label="완료 표시">' + CHECK + '</button>' +
            '<div class="body"><div class="t">' + esc(it.t) + '</div></div>' +
            '<div class="tools2"><button class="ic del" data-mact="del" aria-label="삭제">' + X + '</button></div>' +
            '</div>';
        }).join('');
      }
      var n = el('chase-n-' + s);
      if (n) n.textContent = a.length ? done + '/' + a.length : '';
    });
    var tag = el('chase-count');
    if (tag) tag.textContent = total ? doneAll + '/' + total : '비어 있음';
  }

  function chaseOpenForm(s) {
    var form = el('chase-form-' + s);
    if (!form) return;
    form.hidden = false;
    var inp = form.querySelector('input');
    if (inp) { inp.value = ''; inp.focus(); }
  }

  var chaseCard = document.querySelector('.chase-card');
  if (chaseCard) {
    // ＋를 누르는 순간 바로 입력칸을 연다 — 다른 칸의 입력칸이 접히며 생기는
    // 높이 변화 때문에 손가락 탭이 엉뚱한 곳에 떨어지는 것을 막아요.
    chaseCard.addEventListener('pointerdown', function (e) {
      var add = e.target.closest('[data-scope-add]');
      if (add) chaseOpenForm(add.getAttribute('data-scope-add'));
    });
    chaseCard.addEventListener('click', function (e) {
      var add = e.target.closest('[data-scope-add]');
      if (add) { chaseOpenForm(add.getAttribute('data-scope-add')); return; }
      var btn = e.target.closest('[data-mact]');
      if (!btn) return;
      var row = btn.closest('[data-mid]');
      if (!row) return;
      chaseSaveItem(normScope(row.getAttribute('data-mscope')), row.getAttribute('data-mid'), btn.getAttribute('data-mact'));
      renderChase();
    });
  }

  SCOPES.forEach(function (s) {
    var form = el('chase-form-' + s);
    if (!form) return;
    var inp = form.querySelector('input');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (inp.value || '').trim();
      if (!text) { inp.focus(); return; }
      chaseAddItem(s, text);
      inp.value = '';
      inp.focus();
      renderChase();
      toast(SCOPE_LABEL[s] + ' 챙길 것에 넣었어요');
    });
    inp.addEventListener('blur', function () {
      // 살짝 늦게 접어요 — 탭이 끝나기 전에 칸이 사라져 다른 ＋를 놓치는 일을 막습니다
      setTimeout(function () {
        if (!(inp.value || '').trim() && document.activeElement !== inp) form.hidden = true;
      }, 320);
    });
    // 아이폰에서 버튼을 누를 때 blur 가 먼저 튀어 입력칸이 닫히는 것을 막아요
    var sub = form.querySelector('button[type="submit"]');
    if (sub) sub.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { inp.value = ''; inp.blur(); }
    });
  });

  /* ---------- 조동이 카테고리 카드 접기/펼치기 ---------- */
  var collState = {};
  try {
    var _cs = JSON.parse(sessionStorage.getItem('rlt.coll') || '{}');
    if (_cs && typeof _cs === 'object') collState = _cs;
  } catch (e) {}

  function applyColl(key) {
    var card = document.querySelector('#view-both .card[data-group="' + key + '"]');
    if (!card) return;
    var open = !!collState[key];
    card.classList.toggle('open', open);
    var head = card.querySelector('.card-head');
    if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function toggleColl(key) {
    collState[key] = !collState[key];
    applyColl(key);
    try { sessionStorage.setItem('rlt.coll', JSON.stringify(collState)); } catch (e) {}
  }

  function setupCollapsible() {
    var keys = GROUPS.concat(['etc']);
    keys.forEach(function (key) {
      var card = document.querySelector('#view-both .card[data-group="' + key + '"]');
      if (!card) return;
      var head = card.querySelector('.card-head');
      if (!head || head.dataset.collReady === '1') { applyColl(key); return; }
      head.dataset.collReady = '1';
      head.setAttribute('role', 'button');
      head.setAttribute('tabindex', '0');

      var title = head.querySelector('.card-title');
      if (title) {
        var box = document.createElement('span');
        box.className = 'chead-t';
        var sub = document.createElement('span');
        sub.className = 'chead-s';
        sub.setAttribute('data-left', key);
        title.parentNode.insertBefore(box, title);
        box.appendChild(title);
        box.appendChild(sub);
      }

      var chev = document.createElement('span');
      chev.className = 'chev';
      chev.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.5 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      head.appendChild(chev);

      var wrap = document.createElement('div');
      wrap.className = 'cbody';
      var inner = document.createElement('div');
      inner.className = 'cbody-in';
      wrap.appendChild(inner);
      Array.prototype.slice.call(card.children).forEach(function (ch) {
        if (ch !== head) inner.appendChild(ch);
      });
      card.appendChild(wrap);

      head.addEventListener('click', function () { toggleColl(key); });
      head.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleColl(key); }
      });
      applyColl(key);
    });
  }

  /* ============================================================
     조동이비서 4섹션 — 쿠팡 · 소싱 · 포코쿠지 · 기타
     cat(coupang|sourcing|kuji|etc)을 먼저 보고,
     예전 데이터(cat=sourcing/chiikawa/personal…)는 제목 키워드로 안전하게 나눕니다.
     ============================================================ */
  var PSECS = ['coupang', 'sourcing', 'kuji', 'etc'];
  var PSEC_LABEL = { coupang: '쿠팡', sourcing: '소싱', kuji: '포코쿠지', etc: '기타' };
  var PSEC_EMPTY = {
    coupang: '쿠팡에서 챙길 일이 없어요',
    sourcing: '진행 중인 사입·통관 이슈가 없어요',
    kuji: '포코쿠지에서 맡은 일이 없어요',
    etc: '기타로 모인 일이 없어요'
  };
  // 옛 cat='sourcing' 항목 중 쿠팡 일인 것 (제목에 아래 말이 있으면 쿠팡)
  var CP_TITLE = /쿠팡|위생도마|소명|바코드|로켓그로스/;

  function pickleSecOf(it) {
    var g = String(it.g || '');
    if (g === 'coupang') return 'coupang';
    if (g === 'kuji') return 'kuji';
    if (g === 'sourcing') return CP_TITLE.test(String(it.t || '')) ? 'coupang' : 'sourcing';
    return 'etc';
  }

  function renderPickle() {
    var box = document.querySelector('#view-pickle .psec');
    if (!box) return;
    var all = itemsForOwner('pickle', true);
    var buckets = { coupang: [], sourcing: [], kuji: [], etc: [] };
    all.forEach(function (it) { buckets[pickleSecOf(it)].push(it); });
    var tn = 0, td = 0;
    PSECS.forEach(function (k) {
      var card = document.querySelector('#view-pickle .psec[data-psec="' + k + '"]');
      if (!card) return;
      var allIn = buckets[k];
      var items = allIn.filter(function (i) { return !i.done; });
      var done = allIn.length - items.length;
      var list = card.querySelector('.list[data-list="pickle-' + k + '"]');
      if (list) {
        list.innerHTML = items.length
          ? items.map(function (it) { return rowHTML(it, false) + ownRow(it); }).join('')
          : '<div class="empty">' + (done
            ? '진행 중은 없어요 · 완료한 ' + done + '개는 맨 아래 완료 칸에 있어요.'
            : PSEC_EMPTY[k]) + '</div>';
      }
      tn += allIn.length; td += done;
      var cnt = card.querySelector('[data-pcount="' + k + '"]');
      if (cnt) {
        cnt.textContent = done + '/' + allIn.length;
        cnt.className = 'tag' + (allIn.length && !items.length ? ' ok' : '');
      }
      var sub = card.querySelector('[data-pleft="' + k + '"]');
      if (sub) sub.textContent = allIn.length ? (items.length + '건 남음') : '할 일 없음';
      var fill = card.querySelector('[data-pfill="' + k + '"]');
      if (fill) fill.style.width = (allIn.length ? Math.round(done / allIn.length * 100) : 0) + '%';
    });
    var sLeft = document.querySelector('[data-psum="left"]');
    if (sLeft) sLeft.textContent = String(tn - td);
    var sCnt = document.querySelector('[data-psum="count"]');
    if (sCnt) sCnt.textContent = td + '/' + tn;
    var sFill = document.querySelector('[data-psum="fill"]');
    if (sFill) sFill.style.width = (tn ? Math.round(td / tn * 100) : 0) + '%';
  }

  /* 생각함 (동화 · 미연) — cat: idea */
  function renderIdeas(o) {
    var list = document.querySelector('.list[data-list="' + o + '-idea"]');
    if (!list) return;
    var items = ideasForOwner(o);
    if (!items.length) {
      var dn = ideasForOwner(o, true).length;
      list.innerHTML = '<div class="empty">' + (dn
        ? '정리한 생각 ' + dn + '개는 맨 아래 완료 칸에 있어요.'
        : '아직 적어 둔 생각이 없어요. 위에 제목을 적어 두면 여기 쌓여요.') + '</div>';
    } else {
      list.innerHTML = items.map(function (it) { return ideaRowHTML(it); }).join('');
    }
    var cnt = document.querySelector('[data-icount="' + o + '"]');
    if (cnt) cnt.textContent = ideasForOwner(o, true).length + '개';
  }

  /* ============================================================
     완료 칸 — 체크한 일은 위 목록에서 빼고 탭 맨 아래에 모아 둡니다.
     기본은 접힘 · 눌러서 펼치면 확인과 체크 해제가 돼요.
     ============================================================ */
  function doneItemsOf(g) {
    return baseItems().filter(function (it) {
      if (!it.done) return false;
      if (g === 'both') {
        if (it.own !== 'both') return false;
        if (it.g === 'idea') return false;
        var isLife = LIFE_GROUPS.indexOf(it.g) >= 0;
        var isWork = !isLife;
        return seg === 'life' ? isLife : isWork;
      }
      return it.own === g;
    });
  }

  function renderDone(g) {
    var card = document.querySelector('.done-card[data-done="' + g + '"]');
    var list = document.querySelector('.list[data-list="' + g + '-done"]');
    if (!card || !list) return;
    var items = doneItemsOf(g);
    card.style.display = items.length ? '' : 'none';
    list.innerHTML = items.length
      ? items.map(function (it) { return rowHTML(it, g !== 'pickle') + ownRow(it); }).join('')
      : '';
    var cnt = card.querySelector('[data-dcount="' + g + '"]');
    if (cnt) cnt.textContent = String(items.length);
    var sub = card.querySelector('[data-dleft="' + g + '"]');
    if (sub) sub.textContent = items.length ? items.length + '건 완료' : '완료한 일이 없어요';
  }

  var dColl = {};
  try {
    var _dc = JSON.parse(sessionStorage.getItem('rlt.dcoll') || '{}');
    if (_dc && typeof _dc === 'object') dColl = _dc;
  } catch (e) {}

  function applyDone(g) {
    var card = document.querySelector('.done-card[data-done="' + g + '"]');
    if (!card) return;
    var open = dColl[g] === 1;
    card.classList.toggle('open', open);
    var head = card.querySelector('.card-head');
    if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function toggleDone(g) {
    dColl[g] = dColl[g] === 1 ? 0 : 1;
    applyDone(g);
    try { sessionStorage.setItem('rlt.dcoll', JSON.stringify(dColl)); } catch (e) {}
  }
  Array.prototype.forEach.call(document.querySelectorAll('.done-card'), function (card) {
    var g = card.dataset.done;
    var head = card.querySelector('.card-head');
    if (!g || !head) return;
    head.addEventListener('click', function () { toggleDone(g); });
    head.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleDone(g); }
    });
    applyDone(g);
  });

  /* 섹션 접기/펼치기 (기본 펼침 · 이번 세션 동안 기억) */
  var pColl = {};
  try {
    var _pc = JSON.parse(sessionStorage.getItem('rlt.pcoll') || '{}');
    if (_pc && typeof _pc === 'object') pColl = _pc;
  } catch (e) {}

  function applyPsec(k) {
    var card = document.querySelector('#view-pickle .psec[data-psec="' + k + '"]');
    if (!card) return;
    var open = pColl[k] !== 0;
    card.classList.toggle('open', open);
    var head = card.querySelector('.card-head');
    if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function togglePsec(k) {
    pColl[k] = (pColl[k] === 0) ? 1 : 0;
    applyPsec(k);
    try { sessionStorage.setItem('rlt.pcoll', JSON.stringify(pColl)); } catch (e) {}
  }
  Array.prototype.forEach.call(document.querySelectorAll('#view-pickle .psec'), function (card) {
    var k = card.dataset.psec;
    var head = card.querySelector('.card-head');
    if (!k || !head) return;
    head.addEventListener('click', function () { togglePsec(k); });
    head.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePsec(k); }
    });
    applyPsec(k);
  });

  /* 추가할 때 넣을 곳 칩 (기본 쿠팡) */
  var pcat = 'coupang';
  var pchips = el('pickle-chips');
  if (pchips) {
    pchips.addEventListener('click', function (e) {
      var b = e.target.closest('.pchip');
      if (!b) return;
      pcat = PSECS.indexOf(b.dataset.pcat) >= 0 ? b.dataset.pcat : 'coupang';
      Array.prototype.forEach.call(pchips.querySelectorAll('.pchip'), function (x) {
        var on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-checked', on ? 'true' : 'false');
      });
    });
  }

  /* ---------- 쿠팡 일일 리포트 ---------- */
  var CP_URL = 'data/coupang-daily.json';
  var CP_FALLBACK = {
    '2026-12-08': {
      items: 2, revenue: 11200, ad: 2094, profit: 3347, final: true,
      note: '오리 보냉 옐로우 1 · 네잎클로버 4잎 1 · 원가 전 추정(사입가 미확인)'
    },
    '2026-12-09': {
      items: 2, revenue: 11000, ad: 0, profit: null, final: false,
      note: '08:35 기준 오리 화이트 2 · 오늘 마감 후 정산 예정'
    }
  };
  var CP_DATA = null;
  function cpFor(key) { return (CP_DATA && CP_DATA[key]) ? CP_DATA[key] : null; }
  function won(n) { return Number(n).toLocaleString('ko-KR') + '원'; }

  function loadCoupang() {
    var t = kst();
    var url = CP_URL + '?v=' + t.y + pad2(t.m) + pad2(t.d);
    function done(j) {
      CP_DATA = (j && typeof j === 'object' && !Array.isArray(j)) ? j : CP_FALLBACK;
      if (document.body.dataset.view === 'home') paintCal();
    }
    try {
      fetch(url, { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(done)
        .catch(function () { done(null); });
    } catch (e) { done(null); }
  }

  function cpBlock(dateKey) {
    if (!CP_DATA) return '';
    var r = cpFor(dateKey);
    if (!r) return '<div class="cp-empty">아직 기록된 판매 리포트가 없어요</div>';
    var profitTxt, profitCls = 'v';
    if (r.profit === null || r.profit === undefined) { profitTxt = '집계 중'; profitCls = 'v sub'; }
    else {
      profitTxt = (r.profit > 0 ? '+' : r.profit < 0 ? '−' : '') + won(Math.abs(r.profit));
      profitCls = 'v' + (r.profit > 0 ? ' plus' : r.profit < 0 ? ' minus' : '');
    }
    var cells = [
      ['판매', r.items != null ? r.items + '개' : '—', 'v'],
      ['매출', r.revenue != null ? won(r.revenue) : '—', 'v'],
      ['광고비', r.ad != null ? won(r.ad) : '—', 'v'],
      ['순수익', profitTxt, profitCls]
    ];
    return '<div class="cp">' +
      '<div class="cp-head"><span class="cp-t">쿠팡 일일 리포트</span>' +
      '<span class="cp-badge' + (r.final ? '' : ' wait') + '">' + (r.final ? '확정' : '진행 중') + '</span></div>' +
      '<div class="cp-grid">' + cells.map(function (c) {
        return '<div class="cp-cell"><span class="k">' + c[0] + '</span><span class="' + c[2] + '">' + c[1] + '</span></div>';
      }).join('') + '</div>' +
      (r.note ? '<div class="cp-note">' + esc(r.note) + '</div>' : '') +
      '</div>';
  }

  /* ---------- 33m2 · 리브애니웨어 기간 달력 ---------- */
  var STAY_KEY = 'rlt.stay.ranges';
  var STAY_COLORS = ['#2563EB', '#EF4444', '#4B5563', '#9CA3AF', '#10B981', '#F59E0B'];
  var stayY = null, stayM = null, stayOpen = false, stayColor = STAY_COLORS[0], stayAsk = null;
  (function () { var t = kst(); stayY = t.y; stayM = t.m; })();

  function stayAll() {
    var a;
    try { a = JSON.parse(ls(STAY_KEY) || '[]'); } catch (e) { a = null; }
    if (!Array.isArray(a)) return [];
    return a.filter(function (r) { return r && r.start && r.end; });
  }
  function staySave(a) { set(STAY_KEY, JSON.stringify(a)); }
  function dnum(iso) { var p = String(iso).split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function ddmm(iso) { return String(iso).slice(5).replace('-', '/'); }

  function paintStay() {
    var box = el('stay-box');
    if (!box) return;
    var t = kst();
    var lead = new Date(Date.UTC(stayY, stayM - 1, 1)).getUTCDay();
    var last = new Date(Date.UTC(stayY, stayM, 0)).getUTCDate();
    var ranges = stayAll();

    var html = '<div class="stay-head">' +
      '<button type="button" class="stay-nav" data-stay-nav="-1" aria-label="이전 달">‹</button>' +
      '<span class="stay-title">' + stayY + '년 <b>' + stayM + '월</b></span>' +
      '<button type="button" class="stay-nav" data-stay-nav="1" aria-label="다음 달">›</button>' +
      '<button type="button" class="stay-add' + (stayOpen ? ' on' : '') + '" data-stay-toggle>' + (stayOpen ? '닫기' : '+ 기간') + '</button>' +
      '</div>' +
      '<div class="stay-wd"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div>';

    var cells = [];
    for (var i = 0; i < lead; i++) cells.push(null);
    for (var d = 1; d <= last; d++) cells.push(d);
    while (cells.length % 7) cells.push(null);

    for (var w = 0; w < cells.length; w += 7) {
      var wk = cells.slice(w, w + 7);
      var wkStart = Date.UTC(stayY, stayM - 1, 1) - (lead * 86400000) + (w * 86400000);
      var wkEnd = wkStart + 6 * 86400000;
      html += '<div class="stay-week"><div class="stay-days">';
      wk.forEach(function (dd) {
        if (dd === null) { html += '<span class="blank"></span>'; return; }
        var wd = (lead + dd - 1) % 7;
        var cls = '';
        if (wd === 0) cls = ' sun'; else if (wd === 6) cls = ' sat';
        if (t.y === stayY && t.m === stayM && t.d === dd) cls += ' today';
        html += '<span class="' + cls + '">' + dd + '</span>';
      });
      html += '</div>';

      var bars = '';
      ranges.slice().sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : 0; })
        .forEach(function (r) {
          var s0 = dnum(r.start), e0 = dnum(r.end);
          var os = Math.max(s0, wkStart), oe = Math.min(e0, wkEnd);
          if (os > oe) return;
          var c1 = Math.round((os - wkStart) / 86400000);
          var c2 = Math.round((oe - wkStart) / 86400000);
          if (c1 < 0 || c2 > 6) return;
          var frag = (s0 < wkStart ? ' frag-l' : '') + (e0 > wkEnd ? ' frag-r' : '');
          bars += '<button type="button" class="stay-bar' + frag + '" data-range="' + esc(r.id) + '"' +
            ' style="grid-column:' + (c1 + 1) + ' / span ' + (c2 - c1 + 1) + ';background:' + esc(r.color || STAY_COLORS[0]) + '"' +
            ' title="' + esc(r.label || '') + '">' + esc(r.label || '') + '</button>';
        });
      if (bars) html += '<div class="stay-bars">' + bars + '</div>';
      html += '</div>';
    }

    if (stayAsk) {
      var ask = null;
      ranges.forEach(function (r) { if (String(r.id) === String(stayAsk)) ask = r; });
      if (ask) {
        html += '<div class="stay-ask"><span>' + esc(ask.label) + ' 기간을 지울까요?</span>' +
          '<button type="button" class="yes" data-stay-yes>예</button>' +
          '<button type="button" data-stay-no>아니오</button></div>';
      }
    }

    if (!ranges.length) {
      html += '<div class="stay-empty">+ 기간을 눌러 호실·예약 기간을 색으로 표시해 보세요</div>';
    } else {
      // 범례: 색 + 이름이 같은 기간은 한 칩으로 (삭제 버튼 없이 색 뜻만)
      var seenChip = {}, chips = [];
      ranges.slice().sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : 0; })
        .forEach(function (r) {
          var label = String(r.label || '');
          var color = r.color || STAY_COLORS[0];
          var k = color + '|' + label;
          if (seenChip[k]) return;
          seenChip[k] = 1;
          chips.push('<span class="stay-chip"><i style="background:' + esc(color) + '"></i>' + esc(label) + '</span>');
        });
      html += '<div class="stay-chips">' + chips.join('') + '</div>';
    }

    if (stayOpen) {
      var tdy = isoToday();
      html += '<form class="stay-form" id="stay-form" autocomplete="off">' +
        '<input type="text" name="label" placeholder="호실 · 제목 (예) B1208" maxlength="24">' +
        '<div class="row"><input type="date" name="start" value="' + tdy + '" aria-label="시작일">' +
        '<input type="date" name="end" value="' + tdy + '" aria-label="종료일"></div>' +
        '<div class="stay-colors">' + STAY_COLORS.map(function (c) {
          return '<button type="button" data-color="' + c + '" class="' + (stayColor === c ? 'on' : '') + '"' +
            ' style="background:' + c + '" aria-label="색 ' + c + '"></button>';
        }).join('') + '</div>' +
        '<div class="acts"><button type="button" class="cancel" data-stay-close>취소</button>' +
        '<button type="submit" class="save">추가</button></div>' +
        (ranges.length
          ? '<div class="stay-mlist"><div class="stay-mh">등록된 기간</div>' + ranges.map(function (r) {
              return '<div class="stay-mrow"><i style="background:' + esc(r.color || STAY_COLORS[0]) + '"></i>' +
                '<span class="stay-ml">' + esc(r.label || '') + '</span>' +
                '<span class="stay-md">' + ddmm(r.start) + '~' + ddmm(r.end) + '</span>' +
                '<button type="button" class="stay-mx" data-stay-del="' + esc(r.id) + '" aria-label="' + esc(r.label || '') + ' 삭제">×</button></div>';
            }).join('') + '</div>'
          : '') +
        '</form>';
    }

    box.innerHTML = html;
  }

  function isoToday() { var t = kst(); return t.y + '-' + pad2(t.m) + '-' + pad2(t.d); }

  var stayBox = el('stay-box');
  var stayManageBtn = document.querySelector('[data-stay-manage]');
  if (stayManageBtn) {
    stayManageBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      collState.m2 = true;
      applyColl('m2');
      try { sessionStorage.setItem('rlt.coll', JSON.stringify(collState)); } catch (err) {}
      stayOpen = true;
      stayAsk = null;
      paintStay();
      var box2 = el('stay-box');
      if (box2) setTimeout(function () { box2.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 40);
    });
  }
  if (stayBox) {
    stayBox.addEventListener('click', function (e) {
      var nav = e.target.closest('[data-stay-nav]');
      if (nav) {
        stayM += Number(nav.dataset.stayNav);
        if (stayM < 1) { stayM = 12; stayY--; }
        if (stayM > 12) { stayM = 1; stayY++; }
        paintStay();
        return;
      }
      if (e.target.closest('[data-stay-toggle]')) {
        stayOpen = !stayOpen; stayAsk = null; paintStay(); return;
      }
      if (e.target.closest('[data-stay-close]')) { stayOpen = false; paintStay(); return; }
      var col = e.target.closest('[data-color]');
      if (col) {
        stayColor = col.dataset.color;
        stayBox.querySelectorAll('[data-color]').forEach(function (b) {
          b.classList.toggle('on', b.dataset.color === stayColor);
        });
        return;
      }
      var bar = e.target.closest('[data-range]');
      if (bar) { stayAsk = bar.dataset.range; paintStay(); return; }
      var del = e.target.closest('[data-stay-del]');
      if (del) { stayAsk = del.dataset.stayDel; paintStay(); return; }
      if (e.target.closest('[data-stay-no]')) { stayAsk = null; paintStay(); return; }
      var yes = e.target.closest('[data-stay-yes]');
      if (yes && stayAsk) {
        staySave(stayAll().filter(function (r) { return String(r.id) !== String(stayAsk); }));
        stayAsk = null;
        paintStay();
        toast('기간을 지웠어요');
      }
    });

    stayBox.addEventListener('submit', function (e) {
      var form = e.target.closest('#stay-form');
      if (!form) return;
      e.preventDefault();
      var label = form.querySelector('[name="label"]').value.trim();
      var start = form.querySelector('[name="start"]').value;
      var end = form.querySelector('[name="end"]').value;
      if (!start || !end) { toast('시작일과 종료일을 넣어 주세요'); return; }
      if (dnum(end) < dnum(start)) { toast('종료일이 시작일보다 빨라요'); return; }
      var a = stayAll();
      a.push({
        id: 'stay' + Date.now(),
        label: label || (ddmm(start) + '~' + ddmm(end)),
        start: start, end: end, color: stayColor
      });
      staySave(a);
      stayOpen = false; stayAsk = null;
      paintStay();
      toast('기간을 추가했어요');
    });
    paintStay();
  }

  /* ---------- 달력 ---------- */
  var calY = null, calM = null, calSel = null;

  /* 내가 추가한 일정 — rlt.cal.events = { 'YYYY-MM-DD': [{id, t, c, tm, m}] } */
  var CAL_KEY = 'rlt.cal.events';
  function calAll() {
    var o;
    try { o = JSON.parse(ls(CAL_KEY) || '{}'); } catch (e) { o = null; }
    return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};
  }
  function calDate(y, m, d) { return y + '-' + pad2(m) + '-' + pad2(d); }
  function calFor(y, m, d) {
    var a = calAll()[calDate(y, m, d)];
    return Array.isArray(a) ? a.filter(function (x) { return x && x.t; }) : [];
  }
  function calSave(y, m, d, arr) {
    var o = calAll();
    if (arr && arr.length) o[calDate(y, m, d)] = arr;
    else delete o[calDate(y, m, d)];
    set(CAL_KEY, JSON.stringify(o));
  }

  /* 일정 색 — 확정 5가지: 일정(초록) · 기념일(파랑) · 이케바나(노랑) · 중요일정(빨강) · 청소(회색)
     내장 일정(기본 제공)은 이 5색에 섞이지 않도록 흰 점 + 회색 테두리로 그립니다. */
  var CAL_COLORS = [
    { k: 'green',  label: '일정',     hex: '#34C759' },
    { k: 'blue',   label: '기념일',   hex: '#007AFF' },
    { k: 'yellow', label: '이케바나', hex: '#F5B800' },
    { k: 'red',    label: '중요일정', hex: '#FF3B30' },
    { k: 'gray',   label: '청소',     hex: '#8E8E93' }
  ];
  var CAL_HEX = {}, CAL_RING = {};
  CAL_COLORS.forEach(function (c) { CAL_HEX[c.k] = c.hex; CAL_RING[c.k] = c.ring || ''; });
  /* 내장 일정 점 — 흰색 + 1px 회색 테두리 */
  var BASE_DOT = 'background:#FFFFFF;box-shadow:inset 0 0 0 1px #C7C7CC;';
  function calKey(c) {
    c = String(c || '');
    if (CAL_HEX[c]) return c;
    var lo = c.toLowerCase();
    if (lo === 'white' || lo === '#ffffff' || lo === '흰색') return 'green';   // 예전 '흰색 일정'은 초록 일정으로
    for (var i = 0; i < CAL_COLORS.length; i++) {
      if (CAL_COLORS[i].hex.toLowerCase() === lo) return CAL_COLORS[i].k;
    }
    return 'green';
  }
  function calDotStyle(c, size) {
    var k = calKey(c);
    return 'background:' + CAL_HEX[k] + ';' + (CAL_RING[k] ? 'box-shadow:inset 0 0 0 1px ' + CAL_RING[k] + ';' : '');
  }

  var CAL_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  var CAL_EDIT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16v4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="m14 6 4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var CAL_PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  (function initCal() {
    var t = kst();
    calY = t.y; calM = t.m; calSel = t.d;
  })();

  function paintCal() {
    var t = kst();
    var title = el('cal-title');
    if (title) title.innerHTML = calY + '년 ' + '<b>' + calM + '월</b>';
    var grid = el('cal-grid');
    if (!grid) return;
    var startWd = new Date(Date.UTC(calY, calM - 1, 1)).getUTCDay();
    var days = new Date(Date.UTC(calY, calM, 0)).getUTCDate();
    var html = '';
    for (var i = 0; i < startWd; i++) html += '<span class="cal-d blank"></span>';
    for (var d = 1; d <= days; d++) {
      var wd = (startWd + d - 1) % 7;
      var hasBase = EVENTS.some(function (e) { return e.y === calY && e.m === calM && e.d === d; });
      var mine = calFor(calY, calM, d);
      var isToday = (t.y === calY && t.m === calM && t.d === d);
      var cls = 'cal-d' + (wd === 0 ? ' sun' : '') + (wd === 6 ? ' sat' : '') +
        (isToday ? ' today' : '') + (calSel === d ? ' sel' : '');
      var dots = '';
      if (hasBase || mine.length) {
        var dl = [];
        if (hasBase) dl.push('<i class="dot" style="' + BASE_DOT + '"></i>');
        var seenC = {};
        for (var mi = 0; mi < mine.length && dl.length < 3; mi++) {
          var ck = calKey(mine[mi].c);
          if (seenC[ck]) continue;
          seenC[ck] = 1;
          dl.push('<i class="dot" style="' + calDotStyle(ck) + '"></i>');
        }
        dots = '<i class="dots">' + dl.join('') + '</i>';
      }
      html += '<button type="button" class="' + cls + '" data-day="' + d + '" aria-label="' + calM + '월 ' + d + '일">' +
        '<span>' + d + '</span>' + dots + '</button>';
    }
    grid.innerHTML = html;
    paintCalDetail();
  }

  function paintCalDetail() {
    var box = el('cal-detail');
    if (!box) return;
    if (calSel === null) {
      box.innerHTML = '<span class="cd-empty">날짜를 누르면 그날 일정을 보고 바로 추가할 수 있어요</span>';
      return;
    }
    var t = kst();
    var wd = new Date(Date.UTC(calY, calM - 1, calSel)).getUTCDay();
    var isToday = (t.y === calY && t.m === calM && t.d === calSel);
    var base = EVENTS.filter(function (e) { return e.y === calY && e.m === calM && e.d === calSel; });
    var mine = calFor(calY, calM, calSel);

    var html = '<div class="cd-head"><b>' + calM + '월 ' + calSel + '일</b>' +
      '<span class="cd-wd">' + WD[wd] + '요일</span>' +
      (isToday ? '<span class="cd-today">오늘</span>' : '') +
      '<button type="button" class="cd-plus" data-cadd="1" aria-label="이 날에 일정 추가">' + CAL_PLUS + '</button></div>';

    if (!base.length && !mine.length) {
      html += '<div class="cd-empty">아직 일정이 없어요 · 오른쪽 <b>+</b> 로 추가해 보세요</div>';
    } else {
      mine = mine.slice().sort(function (a, b) {
        if (!a.tm && b.tm) return -1;
        if (a.tm && !b.tm) return 1;
        return String(a.tm || '').localeCompare(String(b.tm || ''));
      });
      html += '<div class="cd-list">';
      html += base.map(function (e) {
        return '<div class="cev"><span class="cdt" style="' + BASE_DOT + '"></span><span class="ct">' + esc(e.t) + '</span>' +
          '<span class="cx">' + esc(e.x) + '</span></div>';
      }).join('');
      html += mine.map(function (e) {
        var memo = calMemo(e.m);
        return '<div class="cev mine"><span class="cdt" style="' + calDotStyle(e.c) + '"></span>' +
          (e.tm ? '<span class="ctm">' + esc(e.tm) + '</span>' : '') +
          '<span class="ctb"><span class="ct">' + esc(e.t) + '</span>' +
          (memo ? '<span class="cmemo">' + esc(memo) + '</span>' : '') + '</span>' +
          '<span class="cdacts">' +
          '<button type="button" class="cdi cdedit" data-cedit="' + esc(e.id) + '" aria-label="' + esc(e.t) + ' 수정">' + CAL_EDIT + '</button>' +
          '<button type="button" class="cdx" data-cdel="' + esc(e.id) + '" aria-label="' + esc(e.t) + ' 지우기">' + CAL_X + '</button>' +
          '</span></div>';
      }).join('');
      html += '</div>';
    }

    html += cpBlock(calDate(calY, calM, calSel));

    box.innerHTML = html;
  }

  /* 메모 — 여러 줄 그대로 두되 앞뒤 공백·빈 줄만 정리 */
  function calMemo(v) {
    return String(v == null ? '' : v).replace(/\r\n?/g, '\n').replace(/^\s+|\s+$/g, '');
  }

  function addCalEvent(text, color, time, memo) {
    if (calSel === null) return false;
    var arr = calFor(calY, calM, calSel);
    arr.push({
      id: String(Date.now()) + Math.random().toString(36).slice(2, 6),
      t: text, c: calKey(color), tm: time || '', m: calMemo(memo)
    });
    calSave(calY, calM, calSel, arr);
    return true;
  }

  function delCalEvent(id) {
    if (calSel === null) return;
    var arr = calFor(calY, calM, calSel).filter(function (x) { return String(x.id) !== String(id); });
    calSave(calY, calM, calSel, arr);
  }

  /* 수정 — id 는 그대로 두고 내용만 바꿔 저장(다른 폰에는 그 행의 변경으로 올라감) */
  function saveCalEvent(id, text, color, time, memo) {
    if (calSel === null) return false;
    var arr = calFor(calY, calM, calSel).slice();
    var next = { id: String(id), t: text, c: calKey(color), tm: time || '', m: calMemo(memo) };
    var hit = -1;
    for (var i = 0; i < arr.length; i++) if (String(arr[i].id) === String(id)) { hit = i; break; }
    if (hit >= 0) arr[hit] = next; else arr.push(next);
    calSave(calY, calM, calSel, arr);
    return true;
  }

  var calGrid = el('cal-grid');
  if (calGrid) {
    calGrid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-day]');
      if (!b) return;
      calSel = Number(b.dataset.day);
      paintCal();
    });
  }

  var calDetail = el('cal-detail');
  if (calDetail) {
    calDetail.addEventListener('click', function (e) {
      if (e.target.closest('[data-cadd]')) { openEvSheet(); return; }
      var eb = e.target.closest('[data-cedit]');
      if (eb) { openEvSheet(eb.getAttribute('data-cedit')); return; }
      var b = e.target.closest('[data-cdel]');
      if (!b) return;
      delCalEvent(b.getAttribute('data-cdel'));
      paintCal();
      toast('일정을 지웠어요');
    });
  }

  /* ---------- 새 일정 시트 ---------- */
  var evSheet = el('ev-sheet');
  var evColor = 'green';
  var evMode = 'none';
  var evEditId = null;   // 연필로 연 수정 중인 일정 id (새 일정이면 null)
  (function () {
    var last = ls('rlt.cal.color');
    if (last && CAL_HEX[last]) evColor = last;
  })();

  function paintEvCats() {
    var box = el('ev-cats');
    if (!box) return;
    box.innerHTML = CAL_COLORS.map(function (c) {
      return '<button type="button" class="ev-cat' + (c.k === evColor ? ' on' : '') + '" data-evcol="' + c.k + '">' +
        '<i style="' + calDotStyle(c.k) + '"></i>' + c.label + '</button>';
    }).join('');
  }

  function setEvMode(m, time) {
    evMode = (m === 'set') ? 'set' : 'none';
    Array.prototype.forEach.call(document.querySelectorAll('#ev-seg button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-tm') === evMode);
    });
    var box = el('ev-time-box');
    if (box) box.hidden = evMode !== 'set';
    var inp = el('ev-time');
    if (inp) {
      if (time) inp.value = String(time).slice(0, 5);
      if (!inp.value) inp.value = '09:00';
    }
  }

  function growEvMemo(mm) {
    mm = mm || el('ev-memo');
    if (!mm) return;
    mm.style.height = 'auto';
    mm.style.height = Math.min(132, Math.max(44, mm.scrollHeight)) + 'px';
  }

  function openEvSheet(editId) {
    if (calSel === null) { var t = kst(); calY = t.y; calM = t.m; calSel = t.d; }
    var wd = new Date(Date.UTC(calY, calM - 1, calSel)).getUTCDay();
    var dEl = el('ev-date');
    if (dEl) dEl.textContent = calY + '년 ' + calM + '월 ' + calSel + '일 (' + WD[wd] + ')';

    /* 수정 모드 — 그 일정의 지금 값을 그대로 채운다 */
    evEditId = null;
    var ev = null;
    if (editId) {
      var arr = calFor(calY, calM, calSel);
      for (var i = 0; i < arr.length; i++) {
        if (String(arr[i].id) === String(editId)) { ev = arr[i]; break; }
      }
      if (ev) evEditId = String(ev.id);
    }
    if (ev) {
      evColor = calKey(ev.c);
    } else {
      var last = ls('rlt.cal.color');
      evColor = (last && CAL_HEX[last]) ? last : 'green';
    }

    var ti = el('ev-title');
    if (ti) ti.value = ev ? ev.t : '';
    var mm = el('ev-memo');
    if (mm) mm.value = ev ? calMemo(ev.m) : '';
    paintEvCats();
    setEvMode(ev && ev.tm ? 'set' : 'none', ev ? ev.tm : '');

    var ttl = el('ev-sheet-title');
    if (ttl) ttl.textContent = evEditId ? '일정 수정' : '새 일정';
    var sv = el('ev-save');
    if (sv) sv.textContent = evEditId ? '저장' : '추가';
    var f = el('ev-form');
    if (f) f.setAttribute('aria-label', evEditId ? '일정 수정' : '새 일정');

    if (evSheet) {
      evSheet.classList.add('on');
      evSheet.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
    if (mm) growEvMemo(mm);   // 시트가 보인 뒤라야 여러 줄 메모 높이가 제대로 잡힘
    setTimeout(function () {
      try {
        if (ti) {
          ti.focus();
          if (ev) { var n = ti.value.length; ti.setSelectionRange(n, n); }
        }
      } catch (e) {}
    }, 230);
  }

  function closeEvSheet() {
    if (evSheet) {
      evSheet.classList.remove('on');
      evSheet.setAttribute('aria-hidden', 'true');
    }
    evEditId = null;
    document.body.style.overflow = '';
    try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
  }

  if (evSheet) {
    evSheet.addEventListener('click', function (e) {
      if (e.target.closest('[data-evcancel]')) { closeEvSheet(); return; }
      var b = e.target.closest('[data-evcol]');
      if (b) {
        evColor = calKey(b.getAttribute('data-evcol'));
        try { localStorage.setItem('rlt.cal.color', evColor); } catch (err) {}
        paintEvCats();
        return;
      }
      var s = e.target.closest('#ev-seg button');
      if (s) setEvMode(s.getAttribute('data-tm'));
    });

    var evForm = el('ev-form');
    if (el('ev-memo')) el('ev-memo').addEventListener('input', function () { growEvMemo(this); });
    if (evForm) evForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ti = el('ev-title');
      var text = ti ? ti.value.trim() : '';
      if (!text) { if (ti) ti.focus(); toast('제목을 적어 주세요'); return; }
      var time = '';
      if (evMode === 'set') {
        var inp = el('ev-time');
        time = (inp && inp.value) ? String(inp.value).slice(0, 5) : '';
      }
      var mm = el('ev-memo');
      var memo = calMemo(mm ? mm.value : '');
      var label = calM + '월 ' + calSel + '일';
      if (evEditId) {
        var editId = evEditId;
        if (!saveCalEvent(editId, text, evColor, time, memo)) return;
        closeEvSheet();
        paintCal();
        toast(label + ' 일정을 고쳤어요');
        return;
      }
      if (!addCalEvent(text, evColor, time, memo)) return;
      closeEvSheet();
      paintCal();
      toast(label + '에 일정을 추가했어요');
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && evSheet.classList.contains('on')) closeEvSheet();
    });
  }
  if (el('cal-prev')) {
    el('cal-prev').addEventListener('click', function () {
      calM--; if (calM < 1) { calM = 12; calY--; }
      calSel = null; paintCal();
    });
  }
  if (el('cal-next')) {
    el('cal-next').addEventListener('click', function () {
      calM++; if (calM > 12) { calM = 1; calY++; }
      calSel = null; paintCal();
    });
  }

  loadCoupang();

  /* ---------- 일기 ---------- */
  var diaryWho = 'miyeon';
  var diaryPhoto = '';
  var diaryAsk = null;

  function diaryAll() {
    var a;
    try { a = JSON.parse(ls(P.diary) || '[]'); } catch (e) { a = null; }
    return Array.isArray(a) ? a.filter(function (d) { return d && d.id; }) : [];
  }
  function diaryStore(a) {
    try { localStorage.setItem(P.diary, JSON.stringify(a)); syncLocalChange(P.diary); return true; }
    catch (e) { return false; }
  }

  /* ---------- 일기 사진 저장소 (IndexedDB) ----------
     사진 데이터를 localStorage(아이폰 5MB 안팎)에 그대로 넣으면 금방 차서
     "오래된 일기를 지워 달라"는 안내가 떠요. 그래서 사진은 IndexedDB 에 두고
     localStorage 에는 글과 사진 지문(phf)만 남깁니다. 서버(jodong_diary.photo)에는
     그대로 사진이 올라가므로, 폰을 바꿔도 일기는 사진까지 돌아옵니다. */
  var DPH_DB = 'rlt-media', DPH_STORE = 'diary';
  var dphCache = {};

  function dphOpen() {
    return new Promise(function (res, rej) {
      if (!window.indexedDB) { rej(new Error('no-idb')); return; }
      var rq = indexedDB.open(DPH_DB, 1);
      rq.onupgradeneeded = function () {
        try {
          if (!rq.result.objectStoreNames.contains(DPH_STORE)) rq.result.createObjectStore(DPH_STORE);
        } catch (e) {}
      };
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { rej(rq.error || new Error('idb')); };
    });
  }
  function dphPut(id, url) {
    id = String(id);
    if (!url) return Promise.resolve(false);
    dphCache[id] = url;
    return dphOpen().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction(DPH_STORE, 'readwrite');
        tx.objectStore(DPH_STORE).put(url, id);
        tx.oncomplete = function () { res(true); };
        tx.onerror = function () { rej(tx.error); };
        tx.onabort = function () { rej(tx.error); };
      });
    }).catch(function () { return false; });
  }
  function dphGet(id) {
    id = String(id);
    if (dphCache[id]) return Promise.resolve(dphCache[id]);
    return dphOpen().then(function (db) {
      return new Promise(function (res) {
        var tx = db.transaction(DPH_STORE, 'readonly');
        var rq = tx.objectStore(DPH_STORE).get(id);
        rq.onsuccess = function () {
          var v = rq.result || '';
          if (v) dphCache[id] = v;
          res(v);
        };
        rq.onerror = function () { res(''); };
      });
    }).catch(function () { return ''; });
  }
  function dphDel(id) {
    id = String(id);
    delete dphCache[id];
    return dphOpen().then(function (db) {
      return new Promise(function (res) {
        var tx = db.transaction(DPH_STORE, 'readwrite');
        tx.objectStore(DPH_STORE).delete(id);
        tx.oncomplete = function () { res(true); };
        tx.onerror = function () { res(false); };
      });
    }).catch(function () { return false; });
  }
  /* 사진 지문 — 사진 원본 없이도 '같은 사진인지' 비교하려고 */
  function dphFp(url) {
    if (!url) return '';
    var h = 5381, h2 = 0, i, c;
    for (i = 0; i < url.length; i++) {
      c = url.charCodeAt(i);
      h = ((h * 33) ^ c) >>> 0;
      h2 = (h2 + c * (i + 1)) >>> 0;
    }
    return url.length.toString(36) + '.' + h.toString(36) + '.' + h2.toString(36);
  }
  function dphFill(root) {
    var imgs = (root || document).querySelectorAll('img[data-dph]');
    if (!imgs.length) return;
    Array.prototype.forEach.call(imgs, function (img) {
      if (img.getAttribute('data-dph-done')) return;
      img.setAttribute('data-dph-done', '1');
      var id = img.getAttribute('data-dph');
      dphGet(id).then(function (url) {
        if (url) { img.src = url; return; }
        setTimeout(function () {
          dphGet(id).then(function (u2) { if (u2) img.src = u2; });
        }, 700);
      });
    });
  }
  /* 예전 버전이 localStorage 에 넣어 둔 사진을 IndexedDB 로 옮깁니다 (한 번만, 실패해도 그대로 둠) */
  function diaryMigratePhotos() {
    var a = diaryAll();
    var todo = a.filter(function (d) { return d.photo && String(d.photo).indexOf('data:') === 0; });
    if (!todo.length) return Promise.resolve();
    return Promise.all(todo.map(function (d) {
      return dphPut(d.id, d.photo).then(function (ok) { return ok ? String(d.id) : ''; });
    })).then(function (ids) {
      var moved = ids.filter(function (x) { return !!x; });
      if (!moved.length) return;
      var b = diaryAll();
      var changed = false;
      b.forEach(function (d) {
        if (moved.indexOf(String(d.id)) >= 0 && d.photo) {
          d.phf = d.phf || dphFp(d.photo);
          d.ph = 1;
          d.photo = '';
          changed = true;
        }
      });
      if (changed) { diaryStore(b); renderDiary(); }
    }).catch(function () {});
  }
  function dLabel(iso) {
    var p = String(iso).split('-');
    var y = +p[0], m = +p[1], d = +p[2];
    var wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    return { main: m + '월 ' + d + '일', wd: WD[wd] + '요일' };
  }
  /* 일기 카드 접기/펴기 — 펼친 카드는 세션 동안 기억 */
  var diaryOpen = {};
  var diaryEdit = null;        /* 수정 중인 일기 id */
  var diaryEditPhoto = '';     /* 수정 중 사진 (data URL) */
  var diaryEditMode = 'keep';  /* keep: 그대로 · new: 새 사진 · none: 사진 뺌 */
  try {
    var _do = JSON.parse(sessionStorage.getItem('rlt.dopen') || '{}');
    if (_do && typeof _do === 'object') diaryOpen = _do;
  } catch (e) {}
  function saveDiaryOpen() {
    try { sessionStorage.setItem('rlt.dopen', JSON.stringify(diaryOpen)); } catch (e) {}
  }

  function renderDiary() {
    var box = el('diary-feed');
    if (!box) return;
    var a = diaryAll().sort(function (x, y) {
      if (x.date !== y.date) return x.date < y.date ? 1 : -1;
      return (y.at || 0) - (x.at || 0);
    });
    if (!a.length) {
      box.innerHTML = '<div class="diary-empty">아직 남긴 일기가 없어요.<br>위에서 사진 한 장과 한 줄로 시작해 보세요.</div>';
      return;
    }
    // 날짜별로 묶어서 미연 칸 · 동화 칸을 나란히
    var days = [], byDay = {};
    a.forEach(function (d) {
      var day = String(d.date || '');
      if (!byDay[day]) { byDay[day] = { date: day, miyeon: [], dong: [] }; days.push(byDay[day]); }
      byDay[day][d.who === 'dong' ? 'dong' : 'miyeon'].push(d);
    });
    box.innerHTML = days.map(dayCardHTML).join('');
    dphFill(box);
  }

  function diaryTime(at) {
    try {
      var d = new Date(Number(at) || 0);
      return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    } catch (e) { return ''; }
  }

  function dayCardHTML(g) {
    var L = dLabel(g.date);
    var all = g.miyeon.concat(g.dong);
    var hasPhoto = all.some(function (d) { return !!d.photo || !!d.ph; });
    var editing = all.filter(function (d) { return diaryEdit === d.id; })[0];
    var open = (!!diaryOpen[g.date] || !!editing) && all.length > 0;
    var dots = '';
    if (g.miyeon.length) dots += '<i class="dot miyeon" title="미연 일기 있음"></i>';
    if (g.dong.length) dots += '<i class="dot dong" title="동화 일기 있음"></i>';
    var body = editing
      ? diaryEditHTML(editing)
      : '<div class="dpair">' + dcolHTML(g, 'miyeon') + dcolHTML(g, 'dong') + '</div>';
    return '<article class="dcard dc-acc' + (open ? ' open' : '') + '" data-dday="' + esc(g.date) + '">' +
      '<div class="dcard-head" role="button" tabindex="0" data-dacc="' + esc(g.date) + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<span class="dcard-date">' + L.main + '</span>' +
        '<span class="dcard-wd">' + L.wd + '</span>' +
        (dots ? '<span class="ddots">' + dots + '</span>' : '') +
        (hasPhoto ? '<span class="dc-ph" aria-label="사진 있음">' + CAM_I + '</span>' : '') +
        '<span class="dcgrow"></span>' +
        '<span class="dchev">' + CARET + '</span>' +
      '</div>' +
      '<div class="dcbody"><div class="dcbody-in"><div class="dcin">' + body + '</div></div></div>' +
      '</article>';
  }

  function dcolHTML(g, who) {
    var list = g[who];
    var label = who === 'dong' ? '동화' : '미연';
    var inner;
    if (!list.length) {
      inner = '<button type="button" class="dadd" data-dadd="' + who + '" data-ddate="' + esc(g.date) + '">＋ ' + label + ' 일기</button>';
    } else {
      inner = list.map(dentryHTML).join('');
    }
    return '<section class="dcol dcol-' + who + (list.length ? '' : ' is-empty') + '">' +
      '<div class="dcol-h"><span class="dcard-who ' + who + '">' + label + '</span></div>' +
      inner + '</section>';
  }

  function dentryHTML(d) {
    return '<div class="dentry" data-did="' + esc(d.id) + '">' +
      '<div class="dettop">' +
        '<span class="dtime">' + diaryTime(d.at) + '</span>' +
        '<button type="button" class="dico" data-dedit="' + esc(d.id) + '" aria-label="일기 수정">' + PENCIL + '</button>' +
        '<button type="button" class="dico dx" data-dask="' + esc(d.id) + '" aria-label="일기 삭제">×</button>' +
      '</div>' +
      (d.ph ? '<img class="dphoto" data-dph="' + esc(d.id) + '" alt="일기 사진">'
            : (d.photo ? '<img class="dphoto" src="' + d.photo + '" alt="일기 사진">' : '')) +
      (d.text ? '<p>' + esc(d.text) + '</p>' : '') +
      (diaryAsk === d.id
        ? '<div class="dcard-ask">지울까요?<button type="button" class="yes" data-dyes="' + esc(d.id) + '">예</button><button type="button" data-dno="1">아니오</button></div>'
        : '') +
      '</div>';
  }

  function diaryEditHTML(d) {
    var who = d.who === 'dong' ? 'dong' : 'miyeon';
    var label = who === 'dong' ? '동화' : '미연';
    var L = dLabel(d.date);
    var photo = diaryEditPhoto;
    return '<div class="dedit" data-dedit-id="' + esc(d.id) + '">' +
      '<div class="dedit-h"><span class="dcard-who ' + who + '">' + label + '</span>' +
        '<span class="dedit-t">' + L.main + ' 일기 수정</span></div>' +
      '<label class="dw-photo dedit-photo" for="dedit-file">' +
        '<input type="file" id="dedit-file" data-dphoto="' + esc(d.id) + '" accept="image/*" hidden>' +
        '<span class="dw-photo-empty"' + (photo ? ' hidden' : '') + '>' + CAM_I + ' 사진 추가</span>' +
        '<img class="dedit-img"' + (photo ? ' src="' + photo + '"' : ' hidden') + ' alt="일기 사진 미리보기">' +
        '<button type="button" class="dw-photo-x" data-dphoto-clear="1"' + (photo ? '' : ' hidden') + ' aria-label="사진 빼기">×</button>' +
      '</label>' +
      '<textarea class="dedit-text" rows="4" maxlength="1000" placeholder="일기 본문을 고쳐 보세요">' + esc(d.text || '') + '</textarea>' +
      '<div class="edit-row"><button type="button" data-dedit-cancel="1">취소</button>' +
        '<button type="button" class="save" data-dedit-save="' + esc(d.id) + '">저장</button></div>' +
      '</div>';
  }

  function setDiaryPhoto(url) {
    diaryPhoto = url || '';
    var img = el('diary-preview'), empty = el('diary-photo-empty'), x = el('diary-photo-x');
    if (!img) return;
    if (diaryPhoto) {
      img.src = diaryPhoto; img.hidden = false;
      if (empty) empty.hidden = true;
      if (x) x.hidden = false;
    } else {
      img.removeAttribute('src'); img.hidden = true;
      if (empty) empty.hidden = false;
      if (x) x.hidden = true;
    }
  }

  function compressImage(file, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        try {
          var maxW = 720;
          var scale = Math.min(1, maxW / img.width);
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var cv = document.createElement('canvas');
          cv.width = w; cv.height = h;
          var ctx = cv.getContext('2d');
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          cb(cv.toDataURL('image/jpeg', 0.72));
        } catch (err) { cb(null); }
      };
      img.onerror = function () { cb(null); };
      img.src = reader.result;
    };
    reader.onerror = function () { cb(null); };
    reader.readAsDataURL(file);
  }

  document.querySelectorAll('[data-author]').forEach(function (b) {
    b.addEventListener('click', function () {
      diaryWho = b.dataset.author === 'dong' ? 'dong' : 'miyeon';
      document.querySelectorAll('[data-author]').forEach(function (x) {
        x.classList.toggle('on', x.dataset.author === diaryWho);
      });
    });
  });
  if (el('diary-date')) el('diary-date').value = isoToday();

  if (el('diary-file')) {
    el('diary-file').addEventListener('change', function () {
      var f = el('diary-file').files && el('diary-file').files[0];
      if (!f) return;
      if (el('diary-hint')) el('diary-hint').textContent = '사진 줄이는 중…';
      compressImage(f, function (url) {
        if (el('diary-hint')) el('diary-hint').textContent = '사진은 최대 720px로 줄여 저장해요';
        if (!url) { toast('사진을 불러오지 못했어요'); return; }
        setDiaryPhoto(url);
      });
    });
  }
  if (el('diary-photo-x')) {
    el('diary-photo-x').addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setDiaryPhoto('');
      if (el('diary-file')) el('diary-file').value = '';
    });
  }
  if (el('diary-save')) {
    el('diary-save').addEventListener('click', function () {
      var text = el('diary-text').value.trim();
      var date = (el('diary-date') && el('diary-date').value) || isoToday();
      if (!text && !diaryPhoto) { toast('사진이나 한 줄이라도 남겨 주세요'); return; }
      var a = diaryAll();
      var id = 'd' + Date.now();
      var entry = { id: id, date: date, who: diaryWho, text: text, photo: '', at: Date.now() };
      if (diaryPhoto) {
        dphPut(id, diaryPhoto);            // 사진은 IndexedDB 로
        entry.ph = 1;
        entry.phf = dphFp(diaryPhoto);
      }
      a.push(entry);
      if (!diaryStore(a)) {
        // 공간이 모자라면, 동기화 서명(다시 만들어지는 값)을 비우고 한 번만 다시
        try { localStorage.removeItem('rlt.sync.sig'); } catch (e) {}
        if (!diaryStore(a)) { toast('일기를 저장하지 못했어요 · 잠시 뒤 다시 눌러 주세요'); return; }
      }
      el('diary-text').value = '';
      setDiaryPhoto('');
      if (el('diary-file')) el('diary-file').value = '';
      diaryAsk = null;
      diaryOpen[date] = 1;          // 방금 남긴 날짜는 펼쳐서 보여 줌
      saveDiaryOpen();
      renderDiary();
      toast('일기를 남겼어요');
    });
  }
  if (el('diary-feed')) {
    el('diary-feed').addEventListener('click', function (e) {
      var ask = e.target.closest('[data-dask]');
      var head = e.target.closest('[data-dacc]');
      if (ask) {
        e.stopPropagation();
        diaryAsk = ask.dataset.dask;
        if (head) { diaryOpen[head.dataset.dacc] = 1; saveDiaryOpen(); }
        renderDiary();
        return;
      }
      if (e.target.closest('[data-dno]')) { diaryAsk = null; renderDiary(); return; }
      var yes = e.target.closest('[data-dyes]');
      if (yes) {
        var id = yes.dataset.dyes;
        diaryStore(diaryAll().filter(function (d) { return String(d.id) !== String(id); }));
        dphDel(id);
        diaryAsk = null;
        if (diaryEdit === id) { diaryEdit = null; diaryEditPhoto = ''; diaryEditMode = 'keep'; }
        renderDiary();
        toast('일기를 지웠어요');
        return;
      }

      /* 수정 */
      var ed = e.target.closest('[data-dedit]');
      if (ed) {
        e.stopPropagation();
        var eid = ed.dataset.dedit;
        var rec = diaryAll().filter(function (d) { return String(d.id) === String(eid); })[0];
        if (!rec) return;
        diaryEdit = String(rec.id);
        diaryEditPhoto = rec.photo || '';
        diaryEditMode = 'keep';
        diaryOpen[String(rec.date)] = 1;
        saveDiaryOpen();
        renderDiary();
        if (rec.ph && !diaryEditPhoto) {
          // 사진이 IndexedDB 에 있으면 불러와서 미리보기를 보여 줍니다
          dphGet(rec.id).then(function (url) {
            if (diaryEdit !== String(rec.id) || diaryEditMode !== 'keep' || !url) return;
            diaryEditPhoto = url;
            var im = document.querySelector('.dedit-img');
            var em = document.querySelector('.dw-photo-empty');
            var xw = document.querySelector('.dedit-photo .dw-photo-x');
            if (im) { im.src = url; im.hidden = false; }
            if (em) em.hidden = true;
            if (xw) xw.hidden = false;
          });
        }
        var ta0 = document.querySelector('.dedit-text');
        if (ta0) { ta0.focus(); ta0.setSelectionRange(ta0.value.length, ta0.value.length); }
        return;
      }
      if (e.target.closest('[data-dedit-cancel]')) {
        diaryEdit = null; diaryEditPhoto = ''; diaryEditMode = 'keep'; renderDiary(); return;
      }
      var saveB = e.target.closest('[data-dedit-save]');
      if (saveB) {
        var sid = saveB.dataset.deditSave;
        var a2 = diaryAll();
        var r2 = a2.filter(function (d) { return String(d.id) === String(sid); })[0];
        if (!r2) { diaryEdit = null; diaryEditPhoto = ''; renderDiary(); return; }
        var ta1 = document.querySelector('.dedit-text');
        var txt = ta1 ? ta1.value.trim() : (r2.text || '');
        var hasPhoto2 = diaryEditMode === 'none'
          ? false
          : (diaryEditMode === 'new' ? !!diaryEditPhoto : !!(r2.ph || r2.photo));
        if (!txt && !hasPhoto2) { toast('사진이나 한 줄이라도 남겨 주세요'); if (ta1) ta1.focus(); return; }
        r2.text = txt;
        r2.editedAt = Date.now();
        if (diaryEditMode === 'none') {
          r2.photo = ''; r2.ph = 0; r2.phf = '';
          dphDel(r2.id);
        } else if (diaryEditMode === 'new' && diaryEditPhoto) {
          dphPut(r2.id, diaryEditPhoto);
          r2.photo = ''; r2.ph = 1; r2.phf = dphFp(diaryEditPhoto);
        }
        if (!diaryStore(a2)) { toast('일기를 고치지 못했어요 · 잠시 뒤 다시 눌러 주세요'); return; }
        diaryEdit = null; diaryEditPhoto = ''; diaryEditMode = 'keep';
        renderDiary();
        toast('일기를 고쳤어요');
        return;
      }
      var pcl = e.target.closest('[data-dphoto-clear]');
      if (pcl) {
        diaryEditPhoto = '';
        diaryEditMode = 'none';
        var lb = pcl.closest('.dedit-photo');
        if (lb) {
          var im = lb.querySelector('.dedit-img');
          var em = lb.querySelector('.dw-photo-empty');
          if (im) { im.removeAttribute('src'); im.hidden = true; }
          if (em) em.hidden = false;
        }
        pcl.hidden = true;
        return;
      }
      var addB = e.target.closest('[data-dadd]');
      if (addB) {
        var who2 = addB.dataset.dadd === 'dong' ? 'dong' : 'miyeon';
        diaryWho = who2;
        Array.prototype.forEach.call(document.querySelectorAll('[data-author]'), function (x) {
          x.classList.toggle('on', x.dataset.author === diaryWho);
        });
        if (el('diary-date')) el('diary-date').value = addB.dataset.ddate || isoToday();
        if (el('diary-text')) {
          el('diary-text').scrollIntoView({ behavior: 'smooth', block: 'center' });
          el('diary-text').focus();
        }
        return;
      }

      var dimg = e.target.closest('.dcard img');
      if (dimg) { openPhoto(dimg.getAttribute('src')); return; }
      if (head) {
        var did = head.dataset.dacc;
        if (diaryOpen[did]) delete diaryOpen[did]; else diaryOpen[did] = 1;
        saveDiaryOpen();
        var card = head.closest('.dc-acc');
        if (card) {
          card.classList.toggle('open', !!diaryOpen[did]);
          head.setAttribute('aria-expanded', diaryOpen[did] ? 'true' : 'false');
        }
      }
    });
    el('diary-feed').addEventListener('change', function (e) {
      var inp = e.target.closest('input[data-dphoto]');
      if (!inp) return;
      var file = inp.files && inp.files[0];
      inp.value = '';
      if (!file) return;
      toast('사진 줄이는 중…');
      compressImage(file, function (url) {
        if (!url) { toast('사진을 불러오지 못했어요'); return; }
        diaryEditPhoto = url;
        diaryEditMode = 'new';
        var lb = document.querySelector('.dedit-photo');
        if (!lb) return;
        var im = lb.querySelector('.dedit-img');
        var em = lb.querySelector('.dw-photo-empty');
        var x = lb.querySelector('.dw-photo-x');
        if (im) { im.src = url; im.hidden = false; }
        if (em) em.hidden = true;
        if (x) x.hidden = false;
      });
    });
    el('diary-feed').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('.dedit')) return;
      var head = e.target.closest('[data-dacc]');
      if (!head) return;
      e.preventDefault();
      head.click();
    });
  }
  renderDiary();

  /* ---------- 메모 ---------- */
  var memo = el('memo');
  var memoSaved = el('memo-saved');
  var memoTimer = null;
  if (memo) {
    var savedMemo = ls(P.memo);
    if (savedMemo !== null) memo.value = savedMemo;

    function autosize() {
      memo.style.height = 'auto';
      memo.style.height = Math.max(Number(memo.dataset.min || 132), memo.scrollHeight) + 'px';
    }
    autosize();

    function saveMemo() {
      set(P.memo, memo.value);
      var t = kst();
      if (memoSaved) memoSaved.textContent = t.hh + ':' + t.mm + ' 저장됨';
    }
    memo.addEventListener('input', function () {
      autosize();
      if (memoSaved) memoSaved.textContent = '저장 중…';
      clearTimeout(memoTimer);
      memoTimer = setTimeout(saveMemo, 400);
    });
    memo.addEventListener('blur', function () { clearTimeout(memoTimer); saveMemo(); });
    if (savedMemo && memoSaved) {
      var t0 = kst();
      memoSaved.textContent = t0.hh + ':' + t0.mm + ' 저장됨';
    }
  }

  /* ---------- 쿠팡 사입 순수익 계산기 ---------- */
  var SIZES = { small: 2000, mid: 2650, big: 3600 };
  var FEES = { home: 10.8, digital: 7.8 };
  var CP_DEF = {
    price: 12900, cost: 3500, qty: 100,
    size: 'mid', adMode: 'none', fee: 'home', feePct: 10.8, ship: 2650, adWon: 0
  };
  var CPD = {};
  Object.keys(CP_DEF).forEach(function (k) { CPD[k] = CP_DEF[k]; });

  function nf(n) { return (Math.round(n) || 0).toLocaleString('ko-KR'); }
  function sgn(n) { return n > 0 ? '+' : n < 0 ? '−' : ''; }
  function setVal(id, v) {
    var n = el(id);
    if (n && String(n.value) !== String(v)) n.value = v;
  }

  (function cpLoad() {
    var o = null;
    try { o = JSON.parse(ls(P.cpcalc + 'state') || 'null'); } catch (e) { o = null; }
    if (o && typeof o === 'object') {
      Object.keys(CP_DEF).forEach(function (k) {
        if (o[k] !== undefined && o[k] !== null) CPD[k] = o[k];
      });
    }
  })();
  function cpStore() { set(P.cpcalc + 'state', JSON.stringify(CPD)); }

  function cpSync() {
    if (CPD.size && SIZES[CPD.size] !== undefined) CPD.ship = SIZES[CPD.size];
    if (CPD.fee !== 'custom' && FEES[CPD.fee] !== undefined) CPD.feePct = FEES[CPD.fee];
    if (CPD.adMode === 'none') CPD.adWon = 0;
    else if (CPD.adMode === 'p10') CPD.adWon = Math.round(CPD.price * 0.1);
    else if (CPD.adMode === 'p20') CPD.adWon = Math.round(CPD.price * 0.2);
  }

  function cpPaint() {
    if (!el('cpp')) return;
    cpSync();

    setVal('cpp', CPD.price);
    setVal('cpc', CPD.cost);
    setVal('cpq', CPD.qty);
    setVal('cpf', CPD.feePct);
    setVal('cps', CPD.ship);
    setVal('cpa', CPD.adWon);

    document.querySelectorAll('[data-size]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.size === CPD.size);
    });
    document.querySelectorAll('[data-ad]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.ad === CPD.adMode);
    });
    document.querySelectorAll('[data-fee]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.fee === CPD.fee);
    });

    var fee = CPD.price * CPD.feePct / 100 * 1.1;
    var deduct = fee + CPD.ship + CPD.adWon;
    var settle = CPD.price - deduct;
    var unit = settle - CPD.cost;
    var total = unit * CPD.qty;
    var rate = CPD.price > 0 ? Math.round(unit / CPD.price * 100) : 0;

    var u = el('r-unit');
    if (u) {
      u.textContent = sgn(unit) + nf(Math.abs(unit)) + '원';
      u.className = 'v ' + (unit > 0 ? 'plus' : unit < 0 ? 'minus' : '');
    }
    var r = el('r-rate');
    if (r) {
      r.textContent = CPD.price > 0 ? ((rate < 0 ? '−' : '') + Math.abs(rate) + '%') : '—';
      r.className = 'v ' + (rate > 0 ? 'plus' : rate < 0 ? 'minus' : '');
    }
    if (el('r-qty')) el('r-qty').textContent = CPD.qty + '개';
    var p = el('r-profit');
    if (p) {
      p.textContent = sgn(total) + nf(Math.abs(total)) + '원';
      p.className = 'v ' + (total > 0 ? 'plus' : total < 0 ? 'minus' : '');
    }
    if (el('r-deduct')) el('r-deduct').textContent = '−' + nf(deduct) + '원';

    cpStore();
  }

  [['cpp', 'price'], ['cpc', 'cost'], ['cpq', 'qty']].forEach(function (pair) {
    var node = el(pair[0]);
    if (!node) return;
    node.addEventListener('input', function () {
      CPD[pair[1]] = Math.max(0, Number(node.value) || 0);
      cpPaint();
    });
  });
  if (el('cpf')) el('cpf').addEventListener('input', function () {
    CPD.fee = 'custom';
    CPD.feePct = Math.max(0, Number(el('cpf').value) || 0);
    cpPaint();
  });
  if (el('cps')) el('cps').addEventListener('input', function () {
    CPD.size = null;
    CPD.ship = Math.max(0, Number(el('cps').value) || 0);
    cpPaint();
  });
  if (el('cpa')) el('cpa').addEventListener('input', function () {
    CPD.adMode = 'won';
    CPD.adWon = Math.max(0, Number(el('cpa').value) || 0);
    cpPaint();
  });

  document.querySelectorAll('[data-size]').forEach(function (b) {
    b.addEventListener('click', function () { CPD.size = b.dataset.size; cpPaint(); });
  });
  document.querySelectorAll('[data-ad]').forEach(function (b) {
    b.addEventListener('click', function () { CPD.adMode = b.dataset.ad; cpPaint(); });
  });
  document.querySelectorAll('[data-fee]').forEach(function (b) {
    b.addEventListener('click', function () {
      CPD.fee = b.dataset.fee;
      if (FEES[CPD.fee] !== undefined) CPD.feePct = FEES[CPD.fee];
      cpPaint();
    });
  });
  if (el('calc-more')) {
    el('calc-more').addEventListener('click', function () {
      var body = el('calc-more-body');
      if (!body) return;
      var open = body.hidden;
      body.hidden = !open;
      el('calc-more').textContent = open ? '세부 값 접기' : '세부 값 수정';
    });
  }
  cpPaint();

  var calcSheet = el('calc-sheet');
  function openCalc() {
    if (!calcSheet) return;
    calcSheet.classList.add('on');
    calcSheet.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeCalc() {
    if (!calcSheet) return;
    calcSheet.classList.remove('on');
    calcSheet.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  if (el('open-calc')) el('open-calc').addEventListener('click', openCalc);
  if (calcSheet) {
    calcSheet.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) closeCalc();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && calcSheet && calcSheet.classList.contains('on')) closeCalc();
  });

  /* ---------- 일 / 생활 세그먼트 ---------- */
  var SEG_KEY = 'rlt.seg';
  var seg = 'work';
  try { seg = sessionStorage.getItem(SEG_KEY) || 'work'; } catch (e) {}

  function applySeg(v) {
    if (v !== 'life') v = 'work';
    seg = v;
    document.querySelectorAll('#view-both .seg-b').forEach(function (b) {
      var on = b.dataset.seg === v;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('#view-both .pane').forEach(function (p) {
      p.hidden = p.dataset.pane !== v;
    });
    try { sessionStorage.setItem(SEG_KEY, v); } catch (e) {}
    if (v === 'work') applyFilter(currentFilter);
    renderDone('both');
  }
  document.querySelectorAll('#view-both .seg-b').forEach(function (b) {
    b.addEventListener('click', function () { applySeg(b.dataset.seg); });
  });

  /* ---------- 동화 · 미연 [할일 | 생각함] 세그먼트 ---------- */
  var PSEG_VIEWS = ['dong', 'miyeon'];
  var psegState = { dong: 'todo', miyeon: 'todo' };
  PSEG_VIEWS.forEach(function (v) {
    try {
      if (sessionStorage.getItem('rlt.seg.' + v) === 'idea') psegState[v] = 'idea';
    } catch (e) {}
  });

  function applyPseg(v, mode) {
    if (mode !== 'idea') mode = 'todo';
    psegState[v] = mode;
    var root = document.querySelector('#view-' + v);
    if (!root) return;
    root.querySelectorAll('.seg-b').forEach(function (b) {
      var on = b.dataset.seg === mode;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    root.querySelectorAll('.pane').forEach(function (p) { p.hidden = p.dataset.pane !== mode; });
    try { sessionStorage.setItem('rlt.seg.' + v, mode); } catch (e) {}
    if (mode === 'idea') {
      var ta = root.querySelector('.pane[data-pane="idea"] textarea');
      if (ta) setTimeout(function () { autoGrowIdea(ta); }, 0);
    }
    try { sessionStorage.setItem('rlt.seg.' + v, mode); } catch (e) {}
  }
  PSEG_VIEWS.forEach(function (v) {
    var root = document.querySelector('#view-' + v);
    if (!root) return;
    root.querySelectorAll('.seg-b').forEach(function (b) {
      b.addEventListener('click', function () { applyPseg(v, b.dataset.seg); });
    });
    applyPseg(v, psegState[v]);
  });

  /* ---------- 필터 (조동이 탭) ---------- */
  var currentFilter = 'all';
  try { currentFilter = sessionStorage.getItem('rlt.filter') || 'all'; } catch (e) {}
  function applyFilter(f) {
    currentFilter = f;
    document.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('on', t.dataset.f === f); });
    document.querySelectorAll('#view-both .pane[data-pane="work"] .grid > .card').forEach(function (c) {
      c.classList.toggle('hidden', f !== 'all' && c.dataset.group !== f);
    });
    try { sessionStorage.setItem('rlt.filter', f); } catch (e) {}
  }
  if (el('filters')) {
    el('filters').addEventListener('click', function (e) {
      var t = e.target.closest('.tab');
      if (t) applyFilter(t.dataset.f);
    });
  }
  applyFilter(currentFilter);

  var filtersEl = el('filters');
  if (filtersEl) {
    var onScroll = function () { filtersEl.classList.toggle('stuck', window.scrollY > 6); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 화면 전환 (홈·조동이·동화·미연·조동이비서) ---------- */
  var VIEWS = ['home', 'both', 'dong', 'miyeon', 'pickle', 'diary'];
  var view = 'home';
  try { view = sessionStorage.getItem('rlt.view') || 'home'; } catch (e) {}
  if (VIEWS.indexOf(view) < 0) view = 'home';

  function applyView(v) {
    if (VIEWS.indexOf(v) < 0) v = 'home';
    view = v;
    document.body.dataset.view = v;
    document.querySelectorAll('.bnav').forEach(function (b) {
      var on = b.dataset.v === v;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    try { sessionStorage.setItem('rlt.view', v); } catch (e) {}
    if (v === 'home') paintCal();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.bnav').forEach(function (b) {
    b.addEventListener('click', function () { applyView(b.dataset.v); });
  });

  /* ---------- 복사 / 토스트 ---------- */
  function toast(msg) {
    var t = el('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('on'); }, 1900);
  }
  function fallback(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('복사가 안 됐어요. 길게 눌러 복사해 주세요.'); }
    document.body.removeChild(ta);
  }
  function copyText(text, okMsg) {
    var done = function () { toast(okMsg || '복사했어요 · 피클 대화에 붙여넣으면 돼요'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
    } else fallback(text, done);
  }
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () { copyText(b.dataset.copy); });
  });
  var copyMemoBtn = document.querySelector('[data-copy-memo]');
  if (copyMemoBtn && memo) {
    copyMemoBtn.addEventListener('click', function () {
      if (!memo.value.trim()) { toast('메모가 비어 있어요'); return; }
      copyText(memo.value, '메모를 복사했어요');
    });
  }

  /* ---------- 되돌리기 / 초기화 ---------- */
  if (el('restore-hidden')) {
    el('restore-hidden').addEventListener('click', function () {
      DEFAULTS.forEach(function (d) { rm(P.del + d.id); });
      renderAll();
      toast('기본 항목을 되돌렸어요');
    });
  }

  var resetArmed = false;
  if (el('reset')) {
    el('reset').addEventListener('click', function () {
      var b = this;
      if (!resetArmed) {
        resetArmed = true;
        b.textContent = '정말 전부 지울까요? 한 번 더 누르세요';
        b.classList.add('armed');
        setTimeout(function () {
          if (!resetArmed) return;
          resetArmed = false;
          b.textContent = '이 보드 처음 상태로';
          b.classList.remove('armed');
        }, 4000);
        return;
      }
      try {
        var kill = [];
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf('rlt.') === 0 && k.indexOf('rlt.sync.') !== 0) kill.push(k);
        }
        sync.applying = true;
        kill.forEach(function (k) { rm(k); });
        sync.applying = false;
        sync.sig = {}; sync.seen = {}; sync.pend = {};
        jsave(SK.sig, {}); jsave(SK.seen, {}); jsave(SK.pend, {});
        try { localStorage.removeItem(SK.cur); } catch (e) {}   // 다음 동기화 때 서버 내용을 다시 받아옴
      } catch (e) {}
      if (memo) { memo.value = ''; memo.style.height = '132px'; }
      if (memoSaved) memoSaved.textContent = '';
      Object.keys(CP_DEF).forEach(function (k) { CPD[k] = CP_DEF[k]; });
      cpPaint();
      renderAll();
      renderChase();
      resetArmed = false;
      b.textContent = '이 보드 처음 상태로';
      b.classList.remove('armed');
      toast('처음 상태로 돌렸어요');
    });
  }

  /* ============================================================
     함께 쓰기 · Supabase 동기화
     미연 폰 · 동화 폰 · AI 비서가 같은 보드를 봅니다.
     화면은 지금처럼 localStorage 를 그대로 쓰고,
     바뀐 것만 jodong_* 테이블로 올리고 2.5초마다 새 것을 받아옵니다.
     ============================================================ */
  var SYNC_URL = 'https://upkwqbooknasjqdjmjhb.supabase.co';
  var SYNC_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVwa3dxYm9va25hc2pxZGptamhiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3OTkzMTIsImV4cCI6MjExMTM3NTMxMn0.-pjM_D-mCs7JP88f2v-diApkl33GMHErG6l4JGPu0zQ';
  var SYNC_CODE = 'jodong2609';
  var SYNC_POLL = 2500;
  var SK = {
    sess: 'rlt.sync.sess', board: 'rlt.sync.board', sig: 'rlt.sync.sig',
    seen: 'rlt.sync.seen', cur: 'rlt.sync.cur', who: 'rlt.sync.who', pend: 'rlt.sync.pend',
    init: 'rlt.sync.init'
  };
  var TB = {
    todo: 'jodong_todos', cal: 'jodong_cal_events', stay: 'jodong_stay_ranges',
    diary: 'jodong_diary', month: 'jodong_month_todos', memo: 'jodong_memo'
  };
  var PK = {
    todo: 'board_id,id', cal: 'board_id,id', stay: 'board_id,id',
    diary: 'board_id,id', month: 'board_id,id', memo: 'board_id'
  };

  var sync = {
    ready: false, on: false, tok: null, uid: null, board: null, who: 'miyeon',
    sig: {}, seen: {}, pres: {}, pend: {}, applying: false,
    busy: false, pulling: false, changed: {}, applied: {}, retry: null
  };

  function jload(k, d) {
    try { var v = JSON.parse(ls(k) || 'null'); return (v === null || v === undefined) ? d : v; }
    catch (e) { return d; }
  }
  function jsave(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function syncWho() {
    var p = '';
    try { p = new URLSearchParams(location.search).get('who') || ''; } catch (e) {}
    if (/^(miyeon|dong|pickle)$/.test(p)) { try { localStorage.setItem(SK.who, p); } catch (e) {} return p; }
    var s = ls(SK.who);
    return /^(miyeon|dong|pickle)$/.test(s || '') ? s : 'miyeon';
  }

  function api(path, opt) {
    opt = opt || {};
    var h = { apikey: SYNC_KEY, 'Content-Type': 'application/json' };
    if (sync.tok) h.Authorization = 'Bearer ' + sync.tok;
    if (opt.headers) for (var k in opt.headers) h[k] = opt.headers[k];
    var body = (opt.body === undefined) ? undefined : JSON.stringify(opt.body);
    return fetch(SYNC_URL + path, { method: opt.method || 'GET', headers: h, body: body, cache: 'no-store' })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = null;
          try { j = t ? JSON.parse(t) : null; } catch (e) {}
          if (!r.ok) {
            var err = new Error((j && j.message) || ('HTTP ' + r.status));
            err.status = r.status;
            throw err;
          }
          return j;
        });
      });
  }

  function saveSession(j) {
    var old = jload(SK.sess, {}) || {};
    var s = {
      access_token: j.access_token,
      refresh_token: j.refresh_token || old.refresh_token || '',
      expires_at: j.expires_at || (Math.floor(Date.now() / 1000) + 1800),
      user_id: (j.user && j.user.id) || old.user_id || ''
    };
    jsave(SK.sess, s);
    sync.tok = s.access_token;
    sync.uid = s.user_id;
  }

  function anonSignIn() {
    return fetch(SYNC_URL + '/auth/v1/signup', {
      method: 'POST', headers: { apikey: SYNC_KEY, 'Content-Type': 'application/json' }, body: '{}'
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null;
        try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) {
          var err = new Error((j && (j.msg || j.message)) || ('HTTP ' + r.status));
          err.status = r.status;
          throw err;
        }
        return j;
      });
    }).then(function (j) {
      if (!j || !j.access_token) throw new Error('익명 로그인 실패');
      saveSession(j);
    });
  }

  function syncSession() {
    var s = jload(SK.sess, null);
    var now = Math.floor(Date.now() / 1000);
    if (s && s.access_token && Number(s.expires_at) - 120 > now) {
      sync.tok = s.access_token; sync.uid = s.user_id;
      return Promise.resolve();
    }
    if (s && s.refresh_token) {
      return fetch(SYNC_URL + '/auth/v1/token?grant_type=refresh_token', {
        method: 'POST', headers: { apikey: SYNC_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: s.refresh_token })
      }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { if (j && j.access_token) saveSession(j); else return anonSignIn(); })
        .catch(function () { return anonSignIn(); });
    }
    return anonSignIn();
  }

  function syncJoin() {
    var b = ls(SK.board);
    if (b) { sync.board = b; return Promise.resolve(); }
    return api('/rest/v1/rpc/jodong_join_board', {
      method: 'POST', body: { p_code: SYNC_CODE, p_nick: sync.who }
    }).then(function (row) {
      if (!row || !row.id) throw new Error('보드 연결 실패');
      sync.board = row.id;
      try { localStorage.setItem(SK.board, row.id); } catch (e) {}
    });
  }

  /* ---------- 행 모양 ---------- */
  function todoRow(id) {
    var def = null;
    DEFAULTS.some(function (d) { if (d.id === id) { def = d; return true; } });
    var it = null;
    if (!def) {
      try { it = JSON.parse(ls(P.item + id) || 'null'); } catch (e) { it = null; }
      if (!it) return null;
    }
    var t = def ? ls(P.text + id) : it.t;
    var m = def ? ls(P.meta + id) : it.m;
    return {
      board_id: sync.board, id: id,
      cat: def ? (def.g || '') : (it.g || 'personal'),
      owner: ownerOf(id),
      title: (t === null || t === '') ? (def ? def.t : (it.t || '')) : t,
      sub: (m === null) ? (def ? (def.m || '') : (it.m || '')) : m,
      detail: ls(P.det + id) || '',
      photo: def ? '' : (it.p || ''),
      done: ls(P.done + id) === '1',
      pinned: ls(P.pin + id) === '1',
      proposed: ls(P.prop + id) === '1',
      hidden: ls(P.del + id) === '1',
      created_by: sync.who
    };
  }

  function monthNow() { var t = kst(); return t.y + '-' + pad2(t.m); }

  function localRows(kind) {
    var out = [];
    var i, k;
    if (kind === 'todo') {
      var ids = DEFAULTS.map(function (d) { return d.id; });
      try {
        for (i = 0; i < localStorage.length; i++) {
          k = localStorage.key(i);
          if (k && k.indexOf(P.item) === 0) ids.push(k.slice(P.item.length));
        }
      } catch (e) {}
      ids.forEach(function (id) { var r = todoRow(id); if (r) out.push(r); });
    } else if (kind === 'cal') {
      var o = calAll();
      Object.keys(o).forEach(function (day) {
        (o[day] || []).forEach(function (e) {
          if (!e || !e.id || !e.t) return;
          out.push({ board_id: sync.board, id: String(e.id), day: day, title: e.t,
                     color: calKey(e.c), start_time: e.tm || '', memo: calMemo(e.m),
                     created_by: sync.who, hidden: false });
        });
      });
    } else if (kind === 'stay') {
      stayAll().forEach(function (r) {
        out.push({ board_id: sync.board, id: String(r.id), label: r.label || '',
                   start_date: r.start, end_date: r.end, color: r.color || STAY_COLORS[0],
                   created_by: sync.who, hidden: false });
      });
    } else if (kind === 'diary') {
      diaryAll().forEach(function (d) {
        var ph = d.photo || dphCache[String(d.id)] || '';
        var row = { board_id: sync.board, id: String(d.id), day: d.date,
                    author: d.who === 'dong' ? 'dong' : 'miyeon', body: d.text || '',
                    created_by: sync.who, hidden: false };
        if (ph) row.photo = ph;                        // 사진은 있을 때만 (없으면 서버 사진 유지)
        row.phf = d.phf || dphFp(ph);                  // 서명용 사진 지문
        out.push(row);
      });
    } else if (kind === 'month') {
      try {
        for (i = 0; i < localStorage.length; i++) {
          k = localStorage.key(i);
          if (!k || k.indexOf(P.month) !== 0) continue;
          var mon = k.slice(P.month.length);
          if (!/^\d{4}-\d{2}$/.test(mon)) continue;
          var arr = jload(k, []);
          if (!Array.isArray(arr)) continue;
          arr.forEach(function (it, idx) {
            if (!it || !it.id) return;
            out.push({ board_id: sync.board, id: String(it.id), month: mon, scope: 'month',
                       title: it.t || '', done: !!it.d, pos: idx, created_by: sync.who, hidden: false });
          });
        }
      } catch (e) {}
      // 오늘·이번 주는 달과 상관없이 rlt.month.scope 한 곳에 모여 있어요
      var so = loadScope();
      ['today', 'week'].forEach(function (sc) {
        (so[sc] || []).forEach(function (it, idx) {
          if (!it || !it.id) return;
          out.push({ board_id: sync.board, id: String(it.id), month: monthNow(), scope: sc,
                     title: it.t || '', done: !!it.d, pos: idx, created_by: sync.who, hidden: false });
        });
      });
    } else if (kind === 'memo') {
      out.push({ board_id: sync.board, body: (ls(P.memo) || ''), updated_by: sync.who });
    }
    return out;
  }

  /* 서명은 내용 해시로 짧게 — 사진·본문을 통째로 한 번 더 저장하면 저장소가 금방 참 */
  function sigHash(s) {
    var h = 2166136261, h2 = 5381, i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charCodeAt(i);
      h = ((h ^ c) * 16777619) >>> 0;
      h2 = ((h2 * 33) ^ c) >>> 0;
    }
    return s.length.toString(36) + ':' + h.toString(36) + '.' + h2.toString(36);
  }

  function rowSig(kind, r) {
    if (kind === 'memo') return 'memo|' + sigHash(String(r.body || ''));
    var o = {};
    Object.keys(r).forEach(function (k) {
      if (k !== 'updated_ms' && k !== 'updated_at' && k !== 'board_id' && k !== 'created_by') o[k] = r[k];
    });
    delete o.phf;
    if (kind === 'diary') {
      // 사진 원본 대신 지문으로 비교 (IndexedDB 에 있는 사진도 같은 값으로 취급)
      delete o.photo;
      o.phf = r.phf || dphFp(r.photo || '');
    }
    return sigHash(JSON.stringify(o));
  }

  /* ---------- 받기 ---------- */
  function syncApply(kind, r, first) {
    var id = String(kind === 'memo' ? 'memo' : r.id);
    var key = kind + ':' + id;
    if (!first && sync.pend[kind + '|' + id]) return;   // 내가 아직 못 올린 변경이 있으면 내 것 우선
    if (!first && sync.sig[key] === rowSig(kind, r)) return;  // 이미 같은 내용
    sync.applying = true;
    try { applyLocal(kind, r, id); } catch (e) {}
    sync.applying = false;
    sync.sig[key] = rowSig(kind, r);
    sync.applied[kind] = true;
    if (!sync.pres[kind]) sync.pres[kind] = {};
    sync.pres[kind][id] = 1;
    if (kind !== 'memo') {
      var seen = sync.seen[kind];
      if (!Array.isArray(seen)) seen = sync.seen[kind] = [];
      if (seen.indexOf(id) < 0) seen.push(id);   // 나중에 지워질 때 tombstone 을 보낼 수 있게
    }
  }

  function applyLocal(kind, r, id) {
    var i;
    if (kind === 'todo') {
      var builtin = DEFAULTS.some(function (d) { return d.id === id; });
      if (r.hidden) {
        set(P.del + id, '1');
        if (!builtin) rm(P.item + id);
        rm(P.done + id); rm(P.pin + id); rm(P.own + id); rm(P.prop + id); rm(P.by + id); rm(P.det + id);
      } else {
        rm(P.del + id);
        if (builtin) {
          if (r.title) set(P.text + id, r.title);
          if (r.sub) set(P.meta + id, r.sub); else rm(P.meta + id);
        } else {
          set(P.item + id, JSON.stringify({ g: r.cat || 'personal', t: r.title || '', m: r.sub || '', p: r.photo || '' }));
        }
        if (r.detail) set(P.det + id, r.detail); else rm(P.det + id);
        set(P.done + id, r.done ? '1' : '0');
        set(P.pin + id, r.pinned ? '1' : '0');
        set(P.own + id, OWNERS.indexOf(r.owner) >= 0 ? r.owner : 'both');
        if (r.proposed) {
          set(P.prop + id, '1');
          if (r.created_by) set(P.by + id, r.created_by);
        } else {
          rm(P.prop + id);
        }
      }
      return;
    }
    if (kind === 'cal') {
      var o = calAll();
      var day = String(r.day || '').slice(0, 10);
      if (!day) return;
      var arr = Array.isArray(o[day]) ? o[day].slice() : [];
      i = -1;
      for (var a = 0; a < arr.length; a++) if (String(arr[a].id) === id) i = a;
      if (r.hidden) { if (i >= 0) arr.splice(i, 1); }
      else if (i >= 0) arr[i] = { id: id, t: r.title || '', c: calKey(r.color), tm: r.start_time || '', m: calMemo(r.memo) };
      else arr.push({ id: id, t: r.title || '', c: calKey(r.color), tm: r.start_time || '', m: calMemo(r.memo) });
      if (arr.length) o[day] = arr; else delete o[day];
      set(CAL_KEY, JSON.stringify(o));
      return;
    }
    if (kind === 'stay') {
      var sr = stayAll().slice();
      i = -1;
      for (var b = 0; b < sr.length; b++) if (String(sr[b].id) === id) i = b;
      var obj = {
        id: id, label: r.label || '',
        start: String(r.start_date || '').slice(0, 10),
        end: String(r.end_date || '').slice(0, 10),
        color: r.color || STAY_COLORS[0]
      };
      if (r.hidden) { if (i >= 0) sr.splice(i, 1); }
      else if (i >= 0) sr[i] = obj;
      else sr.push(obj);
      staySave(sr);
      return;
    }
    if (kind === 'diary') {
      var ds = diaryAll().slice();
      i = -1;
      for (var c = 0; c < ds.length; c++) if (String(ds[c].id) === id) i = c;
      var dobj = {
        id: id, date: String(r.day || '').slice(0, 10),
        who: r.author === 'dong' ? 'dong' : 'miyeon',
        text: r.body || '', photo: '',
        at: Number(r.updated_ms) || 0
      };
      if (r.photo) {
        dphPut(id, r.photo);               // 사진은 IndexedDB 에 (localStorage 는 글만)
        dobj.ph = 1;
        dobj.phf = dphFp(r.photo);
      }
      if (r.hidden) { if (i >= 0) ds.splice(i, 1); dphDel(id); }
      else if (i >= 0) ds[i] = dobj;
      else ds.push(dobj);
      diaryStore(ds);
      return;
    }
    if (kind === 'month') {
      var sc = normScope(r.scope);
      if (sc !== 'month') {
        var sobj = loadScope();
        var sarr = (sobj[sc] || []).slice();
        i = -1;
        for (var s2 = 0; s2 < sarr.length; s2++) if (String(sarr[s2].id) === id) i = s2;
        var sit = { id: id, t: r.title || '', d: !!r.done };
        if (r.hidden) { if (i >= 0) sarr.splice(i, 1); }
        else if (i >= 0) sarr[i] = sit;
        else sarr.push(sit);
        sobj[sc] = sarr;
        // 오늘↔이번 주를 옮겨 간 항목이 두 칸에 같이 남지 않도록 반대쪽에서 뺍니다
        var other = sc === 'today' ? 'week' : 'today';
        sobj[other] = (sobj[other] || []).filter(function (x) { return String(x.id) !== id; });
        saveScope(sobj);
        return;
      }
      var mon = r.month || '';
      if (!/^\d{4}-\d{2}$/.test(String(mon))) mon = String(r.day || '').slice(0, 7);
      if (!/^\d{4}-\d{2}$/.test(String(mon))) return;
      var mk = P.month + mon;
      var ma = jload(mk, []);
      if (!Array.isArray(ma)) ma = [];
      i = -1;
      for (var d2 = 0; d2 < ma.length; d2++) if (String(ma[d2].id) === id) i = d2;
      var mobj = { id: id, t: r.title || '', d: !!r.done };
      if (r.hidden) { if (i >= 0) ma.splice(i, 1); }
      else if (i >= 0) ma[i] = mobj;
      else ma.push(mobj);
      set(mk, JSON.stringify(ma));
      return;
    }
    if (kind === 'memo') {
      var box = el('memo');
      var body = r.body || '';
      set(P.memo, body);
      if (box && document.activeElement !== box) {
        box.value = body;
        box.style.height = 'auto';
        box.style.height = Math.max(Number(box.dataset.min || 132), box.scrollHeight) + 'px';
      }
    }
  }

  function syncRender() {
    var a = sync.applied;
    sync.applied = {};
    if (a.todo) renderAll();
    if (a.month) { chaseRollover(); renderChase(); }
    if (a.diary) renderDiary();
    if (a.cal && document.body.dataset.view === 'home') paintCal();
    if (a.stay) paintStay();
  }

  function syncPull(first) {
    if (!sync.board) return Promise.resolve();
    var cur = first ? null : (ls(SK.cur) || null);
    if (first) sync.pres = {};
    var jobs = Object.keys(TB).map(function (kind) {
      var q = '/rest/v1/' + TB[kind] + '?board_id=eq.' + sync.board +
        '&select=*&order=updated_at.asc&limit=2000';
      if (cur && kind !== 'memo') q += '&updated_at=gte.' + encodeURIComponent(cur);
      return api(q).then(function (rows) { return { kind: kind, rows: rows || [] }; });
    });
    return Promise.all(jobs).then(function (res) {
      var next = cur;
      res.forEach(function (r) {
        r.rows.forEach(function (row) {
          syncApply(r.kind, row, !!first);
          if (!next || String(row.updated_at) >= String(next)) next = row.updated_at;
        });
      });
      if (next && String(next) !== String(cur)) { try { localStorage.setItem(SK.cur, next); } catch (e) {} }
      jsave(SK.sig, sync.sig);
      jsave(SK.seen, sync.seen);
      syncRender();
    });
  }

  /* ---------- 보내기 ---------- */
  function syncQueue(kind, row, id) {
    var key = kind + '|' + (id || 'memo');
    sync.pend[key] = { kind: kind, row: row };
  }

  function syncPushKind(kind) {
    if (!sync.board) return;
    var rows = localRows(kind);
    if (kind === 'memo') {
      if (rows[0] && sync.sig['memo:memo'] !== rowSig('memo', rows[0])) syncQueue('memo', rows[0], 'memo');
      return;
    }
    var nowIds = {};
    rows.forEach(function (r) {
      nowIds[r.id] = 1;
      var key = kind + ':' + r.id;
      if (sync.sig[key] === rowSig(kind, r)) return;
      syncQueue(kind, r, r.id);
    });
    // 서버 정책상 챙길 것(jodong_month_todos)은 hidden=true 를 쓸 수 없어(42501),
    // 지운 표시를 보내지 않습니다. 오늘 칸 정리는 만든 날(id 앞 13자리)로 두 기기가
    // 똑같이 판단하니, 지운 항목이 이 기기에서 되살아나지 않습니다.
    if (kind === 'month') return;
    (sync.seen[kind] || []).forEach(function (id) {
      if (!nowIds[id]) syncQueue(kind, { board_id: sync.board, id: id, hidden: true }, id);
    });
    var seenAll = {};
    (sync.seen[kind] || []).forEach(function (id) { seenAll[id] = 1; });
    Object.keys(nowIds).forEach(function (id) { seenAll[id] = 1; });
    sync.seen[kind] = Object.keys(seenAll);
    jsave(SK.seen, sync.seen);
  }

  function syncFlush() {
    if (!sync.ready || !sync.board || sync.busy) return Promise.resolve();
    var keys = Object.keys(sync.pend);
    if (!keys.length) return Promise.resolve();
    sync.busy = true;
    // 일기 사진은 IndexedDB 에 있으니, 보내기 전에 불러와 행에 붙입니다
    var prep = keys.map(function (k) {
      var p = sync.pend[k];
      if (!p || p.kind !== 'diary' || p.row.photo) return Promise.resolve();
      return dphGet(p.row.id).then(function (url) { if (url) p.row.photo = url; });
    });
    return Promise.all(prep).then(function () {
      var groups = {};
      keys.forEach(function (k) {
        var p = sync.pend[k];
        if (!p) return;
        delete sync.pend[k];
        var id = p.row.id || 'memo';
        var item = { key: p.kind + ':' + id, sig: rowSig(p.kind, p.row), row: p.row };
        delete p.row.phf;   // DB 컬럼이 아니라 서명 계산에만 쓰는 값
        // PostgREST 는 한 요청의 객체들이 같은 키를 가져야 해서, 키 모양별로 묶어 보낸다
        var shape = p.kind + '|' + Object.keys(p.row).sort().join(',');
        (groups[shape] = groups[shape] || { kind: p.kind, list: [] }).list.push(item);
      });
      var jobs = Object.keys(groups).map(function (g) {
        var kind = groups[g].kind;
        var list = groups[g].list;
        var ms = Date.now();
        var body = list.map(function (x) { x.row.updated_ms = ms; return x.row; });
        return api('/rest/v1/' + TB[kind] + '?on_conflict=' + PK[kind], {
          method: 'POST', body: body,
          headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }
        }).then(function () {
          list.forEach(function (x) { sync.sig[x.key] = x.sig; });
        }).catch(function (e) {
          list.forEach(function (x) {
            var id = x.row.id || 'memo';
            sync.pend[kind + '|' + id] = { kind: kind, row: x.row };
          });
          throw e;
        });
      });
      return Promise.all(jobs).then(function () {
        sync.busy = false;
        jsave(SK.sig, sync.sig);
        syncDot();
      }).catch(function () {
        sync.busy = false;
        jsave(SK.pend, sync.pend);
        syncDot();
      });
    });
  }

  /* ---------- 로컬 변경 → 올리기 ---------- */
  function syncLocalChange(k) {
    if (!sync || sync.applying || !sync.ready || !sync.board) return;
    if (typeof k !== 'string' || k.indexOf('rlt.') !== 0) return;
    if (k.indexOf('rlt.sync.') === 0 || k.indexOf(P.calc) === 0 || k.indexOf(P.cpcalc) === 0) return;
    var kind = null;
    if (k.indexOf(P.done) === 0 || k.indexOf(P.text) === 0 || k.indexOf(P.meta) === 0 ||
        k.indexOf(P.own) === 0 || k.indexOf(P.pin) === 0 || k.indexOf(P.del) === 0 ||
        k.indexOf(P.prop) === 0 || k.indexOf(P.item) === 0 || k.indexOf(P.det) === 0) kind = 'todo';
    else if (k === P.memo) kind = 'memo';
    else if (k === CAL_KEY) kind = 'cal';
    else if (k === STAY_KEY) kind = 'stay';
    else if (k === P.diary) kind = 'diary';
    else if (k.indexOf(P.month) === 0) kind = 'month';
    if (!kind) return;
    sync.changed[kind] = 1;
    syncPushKind(kind);
    clearTimeout(sync.pushT);
    sync.pushT = setTimeout(function () { syncFlush(); }, 350);
  }

  /* ---------- 상태 점 ---------- */
  function syncDot(state) {
    var d = el('sync-dot');
    var s = state || (sync.ready ? (Object.keys(sync.pend).length ? 'off' : 'on') : 'off');
    var line = el('share-line');
    var text = el('share-text');
    var msg = s === 'on' ? '미연 · 동화 · 조동이비서가 함께 쓰는 보드예요. 바뀐 내용은 몇 초 안에 서로에게 저장돼요.'
      : s === 'err' ? '지금 서버에 연결하지 못했어요. 이 기기에 저장해 두고 다시 연결을 시도합니다.'
      : '함께 쓰기 연결 중이에요…';
    if (line) line.className = 'share ' + (s === 'on' ? 'ok' : s === 'err' ? 'err' : 'off');
    if (text) text.textContent = msg;
    if (!d) return;
    d.className = 'sync-dot' + (s === 'on' ? ' on' : s === 'err' ? ' err' : s === 'off' ? ' off' : '');
    d.title = s === 'on' ? '함께 쓰기 연결됨' : s === 'err' ? '함께 쓰기 연결 안 됨' : '함께 쓰기 연결 중';
  }

  /* ---------- 시작·폴링 ---------- */
  function syncBootstrap(firstEver) {
    return syncSession().then(syncJoin).then(function () {
      if (Object.keys(sync.pend).length) return syncFlush();
    }).then(function () {
      return syncPull(firstEver).then(function () {
        sync.ready = true;
        try { localStorage.setItem(SK.init, '1'); } catch (e) {}
        // 연결 직후 이 기기와 서버를 한 번 맞춥니다.
        if (firstEver) {
          Object.keys(TB).forEach(function (kind) {
            if (kind === 'month') return;   // 챙길 것은 바로 아래에서 오늘·이번 주 칸만 맞춥니다
            var rows = localRows(kind);
            var pres = sync.pres[kind] || {};
            if (kind === 'memo') {
              if (rows[0] && !pres.memo) syncQueue('memo', rows[0], 'memo');
              return;
            }
            rows.forEach(function (r) {
              var key = kind + ':' + r.id;
              if (pres[r.id]) {
                // 서버에도 있는 항목 — 이 기기 내용이 다를 때만 올립니다
                if (sync.sig[key] !== rowSig(kind, r)) syncQueue(kind, r, r.id);
              } else syncQueue(kind, r, r.id);
            });
            var ids = rows.map(function (r) { return String(r.id); });
            Object.keys(pres).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
            sync.seen[kind] = ids;
          });
          jsave(SK.sig, sync.sig);
          jsave(SK.seen, sync.seen);
        }
        // 받아오기 전에 이 기기에서 바뀐 '오늘·이번 주' 칸(날이 바뀌어 정리한 결과)을 서버에도 올립니다.
        // 이번 달 칸은 건드리지 않아, 다른 기기가 있는 그대로의 순서를 지킵니다.
        localRows('month').forEach(function (r) {
          if (r.scope !== 'today' && r.scope !== 'week') return;
          var key = 'month:' + r.id;
          if (sync.sig[key] === rowSig('month', r)) return;
          syncQueue('month', r, r.id);
        });
        return syncFlush();
      });
    }).then(function () {
      sync.on = true;
      syncDot('on');
      offersPull();
    }).catch(function (e) {
      syncDot('err');
      clearTimeout(sync.retry);
      var slow = e && (e.status === 429 || e.status === 503 || /rate|too many/i.test(String(e.message || '')));
      sync.retry = setTimeout(function () {
        sync.ready = false; sync.on = false;
        syncBootstrap(!ls(SK.init));
      }, slow ? 60000 : 8000);
    });
  }

  function syncTick() {
    if (!sync.ready || sync.pulling || document.hidden) return;
    if (navigator.onLine === false) { syncDot('off'); return; }
    sync.pulling = true;
    syncPull(false).then(function () {
      chaseRolloverToast(chaseRollover());   // 열어 둔 사이 날이 바뀌었으면 여기서 정리
      return syncFlush();
    })
      .then(function () { sync.pulling = false; syncDot(); offersPull(); })
      .catch(function () { sync.pulling = false; syncDot('err'); });
  }

  var syncStarted = false;
  function syncStart() {
    if (syncStarted) return;
    syncStarted = true;
    sync.who = syncWho();
    sync.sig = jload(SK.sig, {}) || {};
    sync.seen = jload(SK.seen, {}) || {};
    sync.pend = jload(SK.pend, {}) || {};
    // 서버가 받아 주지 않는 챙길 것 지운 표시(month + hidden)는 대기열에서 빼 둡니다 (재시도만 반복)
    Object.keys(sync.pend).forEach(function (k) {
      var p = sync.pend[k];
      if (p && p.kind === 'month' && p.row && p.row.hidden) delete sync.pend[k];
    });
    var firstEver = !ls(SK.init);
    syncBootstrap(firstEver);
    setInterval(syncTick, SYNC_POLL);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && sync.ready) syncTick();
    });
    window.addEventListener('online', function () { if (sync.ready) syncTick(); });
  }

  /* ============================================================
     비서 능동 제안 (v24) · jodong_offers
     꼬미 · 동그리모비서가 "이거 어때요?" 하고 올려 둔 제안을
     앱을 열면 한 건 먼저 띄우고, 홈 위 배너로 나머지를 이어 봅니다.
     ============================================================ */
  var OFF_TARGET = { miyeon: '미연에게 제안', dong: '동화에게 제안', both: '조동이에게 제안' };
  var OFF_TONE = { miyeon: 'miyeon', dong: 'dong', both: 'both' };
  var offs = { all: [], pend: [], cur: null, last: '' };
  var OFF_AUTO = 'rlt.offer.auto';

  function offersMe() { return sync.who === 'dong' ? 'dong' : 'miyeon'; }

  function offersPull() {
    if (!sync.board || !sync.tok) return Promise.resolve();
    var me = offersMe();
    // 결정된 제안이 쌓여도 대기 제안이 밀리지 않게, 서버에서 pending 만 받는다
    return api('/rest/v1/jodong_offers?board_id=eq.' + sync.board +
               '&status=eq.pending&or=(target.eq.both,target.eq.' + me + ')' +
               '&select=*&order=created_at.desc&limit=100')
      .then(function (rows) {
        offs.all = rows || [];
        offs.pend = offs.all.filter(function (o) {
          return o.status === 'pending' && (o.target === 'both' || o.target === me);
        });
        offersPaint();
        offersAuto();
      })
      .catch(function () {});
  }

  function offersPaint() {
    var n = offs.pend.length;
    var modal = el('offer-modal');
    var open = !!modal && !modal.hidden;
    var bn = el('offer-banner');
    if (bn) {
      bn.hidden = !(n > 0 && (n >= 2 || !open));
      var num = el('offer-banner-n');
      if (num) num.textContent = n;
      var sub = el('offer-banner-sub');
      var top = offs.pend[0] || {};
      if (sub) sub.textContent = (top.title || '').slice(0, 60) || '골라뒀어요';
    }
    if (offs.cur) {
      var still = offs.pend.some(function (o) { return o.id === offs.cur.id; });
      if (!still) offersCloseDom();
    }
  }

  function offersAuto() {
    var modal = el('offer-modal');
    if (!offs.pend.length || !modal || !modal.hidden) return;
    var done = '';
    try { done = sessionStorage.getItem(OFF_AUTO) || ''; } catch (e) {}
    if (done === '1') return;
    try { sessionStorage.setItem(OFF_AUTO, '1'); } catch (e) {}
    offersOpen(offs.pend[0].id);
  }

  function offersOpen(id) {
    var o = null;
    offs.pend.some(function (x) { if (x.id === id) { o = x; return true; } });
    if (!o) return false;
    offs.cur = o;
    var card = el('offer-card');
    if (card) card.dataset.tone = OFF_TONE[o.target] || 'miyeon';
    var f = el('offer-from');
    if (f) f.textContent = (o.by_assistant || '꼬미') + '가 골라봤어요';
    var tg = el('offer-target');
    if (tg) tg.textContent = OFF_TARGET[o.target] || '조동이에게 제안';
    var ct = el('offer-cat');
    if (ct) { ct.textContent = o.category || '아이디어'; ct.hidden = !o.category; }
    var ti = el('offer-title');
    if (ti) ti.textContent = o.title || '제안';
    var bo = el('offer-body');
    if (bo) { bo.textContent = o.body || ''; bo.scrollTop = 0; }
    var more = el('offer-more');
    if (more) {
      var rest = offs.pend.length - 1;
      more.hidden = rest < 1;
      if (rest >= 1) more.textContent = '기다리는 제안 ' + rest + '건 · 홈 배너에서 이어 볼 수 있어요';
    }
    var modal = el('offer-modal');
    if (modal) { modal.hidden = false; modal.setAttribute('aria-hidden', 'false'); }
    document.body.classList.add('om-on');
    offersPaint();
    return true;
  }

  function offersCloseDom() {
    var modal = el('offer-modal');
    if (modal) { modal.hidden = true; modal.setAttribute('aria-hidden', 'true'); }
    document.body.classList.remove('om-on');
    if (offs.cur) offs.last = offs.cur.id;
    offs.cur = null;
  }

  function offersNext() {
    if (!offs.pend.length) return;
    var at = offs.cur && offs.cur.id ? offs.cur.id : offs.last;
    var i = 0;
    if (at) {
      for (var k = 0; k < offs.pend.length; k++) {
        if (offs.pend[k].id === at) { i = k + 1; break; }
      }
    }
    offersOpen(offs.pend[i % offs.pend.length].id);
  }

  function offersToIdea(o, me) {
    var key = String(Date.now());
    set(P.item + key, JSON.stringify({ g: 'idea', t: o.title || '제안', m: o.body || '' }));
    set(P.own + key, me);
    ideaOpen[key] = 1;
    saveIdeaOpen();
    renderAll();
  }

  function offersDecide(status) {
    var o = offs.cur;
    if (!o || !status) return;
    var me = offersMe();
    offs.pend = offs.pend.filter(function (x) { return x.id !== o.id; });
    offersCloseDom();
    offersPaint();

    api('/rest/v1/rpc/jodong_decide_offer', {
      method: 'POST',
      body: { p_code: SYNC_CODE, p_id: o.id, p_status: status, p_by: me }
    }).catch(function () {
      toast('연결이 잠깐 끊겼어요 · 조금 뒤에 다시 눌러 주세요');
    }).then(function () { offersPull(); });

    if (status === 'deferred') {
      offersToIdea(o, me);
      toast('생각함에 담아뒀어요 · 나중에 천천히 봐요');
    } else if (status === 'dismissed') {
      toast('ㅇㅋ, 이번 건은 그냥 넘어갈게요');
    } else {
      var body = String(o.body || '').trim();
      var text = '[제안 수락] ' + (o.title || '') + (body ? '\n' + body : '');
      copyText(text, '복사했어요! 피클 채팅에 붙여넣기 하시면 바로 이어서 진행할게요');
      setTimeout(function () { try { window.location.href = 'pickle://'; } catch (e) {} }, 900);
    }
  }

  function offersInit() {
    var bn = el('offer-banner');
    if (bn) bn.addEventListener('click', function () { offersNext(); });
    document.querySelectorAll('[data-offer-close]').forEach(function (x) {
      x.addEventListener('click', function () { offersCloseDom(); offersPaint(); });
    });
    document.querySelectorAll('[data-offer-act]').forEach(function (b) {
      b.addEventListener('click', function () { offersDecide(b.dataset.offerAct); });
    });
    document.addEventListener('keydown', function (e) {
      var m = el('offer-modal');
      if (e.key === 'Escape' && m && !m.hidden) { offersCloseDom(); offersPaint(); }
    });
  }

  /* ---------- 시작 ---------- */
  setupCollapsible();
  renderAll();
  chaseRolloverToast(chaseRollover());   // 자정이 지나 처음 열었으면 오늘 칸부터 정리
  renderChase();
  applySeg(seg);
  applyView(view);
  offersInit();
  syncStart();
  diaryMigratePhotos();
  linkifySoon();
  if (window.MutationObserver) {
    new MutationObserver(function () { linkifySoon(); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (memo) set(P.memo, memo.value); return; }
    paintDate();
    var t = kst();
    if (document.body.dataset.kday !== t.y + '-' + t.m + '-' + t.d) {
      document.body.dataset.kday = t.y + '-' + t.m + '-' + t.d;
      location.reload();
    }
    chaseRolloverToast(chaseRollover());
    renderChase();
    if (view === 'home') paintCal();
  });
  var bt = kst();
  document.body.dataset.kday = bt.y + '-' + bt.m + '-' + bt.d;

  /* 앱을 자정 너머로 열어 두어도 그 자리에서 오늘 칸이 정리되게 — 다음 자정에 한 번 깨웁니다 */
  function chaseMidnight() {
    var t = kst();
    var startMs = dayNum(t.y + '-' + pad2(t.m) + '-' + pad2(t.d)) - 9 * 3600000;   // 그날 0시(서울)
    var wait = 86400000 - ((Date.now() - startMs) % 86400000) + 1200;
    setTimeout(function () {
      paintDate();
      chaseRolloverToast(chaseRollover());
      renderChase();
      if (view === 'home') paintCal();
      chaseMidnight();
    }, wait);
  }
  chaseMidnight();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
