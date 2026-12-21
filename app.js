/* ===== Gia phả họ Phạm Văn — giao diện ===== */
{
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u) => (/^https:\/\/[^\s"'<>]+$/i.test(u || '') ? u : '');
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const I = {
  back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
  print: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  cal: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  up: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="m16 8-4-4-4 4M12 4v12"/></svg>',
  down: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="m8 10 4 4 4-4M12 14V2"/></svg>',
  gear: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  hist: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
  photo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
  share: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
};

/* ---------- Trạng thái ---------- */
const S = {
  list: SAMPLE, sample: true, loaded: false, M: null,
  settings: {}, sugg: {}, logs: [], names: {}, photos: {},
  me: { id: null, name: '', admin: false, canWrite: false, signedIn: false },
  db: null, user: null, dl: null,
  view: 'home', q: '', treeMode: 'chart', chartRoot: null, chartScale: 0, open: new Set(), xA: ls.get('gp-me', ''), xB: '',
};
const THEMES = [
  ['do', 'Đỏ son – vàng kim', '#7A1712', '#D9A84B'], ['ngoc', 'Xanh ngọc bích', '#0F5E56', '#C9A24A'],
  ['go', 'Nâu gỗ – kem', '#5B3A24', '#C08A3E'], ['lam', 'Xanh lam – bạc', '#1D3F72', '#9AA7BD'], ['dem', 'Tối – ánh vàng', '#11151D', '#D9B26A'],
];
function applyTheme() {
  const mine = ls.get('gp-theme', '');
  let t = mine || S.settings.defaultTheme || 'do';
  if (!mine && !S.settings.defaultTheme && document.documentElement.dataset.theme === 'dark') t = 'dem';
  document.body.className = 't-' + t;
  document.documentElement.classList.toggle('big', !!ls.get('gp-big', false));
}
function rebuild() { S.M = Core.build(S.list, S.settings.rootId); }

/* ---------- Tiện ích hiển thị ---------- */
const P = (id) => S.M.byId[id];
const initial = (p) => { const w = (p.name || '?').replace(/\(.*?\)/g, '').trim().split(/\s+/).pop(); return w ? w[0].toUpperCase() : '?'; };
const avatar = (p, cls = '') => { const ph = S.photos[p.id]; return `<span class="av ${p.sex === 'F' ? 'f' : ''} ${S.M.root && p.id === S.M.root.id ? 'root' : ''} ${cls}" aria-hidden="true">${ph && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(ph) ? `<img src="${ph}" alt="">` : esc(initial(p))}</span>`; };
const hidden = (p) => p.living && S.settings.hideLiving && !S.me.admin;
function years(p) {
  const b = p.birth && p.birth.y && !hidden(p) ? (p.birth.approx ? '~' : '') + p.birth.y : '';
  const d = p.death && p.death.y ? p.death.y : (p.living ? '' : '?');
  if (!b && !(p.death && p.death.y)) return p.living ? '' : 'Đã mất';
  return b + (p.living ? (b ? ' – nay' : '') : '–' + d);
}
function title(p) { // "cụ ông Lộc" kiểu xưng hô trang trọng
  const g = S.M.gen[p.id] || 0;
  if (/chưa rõ tên/.test(p.name)) return p.name;
  return (!p.living && g && g <= 3 ? (p.sex === 'F' ? 'cụ bà ' : 'cụ ') : '') + p.name;
}
function role(p) {
  const M = S.M, g = M.gen[p.id];
  const parts = [];
  if (g) parts.push('Đời ' + Core.roman(g));
  if (M.root && p.id === M.root.id) parts.push('Thủy tổ');
  else if (!M.blood.has(p.id) && g) parts.push(M.root && (p.spouses || []).includes(M.root.id) ? (p.sex === 'F' ? 'Vợ thủy tổ' : 'Chồng thủy tổ') : p.sex === 'F' ? 'Con dâu' : 'Con rể');
  else if (M.branch[p.id]) { const sons = M.rootSons.filter((x) => x.sex !== 'F'); const i = sons.findIndex((x) => x.id === M.branch[p.id]); if (i >= 0 && g === 2) parts.push(i === 0 ? 'Chi trưởng' : 'Chi thứ ' + (i + 1)); else if (i >= 0) parts.push('Chi ' + (i + 1)); else if (g > 2 && M.byId[M.branch[p.id]]) parts.push('Nhánh bà ' + M.byId[M.branch[p.id]].name.split(' ').pop()); }
  return parts.join(' · ');
}
function prow(p, extra = '') {
  return `<button class="prow" data-act="person" data-id="${esc(p.id)}">${avatar(p)}<span style="flex:1"><span class="pname">${esc(p.name)}</span><br><span class="pmeta">${esc([role(p), years(p)].filter(Boolean).join(' · '))}</span></span>${extra}<span class="muted">${I.chev}</span></button>`;
}
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), ms); }
function dialog(titleTxt, bodyHtml, buttons) {
  return new Promise((res) => {
    const d = $('#dlg');
    d.innerHTML = `<h3>${esc(titleTxt)}</h3><div>${bodyHtml}</div><div class="acts">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}">${esc(b.label)}</button>`).join('')}</div>`;
    d.classList.add('on'); $('#dlgScrim').classList.add('on');
    const done = (v) => { d.classList.remove('on'); $('#dlgScrim').classList.remove('on'); d.onclick = null; res(v); };
    d.onclick = (e) => { const b = e.target.closest('button[data-i]'); if (b) done(buttons[+b.dataset.i].value); };
    $('#dlgScrim').onclick = () => done(null);
    setTimeout(() => { const f = d.querySelector('button:last-child'); f && f.focus(); }, 30);
  });
}
const alertBox = (t, h) => dialog(t, h, [{ label: 'Đã hiểu', value: true }]);
const confirmBox = (t, h, ok = 'Đồng ý', cls = '') => dialog(t, h, [{ label: 'Hủy', cls: 'ghost', value: false }, { label: ok, cls, value: true }]);

/* ---------- Sheet ---------- */
function openSheet(html) { const s = $('#sheet'); s.innerHTML = '<div class="grab"></div>' + html; s.classList.add('on'); $('#scrim').classList.add('on'); s.scrollTop = 0; setTimeout(() => { const f = s.querySelector('h2,button'); f && f.focus({ preventScroll: true }); }, 60); }
function closeSheet() { $('#sheet').classList.remove('on'); $('#scrim').classList.remove('on'); }
$('#scrim').onclick = closeSheet;
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if ($('#dlg').classList.contains('on')) $('#dlgScrim').click(); else closeSheet(); } });

/* ---------- Thống kê, giỗ ---------- */
function confirmsBy() { // pid -> Set(uid)
  const m = {};
  for (const [u, d] of Object.entries(S.sugg)) for (const it of (d.items || [])) if (it.type === 'confirm' && it.status !== 'no') (m[it.pid] = m[it.pid] || new Set()).add(u);
  return m;
}
function pending() { const r = []; for (const [u, d] of Object.entries(S.sugg)) (d.items || []).forEach((it) => { if (it.status === 'pending') r.push(Object.assign({ uid: u }, it)); }); return r.sort((a, b) => b.at - a.at); }
function gioList() {
  const now = new Date();
  return S.list.filter((p) => !p.living).map((p) => ({ p, g: Core.nextGio(p, now) })).filter((x) => x.g).sort((a, b) => a.g.days - b.g.days);
}
const boxM = (m) => (m === 1 ? 'tháng Giêng' : m === 12 ? 'tháng Chạp' : 'tháng ' + m);
function dayText(n) { return n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : 'Còn ' + n + ' ngày'; }

/* ---------- Khung trên cùng ---------- */
function bar(t, back) { return `<header class="bar">${back ? `<button class="ib" data-act="go" data-v="${back}" aria-label="Quay lại">${I.back}</button>` : ''}<h1>${esc(t)}</h1></header>`; }
function familyTitle() { return S.settings.title || 'Gia Phả Họ Phạm Văn'; }

/* ---------- Trang chủ ---------- */
function vHome() {
  const M = S.M, total = S.list.length, gl = gioList(), next = gl[0];
  const pend = S.me.admin ? pending().length : 0;
  let h = `<header class="hero"><div class="row"><div class="row" style="justify-content:flex-start"><span class="seal" aria-hidden="true">范</span><span class="hello">${S.me.name ? 'Xin chào, ' + esc(S.me.name) : 'Uống nước nhớ nguồn'}</span></div></div>
    <h1>${esc(familyTitle())}</h1>
    <div class="chips"><span class="chip"><b>${M.maxGen}</b> đời</span><span class="chip"><b>${total}</b> thành viên</span><span class="chip"><b>${M.rootSons.filter((x) => x.sex !== 'F').length || M.rootSons.length}</b> chi</span></div></header>
    <div class="wrap lift">
    <label class="search">${I.search}<input id="q" type="search" placeholder="Tìm người thân theo tên…" aria-label="Tìm thành viên" value="${esc(S.q)}" autocomplete="off"></label>`;
  if (S.q.trim()) {
    const f = Core.fold(S.q.trim());
    const res = S.list.filter((p) => Core.fold(p.name + ' ' + (p.tenHuy || '') + ' ' + (p.tenTu || '')).includes(f)).slice(0, 60);
    h += `<section class="card"><div class="sec-h"><h2>Kết quả</h2><span class="muted small">${res.length} người</span></div><div class="ppl">${res.map((p) => prow(p)).join('') || '<p class="muted">Không tìm thấy ai.</p>'}</div></section></div>`;
    return h;
  }
  h += noticeHtml();
  if (next) {
    const l = next.g.lunar;
    h += `<button class="card gio" data-act="go" data-v="gio" style="border:0;text-align:left;width:100%;color:inherit"><span class="dbox"><b>${l.d}</b><span>${boxM(l.m)}</span></span>
      <span style="flex:1"><span class="muted small">Giỗ sắp tới · âm lịch</span><br><span class="serif" style="font-weight:700;font-size:1.08rem">${esc(title(next.p))}</span><br><span class="pill hot">${dayText(next.g.days)} · ${next.g.solar.d}/${next.g.solar.m}/${next.g.solar.y}</span></span><span class="muted">${I.chev}</span></button>`;
  }
  if (M.root) {
    const r = M.root, kids = M.treeKids(r);
    h += `<section class="card"><div class="sec-h"><h2>Phả đồ</h2><button class="link" data-act="go" data-v="tree">Xem toàn bộ</button></div>
      <div class="mini"><button class="rootp" data-act="person" data-id="${esc(r.id)}">${avatar(r)}<span style="text-align:left"><span class="pname">${esc(r.name)}</span><br><span class="pmeta">Đời I · Thủy tổ</span></span></button>
      ${kids.length ? `<span class="vline"></span><div class="kids">${kids.slice(0, 6).map((k) => `<button class="kid" data-act="person" data-id="${esc(k.id)}">${avatar(k)}<span class="pname">${esc(k.name)}</span><span class="pmeta">${esc(years(k))}</span></button>`).join('')}</div>` : ''}</div></section>`;
  }
  if (pend) h += `<div class="banner"><span style="flex:1"><b>${pend} đề xuất chờ duyệt</b><br><span class="small muted">Họ hàng vừa gửi cập nhật</span></span><button class="btn" data-act="go" data-v="duyet">Duyệt</button></div>`;
  h += `<div class="qa"><button data-act="go" data-v="xungho"><span class="ic">${I.users}</span>Tra xưng hô</button>
    <button data-act="${S.me.admin ? 'add-new' : 'suggest-new'}"><span class="ic">${I.plus}</span>${S.me.admin ? 'Thêm người' : 'Đề xuất thêm'}</button>
    <button data-act="pdf"><span class="ic">${I.print}</span>In gia phả</button></div>`;
  const albums = (S.settings.albums || []).filter((a) => safeUrl(a.url));
  if (albums.length) h += `<section class="card"><div class="sec-h"><h2>Album ảnh</h2><button class="link" data-act="go" data-v="album">Tất cả</button></div><div class="menu">${albums.slice(0, 3).map(albumRow).join('')}</div></section>`;
  return h + '</div>';
}
function noticeHtml() {
  if (!S.loaded) return '<p class="notice">Đang tải dữ liệu dòng họ…</p>';
  if (!S.db) return `<p class="notice"><b>Bạn đang xem dữ liệu mẫu.</b> Trang web chưa được kết nối với kho dữ liệu Firebase.</p>`;
  if (S.sample) return S.me.admin
    ? `<div class="notice"><b>Đây là dữ liệu mẫu</b> để bạn xem thử. Nhập file GEDCOM xuất từ MyFamilyTree để đưa gia phả thật vào.<div class="acts2" style="margin-top:10px"><button class="btn" data-act="import">${I.up} Nhập file (.ged hoặc .zip)</button><button class="btn ghost" data-act="start-blank">Tự nhập từ đầu</button></div></div>`
    : `<div class="notice"><b>Đây là dữ liệu mẫu.</b> Gia phả thật của dòng họ đang được chuẩn bị.${S.me.signedIn ? '' : ' Nếu bạn là người quản lý, hãy đăng nhập.<div class="acts2" style="margin-top:10px"><button class="btn" data-act="login">Đăng nhập Google</button></div>'}</div>`;
  return '';
}

/* ---------- Phả đồ ---------- */
function vTree() {
  const M = S.M;
  let h = bar('Phả đồ') + `<div class="wrap pad"><div class="seg" role="group" aria-label="Cách xem"><button data-act="tmode" data-v="chart" aria-pressed="${S.treeMode === 'chart'}">Sơ đồ</button><button data-act="tmode" data-v="tree" aria-pressed="${S.treeMode === 'tree'}">Danh sách cây</button><button data-act="tmode" data-v="gen" aria-pressed="${S.treeMode === 'gen'}">Theo đời</button></div>`;
  if (!M.root) return h + '<p class="muted">Chưa có dữ liệu.</p></div>';
  if (S.treeMode === 'chart') return h + '</div>' + chartHtml();
  if (S.treeMode === 'tree') {
    if (!S.open.size) { const walk = (p, d) => { if (d < 3) { S.open.add(p.id); M.treeKids(p).forEach((k) => walk(k, d + 1)); } }; walk(M.root, 1); }
    const rows = []; const seen = new Set();
    const walk = (p, depth) => {
      if (seen.has(p.id)) return; seen.add(p.id);
      const kids = M.treeKids(p), isOpen = S.open.has(p.id);
      const sp = (p.spouses || []).map(P).filter(Boolean).map((s) => s.name).join(', ');
      rows.push(`<div class="tn" style="padding-left:${Math.min(depth, 8) * 14}px">${kids.length ? `<button class="tog" data-act="tog" data-id="${esc(p.id)}" aria-expanded="${isOpen}" aria-label="${isOpen ? 'Thu gọn' : 'Mở'} con của ${esc(p.name)}">${I.chev}</button>` : '<span class="tog"></span>'}
        <button class="who" data-act="person" data-id="${esc(p.id)}">${avatar(p, 'sm')}<span><span class="pname">${esc(p.name)}</span> <span class="gtag">${Core.roman(M.gen[p.id])}</span><br><span class="pmeta">${esc([years(p), sp ? (p.sex === 'F' ? 'chồng: ' : 'vợ: ') + sp : '', kids.length && !isOpen ? kids.length + ' con' : ''].filter(Boolean).join(' · '))}</span></span></button></div>`);
      if (isOpen) kids.forEach((k) => walk(k, depth + 1));
    };
    walk(M.root, 0);
    h += `<div class="acts2"><button class="btn ghost" data-act="open-all">Mở tất cả</button><button class="btn ghost" data-act="close-all">Thu gọn</button></div><section class="card" style="padding:6px 10px"><div class="tree">${rows.join('')}</div></section>`;
  } else {
    const by = {}; S.list.forEach((p) => { const g = M.gen[p.id]; if (g) (by[g] = by[g] || []).push(p); });
    for (let g = 1; g <= M.maxGen; g++) {
      const arr = (by[g] || []).sort((a, b) => (M.blood.has(b.id) - M.blood.has(a.id)) || ((a.birth && a.birth.y) || 9999) - ((b.birth && b.birth.y) || 9999));
      h += `<div><div class="genh">Đời thứ ${Core.roman(g)} <span class="muted small">· ${arr.length} người</span></div><section class="card" style="padding:4px 12px"><div class="ppl">${arr.map((p) => prow(p)).join('')}</div></section></div>`;
    }
    const none = S.list.filter((p) => !M.gen[p.id]);
    if (none.length) h += `<div><div class="genh">Chưa xếp vào cây <span class="muted small">· ${none.length}</span></div><section class="card" style="padding:4px 12px"><div class="ppl">${none.map((p) => prow(p)).join('')}</div></section></div>`;
  }
  return h + '</div>';
}

/* ---------- Sơ đồ cây ---------- */
const CW = 112, CH = 156, GX = 14, GY = 56, SPG = 8, LBL = 92;
const SIL = (f) => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="38" r="20" fill="${f ? '#F5C9B3' : '#BFD0F5'}"/><path d="M14 100c2-24 18-36 36-36s34 12 36 36z" fill="${f ? '#F5C9B3' : '#BFD0F5'}"/></svg>`;
function chartLayout(root) {
  const M = S.M, w = {}, nodes = [], lines = [];
  const sps = (p) => (p.spouses || []).map(P).filter((x) => x && !M.blood.has(x.id));
  const bw = (p) => CW * (1 + sps(p).length) + SPG * sps(p).length;
  const seen = new Set();
  const measure = (p) => { seen.add(p.id); const ks = M.treeKids(p).filter((k) => !seen.has(k.id)); ks.forEach((k) => seen.add(k.id)); const kw = ks.reduce((a, k) => a + measure(k), 0) + GX * Math.max(0, ks.length - 1); return (w[p.id] = Math.max(bw(p), kw)); };
  measure(root);
  let maxD = 0;
  const placed = new Set();
  const place = (p, x, d) => {
    maxD = Math.max(maxD, d); placed.add(p.id);
    const total = w[p.id], b = bw(p), bx = x + (total - b) / 2, y = d * (CH + GY);
    nodes.push({ p, x: bx, y, d, main: true });
    sps(p).forEach((sp, i) => { nodes.push({ p: sp, x: bx + (i + 1) * (CW + SPG), y, d, main: false }); lines.push([bx + (i + 1) * (CW + SPG) - SPG, y + CH * 0.45, bx + (i + 1) * (CW + SPG), y + CH * 0.45, sp.sex === 'F' ? 'f' : 'm']); });
    const ks = M.treeKids(p).filter((k) => w[k.id] != null && !placed.has(k.id));
    if (!ks.length) return bx + CW / 2;
    const kw = ks.reduce((a, k) => a + w[k.id], 0) + GX * (ks.length - 1);
    let cx = x + (total - kw) / 2;
    const pc = sps(p).length ? bx + CW + SPG / 2 : bx + CW / 2, ym = y + CH + GY / 2;
    const ctr = ks.map((k) => { const c = place(k, cx, d + 1); cx += w[k.id] + GX; return [c, k.sex === 'F' ? 'f' : 'm']; });
    lines.push([pc, y + CH, pc, ym, 'm']);
    lines.push([Math.min(pc, ...ctr.map((c) => c[0])), ym, Math.max(pc, ...ctr.map((c) => c[0])), ym, 'm']);
    ctr.forEach(([c, sx]) => lines.push([c, ym, c, ym + GY / 2, sx]));
    return bx + CW / 2;
  };
  const fx = place(root, 0, 0);
  // Tổ tiên phía trên người đang xem (tối đa 2 đời)
  const up = [];
  const couple = (p) => [P(p.fatherId), P(p.motherId)].filter(Boolean);
  const par = couple(root);
  if (par.length) {
    const y1 = -(CH + GY), cw = par.length * CW + (par.length - 1) * SPG, x1 = fx - cw / 2;
    par.forEach((q, i) => up.push({ p: q, x: x1 + i * (CW + SPG), y: y1, d: -1, main: true }));
    if (par.length === 2) lines.push([x1 + CW, y1 + CH * 0.45, x1 + CW + SPG, y1 + CH * 0.45, 'm']);
    const pm = par.length === 2 ? x1 + CW + SPG / 2 : x1 + CW / 2;
    lines.push([pm, y1 + CH, pm, 0, 'm']);
    const gps = par.map((q) => couple(q));
    if (gps.some((g) => g.length)) {
      const y2 = y1 - (CH + GY);
      let right = -Infinity;
      par.forEach((q, i) => {
        const g = gps[i]; if (!g.length) return;
        const qx = x1 + i * (CW + SPG) + CW / 2, gw = g.length * CW + (g.length - 1) * SPG;
        let gx = Math.max(qx - gw / 2, right + GX * 2); right = gx + gw;
        g.forEach((z, j) => up.push({ p: z, x: gx + j * (CW + SPG), y: y2, d: -2, main: true }));
        if (g.length === 2) lines.push([gx + CW, y2 + CH * 0.45, gx + CW + SPG, y2 + CH * 0.45, 'm']);
        const gm = g.length === 2 ? gx + CW + SPG / 2 : gx + CW / 2, ym = y2 + CH + GY / 2;
        lines.push([gm, y2 + CH, gm, ym, 'm'], [Math.min(gm, qx), ym, Math.max(gm, qx), ym, 'm'], [qx, ym, qx, y1, q.sex === 'F' ? 'f' : 'm']);
      });
    }
  }
  const all = up.concat(nodes);
  const minX = Math.min(0, ...all.map((n) => n.x)), minY = Math.min(0, ...all.map((n) => n.y));
  all.forEach((n) => { n.x -= minX; n.y -= minY; });
  lines.forEach((l) => { l[0] -= minX; l[2] -= minX; l[1] -= minY; l[3] -= minY; });
  const width = Math.max(...all.map((n) => n.x + CW)), height = Math.max(...all.map((n) => n.y + CH));
  return { nodes: all, lines, width, height, minD: Math.min(0, ...all.map((n) => n.d)), maxD, rowY: (d) => d * (CH + GY) - minY };
}
function cardHtml(n, focus) {
  const p = n.p, ph = S.photos[p.id], ok = ph && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(ph);
  const by = p.birth && p.birth.y && !hidden(p) ? (p.birth.approx ? '~' : '') + p.birth.y : '';
  const dy = p.death && p.death.y ? p.death.y : '';
  return `<button class="cn ${p.sex === 'F' ? 'f' : 'm'} ${n.main ? '' : 'sp'} ${focus ? 'focus' : ''}" style="left:${n.x + LBL}px;top:${n.y + 16}px" data-act="person" data-id="${esc(p.id)}">
    <span class="ph">${ok ? `<img src="${ph}" alt="">` : SIL(p.sex === 'F')}</span>
    <span class="cnt"><b>${esc(p.name)}</b>${by ? `<small>✩ ${esc(by)}</small>` : ''}${dy ? `<small>✝ ${esc(dy)}</small>` : !p.living && !by ? '<small>Đã mất</small>' : ''}</span>${focus ? '<i class="star" aria-hidden="true">★</i>' : ''}</button>`;
}
function chartHtml() {
  const M = S.M, root = (S.chartRoot && P(S.chartRoot)) || M.root;
  const L = chartLayout(root), g0 = M.gen[root.id] || 1;
  const W = L.width + LBL + 24, Hh = L.height + 32;
  const BAND = ['#F3B6D3', '#D9C2F5', '#BFD3F7', '#BFE6DA', '#F7DDB0', '#F5C4C4'];
  let rows = '';
  for (let d = L.minD; d <= L.maxD; d++) {
    const ys = L.nodes.filter((n) => n.d === d).map((n) => n.p.birth && n.p.birth.y).filter(Boolean);
    const rng = ys.length ? (Math.min(...ys) === Math.max(...ys) ? '' + Math.min(...ys) : Math.min(...ys) + ' – ' + Math.max(...ys)) : '';
    const top = L.rowY(d) + 16, col = BAND[((g0 + d - 1) % BAND.length + BAND.length) % BAND.length];
    rows += `<div class="band" style="top:${top - GY / 2 + 6}px;height:${CH + GY - 12}px;background:radial-gradient(ellipse at 50% 50%,${col}88 0%,${col}22 55%,transparent 75%)"></div><div class="cl" style="top:${top + CH / 2 - 22}px">${rng ? `<span>${esc(rng)}</span>` : ''}<b>Đời ${Core.roman(g0 + d)}</b></div>`;
  }
  const svg = `<svg class="cs" width="${W}" height="${Hh}" aria-hidden="true">${L.lines.map(([a, b, c, d, k]) => `<line class="${k}" x1="${a + LBL}" y1="${b + 16}" x2="${c + LBL}" y2="${d + 16}"/>`).join('')}</svg>`;
  return `<div class="chart-tools"><button class="ib2" data-act="zoom" data-v="-1" aria-label="Thu nhỏ">−</button><button class="ib2" data-act="zoom" data-v="1" aria-label="Phóng to">+</button><button class="btn ghost" data-act="zoom" data-v="0">Vừa màn hình</button><button class="btn ghost" data-act="chart-png">${I.down} Tải ảnh</button></div>
    ${S.chartRoot && root !== M.root ? `<div class="wrap"><div class="notice">Đang xem <b>${esc(root.name)}</b>: tổ tiên phía trên, con cháu phía dưới. <button class="link" data-act="chart-all">Xem cả dòng họ</button></div></div>` : ''}
    <div class="chart-wrap" id="chartWrap"><div class="chart-size" id="chartSize" style="width:${W}px;height:${Hh}px"><div class="chart" id="chart" style="width:${W}px;height:${Hh}px" data-w="${W}" data-h="${Hh}" data-focus="${esc(root.id)}">${rows}${svg}${L.nodes.map((n) => cardHtml(n, n.p.id === root.id && S.chartRoot)).join('')}</div></div></div>
    <p class="small muted" style="padding:0 16px">Dùng hai ngón tay để phóng to, thu nhỏ; kéo để di chuyển. Bấm vào một người để xem chi tiết, rồi chọn “Sơ đồ quanh người này”.</p>`;
}
function applyZoom(sc, keep) {
  const c = $('#chart'), sz = $('#chartSize'), wr = $('#chartWrap'); if (!c) return;
  const W = +c.dataset.w, H = +c.dataset.h, old = S.chartScale || 1;
  const cx = (wr.scrollLeft + wr.clientWidth / 2) / old, cy = (wr.scrollTop + wr.clientHeight / 2) / old;
  if (!sc) sc = Math.max(0.15, Math.min(1, (wr.clientWidth - 8) / W));
  sc = Math.max(0.15, Math.min(1.6, sc)); S.chartScale = sc;
  c.style.transform = `scale(${sc})`; sz.style.width = W * sc + 'px'; sz.style.height = H * sc + 'px';
  if (keep) { wr.scrollLeft = cx * sc - wr.clientWidth / 2; wr.scrollTop = cy * sc - wr.clientHeight / 2; }
}
function setupChart() {
  const wr = $('#chartWrap'); if (!wr) return;
  const first = !S.chartScale; applyZoom(S.chartScale || 0.6);
  if (first || !wr.dataset.ready) { const r = $('#chart .cn.focus') || $('#chart .cn'); if (r) { wr.scrollLeft = Math.max(0, (parseFloat(r.style.left) + CW / 2) * S.chartScale - wr.clientWidth / 2); wr.scrollTop = Math.max(0, (parseFloat(r.style.top) - CH * 0.6) * S.chartScale); } }
  wr.dataset.ready = '1';
  let d0 = 0, s0 = 1, mid = null;
  wr.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { const [a, b] = e.touches; d0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); s0 = S.chartScale; const r = wr.getBoundingClientRect(); mid = { x: (a.clientX + b.clientX) / 2 - r.left, y: (a.clientY + b.clientY) / 2 - r.top, sl: wr.scrollLeft, st: wr.scrollTop }; } }, { passive: true });
  wr.addEventListener('touchmove', (e) => { if (e.touches.length === 2 && d0) { e.preventDefault(); const [a, b] = e.touches; const k = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / d0; applyZoom(s0 * k); const f = S.chartScale / s0; wr.scrollLeft = (mid.sl + mid.x) * f - mid.x; wr.scrollTop = (mid.st + mid.y) * f - mid.y; } }, { passive: false });
  wr.addEventListener('touchend', () => { d0 = 0; });
  wr.addEventListener('wheel', (e) => { if (e.ctrlKey) { e.preventDefault(); applyZoom(S.chartScale * (e.deltaY < 0 ? 1.1 : 0.9), true); } }, { passive: false });
}
async function chartPng() {
  const c = $('#chart'); if (!c) return;
  toast('Đang tạo ảnh sơ đồ…', 60000);
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
    const W = +c.dataset.w, H = +c.dataset.h, old = c.style.transform;
    c.style.transform = 'none';
    const sc = Math.min(2, Math.sqrt(14e6 / (W * H)));
    const cv = await html2canvas(c, { backgroundColor: getComputedStyle(document.body).backgroundColor, scale: sc, width: W, height: H, windowWidth: W, windowHeight: H });
    c.style.transform = old;
    const blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
    $('#toast').classList.remove('on');
    await saveFile('so-do-gia-pha-ho-pham-van.png', blob);
  } catch (e) { console.error(e); toast('Chưa tạo được ảnh, vui lòng thử lại'); }
}

