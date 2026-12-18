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
  var num = new Intl.NumberFormat('ko-KR');

  // 사이트 다른 곳과 같이 한국 시간 기준으로 날짜를 표시합니다.
  function fmtDate(iso) {
    if (!iso) return '';
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' })
      .format(new Date(iso)).replace(/-/g, '.');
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

  // 패치 아카이브 요약
  fetch('/korean_patches/assets/data/projects.generated.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var list = (data.projects || []).filter(function (p) { return p.status !== 'planned' && p.href; });
      var pub = list.filter(function (p) { return p.status === 'public'; });
      countUp($('stat-patches'), pub.length);
      countUp($('stat-downloads'), pub.reduce(function (s, p) { return s + (Number(p.totalDownloads) || 0); }, 0));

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
    .catch(function () {});

  // GitHub 공개 저장소
  var grid = $('repo-grid');
  grid.textContent = '';
  for (var i = 0; i < 3; i++) grid.appendChild(el('div', 'repo-skeleton'));

  fetch('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=pushed', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (repos) {
      countUp($('stat-repos'), repos.filter(function (r) { return !r.fork && !r.archived; }).length);
      repos = repos.filter(function (r) { return !r.fork && !r.archived && HIDDEN.indexOf(r.name) < 0; });
      var rank = function (r) { var i = PINNED.indexOf(r.name); return i < 0 ? PINNED.length : i; };
      repos = repos.map(function (r, i) { return { r: r, i: i }; })
        .sort(function (a, b) { return rank(a.r) - rank(b.r) || a.i - b.i; })
        .map(function (x) { return x.r; });
      grid.textContent = '';
      if (!repos.length) { grid.appendChild(el('p', 'repo-note', '공개 저장소가 아직 없습니다.')); return; }
      repos.forEach(function (r) {
        var a = el('a', 'repo-card'); a.href = r.homepage || r.html_url; a.target = '_blank'; a.rel = 'noopener';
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
        meta.appendChild(el('span', '', '업데이트 ' + fmtDate(r.pushed_at)));
        a.appendChild(meta);
        grid.appendChild(a);
      });
    })
    .catch(function () {
      grid.textContent = '';
      var p = el('p', 'repo-note');
      p.appendChild(document.createTextNode('저장소 목록을 불러오지 못했습니다. '));
      var a = el('a', '', 'GitHub에서 보기 ↗'); a.href = 'https://github.com/' + USER + '?tab=repositories'; a.target = '_blank'; a.rel = 'noopener';
      p.appendChild(a); grid.appendChild(p);
    });
})();
