const $ = s => document.querySelector(s);
const fmt = n => n.toLocaleString('zh-CN');
let O = [], S = [], ST = {}, M = {}, page = 0, FIL = [];
const PS = 50;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

async function j(u) { try { return await (await fetch(u + '?t=' + Date.now())).json(); } catch (e) { return null; } }

function bars(el, obj, onclick, limit) {
  const ent = Object.entries(obj).slice(0, limit || 99), max = Math.max(1, ...ent.map(e => e[1]));
  $(el).innerHTML = ent.map(([k, v]) => `<div class="row" data-k="${esc(k)}"><div class="name">${esc(k)}</div><div class="bar" style="width:${v / max * 60}%"></div><div class="num">${fmt(v)}</div></div>`).join('');
  $(el).querySelectorAll('.row').forEach(r => r.onclick = () => onclick(r.dataset.k));
}

function show(tab) {
  document.querySelectorAll('.pane').forEach(p => p.classList.toggle('hidden', p.id !== tab));
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
}
document.querySelectorAll('.tab').forEach(t => t.onclick = e => { show(t.dataset.tab); });
const route = () => show(['overview','officials','statements','about'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview');
window.addEventListener('hashchange', route);
route();

function opts(sel, vals) { $(sel).insertAdjacentHTML('beforeend', vals.map(v => `<option>${esc(v)}</option>`).join('')); }

function filter() {
  const c = $('#f-cat').value, l = $('#f-level').value, y = $('#f-year').value, r = $('#f-region').value, q = $('#f-q').value.trim();
  FIL = O.filter(p => (!c || p.category === c) && (!l || p.level === l) && (!y || (p.date || '未知').slice(0, 4) === y) && (!r || (p.region || '未识别') === r) &&
    (!q || (p.name + p.title).includes(q)));
  page = 0; render();
}

function render() {
  $('#count').textContent = `共 ${fmt(FIL.length)} 人`;
  const rows = FIL.slice(page * PS, page * PS + PS);
  $('#otable tbody').innerHTML = rows.map(p => `<tr><td class="dt" data-l="公布日期">${esc(p.date || '未知')}</td><td class="nm" data-l="姓名">${esc(p.name)}</td><td class="ti" data-l="职务">${esc(p.title)}</td><td data-l="级别">${esc(p.level)}</td><td data-l="系统"><span class="pill">${esc(p.category)}</span></td><td data-l="地区">${esc(p.region)}</td><td class="st" data-l="状态">${esc(p.status)}<br><small>${esc(p.source_note || p.source)}</small></td><td class="src" data-l="来源">${p.urls.slice(0, 2).map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener">${p.source.startsWith('维基')?'名单来源':(i===0?'通报原文':'名单来源')}${p.urls.length > 1 ? i + 1 : ''}</a>`).join(' ')}</td></tr>`).join('');
  const pages = Math.max(1, Math.ceil(FIL.length / PS));
  $('#pageinfo').textContent = `${page + 1} / ${pages}`;
  $('#prev').disabled = page === 0; $('#next').disabled = page >= pages - 1;
}
$('#prev').onclick = () => { page--; render(); scrollTo(0, 0); };
$('#next').onclick = () => { page++; render(); scrollTo(0, 0); };

function goto(filters) {
  ['f-cat', 'f-level', 'f-year', 'f-region'].forEach(id => $('#' + id).value = '');
  Object.entries(filters).forEach(([k, v]) => $('#' + k).value = v);
  $('#f-q').value = ''; filter(); show('officials'); history.replaceState(null, '', '#officials'); scrollTo(0, 0);
}

function sfilter() {
  const t = $('#s-type').value, q = $('#s-q').value.trim();
  const l = S.filter(s => (!t || s.type === t) && (!q || (s.title + s.org + (s.target || '')).includes(q)));
  $('#scount').textContent = `共 ${fmt(l.length)} 条`;
  $('#slist').innerHTML = l.slice(0, 300).map(s => `<div class="s-item"><div class="t"><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></div><div class="m">会议:${esc(s.date || '未明')} / 报道:${esc(s.published || s.date || '')} · ${esc(s.org || '')} · <span class="pill">${esc(s.type || '')}</span>${s.target ? ' · 涉及:' + esc(s.target) : ''}</div><p>${esc(s.excerpt || '')}</p><small>${esc(s.media || '')} · ${esc(s.stage || '')}</small></div>`).join('') || '<p class="muted">暂无数据</p>';
}

(async () => {
  [O, ST, M, S] = await Promise.all([j('data/officials.json'), j('data/stats.json'), j('data/meta.json'), j('data/statements.json')]);
  O = O || []; ST = ST || {total: 0, categories: {}, years: {}, levels: {}, regions: {}}; M = M || {}; S = S || [];
  $('#health').textContent = M.ccdi_status?.blocked ? ' 中纪委官网自动采集受限(420)。新华网江苏增量:'+(M.xinhua_js_status?.ok?'最近一次成功, '+M.xinhua_js_status.time:'尚未验证')+'。' : ' 查看数据说明了解覆盖限制。';
  const bj = u => { const m = /^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)/.exec(u || ''); if (!m) return u || '-'; const d = new Date(Date.UTC(+m[1], m[2] - 1, +m[3], +m[4] + 8, +m[5])); return d.toISOString().slice(0, 16).replace('T', ' ') + ' 北京时间'; };
  $('#updated').textContent = '更新于 ' + bj(M.updated);
  const y26 = new Date().getFullYear().toString();
  $('#hero-n').textContent = fmt(ST.total || O.length);
  const lat = [...O].filter(p => p.date).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
  $('#latest').innerHTML = lat.map(p => `<li><time>${esc(p.date.slice(5).replace('-', '.'))}</time><div><b>${esc(p.name)}</b><span>${esc(p.title)}</span></div><span class="pill">${esc(p.category)}</span>${p.urls[0] ? `<a href="${esc(p.urls[0])}" target="_blank" rel="noopener" aria-label="通报原文">原文 ↗</a>` : ''}</li>`).join('');
  const cur = O.filter(p => (p.date || '').startsWith(y26)).length;
  const mil = (ST.categories['军队'] || 0);
  $('#cards').innerHTML = [[ST.total, '已收录条目(非全量)'], [cur, y26 + ' 年公布条目'], [mil, '军队'], [Object.keys(ST.categories).length, '系统分类'], [ST.statements_total || S.length, '已核实表态']]
    .map(([n, l]) => `<div class="card"><div class="n">${fmt(n)}</div><div class="l">${l}</div></div>`).join('');
  bars('#catbars', ST.categories, k => goto({'f-cat': k}));
  const ys = Object.entries(ST.years), ym = Math.max(1, ...ys.map(e => e[1]));
  $('#yearbars').innerHTML = ys.map(([y, v]) => `<div class="col"><div class="v">${v}</div><div class="b" style="height:${Math.max(2, v / ym * 150)}px"></div><div class="y">${y.slice(2) === '' ? y : (y === '未知' ? y : "'" + y.slice(2))}</div></div>`).join('');
  bars('#regionbars', ST.regions, k => goto({'f-region': k}), 20);
  opts('#f-cat', Object.keys(ST.categories)); opts('#f-level', Object.keys(ST.levels));
  opts('#f-year', Object.keys(ST.years).reverse()); opts('#f-region', Object.keys(ST.regions));
  ['f-cat', 'f-level', 'f-year', 'f-region'].forEach(id => $('#' + id).onchange = filter);
  $('#f-q').oninput = filter; filter();
  const types = [...new Set(S.map(s => s.type).filter(Boolean))]; opts('#s-type', types);
  $('#s-type').onchange = sfilter; $('#s-q').oninput = sfilter;
  const orgs = new Set(S.map(s => s.org)).size, tg = new Set(S.map(s => s.target).filter(Boolean)).size;
  $('#scards').innerHTML = [[S.length, '已核实表态记录'], [orgs, '发声单位数'], [tg, '涉及被查官员数']].map(([n, l]) => `<div class="card"><div class="n">${fmt(n)}</div><div class="l">${l}</div></div>`).join('');
  sfilter();
})();