/* ---------- Lịch giỗ ---------- */
function vGio() {
  const now = new Date(), tl = Core.solar2lunar(now.getDate(), now.getMonth() + 1, now.getFullYear());
  const gl = gioList();
  const unknown = S.list.filter((p) => !p.living && !Core.lunarOfDeath(p));
  let h = bar('Lịch giỗ') + `<div class="wrap pad"><section class="card" style="background:var(--head);color:var(--hink)"><div class="small" style="opacity:.85">Hôm nay</div><div class="serif" style="font-size:1.25rem;font-weight:700">Ngày ${tl.d} tháng ${esc(Core.thangTen(tl.m))}${tl.leap ? ' (nhuận)' : ''}</div><div class="small" style="opacity:.85">Năm ${esc(Core.canChi(tl.y))} · dương lịch ${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}</div></section>
    <button class="btn block" data-act="ics">${I.cal} Thêm tất cả ngày giỗ vào lịch điện thoại</button>
    <section class="card" style="padding:6px 14px">${gl.map(({ p, g }) => `<button class="prow" data-act="person" data-id="${esc(p.id)}"><span class="dbox" style="width:54px;height:58px"><b style="font-size:1.25rem">${g.lunar.d}</b><span>${boxM(g.lunar.m)}</span></span><span style="flex:1"><span class="pname">${esc(title(p))}</span><br><span class="pmeta">${esc(role(p))}</span><br><span class="pill ${g.days <= 30 ? 'hot' : ''}">${dayText(g.days)} · ${g.solar.d}/${g.solar.m}/${g.solar.y}</span></span></button>`).join('') || '<p class="muted">Chưa có ngày giỗ nào.</p>'}</section>`;
  if (unknown.length) h += `<section class="card"><div class="sec-h"><h2>Chưa rõ ngày giỗ</h2><span class="muted small">${unknown.length} người</span></div><p class="small muted" style="margin-top:0">Thiếu ngày mất chính xác. Bấm vào từng người để bổ sung ngày giỗ âm lịch.</p><div class="ppl">${unknown.slice(0, 40).map((p) => prow(p)).join('')}</div></section>`;
  return h + '</div>';
}

