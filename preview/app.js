/* ==========================================================================
   루비투어 (RUBY TOUR) — app.js
   Hash router · curated theme shelf · tour catalog · magazine · consultation
   card generator (zero-server, copy to KakaoTalk)
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Constants ---------- */
  var ROUTES = ['/', '/about', '/tours', '/fullpack', '/magazine', '/contact', '/terms', '/privacy', '/auth'];
  var TITLES = {
    '/': '루비투어 (RUBY TOUR) — 가족·친구 취향 소규모 여행 전문',
    '/about': '루비투어 소개 — 루비투어 (RUBY TOUR)',
    '/tours': '소규모 투어 — 루비투어 (RUBY TOUR)',
    '/fullpack': '무료 여행 풀팩 — 루비투어 (RUBY TOUR)',
    '/magazine': '여행 매거진 — 루비투어 (RUBY TOUR)',
    '/contact': '카톡 1:1 상담 · 맞춤 상담 카드 — 루비투어 (RUBY TOUR)',
    '/terms': '이용약관 (초안) — 루비투어 (RUBY TOUR)',
    '/privacy': '개인정보 처리방침 (초안) — 루비투어 (RUBY TOUR)',
    '/auth': '로그인 / 회원가입 (화면 시안) — 루비투어 (RUBY TOUR)'
  };

  /* ---------- Theme definitions (취향 테마 중심) ---------- */
  var THEMES = {
    art: { label: '미술관·아트', icon: 'i-palette' },
    garden: { label: '정원·인문학', icon: 'i-leaf' },
    onsen: { label: '온천·힐링', icon: 'i-waves' },
    family: { label: '가족·친구', icon: 'i-heart' },
    popular: { label: '인기 코스', icon: 'i-sparkles' }
  };
  var SHELF_ORDER = ['art', 'garden', 'onsen', 'family', 'popular'];

  /* ---------- Tours (all small-group, 가족·친구 맞춤) ---------- */
  var TOURS = [
    /* 미술관·아트 */
    { id: 'osaka-castle', theme: 'art', kicker: '미술관·아트', img: 'assets/t_osaka_castle.jpg', alt: '밤 조명이 켜진 오사카성 천수각',
      title: '오사카성 야경과 건축 산책', desc: '성곽의 곡선과 조명을 따라 걷는 저녁 산책. 미술관·갤러리와 함께 묶기 좋은 도심 아트 코스.',
      tags: ['오사카', '건축', '야경'], price: '맞춤 견적', genTheme: '미술관·아트', genDest: '일본' },
    { id: 'nikko', theme: 'art', kicker: '미술관·아트', img: 'assets/t_nikko.jpg', alt: '금빛 장식이 화려한 닛코 도쇼구 요메이몬',
      title: '닛코 도쇼구, 장식 건축과 공예 산책', desc: '일본 장식 건축의 정점. 조각과 색채를 천천히 들여다보는 반나절 아트 코스.',
      tags: ['닛코', '장식건축', '공예'], price: '맞춤 견적', genTheme: '미술관·아트', genDest: '일본' },
    { id: 'otaru', theme: 'art', kicker: '미술관·아트', img: 'assets/t_otaru.jpg', alt: '눈 내린 밤 오타루 운하와 가스등',
      title: '오타루 운하, 유리공예와 미술관', desc: '운하 옆 유리 공방과 작은 미술관을 잇는 겨울 산책. 밤 조명이 특히 아름답습니다.',
      tags: ['오타루', '유리공예', '미술관'], price: '맞춤 견적', genTheme: '미술관·아트', genDest: '일본' },
    { id: 'yokohama', theme: 'art', kicker: '미술관·아트', img: 'assets/t_yokohama.jpg', alt: '밤 조명이 켜진 요코하마 아카렌가 창고',
      title: '요코하마 아카렌가, 항구 미술 산책', desc: '붉은 벽돌 창고와 항구 풍경, 근처 미술관을 함께 도는 도시 아트 코스.',
      tags: ['요코하마', '항구', '미술관'], price: '맞춤 견적', genTheme: '미술관·아트', genDest: '일본' },

    /* 정원·인문학 */
    { id: 'hojoin', theme: 'garden', kicker: '정원·인문학', img: 'assets/t_hojoin.jpg', alt: '연못에 비친 교토 우지 봉황당',
      title: '우지 봉황당, 정토 정원의 미학', desc: '연못에 비친 봉황당. 정원을 천천히 도는 인문학 한나절. 우지 차밭과 함께 묶기 좋아요.',
      tags: ['교토', '우지', '정원'], price: '맞춤 견적', genTheme: '정원·산책', genDest: '일본' },
    { id: 'rakusuien', theme: 'garden', kicker: '정원·인문학', img: 'assets/t_rakusuien.jpg', alt: '하카타 라쿠스이엔 정원의 초록 산책로',
      title: '하카타 라쿠스이엔, 도심 속 정원', desc: '하카타 한복판, 숨은 정원에서 차 한 잔과 함께 쉬어가는 산책. 시장 골목과 이어 걷기 좋습니다.',
      tags: ['후쿠오카', '하카타', '정원'], price: '맞춤 견적', genTheme: '정원·산책', genDest: '일본' },
    { id: 'kenrokuen', theme: 'garden', kicker: '정원·인문학', img: 'assets/t_kenrokuen.jpg', alt: '눈 덮인 가나자와 겐로쿠엔 정원의 유키즈리',
      title: '가나자와 겐로쿠엔, 눈의 정원', desc: '겨울 유키즈리의 겐로쿠엔. 눈 덮인 정원을 제대로 보는 계절 한정 인문학 코스.',
      tags: ['가나자와', '정원', '설경'], price: '맞춤 견적', genTheme: '인문학·소도시', genDest: '일본' },
    { id: 'kasuga', theme: 'garden', kicker: '정원·인문학', img: 'assets/t_kasuga.jpg', alt: '석등과 사슴이 있는 나라 가스가타이샤',
      title: '나라 가스가타이샤, 석등과 사슴', desc: '오래된 석등 길과 사슴. 옛 도읍의 시간을 따라 걷는 인문학 산책.',
      tags: ['나라', '인문학', '석등'], price: '맞춤 견적', genTheme: '인문학·소도시', genDest: '일본' },

    /* 온천·힐링 */
    { id: 'kagoshima-onsen', theme: 'onsen', kicker: '온천·힐링', img: 'assets/t_onsen.jpg', alt: '숲에 둘러싸인 가고시마 온천의 노천탕',
      title: '가고시마 온천, 숲속 노천탕에서 쉬어가기', desc: '숲에 둘러싸인 온천에서 몸과 마음을 쉬게 하는 힐링 일정. 골프 라운딩과 묶어도 좋아요.',
      tags: ['가고시마', '온천', '노천탕'], price: '맞춤 견적', genTheme: '온천·힐링', genDest: '일본' },
    { id: 'hakodate', theme: 'onsen', kicker: '온천·힐링', img: 'assets/t_hakodate.jpg', alt: '밤하늘 아래 반짝이는 하코다테 야경',
      title: '하코다테 겨울 야경과 온천 휴식', desc: '산 위 야경을 보고 내려와 따뜻한 온천에 몸을 담그는 겨울 코스.',
      tags: ['하코다테', '야경', '온천'], price: '맞춤 견적', genTheme: '온천·힐링', genDest: '일본' },
    { id: 'sapporo', theme: 'onsen', kicker: '온천·힐링', img: 'assets/t_sapporo.jpg', alt: '눈 내린 삿포로 시계탑',
      title: '삿포로 눈 여행, 시계탑과 온천', desc: '눈 내리는 삿포로 시내 산책 후 온천으로 마무리하는 가족 여행.',
      tags: ['삿포로', '겨울', '온천'], price: '맞춤 견적', genTheme: '온천·힐링', genDest: '일본' },
    { id: 'matsushima', theme: 'onsen', kicker: '온천·힐링', img: 'assets/t_matsushima.jpg', alt: '바다 위 섬과 소나무가 어우러진 마쓰시마 만',
      title: '마쓰시마, 바다와 온천', desc: '바다 위 섬들의 풍경과 온천을 함께 즐기는 여유로운 이틀. 인문학 산책을 더해도 좋아요.',
      tags: ['마쓰시마', '바다', '온천'], price: '맞춤 견적', genTheme: '온천·힐링', genDest: '일본' },

    /* 가족·친구 */
    { id: 'dotonbori', theme: 'family', kicker: '가족·친구', img: 'assets/t_dotonbori.jpg', alt: '밤 네온이 빛나는 오사카 도톤보리 운하',
      title: '오사카 가족 여행, 도톤보리 밤 산책', desc: '아이부터 어르신까지 걷기 편한 도심 동선. 저녁엔 도톤보리 야경으로 마무리하는 가족 코스.',
      tags: ['오사카', '가족', '야경'], price: '맞춤 견적', genTheme: '가족·효도', genDest: '일본' },
    { id: 'yanagibashi', theme: 'family', kicker: '가족·친구', img: 'assets/t_yanagibashi.jpg', alt: '상점가 아케이드 안의 하카타 야나기바시 시장',
      title: '후쿠오카 친구 여행, 하카타 골목', desc: '관광객이 덜 아는 하카타 골목과 시장을 잇는 친구 맞춤 코스.',
      tags: ['후쿠오카', '친구', '골목'], price: '맞춤 견적', genTheme: '친구·모임', genDest: '일본' },
    { id: 'ise', theme: 'family', kicker: '가족·친구', img: 'assets/t_ise.jpg', alt: '숲길 앞에 서 있는 이세 우지바시의 큰 토리이',
      title: '이세 신궁, 가족 인문학 여행', desc: '숲길을 따라 이세 신궁을 거닐고 오래된 상점가에서 쉬어가는 가족 인문학 코스.',
      tags: ['이세', '가족', '인문학'], price: '맞춤 견적', genTheme: '가족·효도', genDest: '일본' },
    { id: 'shirakawa', theme: 'family', kicker: '가족·친구', img: 'assets/t_shirakawa.jpg', alt: '초록 산자락 아래 옛 산촌 마을 시라카와고',
      title: '시라카와고, 산촌 가족 여행', desc: '합창처럼 서 있는 산촌 마을에서 하룻밤. 조용한 가족 여행에 좋은 코스.',
      tags: ['시라카와고', '가족', '산촌'], price: '맞춤 견적', genTheme: '가족·효도', genDest: '일본' },

    /* 인기 코스 (엄선) */
    { id: 'zhangjiajie', theme: 'popular', filter: 'zhangjiajie', kicker: '인기 코스 · 중국', img: 'assets/t_zhangjiajie.jpg', alt: '구름바다 위로 솟은 장가계의 봉우리들',
      title: '장가계 4박5일 맞춤', desc: '천문산·무릉원·보봉호. 중국 무비자로 떠나는 4~12인 맞춤 일정. 쇼핑 일정 유무로 옵션을 나눠 비교해 드립니다.',
      tags: ['장가계', '중국', '무비자', '4박5일'], price: '1,149,000원 ~ 1,699,000원', genTheme: '가족·효도', genDest: '중국 장가계' },
    { id: 'turkey', theme: 'popular', filter: 'turkey', kicker: '인기 코스 · 튀르키예', img: 'assets/t_turkey.jpg', alt: '노을빛 아래 이스탄불의 성 소피아',
      title: '튀르키예 9·10일 맞춤', desc: '이스탄불~카파도키아~이스탄불. 직항·경유, 쇼핑 유무, 출발 시기에 따라 조건별 얼리버드 할인이 달라집니다.',
      tags: ['튀르키예', '카파도키아', '9일', '10일'], price: '3,689,000원~', genTheme: '미술관·아트', genDest: '튀르키예' },
    { id: 'golf', theme: 'popular', filter: 'golf', kicker: '인기 코스 · 골프', cover: 'golf', alt: '프리미엄 골프 라운딩',
      title: '프리미엄 골프 라운딩', desc: '가고시마 겨울 라운딩 등 동호회·친구 4~12인 맞춤. 항공·호텔·그린피를 한 번에 견적해 드립니다.',
      tags: ['골프', '가고시마', '라운딩', '동호회'], price: '맞춤 견적', genTheme: '골프·라운딩', genDest: '가고시마(골프)' }
  ];

  var CATALOG_TABS = [
    { key: 'all', label: '전체' },
    { key: 'art', label: '미술관·아트' },
    { key: 'garden', label: '정원·인문학' },
    { key: 'onsen', label: '온천·힐링' },
    { key: 'family', label: '가족·친구' },
    { key: 'zhangjiajie', label: '장가계' },
    { key: 'turkey', label: '튀르키예' },
    { key: 'golf', label: '골프 라운딩' }
  ];

  /* ---------- Magazine (real YouTube Shorts · Instagram Reels) ---------- */
  var MAGAZINE = [
    { platform: 'ig', img: 'assets/mag_fukuoka_ig.jpg', alt: '후쿠오카 골목 인스타그램 릴스 커버',
      title: '후쿠오카 3번 가도 모르는 골목', desc: '하카타의 오래된 골목과 시장을 루미&루오가 직접 걸어본 기록. 현지인만 아는 작은 가게와 정원 이야기.',
      meta: 'Instagram Reel · @rubytour_kr', url: 'https://www.instagram.com/reel/DhfaQAsyugn/' },
    { platform: 'yt', img: 'assets/mag_fukuoka_yt.jpg', alt: '후쿠오카 현지인 골목 유튜브 쇼츠 커버',
      title: '후쿠오카 현지인 골목 5곳, 관광객은 모르는 하카타 숨은 장소', desc: '라쿠스이엔 정원부터 야나기바시·도진마치까지, 하카타에서 관광객이 덜 아는 다섯 곳을 정리했습니다.',
      meta: 'YouTube Shorts · @rubytour_kr', url: 'https://www.youtube.com/shorts/gafalh5JopY' },
    { platform: 'yt', img: 'assets/mag_zhangjiajie.jpg', alt: '장가계 봉우리와 구름바다가 담긴 쇼츠 커버',
      title: '중국 무비자 연장! 장가계 실속형 vs 노쇼핑 한눈에 비교', desc: '중국 무비자는 2028년 12월 31일까지. 장가계 4박5일, 쇼핑 일정 유무로 옵션이 어떻게 달라지는지 비교합니다.',
      meta: 'YouTube Shorts · @rubytour_kr', url: 'https://www.youtube.com/shorts/Wd4i7MtlwIE' },
    { platform: 'ig', img: 'assets/mag_dcc.jpg', alt: '해외결제 DCC를 설명하는 루미와 루오 인스타그램 릴스 커버',
      title: '일본에서 원화로 결제? 100만 원에 최대 8만 원 더 낼 뻔한 이야기', desc: '해외 가맹점에서 현지 통화 대신 원화(KRW)로 결제하는 DCC. 수수료가 붙는 이유를 루미&루오가 티키타카로 풀어냈습니다.',
      meta: 'Instagram Reel · @rubytour_kr', url: 'https://www.instagram.com/reel/DhQ6tWiyWGM/' }
  ];

  /* ---------- Consultation card generator data ---------- */
  var GEN_THEMES = ['미술관·아트', '정원·산책', '온천·힐링', '인문학·소도시', '가족·효도', '친구·모임', '골프·라운딩'];
  var GEN_DESTS = ['일본', '중국 장가계', '튀르키예', '가고시마(골프)', '아직 미정'];
  var GEN_PEOPLE = ['2인', '3~4인', '5~6인', '7~8인', '9~12인', '13인 이상'];
  var GEN_SEASONS = ['2027 봄 (3~5월)', '2027 여름 (6~8월)', '2027 가을 (9~11월)', '2027 겨울 (12~2월)', '시기는 미정'];
  var GEN_STYLES = ['여유롭게 힐링', '알차게 관광', '사진 명소 중심', '미식·카페', '아이·어르신 동반', '예산 아끼기'];

  var gen = { themes: [], dest: null, people: null, season: null, date: '', styles: [], memo: '' };
  var state = { shelf: 'art', catalog: 'all', consultTab: 'guest', authTab: 'login' };

  /* ---------- Helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function icon(id, cls) {
    return '<svg class="' + (cls || 'icon') + '" aria-hidden="true"><use href="#' + id + '"/></svg>';
  }

  function contactHref(genTheme, genDest) {
    var params = [];
    if (genTheme) params.push('theme=' + encodeURIComponent(genTheme));
    if (genDest) params.push('dest=' + encodeURIComponent(genDest));
    return '#/contact' + (params.length ? '?' + params.join('&') : '');
  }

  /* ---------- Tour card markup ---------- */
  function tourCard(t) {
    var href = contactHref(t.genTheme, t.genDest);
    var priceCls = t.price === '맞춤 견적' ? 'tcard-price is-custom' : 'tcard-price';
    var img = t.cover === 'golf'
      ? '<div class="tcover-golf">' + icon('i-golf') + '<span class="tcover-kicker">PREMIUM GOLF</span><span class="tcover-title">' + t.title + '</span></div>'
      : '<img src="' + t.img + '" alt="' + t.alt + '" width="600" height="800" loading="lazy">';
    var tags = t.tags.map(function (tag) { return '#' + tag; }).join(' ');
    return '' +
      '<a class="tcard" href="' + href + '" data-tour="' + t.id + '" aria-label="' + t.title + ' — 상담 카드에 담기">' +
        '<figure class="tcard-img">' + img + '<span class="' + priceCls + '">' + t.price + '</span></figure>' +
        '<div class="tcard-body">' +
          '<span class="tcard-theme">' + t.kicker + '</span>' +
          '<h3 class="tcard-title">' + t.title + '</h3>' +
          '<p class="tcard-desc">' + t.desc + '</p>' +
          '<p class="tcard-tags">' + tags + '</p>' +
          '<span class="tcard-cta">상담 카드에 담기 ' + icon('i-arrow') + '</span>' +
        '</div>' +
      '</a>';
  }

  function ctaTile() {
    return '' +
      '<a class="tcard tcard--cta" href="#/contact">' +
        '<span class="cta-tile-icon">' + icon('i-chat') + '</span>' +
        '<h3>어떤 코스가 맞을지 고민된다면?</h3>' +
        '<p>테마와 인원, 시기만 알려주세요. 1:1로 우리 팀에 맞는 코스를 제안해 드려요.</p>' +
        '<span class="cta-tile-btn">카톡 상담 시작 ' + icon('i-arrow') + '</span>' +
      '</a>';
  }

  /* ---------- Home theme shelf ---------- */
  function renderShelfTabs() {
    var wrap = $('#shelfTabs');
    if (!wrap) return;
    wrap.innerHTML = SHELF_ORDER.map(function (key) {
      var th = THEMES[key];
      var sel = state.shelf === key;
      return '<button class="shelf-tab" type="button" role="tab" id="shelf-tab-' + key + '" data-shelf="' + key +
        '" aria-selected="' + sel + '" aria-controls="shelfGrid">' +
        icon(th.icon) + '<span>' + th.label + '</span>' + icon('i-arrow', 'icon icon--xs tab-arrow') + '</button>';
    }).join('');
  }

  function renderShelf() {
    var wrap = $('#shelfGrid');
    if (!wrap) return;
    var list = TOURS.filter(function (t) { return t.theme === state.shelf; });
    var html = list.map(tourCard).join('');
    if (state.shelf === 'popular') html += ctaTile();
    wrap.innerHTML = html;
  }

  function selectShelf(key, opts) {
    if (!THEMES[key]) key = 'art';
    state.shelf = key;
    renderShelfTabs();
    renderShelf();
    if (!opts || opts.animate !== false) staggerGroup($('#shelfGrid'));
    requestScrollFrame();
  }

  /* ---------- Tours catalog ---------- */
  function renderCatalogTabs() {
    var wrap = $('#catalogTabs');
    if (!wrap) return;
    wrap.innerHTML = CATALOG_TABS.map(function (tab) {
      return '<button class="cat-tab" type="button" role="tab" data-cat="' + tab.key + '" aria-selected="' +
        (state.catalog === tab.key) + '">' + tab.label + '</button>';
    }).join('');
  }

  function filterTours(key) {
    if (key === 'all') return TOURS.slice();
    return TOURS.filter(function (t) { return t.theme === key || t.filter === key; });
  }

  function selectCatalog(key, opts) {
    var valid = CATALOG_TABS.some(function (t) { return t.key === key; });
    state.catalog = valid ? key : 'all';
    renderCatalogTabs();
    var list = filterTours(state.catalog);
    var grid = $('#tourGrid');
    if (grid) {
      grid.innerHTML = list.map(tourCard).join('');
      if (!(opts && opts.syncHash)) staggerGroup(grid);
    }
    var count = $('#catalogCount');
    if (count) count.textContent = '총 ' + list.length + '개 코스';
    if (opts && opts.syncHash && location.hash.indexOf('#/tours') === 0) {
      var newHash = '#/tours' + (state.catalog === 'all' ? '' : '?theme=' + encodeURIComponent(state.catalog));
      if (location.hash !== newHash && window.history && history.replaceState) {
        history.replaceState(null, '', newHash);
      }
    }
  }

  /* ---------- Magazine ---------- */
  function magCard(m) {
    var pIcon = m.platform === 'ig' ? 'i-instagram' : 'i-youtube';
    var pText = m.platform === 'ig' ? 'Instagram Reel' : 'YouTube Shorts';
    var pCls = m.platform === 'ig' ? 'mag-platform mag-platform--ig' : 'mag-platform';
    return '' +
      '<a class="mag-card" href="' + m.url + '" target="_blank" rel="noopener">' +
        '<span class="mag-thumb">' +
          '<img src="' + m.img + '" alt="' + m.alt + '" width="540" height="960" loading="lazy">' +
          '<span class="' + pCls + '">' + icon(pIcon) + pText + '</span>' +
          '<span class="mag-play">' + icon('i-play') + '</span>' +
        '</span>' +
        '<h3 class="mag-title">' + m.title + '</h3>' +
        '<p class="mag-desc">' + m.desc + '</p>' +
        '<p class="mag-meta">' + icon(pIcon) + m.meta + '</p>' +
      '</a>';
  }

  function renderMagazine() {
    var home = $('#homeMag');
    if (home) home.innerHTML = MAGAZINE.slice(0, 3).map(magCard).join('');
    var page = $('#magGrid');
    if (page) page.innerHTML = MAGAZINE.map(magCard).join('');
  }

  /* ---------- Consultation card generator ---------- */
  function buildChips(containerId, values, kind) {
    var wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.innerHTML = values.map(function (v) {
      return '<button class="chip" type="button" data-kind="' + kind + '" data-value="' + v + '" aria-pressed="false">' + v + '</button>';
    }).join('');
  }

  function syncGenUI() {
    $all('#genThemes .chip').forEach(function (b) {
      b.setAttribute('aria-pressed', gen.themes.indexOf(b.dataset.value) > -1 ? 'true' : 'false');
    });
    $all('#genDests .chip').forEach(function (b) {
      b.setAttribute('aria-pressed', gen.dest === b.dataset.value ? 'true' : 'false');
    });
    $all('#genPeople .chip').forEach(function (b) {
      b.setAttribute('aria-pressed', gen.people === b.dataset.value ? 'true' : 'false');
    });
    $all('#genSeasons .chip').forEach(function (b) {
      b.setAttribute('aria-pressed', gen.season === b.dataset.value ? 'true' : 'false');
    });
    $all('#genStyles .chip').forEach(function (b) {
      b.setAttribute('aria-pressed', gen.styles.indexOf(b.dataset.value) > -1 ? 'true' : 'false');
    });
    var dateEl = $('#genDate');
    if (dateEl && dateEl.value !== gen.date) dateEl.value = gen.date;
    var memoEl = $('#genMemo');
    if (memoEl && memoEl.value !== gen.memo) memoEl.value = gen.memo;
    var cnt = $('#genMemoCount');
    if (cnt) cnt.textContent = String(gen.memo.length);
    updatePreview();
  }

  function buildMessage() {
    var none = '상담하며 정하고 싶어요';
    var lines = ['[루비투어 맞춤 여행 상담]', ''];
    lines.push('· 테마: ' + (gen.themes.length ? gen.themes.join(', ') : none));
    lines.push('· 여행지: ' + (gen.dest || none));
    lines.push('· 인원: ' + (gen.people || none));
    var when = gen.season || '';
    if (gen.date.trim()) when = when ? when + ' / ' + gen.date.trim() : gen.date.trim();
    lines.push('· 희망 시기: ' + (when || none));
    lines.push('· 여행 스타일: ' + (gen.styles.length ? gen.styles.join(', ') : none));
    if (gen.memo.trim()) lines.push('· 요청 메모: ' + gen.memo.trim());
    lines.push('', '위 조건으로 맞춤 일정과 견적 부탁드려요!');
    return lines.join('\n');
  }

  function updatePreview() {
    var el = $('#genPreview');
    if (el) el.textContent = buildMessage();
  }

  function resetGen() {
    gen = { themes: [], dest: null, people: null, season: null, date: '', styles: [], memo: '' };
    syncGenUI();
  }

  function applyContactParams(q) {
    if (!q) return;
    var changed = false;
    var theme = q.get('theme');
    if (theme) {
      if (GEN_THEMES.indexOf(theme) > -1) {
        gen.themes = [theme];
      } else {
        // allow short theme keys from elsewhere (art / garden / onsen / family / golf)
        var map = { art: '미술관·아트', garden: '정원·산책', onsen: '온천·힐링', family: '가족·효도', golf: '골프·라운딩' };
        if (map[theme]) gen.themes = [map[theme]];
      }
      changed = true;
    }
    var dest = q.get('dest');
    if (dest) {
      gen.dest = GEN_DESTS.indexOf(dest) > -1 ? dest : null;
      changed = true;
    }
    if (changed) syncGenUI();
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2800);
  }

  function initGenerator() {
    buildChips('genThemes', GEN_THEMES, 'theme');
    buildChips('genDests', GEN_DESTS, 'dest');
    buildChips('genPeople', GEN_PEOPLE, 'people');
    buildChips('genSeasons', GEN_SEASONS, 'season');
    buildChips('genStyles', GEN_STYLES, 'style');

    var form = $('#genForm');
    if (form) {
      form.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.chip') : null;
        if (!btn) return;
        e.preventDefault();
        var kind = btn.dataset.kind;
        var val = btn.dataset.value;
        if (kind === 'theme') {
          var i = gen.themes.indexOf(val);
          if (i > -1) gen.themes.splice(i, 1); else gen.themes.push(val);
        } else if (kind === 'style') {
          var j = gen.styles.indexOf(val);
          if (j > -1) gen.styles.splice(j, 1); else gen.styles.push(val);
        } else if (kind === 'dest') {
          gen.dest = gen.dest === val ? null : val;
        } else if (kind === 'people') {
          gen.people = gen.people === val ? null : val;
        } else if (kind === 'season') {
          gen.season = gen.season === val ? null : val;
        }
        syncGenUI();
      });
    }

    var dateEl = $('#genDate');
    if (dateEl) dateEl.addEventListener('input', function () { gen.date = dateEl.value; updatePreview(); });
    var memoEl = $('#genMemo');
    if (memoEl) memoEl.addEventListener('input', function () {
      gen.memo = memoEl.value;
      var cnt = $('#genMemoCount');
      if (cnt) cnt.textContent = String(gen.memo.length);
      updatePreview();
    });

    var resetBtn = $('#genReset');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      resetGen();
      toast('선택을 모두 초기화했어요.');
    });

    var copyBtn = $('#genCopy');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      var text = buildMessage();
      var label = $('#genCopyLabel');
      var done = function (ok) {
        if (ok) {
          if (label) label.textContent = '복사 완료!';
          toast('상담 문구를 복사했어요. 카카오톡 채팅창에 붙여넣어 주세요.');
          setTimeout(function () { if (label) label.textContent = '상담 문구 복사하기'; }, 2200);
        } else {
          toast('복사가 되지 않았어요. 미리보기 문구를 길게 눌러 복사해 주세요.');
        }
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else {
        done(fallbackCopy(text));
      }
    });

    syncGenUI();
  }

  /* ---------- FAQ accordion ---------- */
  function initFaq() {
    var list = $('#faqList');
    if (!list) return;
    list.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.faq-q') : null;
      if (!btn) return;
      var item = btn.closest('.faq-item');
      var willOpen = btn.getAttribute('aria-expanded') !== 'true';
      $all('.faq-item', list).forEach(function (it) {
        var b = $('.faq-q', it);
        var a = $('.faq-a', it);
        it.classList.remove('is-open');
        b.setAttribute('aria-expanded', 'false');
        a.hidden = true;
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        $('.faq-a', item).hidden = false;
      }
    });
  }

  /* ---------- About: process step nav ---------- */
  function initProcessNav() {
    var nav = $('#processNav');
    if (!nav) return;
    var links = $all('a', nav);
    links[0].classList.add('is-active');
    nav.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (!a) return;
      e.preventDefault();
      links.forEach(function (l) { l.classList.remove('is-active'); });
      a.classList.add('is-active');
      var card = $('.process-card[data-step="' + a.dataset.step + '"]');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- Mobile drawer ---------- */
  function openDrawer() {
    var drawer = $('#drawer');
    var bd = $('#drawerBackdrop');
    var btn = $('#menuBtn');
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (bd) { bd.hidden = false; requestAnimationFrame(function () { bd.classList.add('is-open'); }); }
    if (btn) btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
    var closeBtn = $('#drawerClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    var drawer = $('#drawer');
    var bd = $('#drawerBackdrop');
    var btn = $('#menuBtn');
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (bd) { bd.classList.remove('is-open'); bd.hidden = true; }
    if (btn) btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  }

  function initDrawer() {
    var btn = $('#menuBtn');
    if (btn) btn.addEventListener('click', openDrawer);
    var closeBtn = $('#drawerClose');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    var bd = $('#drawerBackdrop');
    if (bd) bd.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  /* ---------- Routing ---------- */
  function parseHash() {
    var raw = location.hash.replace(/^#/, '');
    if (!raw || raw === '/') return { path: '/', q: new URLSearchParams('') };
    var parts = raw.split('?');
    var path = parts[0] || '/';
    if (path.charAt(0) !== '/') path = '/' + path;
    if (path.length > 1) path = path.replace(/\/+$/, '');
    return { path: path, q: new URLSearchParams(parts[1] || '') };
  }

  function scrollTopInstant() {
    var html = document.documentElement;
    var prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prev;
  }

  function setActiveNav(route) {
    $all('[data-nav]').forEach(function (a) {
      var on = a.dataset.nav === route;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function render() {
    var parsed = parseHash();
    var route = ROUTES.indexOf(parsed.path) > -1 ? parsed.path : '/';

    $all('.page').forEach(function (p) {
      p.classList.toggle('is-active', p.dataset.route === route);
    });
    setActiveNav(route);
    document.title = TITLES[route] || TITLES['/'];
    closeDrawer();

    var focusId = null;
    if (route === '/') {
      if (!state.shelfRendered) { selectShelf('art'); state.shelfRendered = true; }
    } else if (route === '/tours') {
      var th = parsed.q.get('theme');
      selectCatalog(th || 'all');
    } else if (route === '/contact') {
      applyContactParams(parsed.q);
      if (parsed.q.get('theme') || parsed.q.get('dest')) setConsultTab('guest');
    } else if (route === '/auth') {
      hideAuthNotice();
      clearAuthErrors();
      setAuthTab(parsed.q.get('mode') === 'signup' ? 'signup' : 'login');
    } else if (route === '/about') {
      focusId = parsed.q.get('focus');
    }

    if (focusId) {
      var target = document.getElementById(focusId);
      if (target) {
        setTimeout(function () { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
      } else {
        scrollTopInstant();
      }
    } else {
      scrollTopInstant();
    }
    // v2: 라우트가 바뀌면 새 페이지 기준으로 패럴랙스 위치를 다시 재고 첫 프레임을 갱신
    revealCheck();
    measureParallax();
    requestScrollFrame();
  }

  /* ==========================================================================
     SCROLL EFFECTS (v3) — 루비 진행 바 · GPU 패럴랙스 강화 · 스태거 리빌
     - scroll 리스너는 passive, 프레임당 requestAnimationFrame 1회만 실행
     - [data-parallax] 요소의 transform: translate3d(...) 만 갱신 (reflow 없음)
     - v3: 모바일 감쇠(×0.55) 제거 → 모바일 ×1.1 · PC ×1.0 (데이터 진폭은 v2의 2배)
     - 확대(scale)된 사진은 프레임(overflow:hidden) 안에서 확대 여유를 넘지 않도록
       softLimit(무릎형 소프트 리밋)으로 부드럽게 감속 → 빈틈·튐 없음
     - prefers-reduced-motion: reduce → 패럴랙스 정지 (transform 제거)
     ========================================================================== */
  var revealObserver = null;
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var progressBar = null;
  var parallaxItems = [];
  var parallaxTicking = false;

  function motionReduced() { return !!(reduceQuery && reduceQuery.matches); }
  function num(v, d) { var n = parseFloat(v); return isNaN(n) ? d : n; }

  function docTop(el) {
    var t = 0, n = el;
    while (n) { t += n.offsetTop || 0; n = n.offsetParent; }
    return t;
  }

  /* 활성 페이지 안의 [data-parallax] 요소만 측정 (offsetTop은 transform 영향을 받지 않음) */
  function measureParallax() {
    parallaxItems = [];
    $all('[data-parallax]').forEach(function (el) {
      if (el.getClientRects().length === 0) return; // display:none 인 비활성 페이지
      parallaxItems.push({
        el: el,
        top: docTop(el),
        h: el.offsetHeight || 1,
        w: el.offsetWidth || 1,
        ampY: num(el.dataset.pY, 0),
        ampX: num(el.dataset.pX, 0),
        scale: num(el.dataset.pScale, 1),
        rot: num(el.dataset.pRot, 0)
      });
    });
  }

  /* 확대(scale)된 사진이 프레임 밖으로 드러나지 않도록 이동량을 확대 여유(lim) 안에서
     부드럽게 잠근다. lim의 72%까지는 그대로 움직이고, 그 이후는 tanh 곡선으로 한계에
     점근 → 딱 멈추는 느낌 없이 실키하게 감속(빈틈 0). */
  function softLimit(v, lim) {
    if (!(lim > 0)) return v;
    var a = Math.abs(v);
    var knee = lim * 0.72;
    if (a <= knee) return v;
    var span = lim - knee;
    var out = knee + span * Math.tanh((a - knee) / span);
    return v < 0 ? -out : out;
  }

  function updateScrollFrame() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    var sy = window.scrollY || window.pageYOffset || 0;

    // 1) 상단 루비 스크롤 진행 바 (0% ~ 100%)
    if (progressBar) {
      var max = Math.max(1, document.documentElement.scrollHeight - vh);
      var pct = Math.min(1, Math.max(0, sy / max));
      progressBar.style.width = (pct * 100).toFixed(2) + '%';
    }

    // 2) 패럴랙스 레이어
    var reduced = motionReduced();
    // v3: 모바일 감쇠(0.55) 제거 — 모바일은 ×1.1, PC·태블릿은 ×1.0
    var factor = (window.innerWidth || 1440) <= 768 ? 1.1 : 1;
    var vc = sy + vh / 2;
    for (var i = 0; i < parallaxItems.length; i++) {
      var it = parallaxItems[i];
      if (reduced) { if (it.el.style.transform) it.el.style.transform = ''; continue; }
      var denom = (it.h / 2 + vh / 2) || 1;
      var p = (vc - (it.top + it.h / 2)) / denom;
      if (p > 1) p = 1; else if (p < -1) p = -1;
      var tx = p * it.ampX * factor;
      var ty = p * it.ampY * factor;
      if (it.scale > 1) {
        // 프레임(overflow:hidden) 안에서 확대된 사진이 드러나지 않을 최대 이동 여유(1px 안전 여유)
        var freeY = (it.scale - 1) * 0.5 * it.h - 1;
        var freeX = (it.scale - 1) * 0.5 * it.w - 1;
        tx = softLimit(tx, freeX);
        ty = softLimit(ty, freeY);
      }
      var tr = 'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, 0)';
      if (it.scale !== 1) tr += ' scale(' + it.scale + ')';
      if (it.rot) tr += ' rotate(' + (p * it.rot * factor).toFixed(3) + 'deg)';
      it.el.style.transform = tr;
    }
  }

  function requestScrollFrame() {
    if (parallaxTicking) return;
    parallaxTicking = true;
    requestAnimationFrame(function () { parallaxTicking = false; updateScrollFrame(); });
  }

  /* ---------- Staggered reveal ---------- */
  function finishReveal(el, delay) {
    window.setTimeout(function () {
      el.classList.remove('reveal', 'in');
      el.style.removeProperty('--reveal-delay');
      el.dataset.revealed = '1';
    }, 920 + delay);
  }

  function revealNow(el) {
    if (el.classList.contains('in')) return;
    el.classList.add('in');
    finishReveal(el, num(el.style.getPropertyValue('--reveal-delay'), 0));
  }

  function revealCheck() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    $all('.reveal').forEach(function (el) {
      if (el.classList.contains('in')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94 && rect.bottom > 0) revealNow(el);
    });
  }

  function bindReveal(el) {
    if (!el || revealObserver === null) return;
    revealObserver.observe(el);
  }

  function staggerGroup(container) {
    if (!container) return;
    Array.prototype.slice.call(container.children).forEach(function (c, i) {
      if (c.nodeType !== 1) return;
      if (c.dataset.revealed === '1' || c.dataset.staggered === '1') return;
      c.dataset.staggered = '1';
      if (!c.classList.contains('reveal')) c.classList.add('reveal');
      c.style.setProperty('--reveal-delay', Math.min(i, 6) * 65 + 'ms');
      bindReveal(c);
    });
  }

  var STAGGER_SELECTORS = ['.bento', '.why-list', '#shelfGrid', '#tourGrid', '#homeMag', '#magGrid', '.pick-grid', '.fp-grid', '.fp-showcase', '.info3', '.process-cards'];
  function staggerAll() {
    STAGGER_SELECTORS.forEach(function (sel) { $all(sel).forEach(staggerGroup); });
  }

  function initScroll() {
    progressBar = $('#scrollProgressBar');
    var header = $('#siteHeader');
    var onScroll = function () {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 6);
      revealCheck();
      requestScrollFrame();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { measureParallax(); requestScrollFrame(); }, { passive: true });

    if (reduceQuery) {
      var onReduce = function () { measureParallax(); requestScrollFrame(); };
      if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onReduce);
      else if (reduceQuery.addListener) reduceQuery.addListener(onReduce);
    }
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { measureParallax(); requestScrollFrame(); });
    }
    document.addEventListener('load', function (e) {
      if (e.target && e.target.tagName === 'IMG') { measureParallax(); requestScrollFrame(); }
    }, true);

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            revealNow(en.target);
            revealObserver.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    }
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { measureParallax(); requestScrollFrame(); });
      ro.observe(document.body);
    }
    measureParallax();
    onScroll();
  }

  /* ==========================================================================
     CONSULT TABS (contact) — 비회원 바로 상담 / 회원 상담
     ========================================================================== */
  function setConsultTab(which) {
    var guest = which !== 'member';
    var tg = $('#consultTabGuest'), tm = $('#consultTabMember');
    var pg = $('#consultGuest'), pm = $('#consultMember');
    if (!tg || !tm || !pg || !pm) return;
    state.consultTab = guest ? 'guest' : 'member';
    tg.setAttribute('aria-selected', guest ? 'true' : 'false');
    tm.setAttribute('aria-selected', guest ? 'false' : 'true');
    pg.hidden = !guest;
    pm.hidden = guest;
  }

  function initConsultTabs() {
    var tabs = $all('.consult-tab');
    tabs.forEach(function (b) {
      b.addEventListener('click', function () {
        setConsultTab(b.dataset.consult);
        requestScrollFrame();
      });
    });
    $all('[data-consult-switch]').forEach(function (b) {
      b.addEventListener('click', function () {
        setConsultTab(b.dataset.consultSwitch);
        var bar = $('.consult-tabs');
        if (bar) bar.scrollIntoView({ behavior: motionReduced() ? 'auto' : 'smooth', block: 'start' });
        requestScrollFrame();
      });
    });
    var bar = $('.consult-tabs');
    if (bar) {
      bar.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        var i = tabs.indexOf(document.activeElement);
        if (i < 0) return;
        e.preventDefault();
        var n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
        tabs[n].focus();
        setConsultTab(tabs[n].dataset.consult);
      });
    }
    setConsultTab(state.consultTab);
  }

  /* ==========================================================================
     LEGAL TOC — 조항 바로가기 버튼 (해시 라우터를 건드리지 않도록 button 사용)
     ========================================================================== */
  function initLegalToc() {
    $all('.legal-toc').forEach(function (toc) {
      toc.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('[data-legal-target]') : null;
        if (!b) return;
        var target = document.getElementById(b.dataset.legalTarget);
        if (target) target.scrollIntoView({ behavior: motionReduced() ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  /* ==========================================================================
     AUTH (로그인 / 회원가입 — 안전한 화면 시안 전용)
     보안 원칙: 입력값은 브라우저 저장소(local/session storage) · 쿠키 · 서버 · 메일 어디에도
     저장하거나 전송하지 않는다. 클라이언트 유효성 검사만 하고 안내 패널을 보여 준 뒤
     비밀번호 입력값은 즉시 비운다.
     ========================================================================== */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^0\d{1,2}-?\d{3,4}-?\d{4}$/;

  function setFieldError(input, errEl, msg) {
    if (errEl) { errEl.textContent = msg || ''; errEl.classList.toggle('is-show', !!msg); }
    if (input) {
      input.classList.toggle('is-invalid', !!msg);
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
    return !msg;
  }

  function hideAuthNotice() {
    var n = $('#authNotice');
    if (n) n.hidden = true;
  }

  function showAuthNotice() {
    var notice = $('#authNotice');
    if (!notice) return;
    notice.hidden = false;
    // 비밀번호 입력값은 검증 직후 즉시 비운다 (어디에도 남기지 않음)
    ['#authLoginPw', '#authPw', '#authPw2'].forEach(function (sel) {
      var el = $(sel);
      if (el) el.value = '';
    });
    notice.scrollIntoView({ behavior: motionReduced() ? 'auto' : 'smooth', block: 'nearest' });
  }

  function clearAuthErrors() {
    $all('#page-auth .auth-error').forEach(function (e) { e.textContent = ''; e.classList.remove('is-show'); });
    $all('#page-auth .is-invalid').forEach(function (e) { e.classList.remove('is-invalid'); e.removeAttribute('aria-invalid'); });
  }

  function setAuthTab(mode) {
    var signup = mode === 'signup';
    var tLogin = $('#authTabLogin'), tSignup = $('#authTabSignup');
    var pLogin = $('#authLoginPanel'), pSignup = $('#authSignupPanel');
    if (!tLogin || !tSignup || !pLogin || !pSignup) return;
    state.authTab = signup ? 'signup' : 'login';
    tLogin.setAttribute('aria-selected', signup ? 'false' : 'true');
    tSignup.setAttribute('aria-selected', signup ? 'true' : 'false');
    pLogin.hidden = signup;
    pSignup.hidden = !signup;
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    var email = $('#authLoginEmail'), pw = $('#authLoginPw');
    var ok = true;
    ok = setFieldError(email, $('#authLoginEmailErr'), EMAIL_RE.test(email.value.trim()) ? '' : '이메일 형식을 확인해 주세요.') && ok;
    ok = setFieldError(pw, $('#authLoginPwErr'), pw.value.length >= 8 ? '' : '비밀번호를 8자 이상 입력해 주세요.') && ok;
    if (!ok) { hideAuthNotice(); return; }
    showAuthNotice();
  }

  function handleSignupSubmit(e) {
    e.preventDefault();
    var name = $('#authName'), email = $('#authEmail'), pw = $('#authPw'), pw2 = $('#authPw2');
    var phone = $('#authPhone'), birth = $('#authBirth'), terms = $('#authAgreeTerms'), privacy = $('#authAgreePrivacy');
    var ok = true;
    ok = setFieldError(name, $('#authNameErr'), name.value.trim().length >= 2 ? '' : '이름을 2자 이상 입력해 주세요.') && ok;
    ok = setFieldError(email, $('#authEmailErr'), EMAIL_RE.test(email.value.trim()) ? '' : '이메일 형식을 확인해 주세요.') && ok;
    var pwMsg = '';
    if (pw.value.length < 8) pwMsg = '비밀번호는 8자 이상이어야 해요.';
    else if (!/[A-Za-z]/.test(pw.value) || !/\d/.test(pw.value)) pwMsg = '영문과 숫자를 함께 넣어 주세요.';
    ok = setFieldError(pw, $('#authPwErr'), pwMsg) && ok;
    ok = setFieldError(pw2, $('#authPw2Err'), pw2.value && pw2.value === pw.value ? '' : '비밀번호가 일치하지 않아요.') && ok;
    var phoneDigits = phone.value.replace(/\s+/g, '');
    ok = setFieldError(phone, $('#authPhoneErr'), PHONE_RE.test(phoneDigits) ? '' : '연락처를 숫자로 정확히 입력해 주세요. (하이픈 포함 가능)') && ok;
    var birthMsg = '';
    if (birth.value) {
      var d = new Date(birth.value + 'T00:00:00');
      if (isNaN(d.getTime()) || d.getTime() > Date.now()) birthMsg = '생년월일을 다시 확인해 주세요.';
    }
    ok = setFieldError(birth, $('#authBirthErr'), birthMsg) && ok;
    var agreeOk = terms.checked && privacy.checked;
    var agreeErr = $('#authAgreeErr');
    if (agreeErr) {
      agreeErr.textContent = agreeOk ? '' : '필수 약관(이용약관·개인정보 처리방침)에 모두 동의해 주세요.';
      agreeErr.classList.toggle('is-show', !agreeOk);
    }
    ok = agreeOk && ok;
    if (!ok) {
      hideAuthNotice();
      var firstErr = $('#page-auth .auth-error.is-show');
      if (firstErr) firstErr.scrollIntoView({ behavior: motionReduced() ? 'auto' : 'smooth', block: 'center' });
      return;
    }
    showAuthNotice();
  }

  function initAuth() {
    var tabs = $all('.auth-tab');
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearAuthErrors();
        hideAuthNotice();
        setAuthTab(btn.dataset.authTab);
      });
    });
    $all('[data-auth-switch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearAuthErrors();
        hideAuthNotice();
        setAuthTab(btn.dataset.authSwitch);
      });
    });
    var tablist = $('.auth-tabs');
    if (tablist) {
      tablist.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        var i = tabs.indexOf(document.activeElement);
        if (i < 0) return;
        e.preventDefault();
        var n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
        tabs[n].focus();
        clearAuthErrors();
        hideAuthNotice();
        setAuthTab(tabs[n].dataset.authTab);
      });
    }
    var loginForm = $('#authLoginForm');
    if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);
    var signupForm = $('#authSignupForm');
    if (signupForm) signupForm.addEventListener('submit', handleSignupSubmit);
    // 입력을 다시 시작하면 해당 필드의 오류 표시를 지운다
    $all('#page-auth .gen-input').forEach(function (el) {
      el.addEventListener('input', function () {
        el.classList.remove('is-invalid');
        el.removeAttribute('aria-invalid');
        var err = document.getElementById(el.id + 'Err');
        if (err) { err.textContent = ''; err.classList.remove('is-show'); }
        hideAuthNotice();
      });
    });
    // 동의 체크박스가 바뀌면 동의 오류를 지운다
    $all('#page-auth .auth-check input').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var agreeErr = $('#authAgreeErr');
        if (agreeErr) { agreeErr.textContent = ''; agreeErr.classList.remove('is-show'); }
        hideAuthNotice();
      });
    });
    setAuthTab(state.authTab);
  }

  /* ---------- Init ---------- */
  function init() {
    initScroll();
    renderShelfTabs();
    renderShelf();
    renderCatalogTabs();
    renderMagazine();
    staggerAll();
    initGenerator();
    initFaq();
    initProcessNav();
    initDrawer();
    initConsultTabs();
    initLegalToc();
    initAuth();

    // shelf tab clicks
    var shelfTabs = $('#shelfTabs');
    if (shelfTabs) shelfTabs.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.shelf-tab') : null;
      if (!b) return;
      selectShelf(b.dataset.shelf, { animate: false });
    });

    // catalog tab clicks
    var catTabs = $('#catalogTabs');
    if (catTabs) catTabs.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.cat-tab') : null;
      if (!b) return;
      selectCatalog(b.dataset.cat, { syncHash: true });
    });

    // skip link (avoid touching the hash router)
    var skip = $('.skip-link');
    if (skip) skip.addEventListener('click', function (e) {
      e.preventDefault();
      var main = $('#main');
      if (main) {
        main.setAttribute('tabindex', '-1');
        main.focus({ preventScroll: true });
        main.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // when the user clicks an in-page link pointing to the current hash, still re-render
    window.addEventListener('hashchange', render);
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
