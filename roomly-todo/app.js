/* 조동이네 — 화면 4탭(홈·같이·동화·미연) 공통 동작
   저장 키는 기존과 동일한 rlt.* (그대로 이어짐) */
(function () {
  'use strict';

  /* ---------- 기본 항목 ---------- */
  var DEFAULTS = [
    { id: 'src1', g: 'sourcing', t: '위생도마 바코드 오류 소명 문의 642994500 답변 확인',
      m: '12/8 09:12 접수(신규) · 이천2 100세트 + 대구3 160세트 정상 입고 요청' },
    { id: 'src2', g: 'sourcing', t: '8282한중무역 100L·24칸 입고 추적',
      m: '12/8 일조라인 출고 → 12/9 출항 → 12/10(목) 인천 도착 예정' },
    { id: 'src3', g: 'sourcing', t: "위생도마 410세트 '2세트 3개' 옵션 재고 배분",
      m: '지금은 1세트 옵션에 몰려 있어 입고가 풀려도 2세트는 품절 위험' },
    { id: 'src4', g: 'sourcing', t: '룸리(Roomly) 실물 라벨 부착 사진 촬영',
      m: 'A4 라벨 시트 출력·부착 → 브랜드 등록용 사진' },
    { id: 'src5', g: 'sourcing', t: '나노유리 제모기 승인반려 사유 확인',
      m: '상품수정 화면이 빈 화면으로 떠 미확인 · 윙 상품관리 반려 1건' },
    { id: 'src6', g: 'sourcing', t: '네잎클로버 4잎 · 재활용봉투 재고 보충',
      m: '입고권장 43개 · 네잎 5잎·거울 2종 품절 정리는 덤' },

    { id: 'kuji1', g: 'kuji', t: '갤럭시아머니트리 카드사 심사 결과 확인',
      m: '12/2 서류 제출 · 10~15일 소요 → 12/12~17 회신 예상' },
    { id: 'kuji2', g: 'kuji', t: '다날 PASS 통신사 심사 결과 확인',
      m: '12/3 전자계약 · 1~2주 소요 → 12/10~17 회신 예상' },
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
    { id: 'chi2', g: 'chiikawa', t: '1차 당첨 발표 확인 (12/12 18:00)',
      m: 'LINE 알림 · 당첨되면 방문일·수량 확정' },
    { id: 'chi3', g: 'chiikawa', t: '2차 추첨 응모 (12/14 18:00 오픈 ~ 12/17)',
      m: '12/28~1/3 방문분 · 동업자 LINE 계정으로도 1매' },
    { id: 'chi4', g: 'chiikawa', t: '3차 추첨 응모 (12/21 18:00 오픈 ~ 12/24)',
      m: '1/4~1/11 방문분' },
    { id: 'chi5', g: 'chiikawa', t: '포코쿠지 경품 대리구매 최종 발주 확정',
      m: '대불 2,640엔 · 수국 2,420엔 · 엔×10 + 수고비 기준' }
  ];

  var GROUPS = ['sourcing', 'kuji', 'chiikawa'];
  var LISTS = GROUPS.concat(['etc']);
  var GROUP_LABEL = { sourcing: '사입', kuji: '포코쿠지', chiikawa: '치이카와' };
  var PEOPLE = ['dong', 'miyeon'];
  var OWNERS = ['both', 'dong', 'miyeon'];
  var OWNER_LABEL = { both: '같이', dong: '동화', miyeon: '미연' };

  var P = {
    done: 'rlt.done.', text: 'rlt.text.', meta: 'rlt.meta.', del: 'rlt.del.',
    item: 'rlt.item.', memo: 'rlt.memo', calc: 'rlt.calc.', own: 'rlt.owner.',
    month: 'rlt.month.'
  };

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function rm(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function el(id) { return document.getElementById(id); }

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
    return (v === 'dong' || v === 'miyeon') ? v : 'both';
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
        done: ls(P.done + id) === '1', own: ownerOf(id), custom: true
      });
    });
    return out;
  }

  function itemsFor(g) {
    return baseItems().filter(function (it) {
      if (it.own !== 'both') return false;
      if (g === 'etc') return GROUPS.indexOf(it.g) < 0;
      return it.g === g;
    });
  }
  function itemsForOwner(o) {
    return baseItems().filter(function (it) { return it.own === o; });
  }

  var editing = {};
  var confirming = {};
  var whoOpen = {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PENCIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16v4Z"/><path d="m14 6 4 4"/></svg>';
  var X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  function rowHTML(it, showGroup) {
    if (editing[it.id]) {
      return '<div class="edit" data-id="' + it.id + '">' +
        '<input class="e-t" value="' + esc(it.t) + '" maxlength="90" aria-label="할 일 제목">' +
        '<input class="e-m meta" value="' + esc(it.m) + '" maxlength="140" aria-label="메모">' +
        '<div class="edit-row"><button type="button" data-act="cancel">취소</button>' +
        '<button type="button" class="save" data-act="save">저장</button></div>' +
        '</div>';
    }
    var conf = confirming[it.id];
    var who = '<button type="button" class="who w-' + it.own + '" data-act="who" aria-expanded="' + (whoOpen[it.id] ? 'true' : 'false') + '" aria-label="담당 바꾸기">' + OWNER_LABEL[it.own] + '</button>';
    var meta = (showGroup && GROUP_LABEL[it.g] ? '<span class="gchip">' + GROUP_LABEL[it.g] + '</span>' : '') + esc(it.m);
    return '<div class="item' + (it.done ? ' done' : '') + '" data-id="' + it.id + '">' +
      '<button class="box" role="checkbox" aria-checked="' + (it.done ? 'true' : 'false') + '" data-act="toggle" aria-label="완료 표시">' + CHECK + '</button>' +
      '<div class="body"><div class="t">' + esc(it.t) + '</div>' + (meta ? '<div class="m">' + meta + '</div>' : '') + '</div>' +
      (conf
        ? '<div class="confirm">지울까요?<button type="button" class="yes" data-act="delete">예</button><button type="button" data-act="unask">아니오</button></div>'
        : '<div class="tools2">' + who +
          '<button class="ic" data-act="edit" aria-label="수정">' + PENCIL + '</button>' +
          '<button class="ic del" data-act="ask" aria-label="삭제">' + X + '</button></div>') +
      '</div>';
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

  function renderList(key) {
    var list = document.querySelector('.list[data-list="' + key + '"]');
    if (!list) return;
    var isPerson = PEOPLE.indexOf(key) >= 0;
    var items = isPerson ? itemsForOwner(key) : itemsFor(key);
    if (!items.length) {
      list.innerHTML = '<div class="empty">' + (isPerson
        ? OWNER_LABEL[key] + '에게 배정된 일이 아직 없어요. 위에서 새로 추가하거나, 같이 탭에서 담당을 옮겨 보세요.'
        : '아직 비어 있어요. 위에서 첫 항목을 더해 보세요.') + '</div>';
    } else {
      list.innerHTML = items.map(function (it) {
        return rowHTML(it, isPerson) + ownRow(it);
      }).join('');
    }
    var done = items.filter(function (i) { return i.done; }).length;
    var pct = items.length ? Math.round(done / items.length * 100) : 0;
    var fill = document.querySelector('[data-fill="' + key + '"]');
    if (fill) fill.style.width = pct + '%';
    var cnt = document.querySelector('[data-count="' + key + '"]');
    if (cnt) cnt.textContent = done + '/' + items.length;
    var nav = document.querySelector('[data-n="' + key + '"]');
    if (nav) nav.textContent = items.length - done;
    if (key === 'etc') {
      var card = el('etc-card');
      if (card) card.style.display = items.length ? '' : 'none';
    }
  }

  function renderAll() {
    LISTS.forEach(renderList);
    PEOPLE.forEach(renderList);

    // 하단 탭 남은 개수
    var all = baseItems();
    OWNERS.forEach(function (o) {
      var left = all.filter(function (it) { return it.own === o && !it.done; }).length;
      var b = document.querySelector('[data-badge="' + o + '"]');
      if (b) b.textContent = left ? String(left) : '';
    });

    var hidden = 0;
    DEFAULTS.forEach(function (d) { if (ls(P.del + d.id) === '1') hidden++; });
    if (el('restore-hidden')) el('restore-hidden').hidden = hidden === 0;
  }

  /* ---------- 항목 조작 (같이 카드 + 동화/미연 목록) ---------- */
  function listClick(e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var list = e.currentTarget;
    var row = btn.closest('[data-id]');
    if (!row) return;
    var id = row.dataset.id;
    var key = list.dataset.list;
    var act = btn.dataset.act;
    var isPerson = PEOPLE.indexOf(key) >= 0;

    if (act === 'toggle') {
      var on = btn.getAttribute('aria-checked') === 'true';
      set(P.done + id, on ? '0' : '1');
      renderAll();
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
      toast(to === 'both' ? '같이 탭으로 옮겼어요' : OWNER_LABEL[to] + ' 탭으로 옮겼어요');
      return;
    }
    if (act === 'edit') {
      editing[id] = true; renderList(key);
      var box = document.querySelector('.list[data-list="' + key + '"] .edit[data-id="' + id + '"]');
      if (box) { var input = box.querySelector('.e-t'); input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
      return;
    }
    if (act === 'ask') { confirming[id] = true; renderList(key); return; }
    if (act === 'unask') { delete confirming[id]; renderList(key); return; }
    if (act === 'delete') {
      delete confirming[id];
      var isBuiltin = DEFAULTS.some(function (d) { return d.id === id; });
      if (isBuiltin) { set(P.del + id, '1'); rm(P.done + id); }
      else { rm(P.item + id); rm(P.done + id); }
      rm(P.own + id);
      renderAll();
      toast('지웠어요');
      return;
    }
    if (act === 'cancel') { delete editing[id]; renderList(key); return; }
    if (act === 'save') {
      var tEl = row.querySelector('.e-t');
      var mEl = row.querySelector('.e-m');
      var t = tEl.value.trim();
      var m = mEl.value.trim();
      if (!t) { tEl.focus(); return; }
      var isB = DEFAULTS.some(function (d) { return d.id === id; });
      if (isB) { set(P.text + id, t); set(P.meta + id, m); }
      else {
        var o = JSON.parse(ls(P.item + id) || '{}');
        o.t = t; o.m = m;
        set(P.item + id, JSON.stringify(o));
      }
      delete editing[id];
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

  /* ---------- 항목 추가 ---------- */
  document.querySelectorAll('form[data-add]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input');
      var text = input.value.trim();
      if (!text) { input.focus(); return; }
      var g = form.dataset.add;
      if (g === 'both') g = (el('both-cat') && el('both-cat').value) || 'sourcing';
      var isPerson = PEOPLE.indexOf(g) >= 0;
      var key = String(Date.now());
      set(P.item + key, JSON.stringify({ g: isPerson ? 'personal' : g, t: text, m: '' }));
      if (isPerson) set(P.own + key, g);
      input.value = '';
      renderAll();
      input.blur();
      toast(isPerson ? OWNER_LABEL[g] + ' 탭에 추가했어요' : '추가했어요');
    });
  });

  /* ---------- 이번 달 챙길 것 ---------- */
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

  function renderMonth() {
    var box = el('month-list');
    if (!box) return;
    var a = loadMonth();
    if (!a.length) {
      box.innerHTML = '<div class="empty">이번 달에 챙길 것을 적어 두세요. 예) 인감증명서 떼기 · 빌게이트 12/16</div>';
    } else {
      box.innerHTML = a.map(function (it) {
        return '<div class="item' + (it.d ? ' done' : '') + '" data-mid="' + it.id + '">' +
          '<button class="box" role="checkbox" aria-checked="' + (it.d ? 'true' : 'false') + '" data-mact="toggle" aria-label="완료 표시">' + CHECK + '</button>' +
          '<div class="body"><div class="t">' + esc(it.t) + '</div></div>' +
          '<div class="tools2"><button class="ic del" data-mact="del" aria-label="삭제">' + X + '</button></div>' +
          '</div>';
      }).join('');
    }
    var done = a.filter(function (i) { return i.d; }).length;
    var tag = el('month-count');
    if (tag) tag.textContent = a.length ? done + '/' + a.length : '비어 있음';
  }

  var monthList = el('month-list');
  if (monthList) {
    monthList.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-mact]');
      if (!btn) return;
      var row = btn.closest('[data-mid]');
      if (!row) return;
      var id = row.dataset.mid;
      var a = loadMonth();
      var i = a.findIndex(function (x) { return x.id === id; });
      if (i < 0) return;
      if (btn.dataset.mact === 'toggle') a[i].d = !a[i].d;
      else a.splice(i, 1);
      saveMonth(a);
      renderMonth();
    });
  }

  var monthForm = el('month-add');
  if (monthForm) {
    monthForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = monthForm.querySelector('input');
      var text = input.value.trim();
      if (!text) { input.focus(); return; }
      var a = loadMonth();
      a.push({ id: String(Date.now()), t: text, d: false });
      saveMonth(a);
      input.value = '';
      input.blur();
      renderMonth();
      toast('이번 달 목록에 넣었어요');
    });
  }

  /* ---------- 달력 ---------- */
  var calY = null, calM = null, calSel = null;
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
      var has = EVENTS.some(function (e) { return e.y === calY && e.m === calM && e.d === d; });
      var isToday = (t.y === calY && t.m === calM && t.d === d);
      var cls = 'cal-d' + (wd === 0 ? ' sun' : '') + (wd === 6 ? ' sat' : '') +
        (isToday ? ' today' : '') + (calSel === d ? ' sel' : '');
      html += '<button type="button" class="' + cls + '" data-day="' + d + '">' +
        '<span>' + d + '</span>' + (has ? '<i class="dot"></i>' : '') + '</button>';
    }
    grid.innerHTML = html;
    paintCalDetail();
  }

  function paintCalDetail() {
    var box = el('cal-detail');
    if (!box) return;
    if (calSel === null) { box.innerHTML = '날짜를 누르면 그날 일정이 보여요'; return; }
    var t = kst();
    var label = (t.y === calY && t.m === calM && t.d === calSel) ? '오늘 · ' : '';
    var evs = EVENTS.filter(function (e) { return e.y === calY && e.m === calM && e.d === calSel; });
    var head = '<b>' + calM + '월 ' + calSel + '일</b>';
    if (!evs.length) { box.innerHTML = head + ' · 일정 없음'; return; }
    box.innerHTML = head + evs.map(function (e) {
      return '<div class="cev"><span>' + e.t + '</span><span class="cx">' + e.x + '</span></div>';
    }).join('');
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

  /* ---------- 사입 계산기 ---------- */
  var CALC = ['cy', 'cf', 'cq', 'cs'];
  function nf(n) { return (Math.round(n) || 0).toLocaleString('ko-KR'); }
  function calc() {
    if (!el('cy')) return;
    var yen = Number(el('cy').value) || 0;
    var fee = Number(el('cf').value) || 0;
    var qty = Number(el('cq').value) || 0;
    var sell = Number(el('cs').value) || 0;
    var unit = yen * 10 + fee;
    var margin = sell - unit;
    if (el('r-unit')) el('r-unit').textContent = nf(unit) + '원';
    var mEl = el('r-margin');
    if (mEl) {
      mEl.textContent = (margin > 0 ? '+' : margin < 0 ? '−' : '') + nf(Math.abs(margin)) + '원';
      mEl.className = 'v ' + (margin >= 0 ? 'plus' : 'minus');
    }
    if (el('r-total')) el('r-total').textContent = nf(unit * qty) + '원';
    var pEl = el('r-profit');
    if (pEl) {
      pEl.textContent = (margin >= 0 ? '+' : '−') + nf(Math.abs(margin) * qty) + '원';
      pEl.className = 'v ' + (margin >= 0 ? 'plus' : 'minus');
    }
    if (el('r-rate')) el('r-rate').textContent = sell > 0 ? Math.round(margin / sell * 100) + '%' : '—';
  }
  CALC.forEach(function (id) {
    var node = el(id);
    if (!node) return;
    var v = ls(P.calc + id);
    if (v !== null && v !== '') node.value = v;
    node.addEventListener('input', function () { set(P.calc + id, node.value); calc(); });
  });
  calc();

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

  /* ---------- 필터 (같이 탭) ---------- */
  var currentFilter = 'all';
  try { currentFilter = sessionStorage.getItem('rlt.filter') || 'all'; } catch (e) {}
  function applyFilter(f) {
    currentFilter = f;
    document.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('on', t.dataset.f === f); });
    document.querySelectorAll('.grid > .card').forEach(function (c) {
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

  /* ---------- 화면 전환 (홈·같이·동화·미연) ---------- */
  var VIEWS = ['home', 'both', 'dong', 'miyeon'];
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
          if (k && k.indexOf('rlt.') === 0) kill.push(k);
        }
        kill.forEach(function (k) { rm(k); });
      } catch (e) {}
      if (memo) { memo.value = ''; memo.style.height = '132px'; }
      if (memoSaved) memoSaved.textContent = '';
      [['cy', '2420'], ['cf', '1500'], ['cq', '20'], ['cs', '38000']].forEach(function (p) {
        if (el(p[0])) el(p[0]).value = p[1];
      });
      calc();
      renderAll();
      renderMonth();
      resetArmed = false;
      b.textContent = '이 보드 처음 상태로';
      b.classList.remove('armed');
      toast('처음 상태로 돌렸어요');
    });
  }

  /* ---------- 시작 ---------- */
  renderAll();
  renderMonth();
  applyView(view);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (memo) set(P.memo, memo.value); return; }
    paintDate();
    var t = kst();
    if (document.body.dataset.kday !== t.y + '-' + t.m + '-' + t.d) {
      document.body.dataset.kday = t.y + '-' + t.m + '-' + t.d;
      location.reload();
    }
    if (view === 'home') paintCal();
  });
  var bt = kst();
  document.body.dataset.kday = bt.y + '-' + bt.m + '-' + bt.d;

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