/* ---------- Thêm ---------- */
function vMore() {
  const pend = pending().length, a = S.me.admin;
  const item = (act, ic, t, sub, badge = '') => `<button data-act="${act}"><span class="ic">${ic}</span><span class="tx"><b>${t} ${badge}</b><span>${sub}</span></span><span class="muted">${I.chev}</span></button>`;
  let h = bar('Thêm') + `<div class="wrap pad"><section class="card" style="padding:4px 14px"><div class="menu">
    ${item('go:xungho', I.users, 'Tra cách xưng hô', 'Chọn hai người, xem gọi nhau là gì')}
    ${item('go:duyet', I.check, a ? 'Duyệt đề xuất' : 'Đề xuất của tôi', a ? 'Họ hàng xác nhận, sửa, bổ sung' : 'Theo dõi các đề xuất đã gửi', pend && a ? `<span class="badge">${pend}</span>` : '')}
    ${item('go:album', I.photo, 'Album ảnh', 'Link album Google Photos của dòng họ')}
    ${item('invite', I.share, 'Mời họ hàng', 'Gửi link để họ xem và xác nhận')}
    ${item('pdf', I.print, 'In / xuất PDF', 'Sách gia phả theo từng đời')}
    ${item('ics', I.cal, 'Lịch giỗ cho điện thoại', 'Tải file lịch (.ics) có nhắc trước 1 ngày')}
    ${item('go:caidat', I.gear, 'Cài đặt', 'Màu giao diện, chữ to' + (a ? ', thông tin dòng họ' : ''))}
  </div></section>`;
  if (a) h += `<section class="card" style="padding:4px 14px"><div class="menu">
    ${item('import', I.up, 'Nhập file gia phả', 'File .ged hoặc .zip (kèm ảnh) từ MyFamilyTree')}
    ${item('export', I.down, 'Sao lưu (xuất GEDCOM)', 'Tải toàn bộ gia phả về máy')}
    ${item('go:log', I.hist, 'Nhật ký chỉnh sửa', 'Ai sửa gì, khôi phục khi cần')}
  </div></section>`;
  return h + '</div>';
}

