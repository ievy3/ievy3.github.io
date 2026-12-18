// ievy3 첫 화면: 패치 아카이브 요약(사이트 데이터)과 GitHub 공개 저장소 목록(GitHub API)을 그립니다.
(function () {
  var USER = 'ievy3';
  // 이 저장소(허브)와 패치 아카이브 저장소는 위쪽 대표 카드로 따로 보여 주므로 목록에서 뺍니다.
  var HIDDEN = ['ievy3.github.io', 'korean_patches'];
  // 저장소 목록 맨 앞에 고정할 저장소(순서대로). 나머지는 최근 업데이트 순입니다.
  var PINNED = ['Peel-3DS'];
  var LANG_COLORS = {
    'C++': '#f34b7d', C: '#555555', Python: '#3572a5', JavaScript: '#e9d44c', TypeScript: '#3178c6',
    Rust: '#dea584', HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051', 'C#': '#178600', Go: '#00add8', Lua: '#000080'
  };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function $(id) { return document.getElementById(id); }
  // 언어를 바꿀 때 다시 번역되도록 data-i18n을 단 요소를 만듭니다.
  function i18nEl(tag, cls, key) { var n = el(tag, cls, TEXT[lang][key]); n.setAttribute('data-i18n', key); return n; }

  // 한국어/영어 전환. 우측 상단 버튼으로 고르고, 고른 언어는 이 브라우저에 기억합니다.
  // 처음 방문이면 브라우저 언어가 한국어일 때 한국어, 아니면 영어로 보여 줍니다(?lang=en 으로도 지정 가능).
  var TEXT = {
    ko: {
      title: 'NP · Projects', home: 'NP 홈', menu: '주요 메뉴', toTop: '맨 위로', platforms: '지원 기종',
      navProjects: '프로젝트', navRepos: '저장소',
      lead: '게임 한국어 패치와 관련 도구를 만들어 공개합니다.',
      statPatches: '공개 한국어 패치', statDownloads: '누적 다운로드', statRepos: '공개 저장소',
      featuredTitle: '대표 프로젝트',
      featureDesc: '잊힌 게임을 다시 읽을 수 있게. 비공식 한국어 게임 번역 패치와 제작 기록을 공개하는 아카이브입니다.',
      featureCta: '패치 아카이브 열기', recent: '최근 공개',
      reposTitle: 'GitHub 저장소', viewAll: '전체 보기', loading: '저장소 목록을 불러오는 중…',
      updated: '업데이트', empty: '공개 저장소가 아직 없습니다.', failed: '저장소 목록을 불러오지 못했습니다. ', onGithub: 'GitHub에서 보기 ↗',
      toggle: 'EN', toggleLabel: 'Switch to English', toggleLang: 'en'
    },
    en: {
      title: 'NP · Projects', home: 'NP home', menu: 'Main menu', toTop: 'Back to top', platforms: 'Platforms',
      navProjects: 'Projects', navRepos: 'Repositories',
      lead: 'I make and publish Korean game translation patches and related tools.',
      statPatches: 'Korean patches', statDownloads: 'Total downloads', statRepos: 'Public repositories',
      featuredTitle: 'Featured project',
      featureDesc: 'An archive of unofficial Korean translation patches for games, along with notes on how each one was made.',
      featureCta: 'Open the patch archive', recent: 'Recent releases',
      reposTitle: 'GitHub repositories', viewAll: 'View all', loading: 'Loading repositories…',
      updated: 'Updated', empty: 'No public repositories yet.', failed: 'Could not load the repository list. ', onGithub: 'View on GitHub ↗',
      toggle: '한국어', toggleLabel: '한국어로 보기', toggleLang: 'ko'
    }
  };
  function pickLang() {
    var q = (location.search.match(/[?&]lang=(ko|en)\b/) || [])[1];
    if (q) return q;
    try { var saved = localStorage.getItem('ievy3-lang'); if (saved === 'ko' || saved === 'en') return saved; } catch (e) {}
    return /^ko\b/i.test(navigator.language || '') ? 'ko' : 'en';
  }
  var lang = pickLang();
  function t(key) { return TEXT[lang][key]; }
  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria'))); });
    var btn = $('lang-toggle');
    if (btn) { btn.textContent = t('toggle'); btn.setAttribute('aria-label', t('toggleLabel')); btn.lang = t('toggleLang'); }
    document.querySelectorAll('[data-updated]').forEach(function (n) { n.textContent = t('updated') + ' ' + n.getAttribute('data-updated'); });
  }
  applyLang();
  $('lang-toggle').addEventListener('click', function () {
    lang = lang === 'ko' ? 'en' : 'ko';
    try { localStorage.setItem('ievy3-lang', lang); } catch (e) {}
    // 주소의 ?lang= 이 방금 고른 언어를 덮어쓰지 않도록 지웁니다.
    if (/[?&]lang=/.test(location.search) && history.replaceState) {
      var q = location.search.replace(/([?&])lang=[^&]*&?/, '$1').replace(/[?&]$/, '');
      history.replaceState(null, '', location.pathname + q + location.hash);
    }
    applyLang();
  });

  var num = new Intl.NumberFormat('ko-KR');

  // 사이트 다른 곳과 같이 한국 시간 기준으로 날짜를 표시합니다.
  function fmtDate(iso) {
    if (!iso) return '';
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' })
      .format(new Date(iso)).replace(/-/g, '.');
  }

  // 저장소 카드가 갈 곳: 홈페이지가 적혀 있으면 그쪽, 아니면 GitHub 저장소.
  // 홈페이지에 https:// 없이 주소만 적힌 경우 이 사이트 안의 경로로 잘못 열리지 않게 붙여 주고,
  // http(s)가 아닌 값(javascript: 등)은 쓰지 않습니다.
  function repoLink(repo) {
    var home = (repo.homepage || '').trim();
    if (!home) return repo.html_url;
    if (/^https?:\/\//i.test(home)) return home;
    if (/^[a-z][a-z0-9+.-]*:/i.test(home) || home.charAt(0) === '/') return repo.html_url;
    return 'https://' + home;
  }

  // 숫자가 0부터 천천히 올라가게 보여 줍니다.
  function countUp(node, value) {
    if (!node) return;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !value) { node.textContent = num.format(value); return; }
    var start = performance.now(), dur = 900;
    (function tick(now) {
      var t = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - t, 3);
      node.textContent = num.format(Math.round(value * eased));
      if (t < 1) requestAnimationFrame(tick);
    })(start);
  }

  // 화면에 들어올 때 살짝 떠오르는 효과
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (n) { io.observe(n); });
  } else {
    reveals.forEach(function (n) { n.classList.add('is-in'); });
  }

  // 누적 다운로드 = 한국어 패치(ievy3.github.io 릴리스) + 다른 공개 저장소의 릴리스 다운로드.
  // 둘 다 받아 온 뒤 한 번에 표시합니다. 다른 저장소 값은 GitHub API 호출 제한 때문에 1시간 동안 브라우저에 저장해 둡니다.
  var downloads = { patches: null, repos: null };
  function showDownloads() {
    if (downloads.patches == null || downloads.repos == null) return;
    countUp($('stat-downloads'), downloads.patches + downloads.repos);
  }
  var CACHE_KEY = 'ievy3-repo-downloads';
  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) { return null; }
  }
  function fetchReleaseDownloads(names) {
    var key = names.slice().sort().join(','), now = Date.now(), cached = readCache();
    if (cached && cached.names === key && now - cached.at < 3600e3) return Promise.resolve(cached.total);
    var allOk = true;
    // 저장소 하나가 실패해도(호출 제한 등) 나머지 합계는 살립니다. 모두 성공했을 때만 저장합니다.
    return Promise.all(names.map(function (name) {
      return fetch('https://api.github.com/repos/' + USER + '/' + name + '/releases?per_page=100', { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (rels) {
          return rels.reduce(function (sum, rel) {
            return sum + (rel.assets || []).reduce(function (s, a) { return s + (Number(a.download_count) || 0); }, 0);
          }, 0);
        })
        .catch(function () { allOk = false; return 0; });
    })).then(function (counts) {
      var total = counts.reduce(function (s, n) { return s + n; }, 0);
      if (!allOk && cached && cached.total > total) return cached.total; // 일부 실패면 예전 값이 더 정확합니다.
      if (allOk) { try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: now, names: key, total: total })); } catch (e) {} }
      return total;
    });
  }

  // 패치 아카이브 요약
  fetch('/korean_patches/assets/data/projects.generated.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var list = (data.projects || []).filter(function (p) { return p.status !== 'planned' && p.href; });
      var pub = list.filter(function (p) { return p.status === 'public'; });
      countUp($('stat-patches'), pub.length);
      downloads.patches = pub.reduce(function (s, p) { return s + (Number(p.totalDownloads) || 0); }, 0);
      showDownloads();

      var platforms = {};
      pub.forEach(function (p) { platforms[p.platform] = (platforms[p.platform] || 0) + 1; });
      var chips = $('platform-chips');
      Object.keys(platforms).sort(function (a, b) { return platforms[b] - platforms[a]; }).forEach(function (name) {
        var li = el('li', '', name); li.appendChild(el('b', '', String(platforms[name]))); chips.appendChild(li);
      });

      var first = function (p) {
        var h = (p.releaseHistory || []).map(function (x) { return x.publishedAt; }).filter(Boolean).sort();
        return h[0] || '';
      };
      var recent = pub.slice().sort(function (a, b) { return first(b).localeCompare(first(a)); });

      var thumbs = $('feature-thumbs');
      recent.filter(function (p) { return p.image; }).slice(0, 4).forEach(function (p) {
        var a = el('a'); a.href = p.href; a.tabIndex = -1;
        var img = el('img'); img.src = p.image; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
        a.appendChild(img); thumbs.appendChild(a);
      });

      var ul = $('latest-list');
      recent.slice(0, 6).forEach(function (p) {
        var li = el('li'), a = el('a'); a.href = p.href;
        a.appendChild(el('span', 't', p.title));
        var m = el('span', 'm'); m.appendChild(el('b', '', p.platform)); m.appendChild(document.createTextNode(' · ' + fmtDate(first(p))));
        a.appendChild(m); li.appendChild(a); ul.appendChild(li);
      });
    })
    .catch(function () {}); // 패치 데이터가 없으면 누적 다운로드는 '—'로 둡니다(일부 합계만 보여 주지 않음).

  // GitHub 공개 저장소
  var grid = $('repo-grid');
  grid.textContent = '';
  for (var i = 0; i < 3; i++) grid.appendChild(el('div', 'repo-skeleton'));

  fetch('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=pushed', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (repos) {
      countUp($('stat-repos'), repos.filter(function (r) { return !r.fork && !r.archived; }).length);
      repos = repos.filter(function (r) { return !r.fork && !r.archived && HIDDEN.indexOf(r.name) < 0; });
      // ievy3.github.io 릴리스는 위 패치 합계에 이미 들어 있으므로 나머지 저장소만 더합니다.
      fetchReleaseDownloads(repos.map(function (r) { return r.name; }))
        .then(function (n) { downloads.repos = n; showDownloads(); })
        .catch(function () { downloads.repos = 0; showDownloads(); });
      var rank = function (r) { var i = PINNED.indexOf(r.name); return i < 0 ? PINNED.length : i; };
      repos = repos.map(function (r, i) { return { r: r, i: i }; })
        .sort(function (a, b) { return rank(a.r) - rank(b.r) || a.i - b.i; })
        .map(function (x) { return x.r; });
      grid.textContent = '';
      if (!repos.length) { grid.appendChild(i18nEl('p', 'repo-note', 'empty')); return; }
      repos.forEach(function (r) {
        var a = el('a', 'repo-card'); a.href = repoLink(r); a.target = '_blank'; a.rel = 'noopener';
        var top = el('div', 'repo-top');
        top.appendChild(el('h3', '', r.name));
        var arrow = el('span', 'repo-arrow', '↗'); arrow.setAttribute('aria-hidden', 'true'); top.appendChild(arrow);
        a.appendChild(top);
        if (r.description) a.appendChild(el('p', '', r.description));
        if (r.topics && r.topics.length) {
          var tp = el('div', 'repo-topics');
          r.topics.slice(0, 4).forEach(function (t) { tp.appendChild(el('span', '', t)); });
          a.appendChild(tp);
        }
        var meta = el('div', 'repo-meta');
        if (r.language) {
          var lang = el('span', 'lang'); var dot = el('i'); dot.style.setProperty('--c', LANG_COLORS[r.language] || '#a8a29a');
          lang.appendChild(dot); lang.appendChild(document.createTextNode(r.language)); meta.appendChild(lang);
        }
        if (r.stargazers_count) meta.appendChild(el('span', '', '★ ' + num.format(r.stargazers_count)));
        var up = el('span', '', t('updated') + ' ' + fmtDate(r.pushed_at)); up.setAttribute('data-updated', fmtDate(r.pushed_at)); meta.appendChild(up);
        a.appendChild(meta);
        grid.appendChild(a);
      });
    })
    .catch(function () {
      // 저장소 목록을 못 받으면(예: GitHub API 호출 제한) 누적 다운로드는 패치 합계만 보여 줍니다.
      // 저장해 둔 다른 저장소 합계가 있으면 그것을 씁니다.
      if (downloads.repos == null) { var c = readCache(); downloads.repos = c ? c.total : 0; showDownloads(); }
      grid.textContent = '';
      var p = el('p', 'repo-note');
      p.appendChild(i18nEl('span', '', 'failed'));
      var a = i18nEl('a', '', 'onGithub'); a.href = 'https://github.com/' + USER + '?tab=repositories'; a.target = '_blank'; a.rel = 'noopener';
      p.appendChild(a); grid.appendChild(p);
    });
})();
