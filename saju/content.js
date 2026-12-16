/* ============================================================
   홍연당(紅緣堂) — content.js  (v6 · 2026-12-16)
   · 말투: 연지(시크 직설 반말) / 월하(구수 능글 반말) / 서방(다정 해요체)
   · 구조: 공통 무료 01~04장 + 상품별 본편 05~N장(총 10·12장)
   · 상대 원국 미입력 분기에서는 '상대'·'두 사람' 문구를 만들지 않는다.
   ============================================================ */
(function (global) {
  'use strict';
  var E = global.HYEngine;

  /* ---------------------------------------------------------
     0. 말투 도우미
     문장을 세 사람이 같이 쓰는 자리: 서술어만 캐릭터별로 갈아 끼운다.
     --------------------------------------------------------- */
  function tk(c) { return c.tone.key; }
  function L(c, y, w, s) { var k = tk(c); return k === 'wolha' ? w : (k === 'seobang' ? s : y); }
  function pp(c, y, w, s) { return '<p>' + L(c, y, w, s) + '</p>'; }
  function jong(w) {
    var s = String(w).replace(/\s/g, '').replace(/[)"'”’\]]+$/, '');
    var code = s.charCodeAt(s.length - 1) - 0xAC00;
    return code >= 0 && code < 11172 && (code % 28) !== 0;
  }
  function cp(c, stem) {
    var k = tk(c);
    if (k === 'wolha') return stem + '일세';
    if (k === 'seobang') return stem + (jong(stem) ? '이에요' : '예요');
    return stem + (jong(stem) ? '이야' : '야');
  }
  function np(c, stem) { return '<p>' + cp(c, stem) + '.</p>'; }

  /* ---------------------------------------------------------
     1. 일간(日干) — 명사형으로 적는다(문장 끝은 캐릭터가 붙인다)
     --------------------------------------------------------- */
  var ILGAN = {
    0: { han: '甲', ko: '갑목', img: '큰 나무', core: '마음을 정하면 위로만 자라는 쪽', after: '미련을 미련이라 부르지 않고 "아직 안 끝난 일"이라고 우기는 편', need: '흔들리지 않는다는 확신 한마디', shadow: '네가 기대는 순간 사랑이 의무로 바뀌는 결', talk: '결론부터 말하고, 그 결론에 자기가 먼저 다치는 말투' },
    1: { han: '乙', ko: '을목', img: '풀과 덩굴', core: '상대에게 감기면서 사랑하는 쪽', after: '그 사람이 좋아하던 걸 계속 사는 편. 편의점에서 손이 먼저 가는 쪽', need: '여기 붙어 있어도 된다는 말 한마디', shadow: '싫은 말을 삼키다가 어느 날 조용히 사라지는 결', talk: '부드럽게 말하다가 마지막 한마디만 남기고 끊는 말투' },
    2: { han: '丙', ko: '병화', img: '한낮의 해', core: '좋으면 좋다고 바로 말하는 쪽', after: '아픈 것도 아픈데, 다시 연락하는 쪽도 자기인 편', need: '네가 반응해 준다는 신호', shadow: '기분이 사랑의 온도를 정하는 결', talk: '말이 빨라서 그 속도가 그 사람한테 재촉으로 들리는 말투' },
    3: { han: '丁', ko: '정화', img: '촛불', core: '한 사람에게 오래, 조용히 타는 쪽', after: '그 사람 이름만 들어도 새벽에 눈이 떠지는 편. 그걸 아무한테도 말 안 하는 쪽', need: '조용한 확신, 그리고 반복되는 애정 표현', shadow: '확신이 없으면 혼자 결론 내고 혼자 아픈 결', talk: '말수는 적은데 한번 한 말은 오래 가는 말투' },
    4: { han: '戊', ko: '무토', img: '산', core: '사랑을 말로 안 하고 혼자 다 짊어지는 쪽', after: '티를 안 내는 편. 대신 그 사람이 쓰던 컵을 못 버리는 쪽', need: '네가 먼저 말해 주는 것', shadow: '서운함을 쌓아 두다가 어느 날 성벽처럼 닫는 결', talk: '하고 싶은 말의 절반만 하고 나머지 절반은 표정으로 하는 말투' },
    5: { han: '己', ko: '기토', img: '논과 밭', core: '챙기는 게 곧 사랑인 쪽', after: '잘 지내는지 계속 보는 편. 안부를 물을 명분을 만드는 쪽', need: '받는 것도 해도 된다는 허락', shadow: '돌봄이 통제로 읽히는 결', talk: '안부로 시작해서 잔소리로 끝나고, 미안하다는 말은 안 하는 말투' },
    6: { han: '庚', ko: '경금', img: '칼', core: '마음에 안 들면 말이 칼이 되는 쪽', after: '정리는 빠른데 그 사람 물건은 왜 아직 있는지 모르는 편', need: '돌려 말 안 해도 되는 관계', shadow: '이기는 말을 하고 지는 사랑을 하는 결', talk: '한 번 베면 끝까지 가고, 그 말이 오래 남는 걸 나중에 아는 말투' },
    7: { han: '辛', ko: '신금', img: '보석', core: '눈치 빠르고 결이 고운 쪽', after: '이별을 분석하는 편. 원인을 알아야 마음이 놓이는 쪽', need: '다치지 않게 다뤄 준다는 느낌', shadow: '확신이 없으면 먼저 차갑게 식은 척하는 결', talk: '정확하게 말해서 그 정확함이 가끔 칼보다 아픈 말투' },
    8: { han: '壬', ko: '임수', img: '큰물', core: '넓게 흐르는 쪽', after: '미련보다 호기심이 먼저 오는 편. 그런데 그 사람 얘기만 나오면 조용해지는 쪽', need: '같이 흘러갈 수 있다는 자유', shadow: '불편한 얘기를 물처럼 흘려보내는 결', talk: '큰 얘기는 잘 하는데 사소한 서운함은 안 꺼내는 말투' },
    9: { han: '癸', ko: '계수', img: '비와 이슬', core: '조용히 스며드는 쪽', after: '오래 곱씹는 편. 그 사람이 한 말을 몇 번이고 다시 해석하는 쪽', need: '너를 읽어 주는 사람', shadow: '말 안 해도 알 거라고 믿는 결', talk: '말하기 전에 세 번 생각하고, 그 사이에 기회가 지나가는 말투' }
  };

  var REL_LABEL = {
    same: ['같은 기운', '같은 결이라 편한데, 둘 다 안 물러서는 사이'],
    igive: ['내가 대주는 관계', '내가 그 사람한테 기운을 대고 있어서 더 빨리 지치는 사이'],
    iget: ['받는 관계', '그 사람이 나를 채워 주는데, 그 사람이 비면 같이 비어 버리는 사이'],
    ipress: ['내가 누르는 관계', '내가 세게 밀면 그 사람이 조용히 빠져나가는 사이'],
    press: ['눌리는 관계', '그 사람 앞에서 내가 작아지는 사이. 좋아서 참는 것과는 다른 사이']
  };

  /* ---------------------------------------------------------
     2. 재회 유형 8종
     --------------------------------------------------------- */
  var TYPE8 = [
    { name: '미련형', line: '끝난 걸 알면서도 그 사람 자리를 비워 두는 쪽', paid: '자리를 비워 두는데, 거기 아무도 못 앉힘. 새 사람이 와도 "아직 정리가 안 됐다"고 스스로 밀어냄' },
    { name: '확인형', line: '연락이 없으면 없는 이유를 스스로 만드는 쪽', paid: '침묵을 해석하는 데 하루 에너지를 다 씀. 확인을 받고도 또 확인하고 싶어지는 순환' },
    { name: '자존형', line: '먼저 연락하면 지는 것 같아서 못 하는 쪽', paid: '감정보다 순서를 따짐. 누가 먼저 말했는지가 관계의 값을 정한다고 믿음. 그 순서를 한 번 내려놔야 문이 열림' },
    { name: '회피형', line: '마음이 커질수록 먼저 정리하는 쪽', paid: '다치기 전에 스스로 끝내는 쪽. 그 사람은 그걸 갑작스러운 이별로 받음. 재회는 "왜 그랬는지"부터' },
    { name: '반복형', line: '같은 사람에게 같은 이유로 두 번 넘어지는 쪽', paid: '헤어졌다 만나기를 반복하는 자리. 원인은 감정이 아니라, 처음에 못 한 말을 여전히 못 한다는 것' },
    { name: '의리형', line: '사랑이 끝나도 사람은 못 끊는 쪽', paid: '관계를 관계보다 사람으로 기억함. 그래서 연락이 이어지고, 그래서 정리가 늦음' },
    { name: '계산형', line: '마음보다 손익을 먼저 세고, 그걸 숨기는 쪽', paid: '이 관계가 내 생활을 어떻게 바꾸는지 먼저 계산함. 그 계산을 말 안 하니 그 사람은 무관심으로 읽음' },
    { name: '소모형', line: '그 사람 온도에 하루가 다 걸리는 쪽', paid: '관계의 온도가 곧 생활의 온도. 재회는 감정 회복이 아니라 생활 회복이 먼저' }
  ];

  /* ---------------------------------------------------------
     3. 캐릭터 3인 — 끝어미·성격 고정
     --------------------------------------------------------- */
  var TONE = {
    yeonji: {
      key: 'yeonji', name: '연지 보살', img: 'assets/yeonji-hero.webp', avatar: 'assets/avatar-yeonji.webp', pos: '52% 16%',
      tag: '팔자에 적힌 것만', quote: '팔자에 적힌 것만 말합니다.', desc: '끝난 연애만 봅니다. 위로는 안 합니다.',
      hello: ['어서 와. 앉아.', '오늘은 뭘 물어보러 왔어?'],
      first: function (c) {
        return c.sjWord + '. ' + i(c.ig.img) + ' ' + c.meElWord + ' 위에 서 있네. 일단 들어와서 앉아.';
      },
      ledger: '연지가 네 사주에서 먼저 확인한 것 네 가지',
      sealQ: '네가 물은 것, 답은 여기 있다. 다 읽고 세 번 더 물어도 된다.',
      sealNoQ: '질문을 안 적었으니, 지금 네게 제일 급한 한 가지를 대신 짚어 뒀다.',
      sealNoTitle: '연지가 먼저 짚은 한 가지',
      close: '맛보기는 여기까지다. 나머지는 값을 받고, 끝까지 책임지고 봐준다.',
      ask: {
        name: '먼저, 이름. 결과지에 새길 이름이면 돼.',
        gender: '여자야, 남자야?',
        birth: '생년월일. 여섯 자리로 쳐. 숨기지 말고.',
        hour: '태어난 시간은? 몰라도 돼. 대신 그만큼 흐리게 봐.',
        partner: '그 사람 생년월일은? 몰라도 돼. 대신 그만큼 흐리게 보여.',
        question: '마지막. 지금 제일 궁금한 거 하나만 적어. 결과지에 답을 넣어줄게.',
        confirm: '다 적었다. 이대로 사주 세울까?'
      },
      notNow: '아직 안 끝난 일이라고 생각하는 건 네 자유야. 다만 그 생각이 너를 어디로 데려가는지는 이 사주에 적혀 있어.',
      intro: '05장 하나만 열어도 네 질문 답은 같이 나와. 나머지는 그다음에 정해.',
      daily: [
        '오늘은 먼저 연락하지 마. 보내는 순간, 답이 아니라 확인을 기다리게 돼.',
        '오늘 그 사람이 네 것을 봤어. 답은 안 했고, 지웠지도 않았어.',
        '오늘은 아무 말도 안 하는 게 제일 센 말이야.',
        '오늘 문자가 온다면 짧게. 길게 쓰면 네 마음이 다 읽혀.',
        '오늘은 그 사람 생각을 줄이는 게 아니라, 다른 생각을 하나 늘려.',
        '오늘 누가 네 안부를 물었어. 그 사람이 아닐 뿐이지, 아무도 아닌 건 아니야.',
        '오늘은 확인하고 싶은 마음이 제일 클 거야. 그 마음으로 보내는 말은 대부분 후회해.',
        '오늘 그 사람은 네 이름을 한 번 불렀어. 소리 없이.',
        '오늘은 기다리는 쪽이 아니라 정하는 쪽에 서.',
        '오늘 한 번은 웃어. 그 사람 때문에 굳은 얼굴로 하루 다 쓰지 마.',
        '오늘은 미련과 미안함을 갈라야 하는 날이야. 네 쪽은 어느 쪽이냐.',
        '오늘은 정리해야 할 걸 정리해. 사람 말고, 마음의 순서를.'
      ]
    },
    wolha: {
      key: 'wolha', name: '월하 노인', img: 'assets/wolha-char.webp', avatar: 'assets/avatar-wolha.webp', pos: '50% 22%',
      tag: '인연은 늦게 온다', quote: '인연은 원래 늦게 온다. 네가 성급한 거지.', desc: '궁합과 인연만 봅니다. 붉은 실은 내가 놓지 않네.',
      hello: ['허허, 왔나.', '앉게. 실이 엉킨 것부터 풀어 보지.'],
      first: function (c) {
        return '허허, ' + c.sjWord + '. ' + c.ig.img + ' 자리의 사람이구먼. 이 팔자는 사람 하나 때문에 이렇게 된 팔자일세. 앉게.';
      },
      ledger: '내가 이 사람 사주에서 먼저 짚어 둔 것 네 가지일세',
      sealQ: '자네가 물은 것, 답은 저 안에 있네. 값을 치르면 실을 풀어 주겠네.',
      sealNoQ: '물어보지 않았으니, 내가 자네에게 제일 급한 한 가지를 먼저 짚어 두겠네.',
      sealNoTitle: '내가 먼저 짚은 한 가지',
      close: '맛보기는 여기까지일세. 나머지는 값을 받고, 실 끝까지 잡아 주겠네.',
      ask: {
        name: '먼저 이름일세. 결과지에 새길 이름이면 되네.',
        gender: '여자인가, 남자인가?',
        birth: '생년월일 여섯 자리일세. 숨기지 말고 치게.',
        hour: '태어난 시간은 아나? 몰라도 되네. 그만큼 흐리게 보면 되네.',
        partner: '그 사람 생년월일은 아나? 몰라도 되네. 그만큼 흐리게 보네.',
        question: '마지막일세. 지금 제일 궁금한 것 하나만 적게. 결과지에 답을 넣어 주겠네.',
        confirm: '다 적었나. 이대로 사주를 세워 볼까.'
      },
      notNow: '아직 안 끝났다고 믿는 건 나쁘지 않네. 다만 실은 잡는 사람이 있어야 풀리는 법이지.',
      intro: '05장 하나만 열어도 자네 물은 것 답은 같이 나오네. 나머지는 그 다음에 정하게.',
      daily: [
        '오늘은 실이 조금 풀리는 날일세. 다만 자네가 먼저 당기면 더 엉키네.',
        '오늘 그 사람은 자네를 떠올렸네. 그것이 미련인지 인연인지는 아직 모르겠군.',
        '오늘은 기다림이 값을 하는 날이라, 아무것도 안 하는 것이 제일 어려울 걸세.',
        '오늘 온 연락은 짧게 받게. 길게 이으면 자네가 다치네.',
        '오늘은 새 사람 냄새가 나는 날이네. 다만 자네가 문을 안 열면 지나가겠지.',
        '오늘은 붉은 실이 다른 쪽으로 한 번 흔들리네. 자네 마음이 흔들리는 것과는 다르네.',
        '오늘은 확인하고 싶은 마음이 클 걸세. 그 손으로 보내는 말은 대개 후회로 남네.',
        '오늘은 자네가 정할 차례일세. 기다리는 것도 결정이라네.',
        '오늘 한 사람이 자네를 오래 봤네. 눈이 마주치지 않았을 뿐이지.',
        '오늘은 과거를 한 번 정리하게. 물건이 아니라 마음의 자리일세.',
        '오늘은 욕심을 조금 내려놓게. 실은 느슨할 때 잘 풀리네.',
        '오늘은 자네가 운이 아니라 습관을 만나는 날일세.'
      ]
    },
    seobang: {
      key: 'seobang', name: '서방', img: 'assets/seobang-char.webp', avatar: 'assets/avatar-seobang.webp', pos: '50% 20%',
      tag: '읽다가 울지 마세요', quote: '읽다가 울지 마세요. 각오하세요.', desc: '스물아홉의 눈으로 봅니다. 위로 없이 직설로.',
      hello: ['어… 왔네요.', '솔직히 말할게요. 여기 오는 사람 다 같은 얼굴이에요.'],
      first: function (c) {
        return c.sjWord + '… 아, 이거 좀 무섭네요. ' + c.ig.img + ' 자리예요. 읽다가 울지 마세요. 각오하세요.';
      },
      ledger: '제가 이 사주에서 먼저 확인한 거, 네 개예요',
      sealQ: '물어본 거, 답 여기 있어요. 다 읽고 세 번 더 물어봐도 돼요.',
      sealNoQ: '질문을 안 적으셨네요. 그래서 지금 제일 급한 한 가지를 대신 짚어 둘게요.',
      sealNoTitle: '제가 먼저 짚은 한 가지',
      close: '맛보기는 여기까지예요. 나머지는 값을 내고, 끝까지 읽어요.',
      ask: {
        name: '먼저 이름이요. 결과지에 새길 이름이면 돼요.',
        gender: '여자예요, 남자예요?',
        birth: '생년월일 여섯 자리요. 숨기지 마세요.',
        hour: '태어난 시간은요? 몰라도 돼요. 대신 그만큼 흐리게 볼게요.',
        partner: '그 사람 생년월일은요? 몰라도 돼요. 그만큼 흐리게 볼게요.',
        question: '마지막이에요. 지금 제일 궁금한 거 하나만 적어 주세요. 결과지에 답을 넣어 드릴게요.',
        confirm: '다 적었네요. 이대로 사주 세워 볼까요?'
      },
      notNow: '아직 안 끝났다고 생각하는 거, 저도 그랬어요. 근데 그 생각이 오래 가면 다음 사람도 못 만나요.',
      intro: '05장만 열어도 물어보신 것 답은 같이 나와요. 나머지는 그다음에 정하세요.',
      daily: [
        '오늘은 연락하지 마세요. 진짜로요. 답이 아니라 확인이 궁금한 거잖아요.',
        '오늘 그 사람, 봤어요. 답은 안 했고요. 이게 다 미련은 아니에요.',
        '오늘은 아무 말 안 하는 게 제일 어려울 거예요. 근데 그게 맞아요.',
        '오늘 답장이 온다면 두 줄 안으로요. 길면 다 읽혀요.',
        '오늘은 그 사람 말고 다른 생각 하나 만드세요. 그게 제일 급해요.',
        '오늘 누가 안부 물었으면 대충 넘기지 마세요. 그 사람이 그 사람은 아니잖아요.',
        '오늘 확인하고 싶은 마음 최고조일 거예요. 그 상태로 보낸 말, 다 후회해요.',
        '오늘 그 사람도 뭔가 생각했어요. 네가 모를 뿐이죠.',
        '오늘은 기다리는 쪽 말고 정하는 쪽에 서 보세요.',
        '오늘 한 번은 웃으세요. 그 사람 때문에 하루 다 쓰지 말고요.',
        '오늘 미련이랑 미안함 갈라야 해요. 네 쪽은 뭐예요?',
        '오늘은 정리하세요. 사람 말고, 마음 순서요.'
      ]
    }
  };

  /* ---------------------------------------------------------
     4. 상품 — 칩은 무료/유료가 섞여도 오해가 없게
     --------------------------------------------------------- */
  var PRODUCTS = {
    reunion: {
      key: 'reunion', name: '재회운', motif: 'assets/motif-reunion.webp',
      h1: '그 사람이랑 다시 만날 수 있을까?',
      lpSub: '두 사람 원국을 나란히 세우고, 끊어진 자리부터 읽습니다.',
      hook: '지금 그 사람, 너 생각하고 있다. 문제는 그게 미련인지 미안함인지야.',
      chips: ['내 사주 원국', '가면 점수', '2026·2027 세운'],
      partner: true,
      defaultQ: '언제쯤 연락이 올까',
      qChips: ['연락 올까?', '언제쯤?', '새 사람?', '내가 먼저?'],
      situ: { key: 'since', label: '헤어진 지 얼마나 됐어', opts: ['한 달 안쪽', '2~3개월', '반년쯤', '1년 이상'] }
    },
    destiny: {
      key: 'destiny', name: '인연운', motif: 'assets/motif-destiny.webp',
      h1: '내게 오는 사람, 대체 누구야?',
      lpSub: '타고난 도화와 인연이 들어오는 달, 그 사람의 결을 읽습니다.',
      hook: '네게 오는 인연은 정해져 있다. 다만 네가 그 자리에 없으면 그냥 지나간다.',
      chips: ['내 사주 원국', '가면 점수', '십성·용신'],
      partner: false,
      defaultQ: '내 인연은 언제 올까',
      qChips: ['언제 올까?', '어디서 만나?', '어떤 사람?', '결혼까지?'],
      situ: { key: 'now', label: '지금 상태는', opts: ['솔로', '썸·만나는 중', '정리 중'] }
    },
    love: {
      key: 'love', name: '연애·속마음', motif: 'assets/motif-love.webp',
      h1: '이 사람이랑 끝까지 갈 수 있을까?',
      lpSub: '두 사람 오행과 말하지 않는 본심, 관계가 뒤집히는 지점을 읽습니다.',
      hook: '끝까지 갈 사람인지, 그냥 오래 붙어 있는 사람인지 — 팔자에는 갈라져 있다.',
      chips: ['내 사주 원국', '가면 점수', '일주 60갑자'],
      partner: true,
      defaultQ: '이 사람이랑 끝까지 갈 수 있을까',
      qChips: ['끝까지 갈까?', '속마음?', '헤어질까?', '내가 먼저?'],
      situ: { key: 'stage', label: '지금 관계는', opts: ['썸 타는 중', '1년 미만', '1년 이상', '재회한 사이'] }
    },
    newyear: {
      key: 'newyear', name: '2027 신년운세', motif: 'assets/motif-newyear.webp',
      h1: '2027년, 내 사주에 뭐가 오나?',
      lpSub: '정미년 열두 달을 네 사주에 하나씩 대 봅니다. 어디서 열리고 어디서 막히는지.',
      hook: '2027년은 네 사주에 물이 한 번 더 들어오는 해다. 문제는 어느 달에 오느냐야.',
      chips: ['내 사주 원국', '가면 점수', '십성·용신'],
      partner: false,
      defaultQ: '2027년에 뭐가 제일 크게 오나',
      qChips: ['돈?', '일·이직?', '연애?', '조심할 달?'],
      situ: { key: 'want', label: '2027년에 제일 궁금한 건', opts: ['일·돈', '연애·결혼', '이사·이직', '건강'] }
    },
    match: {
      key: 'match', name: '두 사람 궁합', motif: 'assets/motif-match.webp',
      h1: '우리, 몇 점이고 어디서 깨져?',
      lpSub: '점수보다 중요한 건 결. 두 사람 원국이 어디서 부딪히는지를 봅니다.',
      hook: '궁합은 점수가 아니다. 어디서 부딪히고, 그걸 말할 수 있는지가 답이다.',
      chips: ['내 사주 원국', '가면 점수', '합·충 계산'],
      partner: true,
      defaultQ: '우리 궁합이 어때',
      qChips: ['몇 점?', '결혼까지?', '왜 싸워?', '언제 힘들어?'],
      situ: { key: 'stage', label: '지금 관계는', opts: ['썸 타는 중', '1년 미만', '1년 이상', '오래된 사이'] }
    }
  };

  /* ---------------------------------------------------------
     5. 목차 — 무료 01~04장 + 본편 05~N장 (총 장수와 1:1)
     --------------------------------------------------------- */
  var FREE_CHAPTERS = [
    ['타고난 기질', '일간과 일주 60갑자'],
    ['남들이 모르는 너', '가면 점수 · 십성 · 용신'],
    ['이별의 축', '합·충으로 보는 어긋나는 자리'],
    ['인생 에너지 흐름', '20~80세, 판이 바뀌는 자리']
  ];

  var CHAPTERS = {
    reunion: FREE_CHAPTERS.concat([
      ['다가가는 순서', '3단계, 그다음'],
      ['지금의 속마음', '미련인지 미안함인지'],
      ['재회 골든타임', '연락이 열리는 달'],
      ['다시 흔들리는 지점', '같은 이유로 안 깨지려면'],
      ['붙잡으면 안 되는 신호', '놓아야 하는 경우'],
      ['그 사람에게 보낼 첫 문장', '그대로 써도 되는 말'],
      ['10년 대운', '판이 바뀌는 때'],
      ['마지막 한마디', '총평']
    ]),
    destiny: FREE_CHAPTERS.concat([
      ['인연이 오는 시기', '12개월 달력'],
      ['그 사람의 특징', '얼굴·나이·직업'],
      ['피해야 할 인연', '세 가지 유형'],
      ['오래 갈 인연인지 보는 법', '3개월 안에 갈린다'],
      ['결혼으로 가는 조건', '그 전에 갈리는 것'],
      ['마지막 한마디', '총평']
    ]),
    love: FREE_CHAPTERS.concat([
      ['숨기는 본심', '말하지 않는 것'],
      ['오행 궁합과 지금 온도', '점수, 그리고 겉과 속'],
      ['관계가 뒤집히는 전환점', '그때가 온다'],
      ['이 사람과 끝까지 갈 수 있나', '가능성과 조건'],
      ['관계를 바꾸는 한마디', '언제, 어떻게'],
      ['마지막 한마디', '총평']
    ]),
    newyear: FREE_CHAPTERS.concat([
      ['2027 정미년, 네게 오는 판', '한 해의 큰 결'],
      ['1월 · 2월', '문이 열리는 첫 구간'],
      ['3월 · 4월', '움직이는 달, 미루는 달'],
      ['5월 · 6월', '관계가 정리되는 구간'],
      ['7월 · 8월', '돈이 도는 달, 새는 달'],
      ['9월 · 10월', '판이 한 번 바뀐다'],
      ['11월 · 12월', '연말, 다음 해의 씨앗'],
      ['돈 · 사람 · 조심할 달', '2027 한 해 정리']
    ]),
    match: FREE_CHAPTERS.concat([
      ['부딪히는 지점', '같은 자리에서 넘어지는 까닭'],
      ['오행 궁합', '점수와 근거'],
      ['말하지 않는 것', '숨긴 본심'],
      ['생활 궁합', '돈·시간·가족'],
      ['결혼으로 갈 수 있나', '가능성과 조건'],
      ['마지막 한마디', '총평']
    ])
  };

  /* ---------------------------------------------------------
     6. 유틸
     --------------------------------------------------------- */
  function ch(no, title, sub, body) { return { no: no, title: title, sub: sub, body: body }; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function ym(d) { return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월'; }
  function md(d) { return (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; }
  function pick(arr, seed) { return arr[Math.abs(seed) % arr.length]; }
  function josa(word, pair) {
    var parts = pair.split('/');
    var base = String(word).replace(/\s/g, '').replace(/\(.*\)$/, '');
    var last = base.slice(-1);
    var code = last.charCodeAt(0) - 0xAC00;
    var has = code >= 0 && code < 11172 && (code % 28) !== 0;
    return word + (has ? parts[0] : parts[1]);
  }
  function eun(w) { return josa(w, '은/는'); }
  function i(w) { return josa(w, '이/가'); }
  function eul(w) { return josa(w, '을/를'); }
  function gaugeHtml(pct, label, note, unit) {
    var circ = 2 * Math.PI * 42, off = circ * (1 - pct / 100);
    return '<div class="gauge">' +
      '<svg class="gauge-svg" viewBox="0 0 104 104" aria-hidden="true">' +
      '<circle cx="52" cy="52" r="42" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="7"/>' +
      '<circle class="gauge-arc" data-pct="' + pct + '" cx="52" cy="52" r="42" fill="none" stroke="url(#gg2)" stroke-width="7" stroke-linecap="round"' +
      ' transform="rotate(-90 52 52)" stroke-dasharray="' + circ + '" stroke-dashoffset="' + circ + '"/>' +
      '<defs><linearGradient id="gg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3DCA4"/><stop offset="1" stop-color="#A9803C"/></linearGradient></defs>' +
      '</svg><div class="gauge-txt"><div class="gauge-pct">' + pct + '<small>' + (unit || '/100') + '</small></div>' +
      '<p class="gauge-lab"><b>' + label + '</b><br>' + note + '</p></div></div>';
  }
  function tl(items) {
    return '<ul class="tl">' + items.map(function (it) {
      return '<li' + (it.key ? ' class="is-key"' : '') + '><span class="tl-when">' + it.when + '</span>' +
        '<span class="tl-what">' + it.what + '</span></li>';
    }).join('') + '</ul>';
  }
  function doList(items, no) {
    return '<ul class="dolist' + (no ? ' no' : '') + '">' + items.map(function (t) {
      return '<li><span class="mk">' + (no ? '✕' : '○') + '</span><span>' + t + '</span></li>';
    }).join('') + '</ul>';
  }
  function compatGrid(items) {
    return '<div class="compat">' + items.map(function (it) {
      return '<div><span>' + it[0] + '</span><b>' + it[1] + (it[2] ? '<em>' + it[2] + '</em>' : '') + '</b></div>';
    }).join('') + '</div>';
  }

  /* ---------------------------------------------------------
     6-1. 공통 나레이션 — 세 캐릭터 말투로 갈라 둔다
     (결과지 상단 · 로딩 · 오늘의 한 줄 · 오행 부족 문장)
     --------------------------------------------------------- */
  var NARR = {
    yeonji: {
      loadingCap: '만세력 세우는 중이야. 조용히 해.',
      loadingSteps: ['생년월일 확인', '천간·지지 배치', '오행 세기 재는 중', '대운·신살 뽑는 중'],
      chartLegend: '위가 천간, 아래가 지지야. 붉은 테두리가 너 자신인 일주.',
      jeolNote: '절입 시각은 안 맞췄어. 절기 경계일에 태어났으면 하루이틀 어긋날 수 있어.',
      dailyGreet: '오늘은 이 한 줄만 가져가.',
      dailySub: '날짜로 뽑는 문장이야. 같은 날은 같은 한 줄, 자정 지나면 바뀌어.',
      dailyFine: '이건 네 사주 안 본 문장이야. 사주로 본 결과는 따로 있어.',
      lack: {
        mok: '시작하는 힘보다 버티는 힘이 약해. 먼저 말 거는 게 늘 숙제야.',
        hwa: '표현이 늦어. 마음은 있는데 그 사람은 몰라.',
        to: '관계의 바닥을 못 잡아. 좋아도 오래 못 가는 이유가 여기 있어.',
        geum: '끊는 힘이 없어. 정리해야 할 관계를 오래 끌고 가.',
        su: '흘려보내지 못해. 지난 일을 오래 곱씹어.'
      }
    },
    wolha: {
      loadingCap: '허허, 자네 팔자를 세워 보겠네.',
      loadingSteps: ['생년월일 확인일세', '천간·지지 배치', '오행 세기 재는 중', '대운·신살 뽑는 중'],
      chartLegend: '위가 천간, 아래가 지지일세. 붉은 테두리가 자네 자신인 일주라네.',
      jeolNote: '절입 시각은 맞추지 않았네. 절기 경계일에 태어났으면 하루이틀 어긋날 수 있네.',
      dailyGreet: '오늘은 이 한 줄만 가져가게.',
      dailySub: '날짜로 뽑는 문장일세. 같은 날은 같은 한 줄, 자정 지나면 바뀌네.',
      dailyFine: '이건 자네 사주를 안 본 문장일세. 사주로 본 것은 따로 있네.',
      lack: {
        mok: '시작하는 힘보다 버티는 힘이 약하네. 먼저 말 거는 것이 늘 숙제일세.',
        hwa: '표현이 늦네. 마음은 있는데 그 사람은 모르네.',
        to: '관계의 바닥을 못 잡네. 좋아도 오래 못 가는 이유가 여기 있네.',
        geum: '끊는 힘이 없네. 정리해야 할 관계를 오래 끌고 가네.',
        su: '흘려보내지 못하네. 지난 일을 오래 곱씹네.'
      }
    },
    seobang: {
      loadingCap: '만세력 세우고 있어요. 잠시만요.',
      loadingSteps: ['생년월일 확인할게요', '천간·지지 배치', '오행 세기 재는 중', '대운·신살 뽑는 중'],
      chartLegend: '위가 천간, 아래가 지지예요. 붉은 테두리가 당신 자신인 일주예요.',
      jeolNote: '절입 시각은 보정하지 않았어요. 절기 경계일에 태어나셨으면 하루이틀 어긋날 수 있어요.',
      dailyGreet: '오늘은 이 한 줄만 가져가세요.',
      dailySub: '날짜로 뽑는 문장이에요. 같은 날은 같은 한 줄, 자정 지나면 바뀌어요.',
      dailyFine: '이건 사주를 안 보고 뽑은 문장이에요. 사주로 본 결과는 따로 있어요.',
      lack: {
        mok: '시작하는 힘보다 버티는 힘이 약해요. 먼저 말 거는 게 늘 숙제예요.',
        hwa: '표현이 늦어요. 마음은 있는데 그 사람은 몰라요.',
        to: '관계의 바닥을 못 잡아요. 좋아도 오래 못 가는 이유가 여기 있어요.',
        geum: '끊는 힘이 없어요. 정리해야 할 관계를 오래 끌고 가요.',
        su: '흘려보내지 못해요. 지난 일을 오래 곱씹어요.'
      }
    }
  };
  function narr(c) { return NARR[(c.tone || c).key] || NARR.yeonji; }

  /* ---------------------------------------------------------
     7. 무료 01~04장 — (v7) 정밀 엔진 결과를 실제 계산값으로
     --------------------------------------------------------- */
  var PR = global.HYPro;

  /* 60갑자 일주 카드 — 일지가 일간을 어떻게 받치는지까지 적는다 */
  function iljuCard(c) {
    var j = c.pro.ilju, sj = c.sj;
    var rel = E.relation(E.elOfBranch(sj.dayBranch), E.elOfStem(sj.dayStem));
    var relTxt = {
      same: '일지와 일간이 같은 기운. 밖으로 나가는 결이 곧 속',
      igive: '일지가 일간을 낳아 주는 자리. 바닥이 받쳐 주는 사주',
      iget: '일간이 일지를 낳는 자리. 마음이 먼저 나가고 몸이 따라가는 결',
      ipress: '일간이 일지를 누르는 자리. 내가 관계를 쥐고 흔드는 결',
      press: '일지가 일간을 누르는 자리. 관계에서 내가 먼저 지치는 결'
    }[rel];
    function row(k, v) {
      return '<div><dt>' + k + '</dt><dd>' + cp(c, v) + '.</dd></div>';
    }
    return '<div class="ilju-card">' +
      '<div class="ij-top"><span class="ij-key">' + j.key + '</span>' +
      '<b>일주 · 60갑자</b><em>' + j.ko + ' · ' + relTxt + '</em></div>' +
      '<dl class="ij-rows">' +
      row('기질', j.core) + row('연애', j.love) +
      row('집착·이별', j.part) + row('남에게', j.look) +
      '</dl></div>';
  }

  /* 십성 분포 — 개수와 세력 %를 같이 보여 준다 */
  function sipseongBars(c) {
    var g = c.pro.sipseong;
    var rows = [
      ['비겁', g.bi, 'var(--mok)'], ['식상', g.sik, 'var(--hwa)'], ['재성', g.jae, 'var(--to)'],
      ['관성', g.gwan, 'var(--geum)'], ['인성', g.inp, 'var(--su)']
    ];
    var max = 1;
    rows.forEach(function (r) { if (r[1] > max) max = r[1]; });
    return '<div class="ohaeng sip-bars">' + rows.map(function (r) {
      return '<div class="oh-row"><span class="oh-k">' + r[0] + '</span>' +
        '<span class="oh-bar"><i data-w="' + Math.round(r[1] / max * 100) + '" style="background:' + r[2] + '"></i></span>' +
        '<span class="oh-v">' + r[1] + '</span></div>';
    }).join('') + '</div>' +
      '<p class="fine-note">십성은 천간과 지지 본기로 셈. 비겁·식상·재성·관성·인성 순서</p>';
  }

  var YONG_LOVE = {
    mok: '새로 시작해서 자라나는 쪽',
    hwa: '드러내고 표현하는 쪽',
    to: '자리를 잡고 오래 버티는 쪽',
    geum: '끊고 정리하는 쪽',
    su: '흐르게 두고 밀지 않는 쪽'
  };

  var SANGANG_Y = {
    '신강': '넘치는 사주야. 그래서 사람을 고르는 게 제일 중요해. 넘치는 기운을 흘리면 재물이 되고, 막히면 부딪힘이 돼.',
    '신약': '기운이 모자란 사주야. 혼자 밀면 다치고, 받쳐 주는 사람 옆에서 커져. 그게 연애에서도 그대로 나와.',
    '중화': '기운이 고른 사주야. 대신 강한 자리가 없어서, 스스로 만드는 판이 있어야 사람이 와.'
  };
  var SANGANG_W = {
    '신강': '넘치는 사주일세. 그래서 사람을 고르는 것이 제일 중요하네. 넘치는 기운을 흘리면 재물이 되고, 막히면 부딪힘이 되네.',
    '신약': '기운이 모자란 사주일세. 혼자 밀면 다치고, 받쳐 주는 사람 옆에서 크네. 그것이 연애에서도 그대로 나오네.',
    '중화': '기운이 고른 사주일세. 다만 강한 자리가 없어서, 스스로 만드는 판이 있어야 사람이 오네.'
  };
  var SANGANG_S = {
    '신강': '넘치는 사주예요. 그래서 사람을 고르는 게 제일 중요해요. 넘치는 기운을 흘리면 재물이 되고, 막히면 부딪힘이 돼요.',
    '신약': '기운이 모자란 사주예요. 혼자 밀면 다치고, 받쳐 주는 사람 옆에서 커요. 그게 연애에서도 그대로 나와요.',
    '중화': '기운이 고른 사주예요. 대신 강한 자리가 없어서, 스스로 만드는 판이 있어야 사람이 와요.'
  };

  var STRUCT_SAY = {
    mugwan: { self: '규율보다 자기 리듬으로 움직이는 쪽', love: '상대가 정해 주길 기다리지 않고 내가 정하는 쪽', money: '조직의 틀보다 내 판으로 버는 쪽' },
    mujae: { self: '현금보다 사람과 시간을 먼저 보는 쪽', love: '돈보다 마음을 먼저 보는 쪽', money: '들어오는 문이 좁아서 지키는 쪽으로 가야 남는 쪽' },
    gwansal: { self: '두 개의 기준이 같이 들어와 늘 안쪽에서 회의하는 쪽', love: '한 사람에게도 두 마음이 오가는 쪽', money: '버는 쪽과 지키는 쪽이 따로 노는 쪽' },
    siksang: { self: '말과 표현이 많은 쪽. 느끼는 대로 나가는 쪽', love: '마음을 숨기지 못해 상대가 다 읽는 쪽', money: '기술·콘텐츠·입으로 버는 쪽' },
    inseong: { self: '생각이 많고 혼자 정리하는 시간이 필요한 쪽', love: '상대보다 내 안에서 결론을 먼저 내는 쪽', money: '공부·자격·정보로 버는 쪽. 다만 실행이 늦는 쪽' },
    bigyeop: { self: '내 힘으로 밀어붙이는 쪽. 남에게 못 맡기는 쪽', love: '양보보다 동업에 가까운 연애를 하는 쪽', money: '혼자 벌어 혼자 쓰는 쪽. 동업은 신중해야 하는 쪽' },
    jaeda: { self: '재물이 크게 오가는데 몸이 못 버티는 쪽', love: '상대의 조건을 먼저 보는 쪽', money: '들어오는 양은 큰데 남는 게 적은 쪽' },
    gwanin: { self: '규율이 인성으로 이어져 오래 가는 쪽', love: '관계를 오래 유지하는 쪽. 대신 결정이 느린 쪽', money: '조직·자격 안에서 안정되는 쪽' },
    sikjae: { self: '만들어서 파는 쪽. 표현이 곧 재물이 되는 쪽', love: '재미와 표현으로 사람을 끄는 쪽', money: '기술이 돈이 되는 쪽' },
    naechung: { self: '안에서 두 기운이 자주 부딪히는 쪽', love: '좋아하면서도 같은 자리에서 토라지는 쪽', money: '들어온 돈이 새는 자리가 정해져 있는 쪽' },
    naehap: { self: '안에서 기운이 묶여 한 방향으로 가는 쪽', love: '한번 정하면 잘 안 흔들리는 쪽', money: '번 돈이 안으로 모이는 쪽' }
  };

  /* 합·충 항목을 한 줄씩 — 삼합·방합은 글자 묶음(a)만 있어 b가 없다 */
  function relList(items, cls) {
    return '<ul class="rel-list ' + (cls || '') + '">' + items.map(function (x) {
      return '<li><b>' + x.kind + '</b><span>' + (x.b ? x.a + ' · ' + x.b : x.a) + '</span><i>' + x.at + '</i></li>';
    }).join('') + '</ul>';
  }

  /* 가장 센 한 쌍을 문장으로 */
  /* 문장 끝은 cp()가 캐릭터 어미로 붙이므로 전부 명사형으로 끝낸다 */
  var REL_SENT = {
    '천간합': '천간합으로 붙어 있는 사이. 말이 통하는 자리에서 시작된 인연',
    '육합': '육합으로 붙어 있는 사이. 한 번 엮이면 잘 안 끊기는 인연',
    '삼합': '삼합이 성립한 사이. 한 방향으로 힘이 모여 크게 움직이는 판',
    '방합': '방합이 성립한 사이. 같은 계절 기운이라 편하고, 대신 자극이 없는 인연',
    '천간충': '천간이 충으로 맞서는 사이. 겉으로는 괜찮은데 속에서 방향이 다른 사이',
    '육충': '육충으로 부딪히는 사이. 같은 자리를 두고 방향이 달라서 부딪히는 사이',
    '원진': '원진으로 엮인 사이. 가까워질수록 서운함이 쌓이는 자리',
    '형': '형으로 얽힌 사이. 미워서가 아니라 서로를 너무 똑같이 아는 자리',
    '해': '해로 걸린 사이. 한쪽 마음이 먼저 상하는 자리',
    '파': '파로 흔들리는 사이. 결정적인 건 아니고 자주 어긋나는 자리',
    '자형': '같은 글자가 겹쳐 스스로를 누르는 자리. 답답함이 안에서 도는 자리'
  };
  function relSentence(x) {
    if (!x) return '';
    return (x.b ? x.a + '·' + x.b : x.a) + ', ' + (REL_SENT[x.kind] || (x.kind + '으로 엮인 사이'));
  }
  function cmpFirst(c) {
    var m = c.cmp;
    var top = m.chung[0] || m.other[0] || m.hap[0];
    if (!top) return '두 원국이 서로 크게 걸리지 않는 사이. 부딪힘이 없어서 오래 가고, 대신 불이 잘 안 붙는다';
    return relSentence(top);
  }
  function innerFirst(c) {
    var m = c.pro.inner;
    var top = m.chung[0] || m.other[0] || m.hap[0];
    if (!top) return '네 원국 안에는 크게 부딪히는 자리가 없다. 문제는 늘 밖에서 오는 쪽'
    return relSentence(top);
  }

  /* 두 사람 사이 — 실제로 계산한 합·충 목록 */
  function cmpBlock(c) {
    var m = c.cmp;
    function col(title, items, cls) {
      return '<div class="rel-col"><h4>' + title + ' <b>' + items.length + '</b></h4>' +
        (items.length ? relList(items.slice(0, 6), cls) : '<p class="rel-none">' + (cls === 'is-hap' ? '맺어진 자리 없음' : '부딪히는 자리 없음') + '</p>') + '</div>';
    }
    return '<div class="rel-cols">' +
      col('끌리는 자리', m.hap, 'is-hap') +
      col('부딪히는 자리', m.chung.concat(m.other), 'is-clash') +
      '</div>' +
      '<p class="fine-note">두 원국의 모든 기둥을 서로 대조한 값 · 끌림 ' + m.pull + ' · 부딪힘 ' + m.clash + ' · 궁합 ' + m.score + '/100</p>';
  }

  /* 내 원국 안에서 부딪히는 자리 */
  function innerBlock(c) {
    var m = c.pro.inner;
    function col(title, items, cls) {
      return '<div class="rel-col"><h4>' + title + ' <b>' + items.length + '</b></h4>' +
        (items.length ? relList(items.slice(0, 6), cls) : '<p class="rel-none">' + (cls === 'is-hap' ? '맺어진 자리 없음' : '부딪히는 자리 없음') + '</p>') + '</div>';
    }
    return '<div class="rel-cols">' +
      col('안에서 묶인 자리', m.hap, 'is-hap') +
      col('안에서 부딪히는 자리', m.chung.concat(m.other), 'is-clash') +
      '</div>' +
      '<p class="fine-note">네 원국 안의 기둥끼리 대조한 값 · 밖으로 나가기 전에 안에서 먼저 부딪힌다</p>';
  }

  /* 세운 두 해 — 실제 간지로 */
  function seunBlock(c) {
    function row(s) {
      var h = s.hit, kinds = h.hap.concat(h.chung, h.other).map(function (x) { return x.kind; });
      var uniq = [];
      kinds.forEach(function (k) { if (uniq.indexOf(k) < 0) uniq.push(k); });
      return '<div class="seun-row"><span>' + s.year + '년</span><b>' + s.pillar.han + '</b>' +
        '<em>' + h.sipseong + '</em><i>' + (uniq.length ? uniq.slice(0, 3).join(' · ') : '걸리는 자리 없음') + '</i></div>';
    }
    var w = c.win;
    return '<h4 class="sub-h">지금 지나가는 해</h4>' +
      '<div class="seun-box">' + row(c.s26) + row(c.s27) + '</div>' +
      '<p>가장 문이 열리는 달은 <b>' + ym(w.g1) + ' ' + w.g1p.han + '월</b>. ' +
        '감정이 가장 흔들리는 달은 <b>' + ym(w.bad) + ' ' + w.badP.han + '월</b>.</p>' +
      '<p class="fine-note">2026·2027 세운과 12개월 월운을 네 원국 8자에 직접 대조한 값 · 생일이 절입(절기) 경계일이면 하루이틀 어긋날 수 있음</p>';
  }

  function freeCards(c) {
    var out = [], ig = c.ig;

    /* 01장 — 타고난 기질 (일간 + 일주 60갑자) */
    out.push(ch(1, FREE_CHAPTERS[0][0], FREE_CHAPTERS[0][1],
      '<p>일간이 ' + ig.img + ' ' + ig.han + '. ' + cp(c, ig.core) + '.</p>' +
      iljuCard(c) +
      pp(c,
        '일간만 보면 절반이야. 일주 <b>' + c.pro.ilju.key + '</b>는 일지까지 같이 보는 자리라, 네가 사람을 대하는 순서가 여기 적혀 있어.',
        '일간만 보면 절반일세. 일주 <b>' + c.pro.ilju.key + '</b>는 일지까지 같이 보는 자리라, 자네가 사람을 대하는 순서가 여기 적혀 있네.',
        '일간만 보면 절반이에요. 일주 <b>' + c.pro.ilju.key + '</b>는 일지까지 같이 보는 자리라, 당신이 사람을 대하는 순서가 여기 적혀 있어요.') +
      '<p>' + cp(c, ig.talk) + '.</p>' +
      pp(c,
        '헤어지고 나면? ' + cp(c, ig.after) + '.',
        '헤어지고 나면 ' + cp(c, ig.after) + '.',
        '헤어지고 나면요? ' + cp(c, ig.after) + '.') +
      pp(c,
        '연애에서 네게 필요한 건 하나야. ' + ig.need + '. 이게 없으면 좋은 사람도 오래 못 가.',
        '자네한테 필요한 건 하나일세. ' + ig.need + '. 이게 없으면 좋은 사람도 오래 못 가네.',
        '연애에서 필요한 건 하나예요. ' + ig.need + '. 이게 없으면 좋은 사람도 오래 못 가요.')));

    /* 02장 — 가면 점수 + 십성·용신 */
    var lv = c.maskLv, g = GAP_TEXT[lv.key] || GAP_TEXT.mid, sd = c.seed;
    var ys = c.pro.yongsin, sg = c.pro.singang, gk = c.pro.gyeok, sts = c.pro.structures.slice(0, 3);
    out.push(ch(2, FREE_CHAPTERS[1][0], FREE_CHAPTERS[1][1],
      gaugeHtml(c.mask, lv.label, '겉과 속의 간극 · 관성·인성의 두께로 계산', '/100') +
      '<p>' + L(c, '<b>밖에서 보는 너.</b> ', '<b>밖에서 보는 자네.</b> ', '<b>밖에서 보는 당신.</b> ') +
        cp(c, pick(g.outer, sd + 1)) + '.</p>' +
      '<p>' + L(c, '<b>집에서의 너.</b> ', '<b>집에서의 자네.</b> ', '<b>집에서의 당신.</b> ') +
        cp(c, pick(g.inner, sd + 2)) + '.</p>' +
      '<p>' + L(c, '<b>간극이 드러나는 순간.</b> ', '<b>간극이 드러나는 때.</b> ', '<b>간극이 드러나는 순간.</b> ') +
        cp(c, pick(g.moment, sd + 3)) + '. ' + ig.shadow + '.</p>' +
      ((lv.key === 'thick' || lv.key === 'mid')
        ? pp(c,
            '가면이 두꺼운 게 나쁜 건 아니야. 그 두께를 누구에게 언제 벗는지가 관계를 정해.',
            '가면이 두꺼운 게 나쁜 건 아닐세. 그 두께를 누구에게 언제 벗는지가 관계를 정하네.',
            '가면이 두꺼운 게 나쁜 건 아니에요. 그 두께를 누구에게 언제 벗는지가 관계를 정해요.')
        : pp(c,
            '가면이 얇은 게 나쁜 건 아니야. 다만 가릴 게 없어서 다치는 자리도 그대로 보여. 누구 앞에서 다 칠지가 관계를 정해.',
            '가면이 얇은 게 나쁜 건 아닐세. 다만 가릴 것이 없어서 다치는 자리도 그대로 보이네. 누구 앞에서 다 칠지가 관계를 정하네.',
            '가면이 얇은 게 나쁜 건 아니에요. 다만 가릴 게 없어서 다치는 자리도 그대로 보여요. 누구 앞에서 다 칠지가 관계를 정해요.')) +
      '<h4 class="sub-h">십성의 분포</h4>' +
      sipseongBars(c) +
      '<h4 class="sub-h">격과 용신</h4>' +
      compatGrid([
        ['격국', gk.label],
        ['신강·신약', sg.level + ' ' + sg.score],
        ['용신', ys.yongKo + '(' + E.EL_HAN[ys.el] + ')'],
        ['기신', ys.giKo + '(' + E.EL_HAN[ys.gi] + ')']
      ]) +
      pp(c, SANGANG_Y[sg.level], SANGANG_W[sg.level], SANGANG_S[sg.level]) +
      pp(c,
        '이 사주의 용신은 <b>' + ys.yongKo + '(' + E.EL_HAN[ys.el] + ')</b>. ' + cp(c, YONG_LOVE[ys.el]) + '. 왜 ' + i(ys.yongKo) + ' 용신이냐면, ' + ys.why + '이야.',
        '이 사주의 용신은 <b>' + ys.yongKo + '(' + E.EL_HAN[ys.el] + ')</b>일세. ' + cp(c, YONG_LOVE[ys.el]) + '. 왜 ' + i(ys.yongKo) + ' 용신이냐면, ' + ys.why + '일세.',
        '이 사주의 용신은 <b>' + ys.yongKo + '(' + E.EL_HAN[ys.el] + ')</b>예요. ' + cp(c, YONG_LOVE[ys.el]) + '. 왜 ' + i(ys.yongKo) + ' 용신이냐면, ' + ys.why + '이에요.') +
      (ys.joHu
        ? pp(c,
            (ys.joHuAligned
              ? '게다가 ' + (ys.joHu === 'hwa' ? '겨울' : '여름') + '에 태어나서 ' + i(ys.joHuKo) + ' 필요한 사주와도 맞아떨어져. 이건 운이 아니라 구조야.'
              : '다만 ' + (ys.joHu === 'hwa' ? '겨울' : '여름') + '에 태어나 ' + ys.joHuKo + '도 필요한 사주야. 용신이 ' + josa(ys.yongKo, '이라/라') + ' 해서 ' + eul(ys.joHuKo) + ' 버리면 안 돼.'),
            (ys.joHuAligned
              ? '게다가 ' + (ys.joHu === 'hwa' ? '겨울' : '여름') + '에 태어나 ' + i(ys.joHuKo) + ' 필요한 사주와도 맞아떨어지네. 이건 운이 아니라 구조일세.'
              : '다만 ' + (ys.joHu === 'hwa' ? '겨울' : '여름') + '에 태어나 ' + ys.joHuKo + '도 필요한 사주일세. 용신이 ' + josa(ys.yongKo, '이라/라') + ' 해서 ' + eul(ys.joHuKo) + ' 버리면 안 되네.'),
            (ys.joHuAligned
              ? '게다가 ' + (ys.joHu === 'hwa' ? '겨울' : '여름') + '에 태어나 ' + i(ys.joHuKo) + ' 필요한 사주와도 맞아떨어져요. 이건 운이 아니라 구조예요.'
              : '다만 ' + (ys.joHu === 'hwa' ? '겨울' : '여름') + '에 태어나 ' + ys.joHuKo + '도 필요한 사주예요. 용신이 ' + josa(ys.yongKo, '이라/라') + ' 해서 ' + eul(ys.joHuKo) + ' 버리면 안 돼요.'))
        : '') +
      (sts.length
        ? '<div class="chip-row chip-row-left">' + sts.map(function (s) { return '<span class="chip">' + s.label + '</span>'; }).join('') + '</div>' +
          '<ul class="struct-list">' + sts.map(function (s) {
            var d = STRUCT_SAY[s.key] || {};
            return '<li><b>' + s.label + '</b> <em>' + s.note + '</em><p>' + cp(c, d.self || '이 사주에 박힌 자리') + '.</p></li>';
          }).join('') + '</ul>'
        : '<p class="fine-note">이 사주는 큰 구조가 하나도 안 잡혀 있음. 대신 어느 쪽으로도 잘 물드는 사주라 사람을 따라간다</p>')));

    /* 03장 — 이별의 축 (상대 원국 유무로 데이터 단위 분기) */
    if (c.hasPartner) {
      out.push(ch(3, '이별의 축', '두 사람 원국 기준',
        '<div class="axis-badge">두 사람 원국을 함께 계산</div>' +
        '<p>' + L(c, '네 일주는', '자네 일주는', '네 일주는') + ' <b>' + c.sjWord + '</b>, ' + eun(c.pLabel) + ' <b>' + c.pWord + '</b>. ' + cp(c, c.relLabel[0] + '인 사이') + '. ' + cp(c, c.relLabel[1]) + '.</p>' +
        '<p>' + cp(c, axisFrag(c)) + '.</p>' +
        cmpBlock(c) +
        '<p>' + cp(c, cmpFirst(c)) + '.</p>' +
        pp(c,
          '끊어진 건 감정이 식어서가 아니야. 같은 자리에서 서로 다른 말을 했을 뿐이지. ' + pick([
            '너는 확인을 원했고, 그 사람은 숨 쉴 틈을 원했어.',
            '너는 미래를 물었고, 그 사람은 지금이 편치 않다고만 답했어.',
            '너는 참다가 터졌고, 그 사람은 그 터짐만 기억해.'
          ], sd),
          '끊어진 건 감정이 식어서가 아닐세. 같은 자리에서 서로 다른 말을 했을 뿐이지. ' + pick([
            '자네는 확인을 원했고, 그 사람은 숨 쉴 틈을 원했네.',
            '자네는 미래를 물었고, 그 사람은 지금이 편치 않다고만 답했네.',
            '자네는 참다가 터졌고, 그 사람은 그 터짐만 기억하네.'
          ], sd),
          '끊어진 건 감정이 식어서가 아니에요. 같은 자리에서 서로 다른 말을 했을 뿐이죠. ' + pick([
            '당신은 확인을 원했고, 그 사람은 숨 쉴 틈을 원했어요.',
            '당신은 미래를 물었고, 그 사람은 지금이 편치 않다고만 답했어요.',
            '당신은 참다가 터졌고, 그 사람은 그 터짐만 기억해요.'
          ], sd))));
    } else {
      out.push(ch(3, '이별의 축', '내 사주 기준',
        '<div class="axis-badge is-mine">그 사람 생년월일 없이 계산</div>' +
        '<p>' + L(c, '네 일간은', '자네 일간은', '네 일간은') + ' <b>' + ig.han + ' ' + ig.img + '</b>, 일지는 <b>' + E.BRANCH[c.sj.dayBranch] + '(' + E.EL_KO[E.elOfBranch(c.sj.dayBranch)] + ')</b>. ' +
        '사람을 대하는 방식이 적힌 자리. ' + cp(c, branchFrag(c)) + '.</p>' +
        innerBlock(c) +
        '<p>' + cp(c, innerFirst(c)) + '.</p>' +
        pp(c,
          pick([
            '이별은 늘 같은 지점에서 시작돼. 그 사람 쪽이 아니라 네 쪽에서 먼저 결론이 나고, 말은 그 뒤에 따라와.',
            '서운함을 바로 말 안 해. 그게 쌓여서 어느 날 한 번에 나와. 그 사람은 그 한 번만 기억해.',
            '확인을 받고 나서야 마음이 놓여. 그 확인을 요구하는 방식이 그 사람한텐 심문으로 들려.'
          ], sd),
          pick([
            '이별은 늘 같은 지점에서 시작되네. 그 사람 쪽이 아니라 자네 쪽에서 먼저 결론이 나고, 말은 그 뒤에 따라오네.',
            '서운함을 바로 말 안 하네. 그게 쌓여서 어느 날 한 번에 나오네. 그 사람은 그 한 번만 기억하네.',
            '확인을 받고 나서야 마음이 놓이네. 그 확인을 요구하는 방식이 그 사람한텐 심문으로 들리네.'
          ], sd),
          pick([
            '이별은 늘 같은 지점에서 시작돼요. 그 사람 쪽이 아니라 당신 쪽에서 먼저 결론이 나고, 말은 그 뒤에 따라와요.',
            '서운함을 바로 말 안 해요. 그게 쌓여서 어느 날 한 번에 나와요. 그 사람은 그 한 번만 기억하고요.',
            '확인을 받고 나서야 마음이 놓여요. 그 확인을 요구하는 방식이 그 사람한텐 심문으로 들려요.'
          ], sd)) +
        pp(c,
          ig.shadow + '. 이 결이 다음 사람한테도 그대로 나가. 사람이 바뀌어도 순서는 그대로야.',
          ig.shadow + '. 이 결이 다음 사람한테도 그대로 나가네. 사람이 바뀌어도 순서는 그대로일세.',
          ig.shadow + '. 이 결이 다음 사람한테도 그대로 나가요. 사람이 바뀌어도 순서는 그대로예요.') +
        '<p class="fine-note">그 사람 생년월일을 넣으면 이 장이 <b>궁합 기준</b>으로 다시 계산됨. 지금은 내 사주만으로 읽은 값</p>'));
    }

    /* 04장 — 인생 에너지 흐름 */
    out.push(ch(4, FREE_CHAPTERS[3][0], FREE_CHAPTERS[3][1],
      energyChart(c) +
      pp(c,
        '스무 살부터 여든 살까지, 10년 단위 대운을 네 일간에 대 봤어. 선은 전부 공개야. 숫자가 아니라 흐름만 봐도 어디서 힘이 붙고 어디서 빠지는지는 드러나.',
        '스무 살부터 여든 살까지, 10년 단위 대운을 자네 일간에 대 봤네. 선은 다 보여 주네. 숫자가 아니라 흐름만 봐도 어디서 힘이 붙고 어디서 빠지는지는 드러나네.',
        '스무 살부터 여든 살까지, 10년 단위 대운을 당신 일간에 대 봤어요. 선은 전부 공개예요. 숫자가 아니라 흐름만 봐도 어디서 힘이 붙고 어디서 빠지는지 보여요.') +
      '<p>가장 높은 곳은 <b>' + c.peakAge + '세</b>, 가장 낮은 곳은 <b>' + c.lowAge + '세</b>. 지금은 <b>' + c.age + '세</b>, ' + c.dwNow + ' 대운 ' + L(c, '위야.', '위일세.', '위예요.') + '</p>' +
      seunBlock(c) +
      '<p class="fine-note">이 곡선이 <b>왜 그렇게 되는지</b>, 그때 뭘 해야 하는지는 05장부터</p>'));
    return out;
  }

  /* 가면 점수 밴드별 문장 — 점수와 카피가 어긋나지 않게 같이 움직인다 */
  var GAP_TEXT = {
    thick: {
      outer: ['말이 정돈돼 있고 싫은 말도 웃으면서 넘겨서, 사람들이 "어른스럽다"고 말하는 쪽',
        '표정 관리가 정확해서 감정이 얼굴에 올라오기 전에 한 번 정리되고, 사람들이 편하다고 말하는 쪽',
        '할 말과 하지 말 말을 갈라서 해서, 사람들이 늘 편안하다고 말하는 쪽'],
      inner: ['집에 오면 말이 없고, 낮에 삼킨 말을 밤에 혼자 다시 듣는 쪽',
        '웃으면서 넘긴 일을 밤에 다시 세고, 그 셈이 쌓여서 어느 날 문을 닫는 쪽',
        '아무도 모르게 지친 채로 하루를 마감하고, 그걸 아무에게도 말하지 않는 쪽'],
      moment: ['"다 안다"는 말을 들은 순간 한 발 물러서는 자리', '관계가 편해지는 순간 "변했다"는 말을 듣는 자리']
    },
    mid: {
      outer: ['웃는 얼굴이 먼저 나오고, 싫은 말도 한 박자 늦게 부드럽게 나가는 쪽',
        '말수가 적고 정리가 빨라서 "쿨한 사람"으로 기억되는 쪽',
        '할 말은 다 하되 마지막 한마디는 남겨 두는 쪽'],
      inner: ['집에 오면 말을 안 하고, 그 사람이 한 말을 다시 재생하는 쪽',
        '서운함을 리스트로 만들어 두고 말 없이 순서만 정리하는 쪽',
        '좋아하는 마음을 표현하지 않고 먼저 알아주길 기다리는 쪽'],
      moment: ['"괜찮다"고 말할 때 그 사람이 그대로 믿는 자리', '그 사람이 말투를 흉내 낼 때 처음 화가 나는 자리']
    },
    light: {
      outer: ['기분이 얼굴에 먼저 올라와서 사람들이 다 읽는 쪽',
        '좋으면 좋다고 바로 말하고, 서운한 건 조금 늦게 말하는 쪽',
        '말이 빠르고 표정이 솔직해서 오해가 적고 대신 손해가 큰 쪽'],
      inner: ['속으로는 한 번 더 계산하는데, 그 계산이 오래 숨겨지지는 않는 쪽',
        '서운함을 참으려다 목소리에서 먼저 새는 쪽',
        '싫은 말을 삼키는데 삼킨 게 얼굴에 다 써 있는 쪽'],
      moment: ['"괜찮다"는 말이 이미 지친 상태인 자리', '감정이 먼저 나가서 나중에 설명하는 자리']
    },
    thin: {
      outer: ['속이 그대로 올라오고, 숨기려 해도 얼굴에 먼저 쓰는 쪽',
        '말이 앞서고 표정이 먼저 움직여서 사람들이 투명하다고 말하는 쪽',
        '감정을 정리하기 전에 꺼내서 오해가 적고 손해가 큰 쪽'],
      inner: ['숨기는 게 없어서 다친 것도 그대로 보이는 쪽. 그게 이 사주의 약점인 쪽',
        '참아야 할 순간에도 반응이 먼저 나가고 뒤에 후회가 따라오는 쪽',
        '마음에 없는 말을 못 해서 관계가 정직하고, 그래서 자주 부딪히는 쪽'],
      moment: ['"괜찮다"고 말할 때 이미 손을 놓은 자리', '감정이 먼저 나가서 사과부터 하게 되는 자리']
    }
  };
  function axisFrag(c) {
    return {
      same: '같은 결이라 처음엔 편한데, 둘 다 안 물러서서 한 번 붙으면 오래 가는 자리',
      igive: '내가 그 사람한테 기운을 대는 자리. 그 사람은 편해지고 나는 지치는 자리',
      iget: '그 사람이 나를 채워 주는 자리. 그래서 그 사람이 비는 날 같이 비어 버리는 자리',
      ipress: '내가 세게 밀면 그 사람이 조용히 빠져나가는 자리. 잡으려 할수록 멀어지는 자리',
      press: '그 사람 앞에서 내가 작아지는 자리. 좋아서 참는 것과 눌리는 것은 다른 자리'
    }[c.rel];
  }
  function branchFrag(c) {
    var el = E.elOfBranch(c.sj.dayBranch);
    return {
      mok: '관계에서 자라나는 쪽으로 움직이는데, 뿌리를 내리기 전에 그 사람을 판단해 버리는 자리',
      hwa: '관계의 온도가 곧 생활의 온도가 되는 자리. 식으면 식은 티가 바로 나는 자리',
      to: '관계를 오래 붙잡는 자리. 붙잡는 것과 맞는 것이 다르다는 게 문제인 자리',
      geum: '끊는 데 강한 자리. 그 힘이 관계의 시작에도 그대로 나가는 자리',
      su: '흐르듯 관계를 보는 자리. 깊은데 가둬지면 방향을 바꾸는 자리'
    }[el];
  }

  function energyChart(c) {
    var w = 320, h = 132, padL = 8, padR = 8, padT = 14, padB = 20;
    var s = c.energy.series, min = 100, max = 0;
    s.forEach(function (p) { if (p.score < min) min = p.score; if (p.score > max) max = p.score; });
    var span = Math.max(28, max - min + 12);
    var x = function (age) { return padL + (age - 20) / 60 * (w - padL - padR); };
    var y = function (v) { return padT + (1 - (v - (min - 6)) / span) * (h - padT - padB); };
    var pts = s.map(function (p) { return [x(p.age), y(p.score)]; });
    var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (var k = 1; k < pts.length; k++) {
      var mx = (pts[k - 1][0] + pts[k][0]) / 2;
      d += ' Q' + pts[k - 1][0].toFixed(1) + ' ' + pts[k - 1][1].toFixed(1) + ' ' + mx.toFixed(1) + ' ' + ((pts[k - 1][1] + pts[k][1]) / 2).toFixed(1);
    }
    d += ' L' + pts[pts.length - 1][0].toFixed(1) + ' ' + pts[pts.length - 1][1].toFixed(1);
    var fill = d + ' L' + x(80).toFixed(1) + ' ' + (h - padB) + ' L' + x(20).toFixed(1) + ' ' + (h - padB) + ' Z';
    var grid = '';
    [20, 40, 60, 80].forEach(function (age) {
      grid += '<line x1="' + x(age).toFixed(1) + '" y1="' + padT + '" x2="' + x(age).toFixed(1) + '" y2="' + (h - padB) + '" stroke="rgba(216,178,106,.14)" stroke-width="1"/>';
      grid += '<text x="' + x(age).toFixed(1) + '" y="' + (h - 6) + '" fill="#6B6360" font-size="11" text-anchor="middle">' + age + '세</text>';
    });
    var chartAge = Math.min(80, Math.max(20, c.age));
    function idxOf(age) { return Math.min(pts.length - 1, Math.max(0, age - 20)); }
    var nowX = x(chartAge).toFixed(1);
    var peak = pts[idxOf(c.peakAge)];
    var low = pts[idxOf(c.lowAge)];
    return '<div class="energy">' +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" class="energy-svg" role="img" aria-label="20세부터 80세까지 인생 에너지 흐름 곡선">' +
      '<defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#C8453A" stop-opacity=".34"/><stop offset="1" stop-color="#C8453A" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="el" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#A9803C"/><stop offset=".5" stop-color="#F3DCA4"/><stop offset="1" stop-color="#A9803C"/></linearGradient></defs>' +
      grid +
      '<path d="' + fill + '" fill="url(#eg)"/>' +
      '<path d="' + d + '" fill="none" stroke="url(#el)" stroke-width="2" stroke-linecap="round"/>' +
      '<line x1="' + nowX + '" y1="' + padT + '" x2="' + nowX + '" y2="' + (h - padB) + '" stroke="#C8453A" stroke-width="1" stroke-dasharray="3 3"/>' +
      '<circle cx="' + nowX + '" cy="' + pts[idxOf(chartAge)][1].toFixed(1) + '" r="3.4" fill="#C8453A" stroke="#F3DCA4" stroke-width="1"/>' +
      '<circle cx="' + peak[0].toFixed(1) + '" cy="' + peak[1].toFixed(1) + '" r="2.4" fill="#F3DCA4"/>' +
      '<circle cx="' + low[0].toFixed(1) + '" cy="' + low[1].toFixed(1) + '" r="2.4" fill="#6B6360"/>' +
      '</svg>' +
      '<div class="energy-legend"><span><i class="dot-red"></i>지금 ' + c.age + '세</span><span><i class="dot-gold"></i>고점 ' + c.peakAge + '세</span><span><i class="dot-gray"></i>저점 ' + c.lowAge + '세</span></div>' +
      '</div>';
  }

  /* ---------------------------------------------------------
     8. 본편 05~12장 — 재회 (그 사람 원국 있음)
     --------------------------------------------------------- */
  function evidence(c) {
    var p = c.pro, ys = p.yongsin;
    var cells = [
      ['일주', p.ilju.key], ['격국', p.gyeok.label],
      ['신강·신약', p.singang.level + ' ' + p.singang.score], ['용신', ys.yongKo + '(' + E.EL_HAN[ys.el] + ')']
    ];
    if (c.hasPartner) {
      cells.push(['끌림', c.cmp.pull + '쌍']);
      cells.push(['부딪힘', c.cmp.clash + '쌍']);
      cells.push(['궁합', c.cmp.score + '/100']);
    }
    cells.push(['2026', c.s26.pillar.han]);
    cells.push(['2027', c.s27.pillar.han]);
    return '<div class="evi-box">' + cells.map(function (x) {
      return '<span><i>' + x[0] + '</i><b>' + x[1] + '</b></span>';
    }).join('') + '</div>' +
      (c.cmp
        ? pp(c,
            '가장 센 부딪힘은 ' + relSentence(c.cmp.chung[0] || c.cmp.other[0] || c.cmp.hap[0]) + '. 05장 순서는 그 자리를 피하려고 짠 거야.',
            '가장 센 부딪힘은 ' + relSentence(c.cmp.chung[0] || c.cmp.other[0] || c.cmp.hap[0]) + '. 05장 순서는 그 자리를 피하려고 짠 것일세.',
            '가장 센 부딪힘은 ' + relSentence(c.cmp.chung[0] || c.cmp.other[0] || c.cmp.hap[0]) + '. 05장 순서는 그 자리를 피하려고 짠 거예요.')
        : pp(c,
            '네 원국 안에서 가장 센 자리는 ' + relSentence(c.pro.inner.chung[0] || c.pro.inner.other[0] || c.pro.inner.hap[0]) + '. 05장은 그 자리를 기준으로 짰어.',
            '자네 원국 안에서 가장 센 자리는 ' + relSentence(c.pro.inner.chung[0] || c.pro.inner.other[0] || c.pro.inner.hap[0]) + '. 05장은 그 자리를 기준으로 짰네.',
            '당신 원국 안에서 가장 센 자리는 ' + relSentence(c.pro.inner.chung[0] || c.pro.inner.other[0] || c.pro.inner.hap[0]) + '. 05장은 그 자리를 기준으로 짰어요.')) +
      pp(c,
        '문이 열리는 달은 <b>' + ym(c.win.g1) + ' ' + c.win.g1p.han + '월</b>, 일지에 ' + (c.win.g1p.hit.hap.length ? '합' : '기운') + '이 걸리는 때야. 나머지 달은 06장부터 하나씩 짚어.',
        '문이 열리는 달은 <b>' + ym(c.win.g1) + ' ' + c.win.g1p.han + '월</b>, 일지에 ' + (c.win.g1p.hit.hap.length ? '합' : '기운') + '이 걸리는 때일세. 나머지 달은 06장부터 하나씩 짚네.',
        '문이 열리는 달은 <b>' + ym(c.win.g1) + ' ' + c.win.g1p.han + '월</b>, 일지에 ' + (c.win.g1p.hit.hap.length ? '합' : '기운') + '이 걸리는 때예요. 나머지 달은 06장부터 하나씩 짚어요.');
  }

  function chaptersReunion(c) {
    var out = [], pn = c.pLabel, ig = c.ig, sd = c.seed;
    var d1 = c.g1, d2 = c.g2, d3 = c.g3;

    out.push(ch(5, '다가가는 순서', '3단계, 그다음',
      doList([
        '첫 문장은 안부가 아니라 명분 — "물어볼 게 있어서"',
        '감정은 세 번째 대화부터. 첫 대화의 "보고 싶었어"는 금지',
        '만남은 네가 정하지 말고, 날짜 두 개만 던지기'
      ]) +
      pp(c,
        '이 순서 지키면 재회 확률이 올라서가 아니야. 네가 덜 다쳐. 그게 더 중요해.',
        '이 순서를 지키면 확률이 올라서가 아니라 자네가 덜 다치네. 그게 더 중요하네.',
        '이 순서 지키면 확률이 올라서가 아니에요. 덜 다치시게 되거든요. 그게 더 중요해요.') +
      '<p class="fine-note">세 개 다 못 지켜도 됨. 첫 번째만 지켜도 절반</p>'));

    out.push(ch(6, '지금의 속마음', '미련인지 미안함인지',
      '<p>' + eun(pn) + ' <b>' + c.pIg.ko + ' 일간</b>. ' + cp(c, c.pIg.core) + '. ' + cp(c, c.pIg.after) + '.</p>' +
      compatGrid([
        ['지금 마음', pick(['미안함 7 : 미련 3', '미련 6 : 미안함 4', '미안함 6 : 자존심 4'], sd + 5)],
        ['연락', '안 함. 대신 봄'],
        ['남긴 것', '흔적은 남김'],
        ['못 한 것', '말']
      ]) +
      pp(c,
        '그 사람이 너를 나쁜 사람으로 정리하진 못했어. 확인은 했고, 흔적은 남겼고, 말은 못 해. 그게 지금 위치야.',
        '그 사람이 자네를 나쁜 사람으로 정리하진 못했네. 확인은 했고, 흔적은 남겼고, 말은 못 하네. 그게 지금 자리일세.',
        '그 사람이 당신을 나쁜 사람으로 정리하진 못했어요. 확인은 했고, 흔적은 남겼고, 말은 못 해요. 그게 지금 위치예요.') +
      pp(c,
        '그러니까 안부부터 묻지 마. 그 사람이 답할 수 있는 것부터 꺼내.',
        '그러니 안부부터 묻지 말게. 그 사람이 답할 수 있는 것부터 꺼내게.',
        '그러니까 안부부터 묻지 마세요. 그 사람이 답할 수 있는 것부터 꺼내세요.')));

    out.push(ch(7, '재회 골든타임', '연락이 열리는 달',
      tl([
        { when: '지금 ~ ' + md(c.bad), what: '아무것도 안 하는 구간. 여기서 보내는 연락은 전부 확인 욕구로 읽힘' },
        { when: ym(d1) + ' 중순', what: '첫 연락이 열리는 창. 두 문장, 질문 하나. 답이 오면 거기서 끝내기', key: true },
        { when: ym(d2), what: '두 번째 문. 여기서는 만남을 꺼내도 됨. 낮, 그 사람이 편한 곳' },
        { when: ym(d3), what: '방향이 정해지는 달. 여기까지 진전이 없으면 이 인연은 접는 쪽', key: true }
      ]) +
      pp(c,
        md(c.bad) + ' 무렵은 감정이 앞서는 날이야. 그날 밤에 쓴 긴 메시지, 열에 아홉은 후회해.',
        md(c.bad) + ' 무렵은 감정이 앞서는 날일세. 그날 밤에 쓴 긴 편지, 열에 아홉은 후회로 남네.',
        md(c.bad) + ' 무렵은 감정이 앞서는 날이에요. 그날 밤에 쓴 긴 메시지, 열에 아홉은 후회해요.')));

    out.push(ch(8, '다시 흔들리는 지점', '같은 이유로 안 깨지려면',
      doList([
        '두 번째 이별은 대개 같은 이유로 옴 — 처음에 못 한 말을 여전히 못 하기 때문',
        '3개월째에 처음 문제가 다시 보임. 그때 말할 수 있으면 이번엔 다름',
        '6개월째에 갈리는 건 감정이 아니라 생활 — 돈, 시간, 가족'
      ]) +
      pp(c,
        '네게 ' + i(ig.need) + ' 없으면 또 같은 자리에서 넘어져. ' + ig.shadow + '. 이걸 설명 안 하면 그 사람은 네 그 부분을 그냥 성격으로 기억해.',
        '자네한테 ' + i(ig.need) + ' 없으면 또 같은 자리에서 넘어지네. ' + ig.shadow + '. 이걸 설명 안 하면 그 사람은 그 부분을 성격으로만 기억하네.',
        '당신한테 ' + i(ig.need) + ' 없으면 또 같은 자리에서 넘어져요. ' + ig.shadow + '. 이걸 설명 안 하면 그 사람은 그걸 성격으로만 기억해요.')));

    out.push(ch(9, '붙잡으면 안 되는 신호', '놓아야 하는 경우',
      doList([
        '연락은 하는데 만남은 계속 미루는 쪽 — 미련이 아니라 심심함',
        '네가 먼저 보낸 뒤에만 대화가 이어지는 쪽 — 관계가 아니라 반응을 원함',
        '아직 다른 사람과 정리가 안 된 쪽 — 이 사주는 삼각관계에서 이기는 자리가 아님'
      ], true) +
      pp(c,
        '셋 중 하나면 위의 골든타임은 없어. 그때는 기다리는 게 답이야.',
        '셋 중 하나면 위의 골든타임은 없네. 그때는 기다리는 것이 답일세.',
        '셋 중 하나면 위의 골든타임은 없어요. 그때는 기다리는 게 답이에요.')));

    out.push(ch(10, '그 사람에게 보낼 첫 문장', '그대로 써도 되는 말',
      '<div class="pull">“' + pick([
        '지난번에 말한 그거, 아직 필요해? 아니면 내가 정리해서 버릴게.',
        '네가 알던 그 집 이번 달까지더라. 열쇠는 어떻게 할까.',
        '물어볼 게 있어서. 답 안 해도 돼, 확인만 하고 싶어서.'
      ], sd + 13) + '”</div>' +
      pp(c,
        '이 문장들 공통점은 감정이 없고, 답할 이유가 있다는 거야. 첫 문장은 마음을 여는 말이 아니라 대화를 여는 말이어야 해.',
        '이 문장들 공통점은 감정이 없고 답할 이유가 있다는 것이네. 첫 문장은 마음을 여는 말이 아니라 대화를 여는 말이어야 하네.',
        '이 문장들 공통점은 감정이 없고, 답할 이유가 있다는 거예요. 첫 문장은 마음을 여는 말이 아니라 대화를 여는 말이어야 해요.') +
      pp(c,
        '보내는 시각은 <b>' + ym(d1) + ' 중순, 평일 오후</b>가 좋아. 밤에 보내면 읽고도 다음 날 답해. 다음 날 답은 이미 반 발 물러선 답이야.',
        '보내는 시각은 <b>' + ym(d1) + ' 중순, 평일 오후</b>가 좋네. 밤에 보내면 읽고도 다음 날 답하네. 다음 날 답은 이미 반 발 물러선 답일세.',
        '보내는 시각은 <b>' + ym(d1) + ' 중순, 평일 오후</b>가 좋아요. 밤에 보내면 읽고도 다음 날 답해요. 다음 날 답은 이미 반 발 물러선 답이에요.') +
      pp(c,
        '답이 왔을 때 <b>세 문장 넘기지 마</b>. 길어지는 순간 네 마음이 다 읽히고, 그 사람은 다시 문을 닫아.',
        '답이 왔을 때 <b>세 문장은 넘기지 말게</b>. 길어지는 순간 자네 마음이 다 읽히고, 그 사람은 다시 문을 닫네.',
        '답이 왔을 때 <b>세 문장 넘기지 마세요</b>. 길어지는 순간 당신 마음이 다 읽히고, 그 사람은 다시 문을 닫아요.')));

    out.push(ch(11, '10년 대운', '판이 바뀌는 때',
      '<p>지금은 <b>' + c.dwNow + '</b> 대운(' + c.dwNowRange + '). ' + cp(c, c.dwNowWhat) + '.</p>' +
      (c.dwSame
        ? pp(c,
            '다음 판은 <b>' + c.dwNextAge + '세</b>, ' + c.dwNext + '. 지금 판과 같은 결이야. 그러니까 그때 바뀌는 건 판이 아니라 네가 뭘 하느냐야.',
            '다음 판은 <b>' + c.dwNextAge + '세</b>, ' + c.dwNext + '. 지금 판과 같은 결일세. 그러니까 그때 바뀌는 것은 판이 아니라 자네가 뭘 하느냐일세.',
            '다음 판은 <b>' + c.dwNextAge + '세</b>, ' + c.dwNext + '. 지금 판과 같은 결이에요. 그러니까 그때 바뀌는 건 판이 아니라 당신이 뭘 하느냐예요.')
        : '<p>다음 판은 <b>' + c.dwNextAge + '세</b>, ' + c.dwNext + '. ' + cp(c, c.dwNextWhat) + '.</p>') +
      pp(c,
        '다시 만난다면 ' + c.dwNextAge + '세 전후가 이 관계를 다시 정의하는 자리야. 그 전에 만나면 예전 방식으로 돌아가고, 그 뒤에 만나면 방식이 달라져. 같은 사람인데도.',
        '다시 만난다면 ' + c.dwNextAge + '세 전후가 이 관계를 다시 놓는 자리일세. 그 전에 만나면 예전 방식으로 돌아가고, 그 뒤에 만나면 방식이 달라지네. 같은 사람인데도.',
        '다시 만난다면 ' + c.dwNextAge + '세 전후가 이 관계를 다시 정의하는 자리예요. 그 전에 만나면 예전 방식으로 돌아가고, 그 뒤에 만나면 방식이 달라져요. 같은 사람인데도.')));

    out.push(ch(12, endTitle(c), '총평',
      '<div class="pull">“' + c.toneEnd + '”</div>' +
      pp(c,
        ym(d1) + ', 문이 열려. 그때 문을 두드릴 사람은 정해져 있어.',
        ym(d1) + ', 문이 열리네. 그때 문을 두드릴 사람은 정해져 있네.',
        ym(d1) + ', 문이 열려요. 그때 문을 두드릴 사람은 정해져 있어요.')));
    return out;
  }

  function endTitle(c) {
    /* 목차·결과지 제목을 같게 — 캐릭터 이름은 본문 총평에서 말한다 */
    return '마지막 한마디';
  }

  /* ---------------------------------------------------------
     9. 본편 05~12장 — 재회 (그 사람 원국 없음: 내 사주만)
     --------------------------------------------------------- */
  function chaptersReunionSolo(c) {
    var out = [], ig = c.ig, sd = c.seed;
    var d1 = c.g1, d2 = c.g2, d3 = c.g3;

    out.push(ch(5, '다가가는 순서', '3단계, 그다음',
      doList([
        '첫 문장은 안부가 아니라 명분 — "물어볼 게 있어서"',
        '감정은 세 번째 대화부터. 첫 대화의 "보고 싶었어"는 금지',
        '만남은 네가 정하지 말고, 날짜 두 개만 던지기'
      ]) +
      pp(c,
        '이 순서 지키면 재회 확률이 올라서가 아니야. 네가 덜 다쳐. 그게 더 중요해.',
        '이 순서를 지키면 확률이 올라서가 아니라 자네가 덜 다치네. 그게 더 중요하네.',
        '이 순서 지키면 확률이 올라서가 아니에요. 덜 다치시게 되거든요. 그게 더 중요해요.') +
      '<p class="fine-note">그 사람 생년월일 없이, 네 쪽 기준으로만 짠 순서</p>'));

    out.push(ch(6, '지금의 속마음', '그 사람 속은 안 봤으니 내 쪽만',
      pp(c,
        '그 사람 속은 안 봤어. 대신 네가 뭘 기다리는지는 봐. ' + cp(c, ig.after) + '.',
        '그 사람 속은 안 봤네. 대신 자네가 뭘 기다리는지는 보네. ' + cp(c, ig.after) + '.',
        '그 사람 속은 안 봤어요. 대신 당신이 뭘 기다리는지는 봤어요. ' + cp(c, ig.after) + '.') +
      doList([
        '연락이 없는 이유를 세 개쯤 만들어 두고, 제일 아픈 걸 골라 믿는 쪽',
        '기다리는 건 연락이 아니라, 그 사람이 나를 어떻게 생각하는지에 대한 답',
        '그 답은 안 옴. 시간이 지나면서 네가 정리할 때만 사라짐'
      ]) +
      pp(c,
        '그러니까 지금 네가 붙잡고 있는 건 그 사람이 아니라 그 질문이야.',
        '그러니 지금 자네가 붙잡고 있는 건 그 사람이 아니라 그 물음일세.',
        '그러니까 지금 당신이 붙잡고 있는 건 그 사람이 아니라 그 질문이에요.')));

    out.push(ch(7, '재회 골든타임', '내 사주에 열리는 달',
      tl([
        { when: '지금 ~ ' + md(c.bad), what: '아무것도 안 하는 구간. 여기서 보내는 연락은 전부 확인 욕구로 읽힘' },
        { when: ym(d1) + ' 중순', what: '네 쪽에서 문이 열리는 창. 그 사람 속은 모르니 "내가 움직일 수 있는 때"로 읽기', key: true },
        { when: ym(d2), what: '두 번째 창. 여기서는 만남을 꺼내도 됨. 안 나오면 세 번째는 없음' },
        { when: ym(d3), what: '여기까지 진전이 없으면 이 인연은 접는 쪽', key: true }
      ]) +
      pp(c,
        md(c.bad) + ' 무렵은 감정이 앞서는 날이야. 그날 밤에 쓴 긴 메시지, 열에 아홉은 후회해.',
        md(c.bad) + ' 무렵은 감정이 앞서는 날일세. 그날 밤에 쓴 긴 편지, 열에 아홉은 후회로 남네.',
        md(c.bad) + ' 무렵은 감정이 앞서는 날이에요. 그날 밤에 쓴 긴 메시지, 열에 아홉은 후회해요.')));

    out.push(ch(8, '다시 흔들리는 지점', '같은 이유로 안 깨지려면',
      doList([
        '두 번째 이별은 대개 같은 이유로 옴 — 처음에 못 한 말을 여전히 못 하기 때문',
        '3개월째에 처음 문제가 다시 보임. 그때 말할 수 있으면 이번엔 다름',
        '6개월째에 갈리는 건 감정이 아니라 생활 — 돈, 시간, 가족'
      ]) +
      pp(c,
        '네게 ' + i(ig.need) + ' 없으면 또 같은 자리에서 넘어져. ' + ig.shadow + '.',
        '자네한테 ' + i(ig.need) + ' 없으면 또 같은 자리에서 넘어지네. ' + ig.shadow + '.',
        '당신한테 ' + i(ig.need) + ' 없으면 또 같은 자리에서 넘어져요. ' + ig.shadow + '.')));

    out.push(ch(9, '붙잡으면 안 되는 신호', '놓아야 하는 경우',
      doList([
        '연락은 하는데 만남은 계속 미루는 쪽 — 미련이 아니라 심심함',
        '네가 먼저 보낸 뒤에만 대화가 이어지는 쪽 — 관계가 아니라 반응을 원함',
        '아직 다른 사람과 정리가 안 된 쪽 — 이 사주는 삼각관계에서 이기는 자리가 아님'
      ], true) +
      pp(c,
        '셋 중 하나면 위의 골든타임은 없어. 그때는 기다리는 게 답이야.',
        '셋 중 하나면 위의 골든타임은 없네. 그때는 기다리는 것이 답일세.',
        '셋 중 하나면 위의 골든타임은 없어요. 그때는 기다리는 게 답이에요.')));

    out.push(ch(10, '그 사람에게 보낼 첫 문장', '그대로 써도 되는 말',
      '<div class="pull">“' + pick([
        '지난번에 말한 그거, 아직 필요해? 아니면 내가 정리해서 버릴게.',
        '네가 알던 그 집 이번 달까지더라. 열쇠는 어떻게 할까.',
        '물어볼 게 있어서. 답 안 해도 돼, 확인만 하고 싶어서.'
      ], sd + 13) + '”</div>' +
      pp(c,
        '감정이 없고 답할 이유가 있는 문장이어야 해. 첫 문장은 마음을 여는 말이 아니라 대화를 여는 말이야.',
        '감정이 없고 답할 이유가 있는 문장이어야 하네. 첫 문장은 마음을 여는 말이 아니라 대화를 여는 말일세.',
        '감정이 없고 답할 이유가 있는 문장이어야 해요. 첫 문장은 마음을 여는 말이 아니라 대화를 여는 말이에요.') +
      pp(c,
        '보내는 시각은 <b>' + ym(d1) + ' 중순, 평일 오후</b>가 좋아. 밤에 보내면 읽고도 다음 날 답해. 다음 날 답은 이미 반 발 물러선 답이야.',
        '보내는 시각은 <b>' + ym(d1) + ' 중순, 평일 오후</b>가 좋네. 밤에 보내면 읽고도 다음 날 답하네. 다음 날 답은 이미 반 발 물러선 답일세.',
        '보내는 시각은 <b>' + ym(d1) + ' 중순, 평일 오후</b>가 좋아요. 밤에 보내면 읽고도 다음 날 답해요. 다음 날 답은 이미 반 발 물러선 답이에요.')));

    out.push(ch(11, '10년 대운', '판이 바뀌는 때',
      '<p>지금은 <b>' + c.dwNow + '</b> 대운(' + c.dwNowRange + '). ' + cp(c, c.dwNowWhat) + '.</p>' +
      (c.dwSame
        ? pp(c,
            '다음 판은 <b>' + c.dwNextAge + '세</b>, ' + c.dwNext + '. 지금 판과 같은 결이야. 그러니까 그때 바뀌는 건 판이 아니라 네가 뭘 하느냐야.',
            '다음 판은 <b>' + c.dwNextAge + '세</b>, ' + c.dwNext + '. 지금 판과 같은 결일세. 그러니까 그때 바뀌는 것은 판이 아니라 자네가 뭘 하느냐일세.',
            '다음 판은 <b>' + c.dwNextAge + '세</b>, ' + c.dwNext + '. 지금 판과 같은 결이에요. 그러니까 그때 바뀌는 건 판이 아니라 당신이 뭘 하느냐예요.')
        : '<p>다음 판은 <b>' + c.dwNextAge + '세</b>, ' + c.dwNext + '. ' + cp(c, c.dwNextWhat) + '.</p>') +
      pp(c,
        '판이 바뀌면 사람 보는 눈도 바뀌어. 지금 그 사람을 그 자리에서 다시 볼 수 있는 때가 ' + c.dwNextAge + '세 전후야.',
        '판이 바뀌면 사람 보는 눈도 바뀌네. 지금 그 사람을 그 자리에서 다시 볼 수 있는 때가 ' + c.dwNextAge + '세 전후일세.',
        '판이 바뀌면 사람 보는 눈도 바뀌어요. 지금 그 사람을 그 자리에서 다시 볼 수 있는 때가 ' + c.dwNextAge + '세 전후예요.')));

    out.push(ch(12, endTitle(c), '총평',
      '<div class="pull">“' + c.toneEnd + '”</div>' +
      pp(c,
        ym(d1) + ', 문이 열려. 그때 문을 두드릴 사람은 정해져 있어.',
        ym(d1) + ', 문이 열리네. 그때 문을 두드릴 사람은 정해져 있네.',
        ym(d1) + ', 문이 열려요. 그때 문을 두드릴 사람은 정해져 있어요.')));
    return out;
  }

  /* ---------------------------------------------------------
     10. 본편 05~10장 — 인연
     --------------------------------------------------------- */
  function chaptersDestiny(c) {
    var out = [], sd = c.seed;
    /* v7 — 12개월 인연 지수는 실제 월운 간지로 계산한 값 */
    var months = c.win.list.map(function (x) {
      return { d: new Date(x.y, x.m - 1, 12), score: x.score, han: x.han };
    });

    out.push(ch(5, '인연이 오는 시기', '12개월 달력',
      tl(months.map(function (mo, i) {
        var key = mo.score >= 62;
        var txt = mo.score >= 62
          ? pick(['사람이 들어오는 달. 약속을 만들면 실제로 이어짐', '문이 열려 있는 달. 이 달에 만난 사람은 오래 감', '인연이 들어오는 달. 소개든 모임이든 자리를 만들기'], sd + i)
          : mo.score >= 52
            ? pick(['스치듯 지나감. 소개·모임에 한 번은 나가기', '사람은 있는데 결이 약함. 두 번째 만남이 관건', '지나가는 인연. 억지로 붙잡으면 상처가 남음'], sd + i + 5)
            : pick(['정리와 회복의 달. 새로 만나도 오래 안 감', '쉬어야 하는 달. 여기서 무리하면 다음 달을 놓침', '과거가 정리되는 달. 여기서 정리하면 다음이 빠름'], sd + i + 9);
        return { when: ym(mo.d) + ' ' + mo.han + '<i class="tl-score">' + mo.score + '</i>', what: txt, key: key };
      })) +
      '<p class="tl-cap">날짜 옆 숫자는 그 달의 인연 지수(100 기준). 월운 간지를 네 일지에 직접 대조한 값 · 62 이상이면 실제 만남이 이어짐</p>' +
      pp(c,
        '가장 센 달은 ' + ym(c.g1) + '. 그 달에 한 번도 새로운 자리에 안 나가면, 인연은 너한테가 아니라 옆 사람한테 가.',
        '가장 센 달은 ' + ym(c.g1) + '일세. 그 달에 한 번도 새 자리에 안 나가면 인연은 다른 사람에게로 가네.',
        '가장 센 달은 ' + ym(c.g1) + '이에요. 그 달에 한 번도 새로운 자리에 안 나가면, 인연은 당신이 아니라 옆 사람한테 가요.')));

    out.push(ch(6, '그 사람의 특징', '얼굴·나이·직업',
      pp(c,
        pick(['키가 크지 않고 목소리가 낮은 쪽. 처음엔 무뚝뚝한데 웃으면 완전히 달라짐',
          '눈이 웃는 사람. 말수는 적은데 들어주는 힘이 있음',
          '손이 크고 걸음이 빠른 쪽. 결정을 미루지 않음'], sd + 11),
        pick(['키가 크지 않고 목소리가 낮은 쪽일세. 처음엔 무뚝뚝한데 웃으면 완전히 달라지네',
          '눈이 웃는 사람일세. 말수는 적은데 들어주는 힘이 있네',
          '손이 크고 걸음이 빠른 사람일세. 결정을 미루지 않네'], sd + 11),
        pick(['키가 크지 않고 목소리가 낮은 쪽이에요. 처음엔 무뚝뚝한데 웃으면 완전히 달라져요',
          '눈이 웃는 사람이에요. 말수는 적은데 들어주는 힘이 있어요',
          '손이 크고 걸음이 빠른 사람이에요. 결정을 미루지 않아요'], sd + 11)) +
      compatGrid([
        ['나이', pick(['한 살~세 살 위', '동갑', '한 살~두 살 아래'], sd + 12)],
        ['직업', pick(['기술·현장 계열', '사무·기획 계열', '전문직·자영업'], sd + 13)],
        ['거리', pick(['같은 생활권', '한 번 이사 온 사람', '출장·이동이 잦은 사람'], sd + 14)],
        ['첫인상', pick(['별로였음', '기억에 안 남음', '두 번째에 반함'], sd + 15)]
      ]) +
      pp(c,
        '중요한 건 첫 만남에 안 설레는 거야. 이 사주의 인연은 두 번째 만남에서 시작돼.',
        '중요한 건 첫 만남에 안 설렌다는 것이네. 이 사주의 인연은 두 번째 만남에서 시작되네.',
        '중요한 건 첫 만남에 안 설레는 거예요. 이 사주의 인연은 두 번째 만남에서 시작돼요.')));

    out.push(ch(7, '피해야 할 인연', '세 가지 유형',
      doList([
        '3주 안에 미래를 말하는 쪽 — 그 속도에 맞춰 가면 상처로 끝남',
        '말은 많은데 약속이 없는 쪽 — 그 말을 다 믿는 게 이 사주의 제일 비싼 교훈',
        '전 연인 얘기를 자주 하는 쪽 — 아직 네 자리가 없음'
      ], true) +
      pp(c,
        '셋 다 "빠르다"는 게 문제야. 이 사주는 빨리 붙는 쪽이 아니라, 오래 남는 쪽이라서.',
        '셋 다 빠르다는 것이 문제일세. 이 사주는 빨리 붙는 쪽이 아니라 오래 남는 쪽이라네.',
        '셋 다 빠르다는 게 문제예요. 이 사주는 빨리 붙는 쪽이 아니라 오래 남는 쪽이라서요.')));

    out.push(ch(8, '오래 갈 인연인지 보는 법', '3개월 안에 갈린다',
      doList([
        '3개월째에 다퉈도 다시 돌아오는 사람인지',
        '다툰 뒤에 연락을 먼저 하는 쪽이 늘 나인지 — 그럼 오래 못 감',
        '내 말을 다른 사람에게 옮기지 않는 사람인지 — 이게 안 맞으면 1년을 못 넘김'
      ]) +
      pp(c,
        '설렘은 3개월이면 꺼져. 그 뒤에 남는 게 뭔지 보면 돼.',
        '설렘은 3개월이면 꺼지네. 그 뒤에 남는 걸 보게.',
        '설렘은 3개월이면 꺼져요. 그 뒤에 남는 게 뭔지 보시면 돼요.')));

    out.push(ch(9, '결혼으로 가는 조건', '그 전에 갈리는 것',
      pp(c,
        '결혼은 감정의 크기로 안 정해져. 생활 셋으로 정해져. 돈, 시간, 가족.',
        '혼인은 감정의 크기로 안 정해지네. 생활 셋으로 정해지네. 돈, 시간, 가족.',
        '결혼은 감정의 크기로 안 정해져요. 생활 셋으로 정해져요. 돈, 시간, 가족.') +
      doList([
        '이 셋을 3개월 안에 말로 못 꺼낸 관계는 결혼까지 안 감',
        '이 셋을 편하게 말할 수 있는 사람이면 설렘이 적어도 오래 감',
        '그래서 이 사주에 결혼으로 들어오는 사람은 대개 처음에 별로였던 사람'
      ]) +
      pp(c,
        '이상하게 들리지? 이 자리는 원래 그렇게 생겼어.',
        '이상하게 들리나? 이 자리는 원래 그렇게 생겼네.',
        '이상하게 들리죠? 이 자리는 원래 그렇게 생겼어요.')));

    out.push(ch(10, endTitle(c), '총평',
      '<div class="pull">“' + c.toneEnd + '”</div>' +
      pp(c,
        ym(c.g1) + ', 문이 열려. 그 전에 약속 하나는 만들어 둬.',
        ym(c.g1) + ', 문이 열리네. 그 전에 약속 하나는 만들어 두게.',
        ym(c.g1) + ', 문이 열려요. 그 전에 약속 하나는 만들어 두세요.')));
    return out;
  }

  /* ---------------------------------------------------------
     11. 본편 05~10장 — 연애·속마음
     --------------------------------------------------------- */
  function chaptersLove(c) {
    var out = [], pn = c.pLabel, sd = c.seed, ig = c.ig;
    var withP = c.hasPartner;

    out.push(ch(5, withP ? '숨기는 본심' : '숨기는 본심',
      withP ? '말하지 않는 것' : '그 사람 원국 없이 내 쪽만',
      withP
        ? '<p>' + eun(pn) + ' <b>' + c.pIg.ko + ' 일간</b>. ' + cp(c, c.pIg.core) + '.</p>' +
          pp(c,
            pick([
              '지금 이 사람이 말 안 하는 건 "이 관계가 내 삶을 어디까지 바꿀지 모르겠다"는 거야.',
              '이 사람은 너보다 먼저 마음을 접는 연습을 하고 있어. 다치기 전에 정리하는 습관.',
              '이 사람은 네가 생각하는 것보다 진지해. 그래서 말을 아껴. 말하면 책임이 생기니까.'
            ], sd + 31),
            pick([
              '지금 이 사람이 말 안 하는 건 "이 관계가 내 삶을 어디까지 바꿀지 모르겠다"는 것이네.',
              '이 사람은 자네보다 먼저 마음을 접는 연습을 하고 있네. 다치기 전에 정리하는 습관일세.',
              '이 사람은 자네가 생각하는 것보다 진지하네. 그래서 말을 아끼네. 말하면 책임이 생기니까.'
            ], sd + 31),
            pick([
              '지금 이 사람이 말 안 하는 건 "이 관계가 내 삶을 어디까지 바꿀지 모르겠다"는 거예요.',
              '이 사람은 당신보다 먼저 마음을 접는 연습을 하고 있어요. 다치기 전에 정리하는 습관이요.',
              '이 사람은 당신이 생각하는 것보다 진지해요. 그래서 말을 아껴요. 말하면 책임이 생기니까요.'
            ], sd + 31)) +
          pp(c,
            '이걸 물어보면 "그런 거 아니야"라고 해. 거짓은 아니야. 정확히는 "아직 말할 준비가 안 됐어"라는 뜻이야.',
            '이걸 물어보면 "그런 거 아니야"라고 하네. 거짓은 아닐세. 정확히는 "아직 말할 준비가 안 됐다"는 뜻이지.',
            '이걸 물어보면 "그런 거 아니야"라고 해요. 거짓은 아니에요. 정확히는 "아직 말할 준비가 안 됐어요"라는 뜻이에요.')
        : pp(c,
            '그 사람 생년월일을 안 넣었으니 그 사람 속은 안 봐. 대신 네가 숨기는 걸 봐. ' + ig.shadow + '.',
            '그 사람 생년월일을 안 넣었으니 그 사람 속은 안 보네. 대신 자네가 숨기는 걸 보네. ' + ig.shadow + '.',
            '그 사람 생년월일을 안 넣었으니 그 사람 속은 안 봐요. 대신 당신이 숨기는 걸 봐요. ' + ig.shadow + '.') +
          pp(c,
            '이 사주의 사람은 마음을 먼저 말하지 않아. 말 없이 알아주길 기다리고, 못 알아들으면 혼자 결론 내.',
            '이 사주의 사람은 마음을 먼저 말하지 않네. 말 없이 알아주길 기다리고, 못 알아들으면 혼자 결론 내네.',
            '이 사주의 사람은 마음을 먼저 말하지 않아요. 말 없이 알아주길 기다리고, 못 알아들으면 혼자 결론 내요.')));

    out.push(ch(6, '오행 궁합과 지금 온도', '점수, 그리고 겉과 속',
      (withP ? gaugeHtml(c.pct, c.pct >= 65 ? '오래 갈 결' : c.pct >= 48 ? '맞출 수 있는 결' : '한쪽이 많이 참아야 하는 결', '일간 오행 · 일지 · 현재 관계 상태를 합산', '/100')
        : '<div class="axis-badge is-mine">그 사람 원국 없이 계산</div>') +
      (withP
        ? '<p>당신은 <b>' + ig.han + ' ' + ig.img + '</b>, ' + eun(pn) + ' <b>' + c.pIg.han + ' ' + c.pIg.img + '</b>. ' + cp(c, c.relLabel[0] + '인 사이') + '. ' + cp(c, c.relLabel[1]) + '.</p>' +
          compatGrid([
            ['감정 온도', (c.pct - 6), '/100'], ['대화 궁합', Math.min(94, c.pct + 4), '/100'],
            ['생활 궁합', (c.pct - 12), '/100'], ['오래 갈 힘', (c.pct - 2), '/100']
          ]) +
          pp(c,
            '지금 네 온도는 ' + Math.min(96, c.pct + 14) + '도, 그 사람은 ' + Math.max(30, c.pct - 8) + '도. 네가 더 뜨거운 게 문제가 아니라, 그 차이를 말로 안 한 게 문제야.',
            '지금 자네 온도는 ' + Math.min(96, c.pct + 14) + '도, 그 사람은 ' + Math.max(30, c.pct - 8) + '도일세. 자네가 더 뜨거운 게 문제가 아니라, 그 차이를 말로 안 한 것이 문제일세.',
            '지금 당신 온도는 ' + Math.min(96, c.pct + 14) + '도, 그 사람은 ' + Math.max(30, c.pct - 8) + '도예요. 당신이 더 뜨거운 게 문제가 아니라, 그 차이를 말로 안 한 게 문제예요.') +
          '<p>' + situLine(c) + '</p>'
        : pp(c,
            '점수는 안 만들어. 그 사람 원국이 있어야 점수니까. 대신 네 결만 봐. ' + cp(c, ig.core) + '.',
            '점수는 안 만들지. 그 사람 원국이 있어야 점수일세. 대신 자네 결만 보게. ' + cp(c, ig.core) + '.',
            '점수는 안 만들어요. 그 사람 원국이 있어야 점수거든요. 대신 당신 결만 볼게요. ' + cp(c, ig.core) + '.') +
          compatGrid([
            ['당신의 일간', ig.han + ' ' + ig.img], ['일지의 결', E.BRANCH[c.sj.dayBranch]],
            ['필요한 것', ig.need], ['조심할 것', '말 안 하고 쌓아 두기']
          ]) +
          '<p>' + situLine(c) + '</p>')));

    out.push(ch(7, '관계가 뒤집히는 전환점', '그때가 온다',
      tl([
        { when: ym(c.g1), what: '대화의 방향이 바뀌는 달. 한 번은 불편한 얘기를 꺼내야 함. 피하면 6개월 뒤에 더 크게 옴' },
        { when: ym(c.g2), what: '관계의 정의가 정해지는 시점. 여기서 "우리 뭐야"를 못 물으면 편한 상태로 굳음', key: true },
        { when: ym(c.g3), what: '생활이 겹치는 시기. 같이 사는 얘기, 돈 얘기가 나옴. 여기서 갈리면 오래 못 감' }
      ]) +
      pp(c,
        '전환점은 좋은 날이 아니라, 말해야 하는 날이야.',
        '전환점은 좋은 날이 아니라 말해야 하는 날일세.',
        '전환점은 좋은 날이 아니라, 말해야 하는 날이에요.')));

    out.push(ch(8, '이 사람과 끝까지 갈 수 있나', '가능성과 조건',
      '<p>' + (withP
        ? (c.pct >= 60 ? '갈 수 있어. 조건 하나. <b>네가 참는 방식을 바꿔야</b> 해.' : '반반이야. 지금 방식 유지하면 오래 붙어 있다가 조용히 끝나는 쪽.')
        : '그 사람 원국 없이 끝까지를 단정할 수는 없어. 다만 네 쪽 조건은 분명해. <b>' + i(ig.need) + '</b> 없으면 이 사주는 오래 못 가.') + '</p>' +
      pp(c,
        '끝까지는 감정의 크기로 안 정해져. 불편한 걸 말할 수 있는가로 정해져. 너는 말하면 잃을까 봐 참아 왔고, 그 참음이 여기까지 데려왔어. 여기서 멈추게 할 것도 그거야.',
        '끝까지는 감정의 크기로 안 정해지네. 불편한 것을 말할 수 있는가로 정해지네. 자네는 말하면 잃을까 봐 참아 왔고, 그 참음이 여기까지 데려왔네. 여기서 멈추게 할 것도 그것일세.',
        '끝까지는 감정의 크기로 안 정해져요. 불편한 걸 말할 수 있는가로 정해져요. 당신은 말하면 잃을까 봐 참아 왔고, 그 참음이 여기까지 데려왔어요. 여기서 멈추게 할 것도 그거예요.')));

    out.push(ch(9, '관계를 바꾸는 한마디', '언제, 어떻게',
      '<div class="pull">“나 요즘 네 반응이 없어서 혼자 결론 내리고 있어. 그게 무서워서 말해.”</div>' +
      pp(c,
        '이 문장을 ' + ym(c.g1) + '에, 다투기 전에 꺼내. 다툰 뒤에 꺼내면 비난이 되고, 다투기 전에 꺼내면 부탁이 돼. 같은 말인데 들리는 게 완전히 달라.',
        '이 문장을 ' + ym(c.g1) + '에, 다투기 전에 꺼내게. 다툰 뒤에 꺼내면 비난이 되고, 다투기 전에 꺼내면 부탁이 되네. 같은 말인데 들리는 것이 완전히 다르네.',
        '이 문장을 ' + ym(c.g1) + '에, 다투기 전에 꺼내세요. 다툰 뒤에 꺼내면 비난이 되고, 다투기 전에 꺼내면 부탁이 돼요. 같은 말인데 들리는 게 완전히 달라요.') +
      pp(c,
        '끊긴다면 <b>' + md(c.bad) + ' 무렵</b>이야. 그 시기에 갈리는 건 감정이 아니라 생활이야. 돈, 시간, 가족. 셋 중 하나를 3개월 안에 말 안 하면 그때 터져.',
        '끊긴다면 <b>' + md(c.bad) + ' 무렵</b>일세. 그 시기에 갈리는 것은 감정이 아니라 생활이네. 돈, 시간, 가족. 셋 중 하나를 3개월 안에 말 안 하면 그때 터지네.',
        '끊긴다면 <b>' + md(c.bad) + ' 무렵</b>이에요. 그 시기에 갈리는 건 감정이 아니라 생활이에요. 돈, 시간, 가족. 셋 중 하나를 3개월 안에 말 안 하면 그때 터져요.')));

    out.push(ch(10, endTitle(c), '총평',
      '<div class="pull">“' + c.toneEnd + '”</div>' +
      pp(c,
        '결론은 ' + (withP && c.pct >= 60 ? '이 사람과 한 번 더 제대로 말해 보는 거야' : '이 사람에게 한 번은 정면으로 물어보는 거야') + '. 그 답이 관계를 정리해 줘.',
        '결론은 ' + (withP && c.pct >= 60 ? '이 사람과 한 번 더 제대로 말해 보는 것일세' : '이 사람에게 한 번은 정면으로 물어보는 것일세') + '. 그 답이 관계를 정리해 주네.',
        '결론은 ' + (withP && c.pct >= 60 ? '이 사람과 한 번 더 제대로 말해 보는 거예요' : '이 사람에게 한 번은 정면으로 물어보는 거예요') + '. 그 답이 관계를 정리해 줘요.')));
    return out;
  }

  function situLine(c) {
    var m = c.menu;
    var key = (m === 'love' || m === 'reunion') ? (m === 'reunion' ? 'since' : 'stage') : 'now';
    var v = c.situ[key];
    if (v === undefined) return '';
    if (m === 'reunion') {
      var arr = ['한 달 안쪽', '2~3개월', '반년쯤', '1년 이상'];
      var t1 = [
        '아직 감정이 살아 있는 구간이야. 서두르면 다쳐.',
        '제일 흔들리는 구간이야. 연락이 오간다면 여기서 방향이 갈려.',
        '그 사람이 정리를 끝낸 구간이야. 재회는 감정이 아니라 명분으로만 열려.',
        '그 사람 생활에 이미 다른 게 자리 잡은 구간이야. 여기서 무리하면 오래 아파.'
      ][v];
      var t2 = [
        '아직 감정이 살아 있는 구간일세. 서두르면 다치네.',
        '제일 흔들리는 구간일세. 연락이 오간다면 여기서 방향이 갈리네.',
        '그 사람이 정리를 끝낸 구간일세. 재회는 감정이 아니라 명분으로만 열리네.',
        '그 사람 생활에 이미 다른 것이 자리 잡은 구간일세. 여기서 무리하면 오래 아프네.'
      ][v];
      var t3 = [
        '아직 감정이 살아 있는 구간이에요. 서두르면 다쳐요.',
        '제일 흔들리는 구간이에요. 연락이 오간다면 여기서 방향이 갈려요.',
        '그 사람이 정리를 끝낸 구간이에요. 재회는 감정이 아니라 명분으로만 열려요.',
        '그 사람 생활에 이미 다른 게 자리 잡은 구간이에요. 여기서 무리하면 오래 아파요.'
      ][v];
      return '끊어진 지 <b>' + arr[v] + '</b>' + L(c, '이라고 했어. ', '이라고 했네. ', '이라고 했어요. ') + L(c, t1, t2, t3);
    }
    if (m === 'love') {
      var arr2 = ['썸 타는 중', '1년 미만', '1년 이상', '재회한 사이'];
      var u1 = [
        '썸은 이 사주에서 제일 불리한 구간이야. 정의를 미룰수록 그 사람이 편해져.',
        '1년 미만은 아직 서로의 습관을 만드는 중이야. 여기서 말한 게 1년 뒤 관계를 정해.',
        '1년 이상은 감정보다 생활이 문제야. 대화를 늘려도 생활이 안 겹치면 소용없어.',
        '재회한 사이는 두 번째 이별이 제일 위험해. 같은 이유로 또 깨져.'
      ][v];
      var u2 = [
        '썸은 이 사주에서 제일 불리한 구간일세. 정의를 미룰수록 그 사람이 편해지네.',
        '1년 미만은 아직 서로의 습관을 만드는 중일세. 여기서 말한 것이 1년 뒤 관계를 정하네.',
        '1년 이상은 감정보다 생활이 문제일세. 대화를 늘려도 생활이 안 겹치면 소용없네.',
        '재회한 사이는 두 번째 이별이 제일 위험하네. 같은 이유로 또 깨지네.'
      ][v];
      var u3 = [
        '썸은 이 사주에서 제일 불리한 구간이에요. 정의를 미룰수록 그 사람이 편해져요.',
        '1년 미만은 아직 서로의 습관을 만드는 중이에요. 여기서 말한 게 1년 뒤 관계를 정해요.',
        '1년 이상은 감정보다 생활이 문제예요. 대화를 늘려도 생활이 안 겹치면 소용없어요.',
        '재회한 사이는 두 번째 이별이 제일 위험해요. 같은 이유로 또 깨져요.'
      ][v];
      return '지금 <b>' + arr2[v] + '</b>' + L(c, '이라고 했어. ', '이라고 했네. ', '이라고 했어요. ') + L(c, u1, u2, u3);
    }
    return '';
  }

  /* ---------------------------------------------------------
     12. 본편 05~12장 — 2027 신년운세 (1~12월 전부)
     --------------------------------------------------------- */
  function monthPillars(year) {
    /* v7 — 양력 월별 절기원 간지를 실제 계산값으로 (1월 추월은 전년 절기년) */
    var out = [];
    for (var m = 1; m <= 12; m++) {
      var p = PR.monthPillar(year, m);
      out.push({ m: m, s: p.s, b: p.b });
    }
    return out;
  }

  function chaptersNewyear(c) {
    var out = [], me = c.meEl, sd = c.seed;
    var mp = monthPillars(2027);
    var relShort = { same: '같은 결', igive: '기운이 나가는 달', iget: '기운이 들어오는 달', ipress: '내가 눌러야 하는 달', press: '눌리는 달' };
    function mline(p) {
      return {
        stem: E.STEM[p.s] + E.BRANCH[p.b],
        rel: E.relation(me, E.elOfStem(p.s)),
        relB: E.relation(E.elOfBranch(c.sj.dayBranch), E.elOfBranch(p.b))
      };
    }
    function pair(from, to, no, title, sub, tail) {
      var rows = [];
      for (var m = from; m <= to; m++) {
        var info = mline(mp[m - 1]);
        var good = info.rel === 'iget' || info.relB === 'iget' || info.rel === 'same';
        rows.push({
          when: m + '월 · ' + info.stem,
          what: (good ? pick([
            '문이 열리는 달. 미뤄 둔 말을 꺼내기 좋음',
            '사람과 돈이 같이 움직임. 약속을 만들면 이어짐',
            '결정해도 되는 달. 여기서 정한 것이 오래 감'
          ], sd + m) : pick([
            '힘이 빠지는 달. 새로 시작하기보다 정리하는 쪽',
            '말이 어긋나기 쉬운 달. 길게 쓰지 말고 짧게',
            '돈이 새는 달. 계약·결제는 한 번 더 확인'
          ], sd + m + 5)) + ' <span class="tl-rel">' + relShort[info.rel] + '</span>',
          key: good
        });
      }
      return ch(no, title, sub, tl(rows) + pp(c, tail[0], tail[1], tail[2]) +
        '<p class="fine-note">월 간지는 2027 정미년 기준. 절입 시각 미보정이라 월초·월말 출생자는 하루 이틀 어긋날 수 있음</p>');
    }

    out.push(ch(5, '2027 정미년, 네게 오는 판', '한 해의 큰 결',
      pp(c,
        '2027년은 <b>정미(丁未)년</b>이야. 네 일간 <b>' + c.ig.han + ' ' + c.ig.img + '</b>에 이 해가 어떻게 걸리는지부터 볼게.',
        '2027년은 <b>정미(丁未)년</b>일세. 자네 일간 <b>' + c.ig.han + ' ' + c.ig.img + '</b>에 이 해가 어떻게 걸리는지부터 보게.',
        '2027년은 <b>정미(丁未)년</b>이에요. 당신 일간 <b>' + c.ig.han + ' ' + c.ig.img + '</b>에 이 해가 어떻게 걸리는지부터 볼게요.') +
      '<p>2027년은 <b>' + c.ny2027Head + '</b>. ' + cp(c, c.ny2027Body) + '.</p>' +
      '<p>한 해를 한 줄로 줄이면 <b>' + cp(c, c.ny2027Sum) + '</b>.</p>' +
      pp(c,
        '그러니까 2027년에 물어야 할 건 "뭐가 오냐"가 아니라 "뭐를 남기냐"야.',
        '그러니 2027년에 물을 것은 "뭐가 오냐"가 아니라 "뭐를 남기냐"일세.',
        '그러니까 2027년에 물어야 할 건 "뭐가 오냐"가 아니라 "뭐를 남기냐"예요.')));

    out.push(pair(1, 2, 6, '1월 · 2월', '문이 열리는 첫 구간',
      ['1월은 조용해. 2월에 첫 문이 열려. 그 문은 사람 쪽이야.',
        '1월은 조용하네. 2월에 첫 문이 열리네. 그 문은 사람 쪽일세.',
        '1월은 조용해요. 2월에 첫 문이 열려요. 그 문은 사람 쪽이에요.']));
    out.push(pair(3, 4, 7, '3월 · 4월', '움직이는 달, 미루는 달',
      ['3월에 움직여. 4월은 미뤄. 순서를 바꾸면 둘 다 놓쳐.',
        '3월에 움직이게. 4월은 미루게. 순서를 바꾸면 둘 다 놓치네.',
        '3월에 움직이세요. 4월은 미루세요. 순서를 바꾸면 둘 다 놓쳐요.']));
    out.push(pair(5, 6, 8, '5월 · 6월', '관계가 정리되는 구간',
      ['5~6월은 사람이 정리돼. 떠나는 사람은 붙잡지 마. 그 자리에 다음이 와.',
        '5~6월은 사람이 정리되네. 떠나는 사람은 붙잡지 말게. 그 자리에 다음이 오네.',
        '5~6월은 사람이 정리돼요. 떠나는 사람은 붙잡지 마세요. 그 자리에 다음이 와요.']));
    out.push(pair(7, 8, 9, '7월 · 8월', '돈이 도는 달, 새는 달',
      ['7월에 돈이 돌아. 8월에 새. 8월에 산 건 대부분 유지비야. 새로 사는 게 아니고.',
        '7월에 돈이 도네. 8월에 새네. 8월에 산 것은 대개 유지비일세. 새로 사는 게 아니라.',
        '7월에 돈이 돌아요. 8월에 새요. 8월에 산 건 대부분 유지비예요. 새로 사는 게 아니고요.']));
    out.push(pair(9, 10, 10, '9월 · 10월', '판이 한 번 바뀐다',
      ['9월에 한 번 꼬여. 10월에 판이 바뀌어. 9월에 포기하지 마.',
        '9월에 한 번 꼬이네. 10월에 판이 바뀌네. 9월에 포기하지 말게.',
        '9월에 한 번 꼬여요. 10월에 판이 바뀌어요. 9월에 포기하지 마세요.']));
    out.push(pair(11, 12, 11, '11월 · 12월', '연말, 다음 해의 씨앗',
      ['11월에 정리해. 12월에 남는 건 올해 만든 것뿐이야. 말로 한 건 안 남아.',
        '11월에 정리하게. 12월에 남는 것은 올해 만든 것뿐일세. 말로 한 것은 안 남네.',
        '11월에 정리하세요. 12월에 남는 건 올해 만든 것뿐이에요. 말로 한 건 안 남아요.']));

    out.push(ch(12, '돈 · 사람 · 조심할 달', '2027 한 해 정리',
      '<p>2027년 재물은 <b>' + cp(c, c.nyMoney) + '</b>. 한 번에 크게 들어오는 해가 아니라, 여러 번 작게 들어와서 합쳐지는 해지.</p>' +
      doList([
        ym(c.g1) + '에 들어오는 돈은 오래 남음. 그 달에 시작한 일이 연말까지 감',
        '7~8월에 나가는 돈은 대부분 이미 있던 것을 유지하는 비용',
        '연말에 정산해 보면 남는 건 번 것보다 줄인 것에서 나옴'
      ]) +
      pp(c,
        (c.hasPartner ? '사람은 너와 그 사람 결이 <b>' + c.relLabel[0] + '</b>이라 2027년에 한 번 시험을 받아. 시험은 감정이 아니라 생활에서 와.' : '사람은 ' + ym(c.g2) + ' 무렵 문이 열려. 이 해는 사람이 들어오는 해지, 정해지는 해가 아니야.'),
        (c.hasPartner ? '사람은 자네와 그 사람 결이 <b>' + c.relLabel[0] + '</b>이라 2027년에 한 번 시험을 받네. 시험은 감정이 아니라 생활에서 오네.' : '사람은 ' + ym(c.g2) + ' 무렵 문이 열리네. 이 해는 사람이 들어오는 해지, 정해지는 해가 아닐세.'),
        (c.hasPartner ? '사람은 당신과 그 사람 결이 <b>' + c.relLabel[0] + '</b>이라 2027년에 한 번 시험을 받아요. 시험은 감정이 아니라 생활에서 와요.' : '사람은 ' + ym(c.g2) + ' 무렵 문이 열려요. 이 해는 사람이 들어오는 해지, 정해지는 해가 아니에요.')) +
      tl([
        { when: md(c.bad), what: '감정이 앞서는 날. 이 무렵 보내는 긴 메시지, 결제, 계약은 대개 후회로 돌아옴', key: true },
        { when: '3월 · 9월', what: '일이 한 번 꼬이는 구간. 새로 벌이기보다 하던 것을 마무리' },
        { when: '7월', what: '돈이 새기 쉬운 달. 구독·자동결제 점검' }
      ]) +
      pp(c,
        '조심할 달은 나쁜 달이 아니라, 결정을 미루는 달이야. 미루면 대개 더 좋아져.',
        '조심할 달은 나쁜 달이 아니라 결정을 미루는 달일세. 미루면 대개 더 좋아지네.',
        '조심할 달은 나쁜 달이 아니라, 결정을 미루는 달이에요. 미루면 대개 더 좋아져요.')));
    return out;
  }

  /* ---------------------------------------------------------
     13. 본편 05~10장 — 궁합
     --------------------------------------------------------- */
  function chaptersMatch(c) {
    var out = [], pn = c.pLabel, withP = c.hasPartner, ig = c.ig, sd = c.seed;

    out.push(ch(5, '부딪히는 지점', '같은 자리에서 넘어지는 까닭',
      pp(c,
        (withP ? '싸우는 지점은 늘 같아. 내용이 아니라 순서야. 너는 확인을 먼저 원하고, ' + eun(pn) + ' ' + (c.rel === 'ipress' || c.rel === 'press' ? '숨 쉴 틈을 먼저 원해.' : '말의 결론을 먼저 원해.')
          : '사람과 부딪히는 지점은 늘 같아. 내용이 아니라 순서야. 너는 결론을 먼저 원해. 그래서 관계가 정해지기 전에 혼자 마음을 정해 두고, 그 속도 차이에서 먼저 지쳐.'),
        (withP ? '싸우는 지점은 늘 같네. 내용이 아니라 순서일세. 자네는 확인을 먼저 원하고, ' + eun(pn) + ' ' + (c.rel === 'ipress' || c.rel === 'press' ? '숨 쉴 틈을 먼저 원하네.' : '말의 결론을 먼저 원하네.')
          : '사람과 부딪히는 지점은 늘 같네. 내용이 아니라 순서일세. 자네는 결론을 먼저 원하네. 그래서 관계가 정해지기 전에 혼자 마음을 정해 두고, 그 속도 차이에서 먼저 지치네.'),
        (withP ? '싸우는 지점은 늘 같아요. 내용이 아니라 순서예요. 당신은 확인을 먼저 원하고, ' + eun(pn) + ' ' + (c.rel === 'ipress' || c.rel === 'press' ? '숨 쉴 틈을 먼저 원해요.' : '말의 결론을 먼저 원해요.')
          : '사람과 부딪히는 지점은 늘 같아요. 내용이 아니라 순서예요. 당신은 결론을 먼저 원해요. 그래서 관계가 정해지기 전에 혼자 마음을 정해 두고, 그 속도 차이에서 먼저 지쳐요.')) +
      pp(c,
        '같은 말을 해도 순서가 다르면 싸움이 돼. 이건 성격이 아니라 이 사주에 적힌 결이야.',
        '같은 말을 해도 순서가 다르면 싸움이 되네. 이건 성격이 아니라 이 사주에 적힌 결일세.',
        '같은 말을 해도 순서가 다르면 싸움이 돼요. 이건 성격이 아니라 이 사주에 적힌 결이에요.') +
      pp(c,
        ig.shadow + '. 이걸 말로 안 꺼내면, 그 사람은 네 그 부분을 성격으로만 기억해.',
        ig.shadow + '. 이걸 말로 안 꺼내면, 그 사람은 그 부분을 성격으로만 기억하네.',
        ig.shadow + '. 이걸 말로 안 꺼내면, 그 사람은 당신 그 부분을 성격으로만 기억해요.')));

    out.push(ch(6, '오행 궁합', '점수와 근거',
      (withP ? gaugeHtml(c.pct, c.pct >= 65 ? '오래 갈 결' : c.pct >= 48 ? '맞출 수 있는 결' : '한쪽이 많이 참아야 하는 결', '일간 오행 · 일지 · 현재 상태를 합산', '/100') : '') +
      '<p>' + (withP
        ? '두 사람 오행을 합치면 <b>' + E.EL_NAME[c.many] + '</b> 쪽이 강하고 <b>' + E.EL_NAME[c.lack] + '</b> 쪽이 비어 있어. 비어 있는 쪽을 그 사람이 채워 주면 오래 가고, 못 채우면 그 자리에서 계속 싸워.'
        : '궁합을 보려면 그 사람 원국이 필요해. 지금은 네 쪽만 보면 <b>' + i(E.EL_NAME[c.many]) + '</b> 많고 <b>' + i(E.EL_NAME[c.lack]) + '</b> 비어 있어. 이 빈자리를 채워 주는 사람이 오래 가.') + '</p>' +
      '<p class="fine-note">점수는 결을 요약한 값. 높다고 좋은 관계, 낮다고 나쁜 관계 아님. 낮은 항목이 <b>어디서 부딪히는지</b>가 이 장의 핵심</p>'));

    out.push(ch(7, '말하지 않는 것', '숨긴 본심',
      withP
        ? '<p>' + eun(pn) + ' <b>' + c.pIg.ko + ' 일간</b>. ' + cp(c, c.pIg.core) + '. ' + pick([
          '말 안 하는 건 "이 관계가 내 삶을 어디까지 바꿀지 모르겠다"는 쪽',
          '너보다 먼저 마음을 접는 연습을 하고 있는 쪽',
          '네가 생각하는 것보다 진지해서 말을 아끼는 쪽'
        ], sd + 31) + '.</p>' +
          pp(c,
            '이건 "싫다"가 아니라 "아직 말할 준비가 안 됐다"야. 그 둘은 완전히 달라.',
            '이건 "싫다"가 아니라 "아직 말할 준비가 안 됐다"일세. 그 둘은 완전히 다르네.',
            '이건 "싫다"가 아니라 "아직 말할 준비가 안 됐다"예요. 그 둘은 완전히 달라요.')
        : pp(c,
            '그 사람 원국이 없어서 이 장은 <b>네가 말하지 않는 것</b>으로 대신할게. ' + ig.shadow + '.',
            '그 사람 원국이 없어서 이 장은 <b>자네가 말하지 않는 것</b>으로 대신하네. ' + ig.shadow + '.',
            '그 사람 원국이 없어서 이 장은 <b>당신이 말하지 않는 것</b>으로 대신할게요. ' + ig.shadow + '.') +
          pp(c,
            '말 안 하고 알아주길 기다리고, 못 알아들으면 혼자 결론 내. 그게 이 사주에서 관계를 제일 많이 깨.',
            '말 안 하고 알아주길 기다리다가, 못 알아들으면 혼자 결론 내네. 그게 이 사주에서 관계를 제일 많이 깨네.',
            '말 안 하고 알아주길 기다리다가, 못 알아들으면 혼자 결론 내요. 그게 이 사주에서 관계를 제일 많이 깨요.')));

    out.push(ch(8, '생활 궁합', withP ? '돈·시간·가족' : '내 사주의 생활 성향',
      compatGrid(withP ? [
        ['돈', (c.pct - 14), '/100'],
        ['시간', (c.pct - 4), '/100'],
        ['가족', Math.max(30, c.pct - 18), '/100'],
        ['대화', Math.min(94, c.pct + 2), '/100']
      ] : [
        ['돈', '들어온 돈은 먼저 묶어 둬야 남음'],
        ['시간', '약속을 미루기보다 몰아서 하는 쪽'],
        ['가족', '말보다 챙김으로 표현함'],
        ['대화', ig.talk]
      ]) +
      pp(c,
        '관계를 오래 가게 하는 건 감정이 아니라 생활의 겹침이야. 돈, 시간, 가족. 이 셋을 3개월 안에 한 번도 말 안 하면 편해지다가 조용히 끝나.',
        '관계를 오래 가게 하는 것은 감정이 아니라 생활의 겹침일세. 돈, 시간, 가족. 이 셋을 3개월 안에 한 번도 말 안 하면 편해지다가 조용히 끝나네.',
        '관계를 오래 가게 하는 건 감정이 아니라 생활의 겹침이에요. 돈, 시간, 가족. 이 셋을 3개월 안에 한 번도 말 안 하면 편해지다가 조용히 끝나요.') +
      (withP ? '' : '<p class="fine-note">그 사람 생년월일을 넣으면 이 장이 <b>생활 궁합 점수</b>로 다시 계산됨. 지금은 내 사주만으로 읽은 값</p>')));

    out.push(ch(9, '결혼으로 갈 수 있나', '가능성과 조건',
      pp(c,
        (withP && c.pct >= 60 ? '갈 수 있어. 조건은 하나. <b>네가 참는 방식을 바꿔야</b> 해.'
          : withP ? '반반이야. 지금 방식을 유지하면 오래 붙어 있다가 조용히 끝나는 쪽.'
            : '그 사람 원국 없이 단정은 못 해. 다만 네 쪽 조건은 분명해. <b>' + i(ig.need) + '</b> 없으면 오래 못 가.'),
        (withP && c.pct >= 60 ? '갈 수 있네. 조건은 하나. <b>자네가 참는 방식을 바꿔야</b> 하네.'
          : withP ? '반반일세. 지금 방식을 유지하면 오래 붙어 있다가 조용히 끝나는 쪽이네.'
            : '그 사람 원국 없이 단정은 못 하네. 다만 자네 쪽 조건은 분명하네. <b>' + i(ig.need) + '</b> 없으면 오래 못 가네.'),
        (withP && c.pct >= 60 ? '갈 수 있어요. 조건은 하나. <b>당신이 참는 방식을 바꿔야</b> 해요.'
          : withP ? '반반이에요. 지금 방식을 유지하면 오래 붙어 있다가 조용히 끝나는 쪽이에요.'
            : '그 사람 원국 없이 단정은 못 해요. 다만 당신 쪽 조건은 분명해요. <b>' + i(ig.need) + '</b> 없으면 오래 못 가요.')) +
      pp(c,
        '결혼은 감정의 크기로 안 정해져. 불편한 걸 말할 수 있는가로 정해져. 이 사주는 그게 안 되면 1년을 못 넘겨.',
        '혼인은 감정의 크기로 안 정해지네. 불편한 것을 말할 수 있는가로 정해지네. 이 사주는 그게 안 되면 1년을 못 넘기네.',
        '결혼은 감정의 크기로 안 정해져요. 불편한 걸 말할 수 있는가로 정해져요. 이 사주는 그게 안 되면 1년을 못 넘겨요.')));

    out.push(ch(10, endTitle(c), '총평',
      '<div class="pull">“' + c.toneEnd + '”</div>' +
      pp(c,
        '결론은 하나야. 한 번은 정면으로 물어봐. 그 답이 관계를 정리해 줘.',
        '결론은 하나일세. 한 번은 정면으로 물어보게. 그 답이 관계를 정리해 주네.',
        '결론은 하나예요. 한 번은 정면으로 물어보세요. 그 답이 관계를 정리해 줘요.')));
    return out;
  }

  /* ---------------------------------------------------------
     14. 내 질문 1줄 직답 — 입문(1,900원)에서 먼저 열리는 카드
     --------------------------------------------------------- */
  function qKind(q) {
    var s = String(q || '');
    if (/새 ?사람|다른 사람|소개|어떤 사람|누구/.test(s)) return 'new';
    if (/돈|재물|수입|매출|이직|취업|월급|통장/.test(s)) return 'money';
    if (/언제|몇\s?월|몇\s?년|시기|달쯤|때쯤/.test(s)) return 'when';
    if (/연락|문자|카톡|전화|답장|만나|재회/.test(s)) return 'contact';
    if (/먼저|내가|다가|고백|고백할/.test(s)) return 'first';
    return 'default';
  }
  function questionAnswer(c) {
    var r = qaCore(c);
    r.basis = qBasis(c);
    return r;
  }
  function qBasis(c) {
    var g = c.win.g1p, hit = g.hit;
    var all = hit.hap.concat(hit.chung, hit.other).map(function (x) { return x.kind; });
    var u = [];
    all.forEach(function (k) { if (u.indexOf(k) < 0) u.push(k); });
    return '근거 · ' + ym(c.win.g1) + ' ' + g.han + '월' +
      (u.length ? ' (' + u.slice(0, 2).join('·') + ')' : ' (걸리는 자리 없음)') +
      ' · ' + g.sipseong + ' 자리 · ' + c.pro.gyeok.label + ' · 용신 ' + c.pro.yongsin.yongKo;
  }

  function qaCore(c) {
    var raw = String(c.question || '').trim();
    var q = raw || c.prod.defaultQ;
    var k = qKind(q), g1 = ym(c.g1) + ' 중순', menu = c.menu, withP = c.hasPartner;
    var A = {
      reunion: {
        when: [
          g1 + '. 그 전에 보내는 연락은 다 확인 욕구로 읽혀. 기다려.',
          g1 + '일세. 그 전에 보내는 연락은 다 확인 욕구로 읽히네. 기다리게.',
          g1 + '이에요. 그 전에 보내는 연락은 다 확인 욕구로 보여요. 기다리세요.'
        ],
        contact: [
          '와. 대신 네가 안 보낼 때 와. 답은 두 줄 안으로.',
          '오네. 다만 자네가 안 보낼 때 오네. 답은 두 줄 안으로 하게.',
          '와요. 다만 당신이 안 보낼 때 와요. 답은 두 줄 안으로 하세요.'
        ],
        new: [
          '있어. 근데 그 사람 정리하고 나서야 보여. 순서 바꾸면 또 같은 자리야.',
          '있네. 다만 그 사람을 정리하고 나서야 보이네. 순서를 바꾸면 또 같은 자리일세.',
          '있어요. 근데 그 사람 정리하고 나서야 보여요. 순서 바꾸면 또 같은 자리예요.'
        ],
        first: [
          '네가 먼저 해. 대신 명분으로만. "보고 싶었어"로 시작하면 거기서 끝나.',
          '자네가 먼저 하게. 다만 명분으로만. "보고 싶었어"로 시작하면 거기서 끝나네.',
          '당신이 먼저 하세요. 대신 명분으로만요. "보고 싶었어"로 시작하면 거기서 끝나요.'
        ],
        default: [
          '지금 답은 하나야. 움직이지 마. 이 사주는 기다리는 쪽이 이기는 자리야.',
          '지금 답은 하나일세. 움직이지 말게. 이 사주는 기다리는 쪽이 이기는 자리일세.',
          '지금 답은 하나예요. 움직이지 마세요. 이 사주는 기다리는 쪽이 이기는 자리예요.'
        ]
      },
      destiny: {
        when: [
          ym(c.g1) + '. 그 달에 자리 하나는 나가야 의미가 있어.',
          ym(c.g1) + '일세. 그 달에 자리 하나는 나가야 의미가 있네.',
          ym(c.g1) + '이에요. 그 달에 자리 하나는 나가셔야 의미가 있어요.'
        ],
        contact: [
          ym(c.g1) + '에 사람이 붙어. 먼저 다가오는 쪽이 아니야. 그 사람이 두 번째에 반해.',
          ym(c.g1) + '에 사람이 붙네. 먼저 다가오는 쪽이 아닐세. 그 사람이 두 번째 만남에 반하네.',
          ym(c.g1) + '에 사람이 붙어요. 먼저 다가오는 쪽이 아니에요. 그 사람이 두 번째에 반해요.'
        ],
        new: [
          '첫 만남에 별로인 사람. 두 번째에 반해.',
          '첫 만남에 별로인 사람일세. 두 번째에 반하네.',
          '첫 만남에 별로인 사람이에요. 두 번째에 반해요.'
        ],
        first: [
          '먼저 다가가면 안 붙어. 이 사주는 알아보는 쪽이 늦어.',
          '먼저 다가가면 안 붙네. 이 사주는 알아보는 쪽이 늦네.',
          '먼저 다가가면 안 붙어요. 이 사주는 알아보는 쪽이 늦어요.'
        ],
        default: [
          '인연은 ' + ym(c.g1) + '. 지금은 정리하는 쪽이 빨라.',
          '인연은 ' + ym(c.g1) + '일세. 지금은 정리하는 쪽이 빠르네.',
          '인연은 ' + ym(c.g1) + '이에요. 지금은 정리하는 쪽이 빨라요.'
        ]
      },
      love: {
        when: [
          ym(c.g1) + '. 그 달에 한 번 불편한 얘기. 피하면 6개월 뒤에 더 크게 와.',
          ym(c.g1) + '일세. 그 달에 한 번 불편한 얘기를 하게. 피하면 6개월 뒤에 더 크게 오네.',
          ym(c.g1) + '이에요. 그 달에 한 번 불편한 얘기를 하세요. 피하면 6개월 뒤에 더 크게 와요.'
        ],
        contact: [
          '온도는 네가 더 높아. 문제는 그 차이를 말 안 한 거야.',
          '온도는 자네가 더 높네. 문제는 그 차이를 말 안 한 것일세.',
          '온도는 당신이 더 높아요. 문제는 그 차이를 말 안 한 거예요.'
        ],
        new: [
          '지금 이 사람이 답이야. 새 사람은 그다음 문제야.',
          '지금 이 사람이 답일세. 새 사람은 그다음 문제일세.',
          '지금 이 사람이 답이에요. 새 사람은 그다음 문제예요.'
        ],
        first: [
          '먼저 말해. 대신 다투기 전에. 다툰 뒤엔 같은 말이 비난이 돼.',
          '먼저 말하게. 다만 다투기 전에. 다툰 뒤엔 같은 말이 비난이 되네.',
          '먼저 말하세요. 다만 다투기 전에요. 다툰 뒤엔 같은 말이 비난이 돼요.'
        ],
        default: [
          '이 사람은 진지해. 말을 아끼는 거지, 마음이 없는 게 아니야.',
          '이 사람은 진지하네. 말을 아끼는 것이지, 마음이 없는 게 아닐세.',
          '이 사람은 진지해요. 말을 아끼는 거지, 마음이 없는 게 아니에요.'
        ]
      },
      newyear: {
        when: [
          ym(c.g1) + '이 문이야. 그 달에 시작한 게 연말까지 가.',
          ym(c.g1) + '이 문일세. 그 달에 시작한 것이 연말까지 가네.',
          ym(c.g1) + '이 문이에요. 그 달에 시작한 게 연말까지 가요.'
        ],
        contact: [
          '2027년에 사람은 ' + ym(c.g2) + ' 무렵. 정해지는 해가 아니라 들어오는 해야.',
          '2027년에 사람은 ' + ym(c.g2) + ' 무렵일세. 정해지는 해가 아니라 들어오는 해일세.',
          '2027년에 사람은 ' + ym(c.g2) + ' 무렵이에요. 정해지는 해가 아니라 들어오는 해예요.'
        ],
        new: [
          '새 사람은 ' + ym(c.g2) + '. 대신 그 해 사람은 빨리 뜨거워지고 빨리 식어.',
          '새 사람은 ' + ym(c.g2) + '일세. 다만 그 해 사람은 빨리 뜨거워지고 빨리 식네.',
          '새 사람은 ' + ym(c.g2) + '이에요. 대신 그 해 사람은 빨리 뜨거워지고 빨리 식어요.'
        ],
        money: [
          '돈은 ' + ym(c.g1) + '에 들어와. 크게 한 번이 아니라 작게 여러 번. 7~8월에 나가는 건 유지비야.',
          '돈은 ' + ym(c.g1) + '에 들어오네. 크게 한 번이 아니라 작게 여러 번. 7~8월에 나가는 것은 유지비일세.',
          '돈은 ' + ym(c.g1) + '에 들어와요. 크게 한 번이 아니라 작게 여러 번이요. 7~8월에 나가는 건 유지비예요.'
        ],
        default: [
          '2027년은 받는 해야. 받은 걸 어디 둘지가 전부야.',
          '2027년은 받는 해일세. 받은 것을 어디 둘지가 전부일세.',
          '2027년은 받는 해예요. 받은 걸 어디 둘지가 전부예요.'
        ]
      },
      match: {
        when: [
          ym(c.g3) + '까지가 승부야. 그 전에 생활 얘기를 꺼내.',
          ym(c.g3) + '까지가 승부일세. 그 전에 생활 얘기를 꺼내게.',
          ym(c.g3) + '까지가 승부예요. 그 전에 생활 얘기를 꺼내세요.'
        ],
        contact: [
          '부딪히는 건 내용이 아니라 순서야. 네가 확인을 먼저 원해.',
          '부딪히는 것은 내용이 아니라 순서일세. 자네가 확인을 먼저 원하네.',
          '부딪히는 건 내용이 아니라 순서예요. 당신이 확인을 먼저 원해요.'
        ],
        new: [
          '지금 이 사람이 답이야. 다른 사람은 그다음.',
          '지금 이 사람이 답일세. 다른 사람은 그다음일세.',
          '지금 이 사람이 답이에요. 다른 사람은 그다음이에요.'
        ],
        first: [
          '말해. 다투기 전에. 그 한 번이 관계를 반년 늘려.',
          '말하게. 다투기 전에. 그 한 번이 관계를 반년 늘리네.',
          '말하세요. 다투기 전에요. 그 한 번이 관계를 반년 늘려요.'
        ],
        default: [
          '점수보다 부딪히는 순서가 답이야. 그걸 말할 수 있으면 이 관계는 살아.',
          '점수보다 부딪히는 순서가 답일세. 그걸 말할 수 있으면 이 관계는 살아나네.',
          '점수보다 부딪히는 순서가 답이에요. 그걸 말할 수 있으면 이 관계는 살아요.'
        ]
      }
    };
    var bank = A[menu] || A.reunion;
    if (k === 'money' && !bank.money) {
      return {
        q: q, hasQ: !!raw,
        line: L(c,
          '돈은 이 상품에서 안 봐. 05장부터는 이 사람 쪽 얘기야. 돈은 2027 신년운세에서 봐줘.',
          '돈은 이 상품에서 안 보네. 05장부터는 이 사람 쪽 얘기일세. 돈은 2027 신년운세에서 보게.',
          '돈은 이 상품에서 안 봐요. 05장부터는 이 사람 쪽 얘기예요. 돈은 2027 신년운세에서 봐 주세요.')
      };
    }
    var arr = bank[k] || bank['default'];
    var line = L(c, arr[0], arr[1], arr[2]);
    if (!withP && (menu === 'love' || menu === 'match') && /먼저|다가/.test(k)) {
      /* 상대 미입력: 그 사람 속을 전제한 답은 쓰지 않는다 */
      line = L(c,
        '그 사람 속은 안 봤어. 네 쪽만 보면 지금은 묻지 말고 기다리는 게 나아.',
        '그 사람 속은 안 봤네. 자네 쪽만 보면 지금은 묻지 말고 기다리는 것이 나을세.',
        '그 사람 속은 안 봤어요. 당신 쪽만 보면 지금은 묻지 말고 기다리는 게 나아요.');
    }
    return { q: q, hasQ: !!raw, line: line };
  }

  /* ---------------------------------------------------------
     15. 마지막 한마디 (톤별)
     --------------------------------------------------------- */
  var END_LINE = {
    yeonji: [
      '\"그 사람이 안 온 게 아니라, 네가 아직 문 앞에 서 있는 거야.\"',
      '\"재회는 다시 사랑하는 게 아니야. 처음으로 제대로 말해 보는 거야.\"',
      '\"네가 원하는 건 그 사람이야, 아니면 그때의 너야? 이걸 먼저 갈라야 해.\"',
      '\"기다리는 건 전략이 아니야. 정하는 게 전략이야.\"',
      '\"그 사람이 너를 모르는 게 아니라, 너도 너를 모르고 있는 거야.\"'
    ],
    wolha: [
      '\"실은 자네가 놓아야 풀리네. 잡으면 더 엉키지.\"',
      '\"인연은 늦게 오는 게 아니라, 자네가 늦게 알아보는 걸세.\"',
      '\"한 사람을 잊는 건 지우는 게 아니라, 자리를 내주는 일일세.\"',
      '\"자네가 서두르니 실이 끊기네. 끊긴 실은 잇는 게 아니라 다시 놓는 걸세.\"'
    ],
    seobang: [
      '\"결론부터. 그 사람도 생각해요. 근데 네가 상상하는 방식은 아니에요.\"',
      '\"재회는 다시 사랑이 아니라, 제대로 말해 보는 거예요. 두 번째는 그게 전부예요.\"',
      '\"지금 네가 무서운 건 이별이 아니라, 네가 먼저 아는 거예요.\"',
      '\"대답 없는 게 대답이에요. 그건 좀 슬프지만, 정리는 그게 빨라요.\"'
    ]
  };

  function endLine(c) {
    var arr = END_LINE[c.tone.key] || END_LINE.yeonji;
    return pick(arr, c.seed + 9);
  }

  /* ---------------------------------------------------------
     16. 본편 묶음 · 공개 API
     --------------------------------------------------------- */
  function paidChapters(c) {
    var out;
    if (c.menu === 'reunion') out = c.hasPartner ? chaptersReunion(c) : chaptersReunionSolo(c);
    else if (c.menu === 'destiny') out = chaptersDestiny(c);
    else if (c.menu === 'love') out = chaptersLove(c);
    else if (c.menu === 'newyear') out = chaptersNewyear(c);
    else out = chaptersMatch(c);
    /* 05장 앞에 정밀 계산 근거를 붙인다 — 입문으로 열리는 첫 장 */
    if (out.length && out[0]) out[0].body = evidence(c) + out[0].body;
    return out;
  }

  global.HYContent = {
    ILGAN: ILGAN, REL_LABEL: REL_LABEL, TYPE8: TYPE8, TONE: TONE, NARR: NARR, narr: narr,
    PRODUCTS: PRODUCTS, CHAPTERS: CHAPTERS, FREE_CHAPTERS: FREE_CHAPTERS,
    freeCards: freeCards,
    paidChapters: paidChapters,
    chapters: function (c) { return freeCards(c).concat(paidChapters(c)); },
    questionAnswer: questionAnswer,
    endLine: endLine,
    monthPillars: monthPillars,
    util: {
      ch: ch, ym: ym, md: md, pad2: pad2, pick: pick, josa: josa, eun: eun, i: i,
      gaugeHtml: gaugeHtml, tl: tl, doList: doList, compatGrid: compatGrid,
      energyChart: energyChart, axisFrag: axisFrag, branchFrag: branchFrag, situLine: situLine,
      cp: cp, say: L
    }
  };
})(window);