/* ---------- Album ---------- */
function albumRow(a, i) {
  const u = safeUrl(a.url);
  return `<a href="${esc(u)}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:14px;min-height:60px;padding:8px 4px;border-bottom:1px solid var(--line);text-decoration:none;color:inherit"><span class="ic" style="width:40px;height:40px;border-radius:12px;background:var(--soft);color:var(--pri);display:grid;place-items:center;flex:none">${I.photo}</span><span style="flex:1"><b>${esc(a.title || 'Album')}</b><br><span class="small muted">Mở trong Google Photos</span></span><span class="muted">${I.chev}</span></a>`;
}
function vAlbum() {
  const al = S.settings.albums || [];
  let h = bar('Album ảnh', 'more') + `<div class="wrap pad"><section class="card" style="padding:4px 14px"><div>${al.filter((a) => safeUrl(a.url)).map(albumRow).join('') || '<p class="muted">Chưa có album nào.</p>'}</div></section>`;
  if (S.me.admin && !S.sample) h += `<section class="card"><div class="sec-h"><h2>Thêm album</h2></div><form class="form" style="padding:0" data-form="album"><label>Tên album<input name="title" placeholder="Ví dụ: Giỗ tổ 2025" required></label><label>Link chia sẻ Google Photos<input name="url" type="url" inputmode="url" placeholder="https://photos.app.goo.gl/…" required></label><button class="btn">Lưu album</button></form>
    ${al.length ? `<div class="ppl" style="margin-top:12px">${al.map((a, i) => `<div class="prow"><span style="flex:1">${esc(a.title)}</span><button class="btn ghost" data-act="album-del" data-i="${i}">Xóa</button></div>`).join('')}</div>` : ''}</section>`;
  return h + '<p class="small muted">Ảnh mở trong Google Photos, không hiện bên trong app. Gắn link album riêng cho từng người trong mục “Sửa thông tin”.</p></div>';
}

/* ---------- Xưng hô ---------- */
function personOptions(sel, ph) {
  const arr = S.list.slice().sort((a, b) => (S.M.gen[a.id] || 99) - (S.M.gen[b.id] || 99) || a.name.localeCompare(b.name, 'vi'));
  return `<option value="">${esc(ph)}</option>` + arr.map((p) => `<option value="${esc(p.id)}" ${p.id === sel ? 'selected' : ''}>${esc(p.name)}${S.M.gen[p.id] ? ' (đời ' + S.M.gen[p.id] + ')' : ''}</option>`).join('');
}
function vXungho() {
  let h = bar('Tra cách xưng hô', 'more') + `<div class="wrap pad"><section class="card form" style="padding:16px">
    <label>Tôi là<select id="xA">${personOptions(S.xA, '— Chọn mình —')}</select></label>
    <label>Người cần gọi<select id="xB">${personOptions(S.xB, '— Chọn người —')}</select></label></section>`;
  if (S.xA && S.xB && P(S.xA) && P(S.xB)) {
    const r = Core.relation(S.M, S.xA, S.xB), r2 = Core.relation(S.M, S.xB, S.xA);
    h += `<section class="card"><div class="muted small">${esc(P(S.xA).name)} gọi ${esc(P(S.xB).name)} là</div><div class="big-call">${esc(r.call)}</div>${r.note ? `<p class="small muted" style="margin:4px 0 0">${esc(r.note)}</p>` : ''}
      <hr style="border:0;border-top:1px solid var(--line);margin:14px 0"><div class="muted small">Ngược lại, ${esc(P(S.xB).name)} gọi ${esc(P(S.xA).name)} là</div><div class="serif" style="font-size:1.3rem;font-weight:700">${esc(r2.call)}</div></section>
      <p class="small muted">Cách gọi theo miền Bắc. Mỗi vùng và mỗi gia đình có thể gọi khác một chút.</p>`;
  }
  return h + '</div>';
}

/* ---------- Duyệt ---------- */
const FIELD = { nick: 'Tên thường gọi', job: 'Nghề nghiệp', place: 'Quê / nơi sinh', name: 'Họ tên', sex: 'Giới tính', tenHuy: 'Tên húy', tenTu: 'Tên tự', birth: 'Ngày sinh', death: 'Ngày mất', lunarDeath: 'Ngày giỗ (âm)', living: 'Còn sống', burial: 'An táng', note: 'Ghi chú', fatherId: 'Cha', motherId: 'Mẹ', album: 'Album ảnh', order: 'Con thứ' };
function showVal(k, v) {
  if (v == null || v === '') return '—';
  if (k === 'birth' || k === 'death') return Core.fmtDate(v) || '—';
  if (k === 'lunarDeath') return v.d + '/' + v.m + (v.y ? '/' + v.y : '') + ' âm lịch';
  if (k === 'living') return v ? 'Còn sống' : 'Đã mất';
  if (k === 'sex') return v === 'F' ? 'Nữ' : v === 'M' ? 'Nam' : '—';
  if (k === 'fatherId' || k === 'motherId') return P(v) ? P(v).name : '—';
  return String(v);
}
function diffHtml(it) {
  const p = P(it.pid), ch = it.changes || {};
  return Object.keys(ch).filter((k) => FIELD[k]).map((k) => `<div><b>${FIELD[k]}:</b> ${p && it.type === 'edit' ? `<s>${esc(showVal(k, p[k]))}</s> → ` : ''}${esc(showVal(k, ch[k]))}</div>`).join('');
}
function whoName(u) { if (u === S.me.id) return 'Bạn'; return (S.sugg[u] && S.sugg[u].name) || S.names[u] || u && !/^[A-Za-z0-9]{20,}$/.test(u) && u || 'Một người họ hàng'; }
function vDuyet() {
  const a = S.me.admin;
  let h = bar(a ? 'Duyệt đề xuất' : 'Đề xuất của tôi', 'more') + '<div class="wrap pad">';
  if (a) {
    const pend = pending();
    h += pend.length ? pend.map((it) => {
      const p = P(it.pid);
      const head = it.type === 'add' ? 'Đề xuất thêm người mới' + (it.changes && it.changes.name ? ': ' + it.changes.name : '') : 'Sửa thông tin ' + (p ? p.name : '(đã xóa)');
      return `<section class="card"><div class="pmeta">${esc(whoName(it.uid))} · ${new Date(it.at).toLocaleDateString('vi-VN')}</div><div class="pname" style="margin:4px 0">${esc(head)}</div><div class="diff">${diffHtml(it)}</div>${it.note ? `<p class="small" style="margin:8px 0 0">“${esc(it.note)}”</p>` : ''}
        <div class="acts2" style="margin-top:12px"><button class="btn ok" data-act="approve" data-u="${esc(it.uid)}" data-i="${esc(it.id)}">${I.check} Chấp nhận</button><button class="btn ghost" data-act="reject" data-u="${esc(it.uid)}" data-i="${esc(it.id)}">Từ chối</button></div></section>`;
    }).join('') : '<section class="card"><p class="muted" style="margin:0">Không có đề xuất nào đang chờ.</p></section>';
    const cb = confirmsBy(), blood = S.list.filter((p) => S.M.gen[p.id]);
    const n = blood.filter((p) => cb[p.id]).length;
    h += `<section class="card"><div class="sec-h"><h2>Mức độ xác nhận</h2><b>${blood.length ? Math.round(n * 100 / blood.length) : 0}%</b></div><div class="prog"><i style="width:${blood.length ? n * 100 / blood.length : 0}%"></i></div><p class="small muted">${n}/${blood.length} người đã được ít nhất một người họ hàng xác nhận thông tin đúng.</p></section>`;
  } else {
    const mine = (S.sugg[S.me.id] && S.sugg[S.me.id].items) || [];
    const st = { pending: ['Đang chờ duyệt', ''], ok: ['Đã chấp nhận', 'ok'], no: ['Không được duyệt', ''] };
    h += mine.length ? `<section class="card" style="padding:4px 14px">${mine.slice().reverse().map((it) => { const p = P(it.pid); return `<div class="prow"><span style="flex:1"><span class="pname">${esc(it.type === 'confirm' ? 'Xác nhận đúng: ' : it.type === 'add' ? 'Thêm: ' : 'Sửa: ')}${esc(it.type === 'add' ? (it.changes || {}).name : p ? p.name : '')}</span><br><span class="pmeta">${new Date(it.at).toLocaleDateString('vi-VN')}</span></span><span class="pill ${st[it.status][1]}">${st[it.status][0]}</span></div>`; }).join('')}</section>` : '<section class="card"><p class="muted" style="margin:0">Bạn chưa gửi đề xuất nào. Mở thông tin một người trên phả đồ để xác nhận hoặc đề xuất sửa.</p></section>';
  }
  return h + '</div>';
}

/* ---------- Nhật ký ---------- */
function vLog() {
  let h = bar('Nhật ký chỉnh sửa', 'more') + '<div class="wrap pad">';
  h += S.logs.length ? `<section class="card" style="padding:4px 14px">${S.logs.map((l) => `<div class="prow" style="align-items:flex-start"><span style="flex:1"><span class="pname">${esc(l.summary)}</span><br><span class="pmeta">${esc(whoName(l.by))} · ${new Date(l.at).toLocaleString('vi-VN')}</span></span>${l.pid && l.restorable !== false ? `<button class="btn ghost" data-act="restore" data-id="${esc(l.id)}">Khôi phục</button>` : ''}</div>`).join('')}</section>` : '<section class="card"><p class="muted" style="margin:0">Chưa có chỉnh sửa nào.</p></section>';
  return h + '<p class="small muted">“Khôi phục” đưa thông tin người đó về trạng thái trước lần sửa.</p></div>';
}

