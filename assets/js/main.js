(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var base = document.body.dataset.baseurl || '';
  var tb = $('#theme-toggle');
  if (tb) tb.onclick = function () {
    var t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
  };
  var nt = $('#nav-toggle');
  if (nt) nt.onclick = function () {
    var open = document.body.classList.toggle('nav-open');
    nt.setAttribute('aria-expanded', open);
  };
  var hd = $('#site-header'), bar = $('#read-progress-bar'), prose = $('#prose');
  function onScroll() {
    if (hd) hd.classList.toggle('is-scrolled', scrollY > 8);
    if (bar && prose) {
      var r = prose.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      bar.style.width = (p * 100) + '%';
    }
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { threshold: .1 }) : null;
  $$('.reveal').forEach(function (el) { if (io) io.observe(el); else el.classList.add('is-visible'); });
  $$('[data-count]').forEach(function (el) {
    var n = parseInt(el.dataset.count, 10); if (!n) return;
    var s = null;
    requestAnimationFrame(function step(t) {
      s = s || t; var k = Math.min(1, (t - s) / 1200);
      el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    });
  });
  var td = $('#terminal-data'), tl = $('#terminal-lines');
  if (td && tl) {
    var lines = JSON.parse(td.textContent || '[]'), i = 0;
    (function next() {
      if (i >= lines.length) { tl.insertAdjacentHTML('beforeend', '<p><span class="t-prompt">$</span><span class="t-caret"></span></p>'); return; }
      var L = lines[i++], p = document.createElement('p');
      p.innerHTML = '<span class="t-prompt">$</span><span></span>'; tl.appendChild(p);
      var sp = p.lastChild, c = 0;
      (function type() {
        sp.textContent = L.cmd.slice(0, ++c);
        if (c < L.cmd.length) return setTimeout(type, 55);
        setTimeout(function () {
          var o = document.createElement('p'); o.className = 't-out'; o.textContent = L.out;
          tl.appendChild(o); setTimeout(next, 500);
        }, 250);
      })();
    })();
  }
  var hm = $('#heatmap'), ad = $('#activity-data');
  if (hm && ad) {
    var cnt = {}, total = 0, today = new Date(); today.setHours(0, 0, 0, 0);
    JSON.parse(ad.textContent || '[]').forEach(function (d) { cnt[d] = (cnt[d] || 0) + 1; });
    var start = new Date(today); start.setDate(start.getDate() - 364 - start.getDay());
    var html = '';
    for (var d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
      var key = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      var v = cnt[key] || 0; total += v;
      html += '<i class="hm-cell l' + Math.min(4, v) + '" title="' + key + ' · ' + v + '건"></i>';
    }
    hm.innerHTML = html; var ht = $('#heatmap-total'); if (ht) ht.textContent = total;
  }
  $$('[data-filter-group]').forEach(function (g) {
    var cur = 'all', q = '', inp = $('[data-filter-search]', g), empty = $('[data-filter-empty]', g);
    function apply() {
      var shown = 0;
      $$('[data-filter-item]', g).forEach(function (it) {
        var ok = (cur === 'all' || (' ' + it.dataset.tags + ' ').indexOf(' ' + cur + ' ') > -1) &&
                 (!q || (it.dataset.text || '').indexOf(q) > -1);
        it.hidden = !ok; if (ok) { shown++; it.classList.add('is-visible'); }
      });
      if (empty) empty.hidden = shown > 0;
    }
    $$('.chip', g).forEach(function (b) {
      b.onclick = function () {
        $$('.chip', g).forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active'); cur = b.dataset.filter; apply();
      };
    });
    if (inp) inp.oninput = function () { q = inp.value.trim().toLowerCase(); apply(); };
  });
  if (prose) {
    var hs = $$('h2[id], h3[id]', prose), toc = $('#toc'), list = $('#toc-list');
    if (toc && list && hs.length > 1) {
      hs.forEach(function (h) {
        list.insertAdjacentHTML('beforeend', '<li class="toc-' + h.tagName.toLowerCase() + '"><a href="#' + h.id + '">' + h.textContent + '</a></li>');
      });
      toc.hidden = false;
    }
    $$('div.highlighter-rouge', prose).forEach(function (b) {
      var lang = ((b.className.match(/language-(\w+)/) || [])[1]) || 'code';
      var head = document.createElement('div'); head.className = 'code-head';
      head.innerHTML = '<span>' + lang + '</span><button class="copy-btn" type="button">copy</button>';
      b.insertBefore(head, b.firstChild);
      head.lastChild.onclick = function () {
        navigator.clipboard.writeText($('pre', b).innerText).then(function () {
          head.lastChild.textContent = 'copied!'; head.lastChild.classList.add('is-copied');
          setTimeout(function () { head.lastChild.textContent = 'copy'; head.lastChild.classList.remove('is-copied'); }, 1500);
        });
      };
    });
  }
  var modal = $('#search-modal'), si = $('#search-input'), sr = $('#search-results'), data = null, sel = 0;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    var q = si.value.trim().toLowerCase();
    if (!q) { sr.innerHTML = '<li class="sr-empty">검색어를 입력하세요</li>'; return; }
    var res = (data || []).filter(function (d) {
      return ((d.title || '') + ' ' + (d.tags || []).join(' ') + ' ' + (d.summary || '') + ' ' + (d.content || '')).toLowerCase().indexOf(q) > -1;
    }).slice(0, 12);
    sel = 0;
    sr.innerHTML = res.length ? res.map(function (d, i) {
      return '<li' + (i ? '' : ' class="is-selected"') + '><a href="' + d.url + '"><div class="sr-top"><span class="sr-type">' + String(d.type || '').toUpperCase() +
        '</span>' + (d.date || '') + '</div><div class="sr-title">' + esc(d.title) + '</div><div class="sr-snip">' + esc(d.summary || (d.content || '').slice(0, 120)) + '</div></a></li>';
    }).join('') : '<li class="sr-empty">$ 결과 없음</li>';
  }
  function openS() {
    modal.hidden = false; document.body.classList.add('is-locked'); si.value = ''; render(); si.focus();
    if (!data) fetch(base + '/search.json').then(function (r) { return r.json(); }).then(function (j) { data = j; render(); });
  }
  function closeS() { modal.hidden = true; document.body.classList.remove('is-locked'); }
  if (modal) {
    $$('[data-search-open]').forEach(function (b) { b.onclick = openS; });
    $$('[data-search-close]').forEach(function (b) { b.onclick = closeS; });
    si.oninput = render;
    addEventListener('keydown', function (e) {
      var typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) { e.preventDefault(); if (modal.hidden) openS(); else closeS(); return; }
      if (modal.hidden) return;
      var items = $$('li:not(.sr-empty)', sr);
      if (e.key === 'Escape') closeS();
      else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && items.length) {
        e.preventDefault(); items[sel].classList.remove('is-selected');
        sel = (sel + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length;
        items[sel].classList.add('is-selected'); items[sel].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && items[sel]) location.href = $('a', items[sel]).href;
    });
  }
})();
