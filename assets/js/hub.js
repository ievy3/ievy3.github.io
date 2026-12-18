// ievy3 첫 화면: 패치 아카이브 요약(사이트 데이터)과 GitHub 공개 저장소 목록(GitHub API)을 그립니다.
(function () {
  var USER = 'ievy3';
  // 이 저장소(허브)와 패치 아카이브 저장소는 위쪽 대표 카드로 따로 보여 주므로 목록에서 뺍니다.
  var HIDDEN = ['ievy3.github.io', 'korean_patches'];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function fmtDate(iso) {
    if (!iso) return '';
    // 사이트 다른 곳과 같이 한국 시간 기준으로 날짜를 표시합니다.
    var parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));
    return parts.replace(/-/g, '.');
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

  // 패치 아카이브 요약
  fetch('/korean_patches/assets/data/projects.generated.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var list = (data.projects || []).filter(function (p) { return p.status !== 'planned' && p.href; });
      var pub = list.filter(function (p) { return p.status === 'public'; });
      var platforms = {};
      list.forEach(function (p) { platforms[p.platform] = (platforms[p.platform] || 0) + 1; });
      var names = Object.keys(platforms).sort(function (a, b) { return platforms[b] - platforms[a]; });
      document.getElementById('patch-stats').textContent =
        '프로젝트 ' + list.length + '개 · 공개 ' + pub.length + '개 · ' + names.join(' · ');

      var first = function (p) {
        var h = (p.releaseHistory || []).map(function (x) { return x.publishedAt; }).filter(Boolean).sort();
        return h[0] || '';
      };
      var recent = pub.slice().sort(function (a, b) { return first(b).localeCompare(first(a)); }).slice(0, 4);
      var thumbs = document.getElementById('feature-thumbs');
      recent.forEach(function (p) {
        if (!p.image) return;
        var img = el('img'); img.src = p.image; img.alt = ''; img.loading = 'lazy';
        thumbs.appendChild(img);
      });
      var ul = document.getElementById('latest-list');
      recent.forEach(function (p) {
        var li = el('li'); var a = el('a'); a.href = p.href;
        a.appendChild(el('span', '', p.title));
        a.appendChild(el('span', 'meta', p.platform + ' · ' + (p.version || '')));
        a.appendChild(el('span', 'meta meta-date', fmtDate(first(p))));
        li.appendChild(a); ul.appendChild(li);
      });
    })
    .catch(function () {});

  // GitHub 공개 저장소
  var grid = document.getElementById('repo-grid');
  fetch('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=pushed', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (repos) {
      repos = repos.filter(function (r) { return !r.fork && !r.archived && HIDDEN.indexOf(r.name) < 0; });
      grid.textContent = '';
      if (!repos.length) {
        grid.appendChild(el('p', 'repo-note', '공개 저장소가 아직 없습니다.'));
        return;
      }
      repos.forEach(function (r) {
        var a = el('a', 'repo-card'); a.href = repoLink(r); a.target = '_blank'; a.rel = 'noopener';
        a.appendChild(el('h3', '', r.name));
        if (r.description) a.appendChild(el('p', '', r.description));
        var meta = el('div', 'repo-meta');
        if (r.language) meta.appendChild(el('span', 'repo-tag', r.language));
        if (r.stargazers_count) meta.appendChild(el('span', '', '★ ' + r.stargazers_count));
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