/* ---------- Cài đặt ---------- */
function vCaidat() {
  const cur = document.body.className.replace('t-', ''), big = ls.get('gp-big', false);
  let h = bar('Cài đặt', 'more') + `<div class="wrap pad"><section class="card"><div class="sec-h"><h2>Màu giao diện</h2></div><div class="sw" role="group" aria-label="Màu giao diện">${THEMES.map(([k, n, a, b]) => `<button data-act="theme" data-v="${k}" aria-pressed="${cur === k}"><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>${n}</button>`).join('')}</div><p class="small muted">Màu chỉ đổi trên máy của bạn.</p></section>
    <section class="card form" style="padding:16px"><label class="chk"><input type="checkbox" id="optBig" ${big ? 'checked' : ''}> Chữ to, dễ đọc</label></section>
    <section class="card"><div class="sec-h"><h2>Tài khoản</h2></div>${S.me.signedIn ? `<p style="margin:0 0 10px">Đang đăng nhập: <b>${esc(S.me.name)}</b>${S.me.admin ? ' · <span class="pill ok">Quản lý</span>' : ''}</p><button class="btn ghost" data-act="logout">Đăng xuất</button>` : `<p class="muted" style="margin:0 0 10px">Đăng nhập để xác nhận, đề xuất sửa, hoặc quản lý gia phả.</p><button class="btn" data-act="login">Đăng nhập Google</button>`}</section>`;
  if (S.me.owner) h += `<section class="card"><div class="sec-h"><h2>Người cùng quản lý</h2></div><p class="small muted" style="margin-top:0">Những Gmail này được sửa trực tiếp và duyệt đề xuất.</p><div class="ppl">${(S.admins || []).map((em) => `<div class="prow"><span style="flex:1;word-break:break-all">${esc(em)}</span><button class="btn ghost" data-act="admin-del" data-v="${esc(em)}">Bỏ</button></div>`).join('') || '<p class="muted small">Chưa có ai.</p>'}</div><form class="form" style="padding:0;margin-top:10px" data-form="admin"><label>Thêm Gmail<input name="email" type="email" inputmode="email" placeholder="ten@gmail.com" required></label><button class="btn">Thêm người quản lý</button></form></section>`;
  if (S.me.admin && !S.sample) {
    const st = S.settings;
    h += `<section class="card"><div class="sec-h"><h2>Thông tin dòng họ</h2></div><form class="form" style="padding:0" data-form="settings">
      <label>Tên hiển thị<input name="title" value="${esc(st.title || 'Gia Phả Họ Phạm Văn')}"></label>
      <label>Thủy tổ (gốc của phả đồ)<select name="rootId">${personOptions(st.rootId || '', 'Tự động chọn')}</select></label>
      <label>Màu mặc định cho người mới mở<select name="defaultTheme">${THEMES.map(([k, n]) => `<option value="${k}" ${(st.defaultTheme || 'do') === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="chk"><input type="checkbox" name="hideLiving" ${st.hideLiving ? 'checked' : ''}> Ẩn ngày sinh của người còn sống với người xem</label>
      <button class="btn">Lưu cài đặt</button></form></section>`;
  }
  return h + '</div>';
}

/* ---------- Chi tiết một người ---------- */
function personSheet(id) {
  const p = P(id); if (!p) return;
  const M = S.M, l = Core.lunarOfDeath(p), g = !p.living ? Core.nextGio(p) : null;
  const fa = P(p.fatherId), mo = P(p.motherId), sps = (p.spouses || []).map(P).filter(Boolean), kids = M.sortKids(M.kidsOf[p.id] || []);
  const cb = confirmsBy()[p.id], age = Core.ageAm(p);
  const relBtn = (x) => `<button data-act="person" data-id="${esc(x.id)}">${avatar(x, 'sm')}${esc(x.name)}</button>`;
  const facts = [];
  if (p.tenHuy) facts.push(['Tên húy', p.tenHuy]);
  if (p.tenTu) facts.push(['Tên tự / hiệu', p.tenTu]);
  if (p.nick) facts.push(['Tên thường gọi', p.nick]);
  if (p.place && !hidden(p)) facts.push(['Quê / nơi sinh', p.place]);
  if (p.job) facts.push(['Nghề nghiệp', p.job]);
  if (p.birth && p.birth.y) facts.push(['Sinh', hidden(p) ? 'Đã ẩn' : Core.fmtDate(p.birth) + (Core.lunarText(p.birth) ? '\nÂm lịch: ' + Core.lunarText(p.birth) : '')]);
  if (!p.living) facts.push(['Mất', (p.death && p.death.y ? Core.fmtDate(p.death) : 'Chưa rõ') + (age ? ' · hưởng thọ ' + age + ' tuổi' : '') + (p.death && Core.lunarText(p.death) ? '\nÂm lịch: ' + Core.lunarText(p.death) : '')]);
  if (l) facts.push(['Ngày giỗ', l.d + ' tháng ' + Core.thangTen(l.m) + ' âm lịch' + (g ? '\nLần tới: ' + g.solar.d + '/' + g.solar.m + '/' + g.solar.y + ' dương lịch' : '')]);
  if (p.burial) facts.push(['An táng', p.burial]);
  if (p.note && !hidden(p)) facts.push(['Ghi chú', p.note]);
  const alb = safeUrl(p.album);
  const canSug = S.me.canWrite && !S.sample && S.db;
  openSheet(`<div class="det"><div style="display:flex;gap:14px;align-items:center">${avatar(p, 'lg')}<div><div class="pmeta">${esc(role(p))}</div><h2>${esc(p.name)}</h2><div class="pmeta">${esc(years(p))}${cb ? ` · <span class="pill ok">✓ ${cb.size} người xác nhận</span>` : ''}</div></div></div>
    <dl class="facts" style="margin-top:16px">${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd style="white-space:pre-line">${esc(v)}</dd>`).join('')}</dl>
    ${fa || mo ? `<h3 class="small muted" style="margin:18px 0 8px">Cha mẹ</h3><div class="rel">${[fa, mo].filter(Boolean).map(relBtn).join('')}</div>` : ''}
    ${sps.length ? `<h3 class="small muted" style="margin:18px 0 8px">${p.sex === 'F' ? 'Chồng' : 'Vợ'}</h3><div class="rel">${sps.map(relBtn).join('')}</div>` : ''}
    ${kids.length ? `<h3 class="small muted" style="margin:18px 0 8px">Con (${kids.length})</h3><div class="rel">${kids.map(relBtn).join('')}</div>` : ''}
    ${alb ? `<a class="btn ghost" style="margin-top:16px;text-decoration:none" href="${esc(alb)}" target="_blank" rel="noopener">${I.photo} Xem album ảnh</a>` : ''}
    <div class="acts2" style="margin-top:20px">
      ${l ? `<button class="btn ghost" data-act="ics-one" data-id="${esc(p.id)}">${I.cal} Thêm ngày giỗ vào lịch</button>` : ''}
      <button class="btn ghost" data-act="xh-with" data-id="${esc(p.id)}">${I.users} Xưng hô</button>
      <button class="btn ghost" data-act="chart-from" data-id="${esc(p.id)}">Sơ đồ quanh người này</button>
    </div>
    ${S.me.admin && !S.sample ? `<div class="acts2" style="margin-top:10px"><button class="btn" data-act="edit" data-id="${esc(p.id)}">Sửa thông tin</button><button class="btn ghost" data-act="add-child" data-id="${esc(p.id)}">${I.plus} Thêm con</button><button class="btn ghost" data-act="add-spouse" data-id="${esc(p.id)}">${I.plus} Thêm ${p.sex === 'F' ? 'chồng' : 'vợ'}</button><button class="btn ghost" data-act="photo" data-id="${esc(p.id)}">${I.photo} ${S.photos[p.id] ? 'Đổi ảnh' : 'Thêm ảnh'}</button><button class="btn ghost" data-act="del" data-id="${esc(p.id)}">Xóa</button></div>`
      : canSug ? `<div class="acts2" style="margin-top:10px"><button class="btn ok" data-act="confirm" data-id="${esc(p.id)}">${I.check} Thông tin đúng</button><button class="btn" data-act="suggest" data-id="${esc(p.id)}">Đề xuất sửa</button><button class="btn ghost" data-act="suggest-child" data-id="${esc(p.id)}">${I.plus} Bổ sung con</button></div>` : S.db && !S.sample && !S.me.signedIn ? `<div class="notice" style="margin-top:14px">Thông tin này đúng hay cần sửa? Đăng nhập để xác nhận hoặc đề xuất sửa.<div class="acts2" style="margin-top:10px"><button class="btn" data-act="login">Đăng nhập Google</button></div></div>` : ''}
  </div>`);
}

/* ---------- Biểu mẫu ---------- */
function personForm(mode, p, ctx) {
  // mode: edit | add | suggest | suggest-add
  p = p || { name: '', sex: 'M', living: true };
  const d2 = (o) => (o ? Core.fmtDate(o).replace('khoảng ', '~') : '');
  const titleTxt = { edit: 'Sửa thông tin', add: 'Thêm người', suggest: 'Đề xuất sửa thông tin', 'suggest-add': 'Đề xuất thêm người' }[mode];
  openSheet(`<form class="form" data-form="person" data-mode="${mode}" data-id="${esc(p.id || '')}" data-ctx="${esc(JSON.stringify(ctx || {}))}">
    <h2 class="serif" style="margin:6px 0 0">${titleTxt}</h2>${ctx && ctx.label ? `<p class="muted small" style="margin:0">${esc(ctx.label)}</p>` : ''}
    <label>Họ và tên<input name="name" value="${esc(p.name)}" required autocomplete="off"></label>
    <div class="two"><label>Giới tính<select name="sex"><option value="M" ${p.sex !== 'F' ? 'selected' : ''}>Nam</option><option value="F" ${p.sex === 'F' ? 'selected' : ''}>Nữ</option></select></label>
    <label>Con thứ<input name="order" inputmode="numeric" value="${esc(p.order || '')}" placeholder="1, 2, 3…"></label></div>
    <div class="two"><label>Tên húy<input name="tenHuy" value="${esc(p.tenHuy || '')}"></label><label>Tên tự / hiệu<input name="tenTu" value="${esc(p.tenTu || '')}"></label></div>
    <div class="two"><label>Tên thường gọi<input name="nick" value="${esc(p.nick || '')}"></label><label>Nghề nghiệp<input name="job" value="${esc(p.job || '')}"></label></div>
    <label>Quê / nơi sinh<input name="place" value="${esc(p.place || '')}"></label>
    <label>Ngày sinh (dương lịch)<input name="birth" value="${esc(d2(p.birth))}" placeholder="ngày/tháng/năm hoặc chỉ năm"></label>
    <label class="chk"><input type="checkbox" name="living" ${p.living ? 'checked' : ''}> Còn sống</label>
    <label>Ngày mất (dương lịch)<input name="death" value="${esc(d2(p.death))}" placeholder="ngày/tháng/năm"></label>
    <label>Ngày mất âm lịch (ngày/tháng/năm)<input name="lunarDeath" value="${p.lunarDeath ? p.lunarDeath.d + '/' + p.lunarDeath.m + (p.lunarDeath.y ? '/' + p.lunarDeath.y : '') : ''}" placeholder="ví dụ 6/9/2010 — có năm thì app tự tính ngày dương"></label>
    <label>Nơi an táng<input name="burial" value="${esc(p.burial || '')}"></label>
    <div class="two"><label>Cha<select name="fatherId">${personOptions(p.fatherId || (ctx && ctx.fatherId) || '', '— Không rõ —')}</select></label>
    <label>Mẹ<select name="motherId">${personOptions(p.motherId || (ctx && ctx.motherId) || '', '— Không rõ —')}</select></label></div>
    <label>Link album ảnh (Google Photos)<input name="album" type="url" inputmode="url" value="${esc(p.album || '')}" placeholder="https://photos.app.goo.gl/…"></label>
    <label>Ghi chú, tiểu sử<textarea name="note">${esc(p.note || '')}</textarea></label>
    ${mode.startsWith('suggest') ? '<label>Lời nhắn cho người duyệt<input name="msg" placeholder="Ví dụ: theo lời bác Hải kể"></label>' : ''}
    <div class="acts2"><button type="button" class="btn ghost" data-act="close">Hủy</button><button class="btn">${mode.startsWith('suggest') ? 'Gửi đề xuất' : 'Lưu'}</button></div></form>`);
}
function readForm(f) {
  const v = (n) => (f.elements[n] ? f.elements[n].value.trim() : '');
  const living = f.elements.living.checked;
  const ld = v('lunarDeath').match(/(\d{1,2})\D+(\d{1,2})(?:\D+(\d{3,4}))?/);
  return {
    name: v('name'), sex: v('sex'), order: +v('order') || 0, tenHuy: v('tenHuy'), tenTu: v('tenTu'), nick: v('nick'), job: v('job'), place: v('place'),
    birth: Core.parseDateText(v('birth')), death: living ? null : Core.parseDateText(v('death')), living,
    lunarDeath: !living && ld && +ld[1] <= 30 && +ld[2] <= 12 ? Object.assign({ d: +ld[1], m: +ld[2] }, ld[3] ? { y: +ld[3] } : {}) : null,
    burial: v('burial'), fatherId: v('fatherId') || null, motherId: v('motherId') || null, album: safeUrl(v('album')), note: v('note'),
  };
}
function lunarFirst(o) { // ngày âm có năm là chuẩn: tính lại ngày dương
  if (o.lunarDeath && o.lunarDeath.y) { const s = Core.lunar2solar(o.lunarDeath.d, o.lunarDeath.m, o.lunarDeath.y, 0); if (s) o.death = { d: s.d, m: s.m, y: s.y }; }
  return o;
}
const clean = (o) => JSON.parse(JSON.stringify(o));

/* ---------- Ghi dữ liệu ---------- */
async function writeLog(summary, pid, before, after) {
  if (!S.db) return;
  try { await S.db.collection('log').add({ at: Date.now(), by: S.me.name || S.me.email || '', summary, pid: pid || null, before: before ? clean(before) : null, after: after ? clean(after) : null }); } catch (e) {}
}
async function savePerson(p, summary) {
  const before = S.M.byId[p.id] ? clean(S.M.byId[p.id]) : null;
  const doc = clean(p);
  await S.db.doc('people/' + p.id).set(doc);
  await writeLog(summary || (before ? 'Sửa ' : 'Thêm ') + p.name, p.id, before, doc);
}
async function linkSpouse(a, b) {
  for (const [x, y] of [[a, b], [b, a]]) {
    const px = clean(P(x)); px.spouses = Array.from(new Set([...(px.spouses || []), y]));
    await S.db.doc('people/' + x).set(px);
  }
}
async function addSuggestion(item) {
  const ref = S.db.doc('suggestions/' + S.me.id);
  const snap = await ref.get();
  const items = snap.exists ? (snap.data().items || []).slice() : [];
  items.push(Object.assign({ id: Core.uid(), at: Date.now(), status: 'pending' }, item));
  await ref.set({ name: S.me.name || 'Họ hàng', items: items.slice(-300) });
}
async function setItemStatus(uid, itemId, status) {
  const ref = S.db.doc('suggestions/' + uid), snap = await ref.get();
  if (!snap.exists) return;
  const items = (snap.data().items || []).map((it) => (it.id === itemId ? Object.assign({}, it, { status }) : it));
  await ref.set(Object.assign({}, snap.data(), { items }));
}
function guard(fn) { return async (...a) => { try { await fn(...a); } catch (e) { console.error(e); alertBox('Không lưu được', `<p>${esc(e && e.code === 'quota_exceeded' ? 'Kho dữ liệu đã đầy.' : e && (e.code === 'invalid_argument' || e.code === 'permission-denied') ? (S.me.signedIn ? 'Tài khoản của bạn chưa có quyền ghi dữ liệu này.' : 'Bạn cần đăng nhập Google trước.') : 'Có lỗi kết nối, vui lòng thử lại.')}</p>`); } }; }

/* ---------- Nhập / xuất ---------- */
function loadScript(src) { return new Promise((res, rej) => { if (document.querySelector(`script[src="${src}"]`)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function saveFile(name, data) {
  try {
    const type = /\.ics$/.test(name) ? 'text/calendar' : /\.pdf$/.test(name) ? 'application/pdf' : /\.zip$/.test(name) ? 'application/zip' : 'application/octet-stream';
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    toast('Đã tạo tệp ' + name); return true;
  } catch (e) { toast('Chưa lưu được tệp'); return false; }
}
async function resizePhoto(blob, size = 256) {
  let img;
  try { img = await createImageBitmap(blob); }
  catch (e) { img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(blob); }); }
  const w = img.width, h = img.height, sz = Math.min(w, h), c = document.createElement('canvas');
  c.width = c.height = size;
  c.getContext('2d').drawImage(img, (w - sz) / 2, (h - sz) / 2 * 0.6, sz, sz, 0, 0, size, size);
  return c.toDataURL('image/jpeg', 0.82);
}
async function doImport(file) {
  let text, images = {};
  if (/\.zip$/i.test(file.name) || file.type === 'application/zip') {
    toast('Đang mở file zip…', 30000);
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
    const zip = await JSZip.loadAsync(file);
    const ged = Object.values(zip.files).find((f) => !f.dir && /\.ged$/i.test(f.name));
    if (!ged) { $('#toast').classList.remove('on'); return alertBox('Không thấy file gia phả', '<p>Trong file zip không có file .ged.</p>'); }
    text = Core.decodeGed(await ged.async('uint8array'));
    Object.values(zip.files).forEach((f) => { if (!f.dir && /\.(png|jpe?g|gif|webp)$/i.test(f.name)) images[f.name.split('/').pop()] = f; });
    $('#toast').classList.remove('on');
  } else text = Core.decodeGed(await file.arrayBuffer());
  const list = Core.parseGedcom(text);
  if (!list.length) return alertBox('Không đọc được file', '<p>File này không có dữ liệu người nào. Hãy chọn file .ged hoặc file .zip xuất từ MyFamilyTree.</p>');
  const M = Core.build(list);
  const withPhoto = list.filter((p) => p.photo && images[p.photo]);
  const ok = await confirmBox('Nhập gia phả', `<p>Tìm thấy <b>${list.length}</b> người, ${M.maxGen} đời${withPhoto.length ? `, <b>${withPhoto.length}</b> ảnh chân dung` : ''}.</p><p>Thủy tổ: <b>${esc(M.root ? M.root.name : '—')}</b> (có thể đổi trong Cài đặt).</p>${list.filter((p) => !M.gen[p.id]).length ? `<p class="small muted">${list.filter((p) => !M.gen[p.id]).length} người chưa nối được vào cây, sẽ nằm ở mục “Chưa xếp vào cây”.</p>` : ''}${!S.sample ? '<p><b>Lưu ý:</b> dữ liệu hiện có sẽ được thay bằng dữ liệu trong file này. Nên “Sao lưu” trước.</p>' : ''}`, 'Nhập ngay');
  if (!ok) return;
  const old = S.sample ? [] : S.list.slice();
  const total = list.length + old.length + withPhoto.length;
  let done = 0;
  const d = $('#dlg'); d.innerHTML = `<h3>Đang nhập…</h3><div class="prog"><i id="ip"></i></div><p class="small muted" id="it">0/${total}</p><p class="small muted">Đừng tắt trang cho đến khi xong.</p>`; d.classList.add('on'); $('#dlgScrim').classList.add('on'); d.onclick = null; $('#dlgScrim').onclick = null;
  const tick = () => { done++; $('#ip').style.width = (done * 100 / total) + '%'; $('#it').textContent = done + '/' + total; };
  try {
    await pool(old, 6, async (p) => { await S.db.doc('people/' + p.id).delete(); tick(); });
    await pool(list, 6, async (p) => { await S.db.doc('people/' + p.id).set(clean(p)); tick(); });
    await pool(withPhoto, 3, async (p) => { try { const blob = await images[p.photo].async('blob'); await S.db.doc('photos/' + p.id).set({ data: await resizePhoto(blob) }); } catch (e) {} tick(); });
    await S.db.doc('settings/main').set(Object.assign({}, S.settings, { rootId: null }));
    await writeLog('Nhập ' + list.length + ' người từ file ' + file.name, null, null, null);
    d.classList.remove('on'); $('#dlgScrim').classList.remove('on');
    toast('Đã nhập ' + list.length + ' người');
    go('home');
  } catch (e) { d.classList.remove('on'); $('#dlgScrim').classList.remove('on'); guard(() => { throw e; })(); }
}
async function pool(arr, n, fn) { let i = 0; await Promise.all(Array.from({ length: Math.min(n, arr.length) }, async () => { while (i < arr.length) { const x = arr[i++]; await fn(x); } })); }
async function doExport() {
  toast('Đang chuẩn bị tệp…');
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
    const zip = new JSZip(); zip.file('gia-pha-ho-pham-van.ged', Core.toGedcom(S.list));
    const blob = await zip.generateAsync({ type: 'blob' });
    const dt = new Date(); await saveFile(`gia-pha-ho-pham-van-${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}.zip`, blob);
  } catch (e) { toast('Không tạo được tệp sao lưu'); }
}
async function doPdf() {
  const M = S.M; if (!M.root) return;
  const ok = await confirmBox('In gia phả', `<p>Tạo sách gia phả PDF gồm ${S.list.length} người, xếp theo ${M.maxGen} đời. Gia phả lớn có thể mất một lúc.</p>`, 'Tạo PDF');
  if (!ok) return;
  toast('Đang tạo PDF…', 60000);
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js');
    const by = {}; S.list.forEach((p) => { const g = M.gen[p.id]; if (g) (by[g] = by[g] || []).push(p); });
    const red = '#7A1712';
    let html = `<div style="font-family:'Noto Serif',Georgia,serif;color:#2B1F17;width:720px;padding:0 24px">
      <div style="height:1000px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:6px double #C99A3E;margin:10px 0">
        <div style="font:700 64px 'Noto Serif TC',serif;color:${red}">范族家譜</div><div style="font-size:42px;font-weight:700;color:${red};margin-top:20px">${esc(familyTitle())}</div>
        <div style="font-size:18px;margin-top:16px;font-style:italic">Uống nước nhớ nguồn</div><div style="margin-top:40px;font-size:16px">${M.maxGen} đời · ${S.list.length} thành viên</div><div style="margin-top:8px;font-size:14px;color:#76573A">Lập ngày ${new Date().toLocaleDateString('vi-VN')}</div></div>`;
    for (let g = 1; g <= M.maxGen; g++) {
      html += `<h2 style="color:${red};font-size:26px;border-bottom:2px solid #C99A3E;padding-bottom:6px;margin:28px 0 12px;break-before:page">Đời thứ ${Core.roman(g)}</h2>`;
      for (const p of (by[g] || []).filter((x) => M.blood.has(x.id))) {
        const l = Core.lunarOfDeath(p), sps = (p.spouses || []).map(P).filter(Boolean), kids = M.sortKids(M.kidsOf[p.id] || []);
        const fa = P(p.fatherId), mo = P(p.motherId);
        const line = (k, v) => (v ? `<div style="font-size:13px;margin-top:2px"><span style="color:#76573A">${k}:</span> ${esc(v)}</div>` : '');
        html += `<div style="break-inside:avoid;margin:0 0 14px;padding:10px 12px;border-left:3px solid #C99A3E;background:#FBF6EC">
          <div style="font-size:17px;font-weight:700">${esc(p.name)} <span style="font-size:13px;font-weight:400;color:#76573A">${esc(years(p))}</span></div>
          ${line('Tên húy', p.tenHuy)}${line('Tên tự', p.tenTu)}${line('Sinh', p.birth && !hidden(p) ? Core.fmtDate(p.birth) : '')}${line('Mất', p.death ? Core.fmtDate(p.death) : '')}${line('Ngày giỗ', l ? l.d + ' tháng ' + Core.thangTen(l.m) + ' âm lịch' : '')}${line('An táng', p.burial)}
          ${line('Cha mẹ', [fa, mo].filter(Boolean).map((x) => x.name).join(' – '))}${line(p.sex === 'F' ? 'Chồng' : 'Vợ', sps.map((s) => s.name + (s.death && s.death.y ? ' (mất ' + s.death.y + ')' : '')).join('; '))}${line('Con', kids.map((k) => k.name).join(', '))}${line('Ghi chú', hidden(p) ? '' : p.note)}</div>`;
      }
    }
    html += '</div>';
    const el = document.createElement('div'); el.innerHTML = html; el.style.cssText = 'position:fixed;left:-10000px;top:0;background:#fff';
    document.body.appendChild(el);
    const blob = await html2pdf().set({ margin: [12, 10, 12, 10], image: { type: 'jpeg', quality: 0.92 }, html2canvas: { scale: 1.6, backgroundColor: '#ffffff' }, jsPDF: { unit: 'mm', format: 'a4' }, pagebreak: { mode: ['css', 'legacy'] } }).from(el.firstChild).outputPdf('blob');
    el.remove(); $('#toast').classList.remove('on');
    await saveFile('gia-pha-ho-pham-van.pdf', blob);
  } catch (e) { console.error(e); toast('Chưa tạo được PDF, vui lòng thử lại'); }
}
async function doIcs(list) {
  const items = list.map((p) => ({ p, title: title(p) }));
  if (!items.length) return toast('Chưa có ngày giỗ nào');
  await saveFile(items.length === 1 ? 'gio-' + Core.fold(items[0].p.name).replace(/\s+/g, '-') + '.ics' : 'lich-gio-ho-pham-van.ics', Core.icsFor(items, 5));
}

/* ---------- Điều hướng ---------- */
const VIEWS = { home: vHome, tree: vTree, gio: vGio, more: vMore, xungho: vXungho, duyet: vDuyet, log: vLog, caidat: vCaidat, album: vAlbum };
const TABOF = { home: 'home', tree: 'tree', gio: 'gio', more: 'more', xungho: 'more', duyet: 'more', log: 'more', caidat: 'more', album: 'more' };
function go(v) { if (location.hash !== '#' + v) location.hash = v; else render(); }
function render(keepFocus) {
  const v = VIEWS[S.view] ? S.view : 'home';
  const active = document.activeElement, fid = active && active.id, pos = active && active.selectionStart;
  $('#view').innerHTML = VIEWS[v]();
  document.querySelectorAll('nav.tabs a').forEach((a) => { if (a.dataset.tab === TABOF[v]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const pend = S.me.admin ? pending().length : 0; $('#moreBadge').innerHTML = pend ? `<span class="badge">${pend}</span>` : '';
  if (S.view === 'tree' && S.treeMode === 'chart') setupChart();
  if (keepFocus && fid && $('#' + fid)) { const e = $('#' + fid); e.focus(); try { e.setSelectionRange(pos, pos); } catch (_) {} }
}
function route() { const h = location.hash.slice(1); S.view = VIEWS[h] ? h : 'home'; render(); scrollTo(0, 0); }
addEventListener('hashchange', route);

/* ---------- Sự kiện ---------- */
document.addEventListener('input', (e) => {
  if (e.target.id === 'q') { S.q = e.target.value; render(true); }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'xA') { S.xA = t.value; ls.set('gp-me', t.value); render(); }
  if (t.id === 'xB') { S.xB = t.value; render(); }
  if (t.id === 'optBig') { ls.set('gp-big', t.checked); applyTheme(); }
  if (t.id === 'gedFile' && t.files[0]) { const f = t.files[0]; t.value = ''; guard(doImport)(f); }
});
document.addEventListener('submit', (e) => {
  const f = e.target.closest('form[data-form]'); if (!f) return;
  e.preventDefault();
  const kind = f.dataset.form;
  if (kind === 'person') guard(submitPerson)(f);
  if (kind === 'settings') guard(async () => {
    const st = Object.assign({}, S.settings, { title: f.elements.title.value.trim(), rootId: f.elements.rootId.value || null, defaultTheme: f.elements.defaultTheme.value, hideLiving: f.elements.hideLiving.checked });
    await S.db.doc('settings/main').set(st); toast('Đã lưu cài đặt');
  })();
  if (kind === 'admin') guard(async () => {
    const em = f.elements.email.value.trim().toLowerCase(); if (!em) return;
    await S.db.doc('config/admins').set({ emails: Array.from(new Set([...(S.admins || []), em])) }); toast('Đã thêm người quản lý');
  })();
  if (kind === 'album') guard(async () => {
    const url = safeUrl(f.elements.url.value.trim());
    if (!url) return alertBox('Link chưa đúng', '<p>Hãy dán link chia sẻ bắt đầu bằng https://</p>');
    const st = Object.assign({}, S.settings, { albums: [...(S.settings.albums || []), { title: f.elements.title.value.trim(), url }] });
    await S.db.doc('settings/main').set(st); toast('Đã thêm album');
  })();
});
async function submitPerson(f) {
  const mode = f.dataset.mode, data = lunarFirst(readForm(f)), ctx = JSON.parse(f.dataset.ctx || '{}');
  if (!data.name) return;
  if (mode === 'edit' || mode === 'add') {
    const base = mode === 'edit' ? clean(P(f.dataset.id)) : { id: Core.uid(), spouses: [] };
    const p = Object.assign(base, data);
    await savePerson(p, (mode === 'edit' ? 'Sửa thông tin ' : 'Thêm ') + p.name);
    if (mode === 'add' && ctx.spouseOf) { S.M.byId[p.id] = p; await linkSpouse(ctx.spouseOf, p.id); }
    closeSheet(); toast('Đã lưu');
  } else {
    const old = mode === 'suggest' ? P(f.dataset.id) : null;
    const changes = {};
    for (const k of Object.keys(data)) { const a = JSON.stringify(old ? old[k] ?? null : null), b = JSON.stringify(data[k] ?? null); if (!old || a !== b) if (old || (data[k] !== '' && data[k] != null && data[k] !== 0)) changes[k] = data[k]; }
    if (old && !Object.keys(changes).length) return toast('Bạn chưa thay đổi gì');
    if (ctx.spouseOf) changes.spouseOf = ctx.spouseOf;
    await addSuggestion({ type: old ? 'edit' : 'add', pid: old ? old.id : null, changes, note: f.elements.msg ? f.elements.msg.value.trim() : '' });
    closeSheet(); alertBox('Đã gửi đề xuất', '<p>Cảm ơn bạn! Người quản lý gia phả sẽ xem và duyệt.</p>');
  }
}
async function approve(uid, itemId) {
  const it = ((S.sugg[uid] || {}).items || []).find((x) => x.id === itemId); if (!it) return;
  const ch = Object.assign({}, it.changes || {}); const spouseOf = ch.spouseOf; delete ch.spouseOf;
  if (it.type === 'edit') {
    const p = P(it.pid); if (!p) { await setItemStatus(uid, itemId, 'no'); return toast('Người này đã bị xóa'); }
    await savePerson(Object.assign(clean(p), ch), 'Duyệt sửa ' + p.name + ' (đề xuất của ' + whoName(uid) + ')');
  } else if (it.type === 'add') {
    const p = Object.assign({ id: Core.uid(), spouses: [], living: true, sex: 'M' }, ch);
    await savePerson(p, 'Duyệt thêm ' + p.name + ' (đề xuất của ' + whoName(uid) + ')');
    if (spouseOf && P(spouseOf)) { S.M.byId[p.id] = p; await linkSpouse(spouseOf, p.id); }
  }
  await setItemStatus(uid, itemId, 'ok'); toast('Đã chấp nhận');
}
async function delPerson(id) {
  const p = P(id); if (!p) return;
  const ok = await confirmBox('Xóa ' + p.name + '?', '<p>Người này sẽ bị xóa khỏi gia phả. Các con vẫn giữ lại nhưng không còn nối với người này. Có thể khôi phục trong Nhật ký chỉnh sửa.</p>', 'Xóa', 'danger');
  if (!ok) return;
  const before = clean(p);
  for (const k of (S.M.kidsOf[id] || [])) { const c = clean(k); if (c.fatherId === id) c.fatherId = null; if (c.motherId === id) c.motherId = null; await S.db.doc('people/' + c.id).set(c); }
  for (const s of (p.spouses || [])) if (P(s)) { const c = clean(P(s)); c.spouses = (c.spouses || []).filter((x) => x !== id); await S.db.doc('people/' + c.id).set(c); }
  await S.db.doc('people/' + id).delete();
  if (S.photos[id]) await S.db.doc('photos/' + id).delete();
  await writeLog('Xóa ' + p.name, id, before, null);
  closeSheet(); toast('Đã xóa');
}
async function restore(logId) {
  const l = S.logs.find((x) => x.id === logId); if (!l) return;
  const ok = await confirmBox('Khôi phục?', `<p>${esc(l.summary)}</p><p>Thông tin sẽ trở về như trước lần thay đổi này.</p>`, 'Khôi phục');
  if (!ok) return;
  if (l.before) { await S.db.doc('people/' + l.pid).set(l.before); await writeLog('Khôi phục ' + l.before.name, l.pid, l.after, l.before); }
  else { await S.db.doc('people/' + l.pid).delete(); await writeLog('Hoàn tác: ' + l.summary, l.pid, l.after, null); }
  toast('Đã khôi phục');
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  let act = b.dataset.act, id = b.dataset.id;
  if (act.startsWith('go:')) { b.dataset.v = act.slice(3); act = 'go'; }
  const A = {
    go: () => { closeSheet(); go(b.dataset.v); },
    person: () => personSheet(id),
    close: closeSheet,
    tog: () => { S.open.has(id) ? S.open.delete(id) : S.open.add(id); render(); },
    'open-all': () => { S.list.forEach((p) => S.open.add(p.id)); render(); },
    'close-all': () => { S.open = new Set([S.M.root.id]); render(); },
    tmode: () => { S.treeMode = b.dataset.v; render(); },
    zoom: () => { const v = +b.dataset.v; applyZoom(v === 0 ? 0 : S.chartScale * (v > 0 ? 1.25 : 0.8), v !== 0); },
    'chart-png': () => chartPng(),
    'chart-all': () => { S.chartRoot = null; S.chartScale = 0; render(); },
    'chart-from': () => { S.chartRoot = id; S.treeMode = 'chart'; S.chartScale = 0; closeSheet(); go('tree'); },
    theme: () => { ls.set('gp-theme', b.dataset.v); applyTheme(); render(); },
    'xh-with': () => { S.xB = id; closeSheet(); go('xungho'); },
    edit: () => personForm('edit', P(id)),
    'add-child': () => { const p = P(id); const sp = (p.spouses || [])[0]; personForm('add', null, { label: 'Con của ' + p.name, fatherId: p.sex === 'F' ? sp || '' : p.id, motherId: p.sex === 'F' ? p.id : sp || '' }); },
    'add-spouse': () => { const p = P(id); personForm('add', { name: '', sex: p.sex === 'F' ? 'M' : 'F', living: p.living }, { label: (p.sex === 'F' ? 'Chồng' : 'Vợ') + ' của ' + p.name, spouseOf: p.id }); },
    'add-new': () => S.sample ? noticeSample() : personForm('add'),
    'suggest-new': () => S.sample || !S.me.canWrite ? noticeSample() : personForm('suggest-add'),
    suggest: () => personForm('suggest', P(id)),
    'suggest-child': () => { const p = P(id); const sp = (p.spouses || [])[0]; personForm('suggest-add', null, { label: 'Con của ' + p.name, fatherId: p.sex === 'F' ? sp || '' : p.id, motherId: p.sex === 'F' ? p.id : sp || '' }); },
    confirm: guard(async () => { await addSuggestion({ type: 'confirm', pid: id, status: 'ok' }); toast('Cảm ơn bạn đã xác nhận!'); closeSheet(); }),
    del: guard(() => delPerson(id)),
    approve: guard(() => approve(b.dataset.u, b.dataset.i)),
    reject: guard(async () => { await setItemStatus(b.dataset.u, b.dataset.i, 'no'); toast('Đã từ chối'); }),
    restore: guard(() => restore(id)),
    import: () => { if (!S.db || !S.me.admin) return noticeSample(); $('#gedFile').click(); },
    'start-blank': () => personForm('add', null, { label: 'Người đầu tiên — thường là thủy tổ' }),
    export: () => doExport(),
    pdf: () => doPdf(),
    ics: () => doIcs(gioList().map((x) => x.p)),
    'ics-one': () => doIcs([P(id)]),
    'album-del': guard(async () => { const al = (S.settings.albums || []).slice(); al.splice(+b.dataset.i, 1); await S.db.doc('settings/main').set(Object.assign({}, S.settings, { albums: al })); }),
    invite: () => alertBox('Mời họ hàng', `<p>Gửi đường link trang web này qua Zalo, Messenger hoặc tin nhắn:</p><p style="word-break:break-all"><b>${esc(location.origin + location.pathname)}</b></p><button class="btn ghost" data-act="copy-link">Sao chép link</button><ul style="padding-left:18px"><li>Ai có link cũng <b>xem</b> được, không cần đăng nhập.</li><li>Muốn <b>xác nhận</b> hoặc <b>đề xuất sửa</b>: bấm “Đăng nhập Google” trong trang.</li><li>Muốn cho ai <b>cùng quản lý</b>: thêm Gmail của họ trong Cài đặt.</li></ul>`),
    photo: () => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.onchange = guard(async () => { const f = inp.files[0]; if (!f) return; toast('Đang tải ảnh…'); await S.db.doc('photos/' + id).set({ data: await resizePhoto(f) }); await writeLog('Đổi ảnh ' + P(id).name, null, null, null); toast('Đã lưu ảnh'); personSheet(id); }); inp.click(); },
    'copy-link': async () => { try { await navigator.clipboard.writeText(location.origin + location.pathname); toast('Đã sao chép link'); } catch (e) { toast('Hãy nhấn giữ vào link để sao chép'); } },
    login: () => signIn(),
    logout: () => { firebase.auth().signOut(); toast('Đã đăng xuất'); },
    'admin-del': guard(async () => { const em = (S.admins || []).filter((x) => x !== b.dataset.v); await S.db.doc('config/admins').set({ emails: em }); toast('Đã bỏ quyền quản lý'); }),
  };
  if (A[act]) { e.preventDefault(); A[act](); }
});
function noticeSample() { alertBox('Chưa dùng được', S.sample ? '<p>Đây đang là dữ liệu mẫu. Hãy nhập file GEDCOM trước.</p>' : '<p>Bạn cần được mời với quyền Contributor để gửi đề xuất.</p>'); }

/* ---------- Khởi động (Firebase) ---------- */
async function signIn() {
  const prov = new firebase.auth.GoogleAuthProvider();
  prov.setCustomParameters({ prompt: 'select_account' });
  toast('Đang mở đăng nhập Google…');
  try { await firebase.auth().signInWithPopup(prov); toast('Đã đăng nhập'); }
  catch (e) {
    const code = (e && e.code) || 'unknown';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return;
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment' || code === 'auth/web-storage-unsupported') { try { await firebase.auth().signInWithRedirect(prov); return; } catch (_) {} }
    const MSG = {
      'auth/unauthorized-domain': 'Firebase chưa cho phép tên miền <b>' + esc(location.hostname) + '</b>. Vào Firebase → Authentication → Settings → Authorized domains → Add domain và thêm đúng tên miền này.',
      'auth/operation-not-allowed': 'Đăng nhập Google chưa được bật. Vào Firebase → Authentication → Sign-in method → Google → Enable → Save.',
      'auth/configuration-not-found': 'Authentication chưa được khởi tạo. Vào Firebase → Authentication → bấm Get started, rồi bật Google.',
      'auth/popup-blocked': 'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên (pop-up) rồi thử lại.',
      'auth/network-request-failed': 'Không kết nối được mạng. Vui lòng thử lại.',
      'auth/internal-error': 'Có lỗi khi mở đăng nhập. Nếu bạn đang mở trong Zalo hoặc Messenger, hãy mở bằng Safari hoặc Chrome.',
    };
    alertBox('Chưa đăng nhập được', `<p>${MSG[code] || 'Vui lòng thử lại. Nếu vẫn lỗi, hãy mở trang bằng Safari hoặc Chrome (không mở trong Zalo).'}</p><p class="small muted">Mã lỗi: ${esc(code)}</p>`);
  }
}
function updateRole() {
  const em = (S.me.email || '').toLowerCase(), owner = (window.GP_CONFIG.ownerEmail || '').toLowerCase();
  S.me.owner = !!em && em === owner;
  S.me.admin = S.me.owner || (!!em && (S.admins || []).includes(em));
}
applyTheme(); rebuild(); route();
(() => {
  const cfg = window.GP_CONFIG;
  if (!cfg || !cfg.firebase || !cfg.firebase.apiKey || !window.firebase) {
    if (window.GP_PREVIEW) { S.list = window.GP_PREVIEW.list; S.photos = window.GP_PREVIEW.photos || {}; S.sample = false; S.db = { preview: true }; rebuild(); }
    else S.db = null;
    S.loaded = true; render(); return;
  }
  firebase.initializeApp(cfg.firebase);
  firebase.auth().getRedirectResult().catch((e) => { if (e && e.code) alertBox('Chưa đăng nhập được', `<p class="small muted">Mã lỗi: ${esc(e.code)}</p>`); });
  const db = firebase.firestore(); S.db = db; S.admins = [];
  const timer = setTimeout(() => { if (!S.loaded) { S.loaded = true; render(); } }, 10000);
  let unLog = null;
  firebase.auth().onAuthStateChanged((u) => {
    S.me.signedIn = !!u; S.me.id = u ? u.uid : null; S.me.name = u ? (u.displayName || u.email) : ''; S.me.email = u ? u.email : '';
    S.me.canWrite = !!u; updateRole();
    if (unLog) { unLog(); unLog = null; }
    if (S.me.admin) subscribeLog();
    render(true);
  });
  function subscribeLog() {
    unLog = db.collection('log').orderBy('at', 'desc').limit(150).onSnapshot((snap) => { S.logs = snap.docs.map((d) => Object.assign({ id: d.id }, d.data())); if (S.view === 'log') render(); }, () => {});
  }
  db.collection('config').doc('admins').onSnapshot((s) => { S.admins = s.exists ? (s.data().emails || []) : []; const was = S.me.admin; updateRole(); if (S.me.admin && !was && !unLog) subscribeLog(); render(true); }, () => {});
  db.collection('people').onSnapshot((snap) => {
    if (snap.metadata.fromCache && snap.empty) return;
    clearTimeout(timer); S.loaded = true;
    if (snap.empty) { S.sample = true; S.list = SAMPLE; }
    else { S.sample = false; S.list = snap.docs.map((d) => Object.assign({ spouses: [] }, d.data(), { id: d.id })); }
    rebuild(); render(true);
  }, () => { S.loaded = true; render(); });
  db.collection('settings').doc('main').onSnapshot((s) => { S.settings = s.exists ? Object.assign({}, s.data()) : {}; applyTheme(); rebuild(); render(true); }, () => {});
  db.collection('photos').onSnapshot((snap) => { S.photos = {}; snap.docs.forEach((d) => (S.photos[d.id] = d.data().data)); render(true); }, () => {});
  db.collection('suggestions').onSnapshot((snap) => { S.sugg = {}; snap.docs.forEach((d) => (S.sugg[d.id] = d.data())); render(true); }, () => {});
})();
new MutationObserver(() => applyTheme()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
